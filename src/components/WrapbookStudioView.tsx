"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Plus,
  Columns2,
  FileText,
  ScrollText,
  ImagePlus,
  LayoutTemplate,
  Palette,
  Sparkles,
  Trash2,
  Printer,
  Download,
  X,
  Upload,
  Sun,
  Type,
  Film,
  Maximize2,
  Crosshair,
  CloudSun,
  Disc3,
  Play,
  HeartHandshake,
  Save,
  Check,
  Loader2,
  MoreHorizontal,
  ArrowLeft,
  Wand2,
  Scissors,
  Ticket,
  MapPin,
  Stamp,
  Route,
  StickyNote,
  ChevronDown,
  BookOpen,
  BookMarked,
  Plane,
  Feather,
  Mail,
  Undo2,
  Redo2,
  LayoutGrid,
  Eye,
  ArrowLeftRight,
  ZoomIn,
  RotateCcw,
} from "lucide-react";
import type {
  OpenPhotoItem,
  PhotoFocalPos,
  PhotoTransform,
  WrapbookCoverConfig,
  WrapbookPage,
  WrapbookPageSticker,
  WrapbookStyleId,
} from "@/lib/open-scrapbook-types";

export function getStarterStickersForStyle(_style: WrapbookStyleId): WrapbookPageSticker[] {
  return [];
}

export interface WrapbookStyleMeta {
  id: WrapbookStyleId;
  number: string;
  name: string;
  tagline: string;
  dark?: boolean;
  swatches: [string, string, string];
}

export const WRAPBOOK_STYLES: WrapbookStyleMeta[] = [
  {
    id: "kinfolk",
    number: "01",
    name: "Mẫu 01 · Tạp chí Tối giản",
    tagline: "Minimalist Editorial · Khoảng thở & lưới chữ tinh tế",
    swatches: ["#FFFFFF", "#1B1C1A", "#9D3D26"],
  },
  {
    id: "cosmos",
    number: "02",
    name: "Mẫu 02 · Vintage Polaroid Collage",
    tagline: "Polaroid dán băng keo Washi, giấy chấm bi & tem bưu điện",
    swatches: ["#FFF9FA", "#EADBC8", "#B34D34"],
  },
  {
    id: "airmail",
    number: "03",
    name: "Mẫu 03 · Vintage Airmail Postcard",
    tagline: "Bưu thiếp hàng không, vé bay, phong bì sáp & hộ chiếu dấu mộc",
    swatches: ["#FFF6D6", "#9D3D26", "#355B9F"],
  },
  {
    id: "photobook",
    number: "04",
    name: "Sách ảnh Swiss",
    tagline: "Tờ đôi tối giản, nhiều khoảng thở",
    swatches: ["#FFFFFF", "#FAF8F5", "#9D3D26"],
  },
  {
    id: "airmail",
    number: "05",
    name: "Bưu thiếp Hành trình",
    tagline: "Dấu ấn tọa độ & kỷ niệm",
    swatches: ["#FFFFFF", "#9D3D26", "#32589C"],
  },
  {
    id: "cafe-receipt",
    number: "06",
    name: "Góc cà phê",
    tagline: "Tông giấy đá dịu nhẹ & ghi chép",
    swatches: ["#F3F0EA", "#EADBC8", "#9D3D26"],
  },
  {
    id: "darkroom",
    number: "07",
    name: "Phòng tối 35mm",
    tagline: "Nền charcoal sâu & khung phim Kodak",
    dark: true,
    swatches: ["#1C1B1A", "#FFB4A2", "#EADBC8"],
  },
  {
    id: "gps-map",
    number: "08",
    name: "Lộ trình Xanh trà",
    tagline: "Tông xanh rêu nhẹ & tọa độ GPS",
    swatches: ["#F2F6F1", "#4C6544", "#FAF8F5"],
  },
  {
    id: "pantone",
    number: "09",
    name: "Bảng màu Pantone",
    tagline: "Phối màu tự động từ ảnh chuyến đi",
    swatches: ["#9D3D26", "#4C6544", "#32589C"],
  },
  {
    id: "widescreen",
    number: "10",
    name: "Điện ảnh Tràn gáy",
    tagline: "Ảnh toàn cảnh xuyên gáy 2 trang",
    swatches: ["#1C1B1A", "#FAF8F5", "#E3A857"],
  },
];

import {
  type BookTemplateId,
  type WidescreenLayoutId,
  type HobonichiLayoutId,
  type PantoneLayoutId,
  type SwissJpLayoutId,
  type CafeReceiptLayoutId,
  type GpsMapLayoutId,
  type Film35mmLayoutId,
  type FilmStockId,
  type EditorialLayoutId,
  type PolaroidLayoutId,
  type AirmailLayoutId,
  type PaperGrainId,
  type WashiStyleId,
  type PolaroidFrameStyleId,
  type AirmailBorderId,
  EDITORIAL_LAYOUTS,
  POLAROID_LAYOUTS,
  AIRMAIL_LAYOUTS,
  FILM35MM_LAYOUTS,
  FILM_STOCKS,
  GPSMAP_LAYOUTS,
  GPS_ROUTE_COLORS,
  CAFE_RECEIPT_LAYOUTS,
  CAFE_PALETTES,
  SWISS_JP_LAYOUTS,
  SWISS_JP_PAPERS,
  PANTONE_LAYOUTS,
  PANTONE_THEMES,
  HOBONICHI_LAYOUTS,
  HOBONICHI_PAPERS,
  WIDESCREEN_LAYOUTS,
  WIDESCREEN_GRADES,
  PET_EDITORIAL_LAYOUTS,
  PET_EDITORIAL_PAPERS,
  PET_POSTCARDS_LAYOUTS,
  PET_POSTCARDS_PAPERS,
  PET_CLUB_LAYOUTS,
  PET_CLUB_PAPERS,
  PET_WILD_LAYOUTS,
  PET_WILD_PAPERS,
  LOVE_STORY_LAYOUTS,
  LOVE_STORY_PAPERS,
  LOVE_SUNDAY_LAYOUTS,
  LOVE_SUNDAY_PAPERS,
  LOVE_NIGHT_LAYOUTS,
  LOVE_NIGHT_PAPERS,
  LOVE_GREEN_LAYOUTS,
  LOVE_GREEN_PAPERS,
  LOVE_COSMOS_LAYOUTS,
  LOVE_COSMOS_PAPERS,
  FAMILY_WORLD_LAYOUTS,
  FAMILY_WORLD_PAPERS,
  FAMILY_BESTIES_LAYOUTS,
  FAMILY_BESTIES_PAPERS,
  FAMILY_GRANDMA_LAYOUTS,
  FAMILY_GRANDMA_PAPERS,
  FAMILY_HEIRLOOM_LAYOUTS,
  FAMILY_HEIRLOOM_PAPERS,
  FAMILY_HOURS_LAYOUTS,
  FAMILY_HOURS_PAPERS,
  EVERYDAY_LITTLE_LAYOUTS,
  EVERYDAY_LITTLE_PAPERS,
  EVERYDAY_DEAR_LAYOUTS,
  EVERYDAY_DEAR_PAPERS,
  EVERYDAY_MORNING_LAYOUTS,
  EVERYDAY_MORNING_PAPERS,
  EVERYDAY_OLDDAYS_LAYOUTS,
  EVERYDAY_OLDDAYS_PAPERS,
  WRAPBOOK_FONT_PRESETS,
  WRAPBOOK_TITLE_STYLES,
  WRAPBOOK_SPACING_PRESETS,
  WRAPBOOK_PHOTO_RADII,
  PET_COUTURE_LAYOUTS,
  PET_COUTURE_PAPERS,
  AIRMAIL_GRAINS,
  AIRMAIL_BORDERS,
  WAX_COLORS,
  TEMPLATE_CATALOG,
  PAPER_THEMES,
  ACCENT_INKS,
  EDITORIAL_GRAINS,
  POLAROID_GRAINS,
  WASHI_STYLES,
  POLAROID_FRAMES,
  isHexDark,
  rgbToHex,
  mixRgb,
  computeDeskForPaper,
  getPageTemplate,
  getFilm35mmLayout,
  getFilmStock,
  getGpsMapLayout,
  getCafeReceiptLayout,
  getSwissJpLayout,
  getPantoneLayout,
  getHobonichiLayout,
  getWidescreenLayout,
  getPetEditorialLayout,
  getPetPostcardsLayout,
  getPetClubLayout,
  getPetWildLayout,
  getLoveStoryLayout,
  getLoveSundayLayout,
  getLoveNightLayout,
  getLoveGreenLayout,
  getLoveCosmosLayout,
  getFamilyWorldLayout,
  getFamilyBestiesLayout,
  getFamilyGrandmaLayout,
  getFamilyHeirloomLayout,
  getFamilyHoursLayout,
  getEverydayLittleLayout,
  getEverydayDearLayout,
  getEverydayMorningLayout,
  getEverydayOlddaysLayout,
  getPageFontPreset,
  getPageTitleStyle,
  getPageSpacingPreset,
  getPagePhotoRadius,
  getPetCoutureLayout,
  getAirmailLayout,
  getAirmailBorder,
  getTemplateMeta,
  getEditorialLayout,
  getPolaroidLayout,
  getPagePaper,
  getPageAccent,
  getPageGrain,
  getSunlightEnabled,
  getWashiStyle,
  getPolaroidFrame,
  extractPaletteFromUrl,
  WRAPBOOK_COVER_SWATCHES,
  PHOTO_FOCAL_OPTIONS,
  getPhotoFocalClass,
} from "./wrapbook/wrapbook-catalog";
import { TemplateGalleryPopover } from "./wrapbook/TemplateGalleryPopover";
import { PageStoryboardModal } from "./wrapbook/PageStoryboardModal";
import { KeepsakeStickerOverlay } from "./wrapbook/KeepsakeStickerOverlay";
import { KeepsakeBuilderPopover } from "./wrapbook/KeepsakeBuilderPopover";
import { PrintBookletModal } from "./wrapbook/PrintBookletModal";
import { ReaderGpsMapModal } from "./wrapbook/ReaderGpsMapModal";
import { WrapbookCoverRenderer } from "./wrapbook/WrapbookCoverRenderer";
import { CoverStudioPopover } from "./wrapbook/CoverStudioPopover";
import { getTopicPackMeta, type WrapbookTopicPackId } from "./wrapbook/style-and-topic";
import {
  buildAutoLayoutPages,
  getUnusedPhotos,
  type AutoLayoutDensity,
  type AutoLayoutMode,
  type AutoPhotoFitMode,
} from "./wrapbook/auto-layout";
import {
  analyzePhotosBatch,
  countDuplicateBursts,
  countMultiPhotoSceneClusters,
  toCloudinarySmartCropUrl,
  type BurstGroupMode,
  type PhotoAnalysis,
  type PhotoOrientation,
} from "./wrapbook/photo-analyzer";
import type { WrapbookTemplateEntry } from "./wrapbook/registry";
import { exportElementToPng } from "@/lib/wrapbook-export";
import { InlineText } from "./wrapbook/shared/InlineText";
import type { WrapbookPageRenderContext, WrapbookPopoverId } from "./wrapbook/shared/renderer-context";
import { getCachedRenderer, loadRenderer } from "./wrapbook/renderers";

export function createDefaultWrapbookPage(
  tripTitle: string,
  photoIds: string[],
  style: WrapbookStyleId = "kinfolk",
  pageNumber = 1
): WrapbookPage {
  const isPolaroid = style === "cosmos";
  const isAirmail = style === "airmail";
  const defaultEdLayouts: EditorialLayoutId[] = [
    "cover",
    "asymmetric",
    "diptych",
    "architecture",
    "quote",
    "triptych",
  ];
  const defaultPolLayouts: PolaroidLayoutId[] = [
    "collage-hero",
    "collage-duet",
    "collage-trio",
    "collage-strip",
  ];
  const defaultAirLayouts: AirmailLayoutId[] = [
    "airmail-postcard",
    "kraft-envelope",
    "stamp-sheet",
    "telegram-passport",
  ];

  const edLayout: EditorialLayoutId =
    pageNumber === 1 ? "cover" : defaultEdLayouts[(pageNumber - 1) % defaultEdLayouts.length];
  const polLayout: PolaroidLayoutId =
    defaultPolLayouts[(pageNumber - 1) % defaultPolLayouts.length];
  const airLayout: AirmailLayoutId =
    defaultAirLayouts[(pageNumber - 1) % defaultAirLayouts.length];

  return {
    id: `wb_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    style,
    title:
      pageNumber === 1
        ? tripTitle
        : isPolaroid
        ? `Mảnh ký ức trang ${String(pageNumber).padStart(2, "0")}`
        : `Khoảnh khắc trang ${String(pageNumber).padStart(2, "0")}`,
    date: new Date().toLocaleDateString("vi-VN"),
    location: "Việt Nam",
    mood: "Bình yên",
    story:
      pageNumber === 1
        ? "Bấm trực tiếp vào dòng chữ này để viết lời mở đầu cho chuyến đi của bạn."
        : "Bấm trực tiếp vào đây để ghi lại cảm xúc và câu chuyện của trang này.",
    photoIds,
    paperBg:
      style === "darkroom"
        ? "#1C1B1A"
        : isAirmail
        ? "#FFF6D6"
        : isPolaroid
        ? "#FFF9FA"
        : "#FFFFFF",
    decorPreset: "clean",
    stickers: [],
    extras: {
      templateId: isAirmail ? "airmail" : isPolaroid ? "polaroid" : "editorial",
      editorialLayout: edLayout,
      polaroidLayout: polLayout,
      airmailLayout: airLayout,
      chapter:
        pageNumber === 1
          ? "WANDERLOG QUARTERLY · ẤN PHẨM DU KÝ"
          : `CHƯƠNG ${pageNumber} · HÀNH TRÌNH`,
      eyebrow:
        pageNumber === 1
          ? "ẤN PHẨM DU KÝ TỐI GIẢN"
          : `TRANG ${String(pageNumber).padStart(2, "0")} · GHI CHÉP`,
      quote: "“Không cần thẳng hàng — chỉ cần dán đúng nơi tim mình thấy vui nhất.”",
      accentHex: isPolaroid ? "#B34D34" : "#9D3D26",
      paperGrain: isPolaroid ? "dots" : "cotton",
      sunlightMode: "true",
      dropCap: pageNumber === 2 ? "true" : "false",
      filmFrame: style === "darkroom" ? "true" : "false",
      showGps: "true",
      gpsText: "11.9404° N · 108.4583° E",
      showWeather: "false",
      weatherText: "20°C · NẮNG NHẸ",
      showMusic: "false",
      musicText: "Bình Yên — Vũ.",
      meta1: "Hành trình",
      meta2: "Việt Nam",
      meta3: "Cuộn phim 35mm",
      // Mẫu 02 Polaroid Collage fields
      washiStyle: "terra",
      polaroidFrame: "polaroid",
      polaroidTag: `COLLAGE · TRANG ${String(pageNumber).padStart(2, "0")}`,
      noteLabel: "GHI CHÚ VIẾT TAY",
      stampTop: "WANDERLOG",
      stampMid: `${String(pageNumber).padStart(2, "0")} · 26`,
      stampBot: "VIỆT NAM",
      ticketTitle: `NHẬT KÝ NGÀY ${String(pageNumber).padStart(2, "0")}`,
      ticketBody: "Tâm trạng: Rất bình yên · 18°C",
      showStamp: "true",
      showRoute: "true",
      showNote: "true",
      // Mẫu 03 Vintage Airmail Postcard fields
      airmailBorder: "classic",
      showTicket: "true",
      showPostmark: "true",
      showWaxSeal: pageNumber % 2 === 0 ? "true" : "false",
      waxHex: "#9D3D26",
      waxText: "1.650M",
      flightCode: "VN 1384",
      fromCode: "SGN",
      fromCity: "Sài Gòn",
      toCode: "DLI",
      toCity: "Đà Lạt",
      seatInfo: "GATE 04 · 12A",
      recipient: "Hội bạn thân Sài Gòn",
      address: "Quận 3, TP. Hồ Chí Minh",
      postalCode: "AIR MAIL · VIỆT NAM",
      stampPrice: "4000Đ",
      telegram1: "STOP. ĐÃ ĐẾN ĐIỂM DỪNG AN TOÀN.",
      telegram2: "STOP. THỜI TIẾT MÁT MẺ, NẮNG NHẸ.",
      telegram3: "STOP. ĐÃ GỬI BƯU THIẾP KÈM ẢNH VỀ NHÀ.",
      visa1Top: "ĐÀ LẠT",
      visa1Bot: "14.02",
      visa2Top: "CẦU ĐẤT",
      visa2Bot: "1.650M",
      visa3Top: "VIỆT NAM",
      visa3Bot: "2026",
    },
  };
}

interface WrapbookStudioViewProps {
  tripId?: string;
  tripTitle: string;
  authorName: string;
  totalDistanceKm: number;
  photos: OpenPhotoItem[];
  canEdit: boolean;
  canGuestbook: boolean;
  uploadingPhoto: boolean;
  savingState?: "idle" | "saving" | "saved";
  onSaveNow?: () => void;
  onDeleteTripPhoto?: (photoId: string) => Promise<void>;
  cover: WrapbookCoverConfig;
  onChangeCover: (next: WrapbookCoverConfig) => void;
  pages: WrapbookPage[];
  activePageId: string;
  onChangePages: (nextPages: WrapbookPage[]) => void;
  onSelectPage: (pageId: string) => void;
  onUpdatePhotoCaption: (photoId: string, caption: string) => void;
  onCyclePhotoFilter?: (photoId: string) => void;
  onSwitchToEditorialTemplates?: () => void;
  onExitToFreeform: () => void;
  onTriggerUpload: () => void;
  onStartTour: () => void;
  onOpenGuestbook: () => void;
}



export function WrapbookStudioView({
  tripId,
  tripTitle,
  authorName,
  totalDistanceKm,
  photos,
  canEdit,
  canGuestbook,
  uploadingPhoto,
  savingState = "idle",
  onSaveNow,
  cover,
  onChangeCover,
  pages,
  activePageId,
  onChangePages,
  onSelectPage,
  onUpdatePhotoCaption,
  onCyclePhotoFilter,
  onExitToFreeform,
  onTriggerUpload,
  onStartTour,
  onOpenGuestbook,
}: WrapbookStudioViewProps) {
  const [readingMode, setReadingMode] = useState<"cover" | "spread" | "single" | "scroll">(
    canEdit ? "spread" : "cover"
  );
  const [lastInnerMode, setLastInnerMode] = useState<"spread" | "single">("spread");
  const [coverExiting, setCoverExiting] = useState(false);
  const [stageAnim, setStageAnim] = useState<"cover-in" | "spread-in" | "flip-next" | "flip-prev" | null>(null);
  const [stageAnimKey, setStageAnimKey] = useState(0);
  const [openPopover, setOpenPopover] = useState<WrapbookPopoverId>(null);
  const [templateScope, setTemplateScope] = useState<"book" | "page">("book");
  const [colorScope, setColorScope] = useState<"book" | "page">("book");
  const [photoTarget, setPhotoTarget] = useState<{ pageIndex: number; slotIndex: number }>({
    pageIndex: 0,
    slotIndex: 0,
  });
  const [autoDensity, setAutoDensity] = useState<AutoLayoutDensity>("balanced");
  const [autoFitMode, setAutoFitMode] = useState<AutoPhotoFitMode>("smart-crop");
  const [burstMode, setBurstMode] = useState<BurstGroupMode>("group-poses");
  const [aiTone, setAiTone] = useState<"poetic" | "playful" | "editorial">("poetic");
  const [aiCustomPrompt, setAiCustomPrompt] = useState("");
  const [aiIncludeCaptions, setAiIncludeCaptions] = useState(true);
  const [aiOnlyEmpty, setAiOnlyEmpty] = useState(true);
  const [aiWritingProgress, setAiWritingProgress] = useState<string | null>(null);
  const [aiKeyMissing, setAiKeyMissing] = useState(false);
  const [printBookletOpen, setPrintBookletOpen] = useState(false);
  const [readerMapOpen, setReaderMapOpen] = useState(false);
  const hasGpsPhotos = useMemo(
    () => photos.some((p) => p.lat !== null && p.lng !== null),
    [photos]
  );

  // Warn before closing tab while saving to DB or AI is writing pages
  useEffect(() => {
    const busy = savingState === "saving" || Boolean(aiWritingProgress);
    if (!busy) return;
    const onBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", onBeforeUnload);
    return () => window.removeEventListener("beforeunload", onBeforeUnload);
  }, [savingState, aiWritingProgress]);
  const [storyboardOpen, setStoryboardOpen] = useState(false);
  const [readerPreview, setReaderPreview] = useState(false);
  const [swapPick, setSwapPick] = useState<{ pageIndex: number; slotIndex: number } | null>(null);
  const [dragSwapSource, setDragSwapSource] = useState<{ pageIndex: number; slotIndex: number } | null>(null);
  const touchStartXRef = useRef<number | null>(null);

  // Undo / Redo history stack (up to 30 snapshots)
  const historyPastRef = useRef<WrapbookPage[][]>([]);
  const historyFutureRef = useRef<WrapbookPage[][]>([]);
  const [historyMeta, setHistoryMeta] = useState({ canUndo: false, canRedo: false });

  const commitPages = (nextPages: WrapbookPage[]) => {
    historyPastRef.current = [...historyPastRef.current.slice(-29), pages];
    historyFutureRef.current = [];
    setHistoryMeta({ canUndo: true, canRedo: false });
    onChangePages(nextPages);
  };

  const handleUndo = () => {
    const past = historyPastRef.current;
    if (past.length === 0) return;
    const prevPages = past[past.length - 1];
    historyPastRef.current = past.slice(0, -1);
    historyFutureRef.current = [pages, ...historyFutureRef.current.slice(0, 29)];
    setHistoryMeta({
      canUndo: historyPastRef.current.length > 0,
      canRedo: true,
    });
    onChangePages(prevPages);
    showToast("Đã hoàn tác");
  };

  const handleRedo = () => {
    const future = historyFutureRef.current;
    if (future.length === 0) return;
    const nextPages = future[0];
    historyFutureRef.current = future.slice(1);
    historyPastRef.current = [...historyPastRef.current.slice(-29), pages];
    setHistoryMeta({
      canUndo: true,
      canRedo: historyFutureRef.current.length > 0,
    });
    onChangePages(nextPages);
    showToast("Đã làm lại");
  };

  const isCleanReader = !canEdit || readerPreview;
  const effectiveCanEdit = canEdit && !readerPreview;
  const [analyzingPhotos, setAnalyzingPhotos] = useState<boolean>(false);
  const [photoAnalysisMap, setPhotoAnalysisMap] = useState<Map<string, PhotoAnalysis>>(
    () => new Map()
  );

  useEffect(() => {
    if (openPopover !== "autofill" || photos.length === 0) return;
    let cancelled = false;
    setAnalyzingPhotos(true);
    analyzePhotosBatch(photos)
      .then((map) => {
        if (!cancelled) setPhotoAnalysisMap(map);
      })
      .finally(() => {
        if (!cancelled) setAnalyzingPhotos(false);
      });
    return () => {
      cancelled = true;
    };
  }, [openPopover, photos]);
  const [extractedPairs, setExtractedPairs] = useState<
    { label: string; paper: string; accent: string }[]
  >([]);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastMsg(null), 2200);
  };

  const [exportingPng, setExportingPng] = useState(false);
  const exportStageRef = useRef<HTMLDivElement | null>(null);

  const handleExportPng = async () => {
    if (exportingPng) return;
    let targetEl: HTMLElement | null = exportStageRef.current;
    if (readingMode === "scroll" && activePage?.id) {
      const specific = document.querySelector<HTMLElement>(`[data-wb-page-id="${activePage.id}"]`);
      if (specific) targetEl = specific;
    }
    if (!targetEl) {
      showToast("Không tìm thấy trang để xuất ảnh.");
      return;
    }
    setExportingPng(true);
    try {
      const safeTitle = (tripTitle || "wanderlog")
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "") || "wanderlog";
      const suffix =
        readingMode === "cover"
          ? "bia-so"
          : readingMode === "spread"
            ? `trang-${String(pairStart + 1).padStart(2, "0")}-${String(Math.min(pairStart + 2, pages.length)).padStart(2, "0")}`
            : `trang-${String(activeIndex + 1).padStart(2, "0")}`;
      const ok = await exportElementToPng(targetEl, `${safeTitle}-${suffix}.png`, 2);
      if (ok) {
        showToast("Đã xuất ảnh PNG nét cao (2x)!");
      } else {
        showToast("Không thể xuất ảnh PNG trên trình duyệt này.");
      }
    } catch {
      showToast("Xuất PNG thất bại — bạn có thể dùng nút In PDF ngay bên cạnh.");
    } finally {
      setExportingPng(false);
    }
  };

  const photoMap = useMemo(() => {
    const slotOrientationByPhoto = new Map<string, PhotoOrientation>();
    for (const pg of pages) {
      if (pg.extras?.smartCrop !== "true" || !pg.extras?.smartCropSlots) continue;
      try {
        const parsed = JSON.parse(pg.extras.smartCropSlots) as Record<string, PhotoOrientation>;
        for (const [pid, ori] of Object.entries(parsed)) {
          if (ori === "portrait" || ori === "landscape" || ori === "square") {
            slotOrientationByPhoto.set(pid, ori);
          }
        }
      } catch {
        // ignore malformed metadata
      }
    }

    const m = new Map<string, OpenPhotoItem>();
    for (const ph of photos) {
      const smartOri = slotOrientationByPhoto.get(ph.photoId);
      if (smartOri) {
        m.set(ph.photoId, {
          ...ph,
          imageUrl: toCloudinarySmartCropUrl(ph.imageUrl, smartOri, ph.mediaType),
        });
      } else {
        m.set(ph.photoId, ph);
      }
    }
    return m;
  }, [photos, pages]);

  const activeIndex = useMemo(() => {
    const idx = pages.findIndex((p) => p.id === activePageId);
    return idx >= 0 ? idx : 0;
  }, [pages, activePageId]);

  const activePage = pages[activeIndex] || pages[0];
  const activeTemplate: BookTemplateId = getPageTemplate(activePage);

  const [, setRendererReadyTick] = useState(0);
  const requiredTemplatesKey = useMemo(() => {
    const ids = new Set<BookTemplateId>();
    ids.add(activeTemplate);
    for (const pg of pages) {
      ids.add(getPageTemplate(pg));
    }
    return Array.from(ids).sort().join(",");
  }, [pages, activeTemplate]);

  useEffect(() => {
    const ids = requiredTemplatesKey
      .split(",")
      .filter(Boolean) as BookTemplateId[];
    const missing = ids.filter((id) => !getCachedRenderer(id));
    if (missing.length === 0) return;
    let cancelled = false;
    Promise.all(missing.map((id) => loadRenderer(id)))
      .then(() => {
        if (!cancelled) setRendererReadyTick((n) => n + 1);
      })
      .catch(() => {
        // Non-blocking fallback if chunk load fails transiently
      });
    return () => {
      cancelled = true;
    };
  }, [requiredTemplatesKey]);
  const bookPaperHex = getPagePaper(activePage || pages[0]);
  const bookAccentHex = getPageAccent(activePage || pages[0]);
  const bookGrain = getPageGrain(activePage || pages[0]);
  const bookSunlight = getSunlightEnabled(activePage || pages[0]);
  const bookWashi = getWashiStyle(activePage || pages[0]);
  const bookPolaroidFrame = getPolaroidFrame(activePage || pages[0]);
  const deskBg = computeDeskForPaper(bookPaperHex);

  const updatePageAt = (pageIndex: number, updater: (pg: WrapbookPage) => WrapbookPage) => {
    commitPages(pages.map((p, i) => (i === pageIndex ? updater(p) : p)));
  };

  const updatePageExtra = (pageIndex: number, key: string, val: string) => {
    updatePageAt(pageIndex, (pg) => ({
      ...pg,
      extras: { ...(pg.extras || {}), [key]: val },
    }));
  };

  const applyBookExtra = (key: string, val: string) => {
    commitPages(
      pages.map((pg) => ({
        ...pg,
        extras: { ...(pg.extras || {}), [key]: val },
      }))
    );
  };

  const switchBookTemplate = (
    tpl: BookTemplateId,
    scope: "book" | "page" = templateScope,
    override?: { paper?: string; accent?: string; grain?: PaperGrainId }
  ) => {
    void loadRenderer(tpl);
    const isPol = tpl === "polaroid";
    const isAir = tpl === "airmail";
    const isFilm = tpl === "film35mm";
    const isGps = tpl === "gpsmap";
    const isCafe = tpl === "cafereceipt";
    const isSwiss = tpl === "swissjp";
    const isPantone = tpl === "pantone";
    const isHobo = tpl === "hobonichi";
    const isWide = tpl === "widescreen";
    const isPet = tpl === "pet-editorial";
    const isPetPost = tpl === "pet-postcards";
    const isPetClub = tpl === "pet-club";
    const isPetWild = tpl === "pet-wild";
    const isPetCouture = tpl === "pet-couture";
    const isLoveStory = tpl === "love-story";
    const isLoveSunday = tpl === "love-sunday";
    const isLoveNight = tpl === "love-night";
    const isLoveGreen = tpl === "love-green";
    const isLoveCosmos = tpl === "love-cosmos";
    const isFamilyWorld = tpl === "family-world";
    const isFamilyBesties = tpl === "family-besties";
    const isFamilyGrandma = tpl === "family-grandma";
    const isFamilyHeirloom = tpl === "family-heirloom";
    const isFamilyHours = tpl === "family-hours";
    const isEverydayLittle = tpl === "everyday-little";
    const isEverydayDear = tpl === "everyday-dear";
    const isEverydayMorning = tpl === "everyday-morning";
    const isEverydayOlddays = tpl === "everyday-olddays";
    const defaultPaper = override?.paper || (isEverydayOlddays ? "#F4EFE6" : isEverydayMorning ? "#F7F5F0" : isEverydayDear ? "#E9DDC8" : isEverydayLittle ? "#FFF9EE" : isFamilyHours ? "#FEF9F1" : isFamilyHeirloom ? "#F7F4ED" : isFamilyGrandma ? "#FFE69A" : isFamilyBesties ? "#2855D9" : isFamilyWorld ? "#FFF9EC" : isLoveCosmos ? "#111A3A" : isLoveGreen ? "#FFFDF3" : isLoveNight ? "#17152F" : isLoveSunday ? "#F5F0DF" : isLoveStory ? "#FFF8F0" : isPetCouture ? "#171717" : isPetWild ? "#F3EFE3" : isPetClub ? "#FFF6E8" : isPetPost ? "#F1E7D3" : isPet ? "#F7F5EF" : isWide ? "#101C27" : isHobo ? "#FFFDF5" : isPantone ? "#FAF8F5" : isSwiss ? "#FAF8F4" : isCafe ? "#FAF6EE" : isGps ? "#F7F4EC" : isFilm ? "#171614" : isAir ? "#FFF6D6" : isPol ? "#FFF9FA" : "#FFFFFF");
    const defaultAccent = override?.accent || (isEverydayOlddays ? "#2F483E" : isEverydayMorning ? "#1D3549" : isEverydayDear ? "#C77D67" : isEverydayLittle ? "#2855D9" : isFamilyHours ? "#623C49" : isFamilyHeirloom ? "#34453D" : isFamilyGrandma ? "#E95B48" : isFamilyBesties ? "#2855D9" : isFamilyWorld ? "#FF9E9E" : isLoveCosmos ? "#425AE8" : isLoveGreen ? "#21664B" : isLoveNight ? "#FF416C" : isLoveSunday ? "#507D78" : isLoveStory ? "#803D50" : isPetCouture ? "#C6A875" : isPetWild ? "#344C3B" : isPetClub ? "#3155D9" : isPetPost ? "#B95D49" : isPet ? "#A77C5B" : isWide ? "#E5B98A" : isHobo ? "#C77B72" : isPantone ? "#9D3D26" : isSwiss ? "#B53B27" : isCafe ? "#9D3D26" : isGps ? "#B44B32" : isFilm ? "#D79647" : isAir ? "#9D3D26" : isPol ? "#B34D34" : "#9D3D26");
    const defaultGrain: PaperGrainId = override?.grain || (isEverydayOlddays ? "kraft" : isEverydayMorning ? "cotton" : isEverydayDear ? "kraft" : isEverydayLittle ? "none" : isFamilyHours ? "cotton" : isFamilyHeirloom ? "cotton" : isFamilyGrandma ? "none" : isFamilyBesties ? "none" : isFamilyWorld ? "dots" : isLoveCosmos ? "none" : isLoveGreen ? "cotton" : isLoveNight ? "none" : isLoveSunday ? "cotton" : isLoveStory ? "cotton" : isPetCouture ? "none" : isPetWild ? "cotton" : isPetClub ? "dots" : isPetPost ? "kraft" : isPet ? "cotton" : isWide ? "film" : isHobo ? "grid" : isPantone ? "cotton" : isSwiss ? "cotton" : isCafe ? "cotton" : isGps ? "grid" : isFilm ? "film" : isPol ? "dots" : "cotton");
    const polLayouts: PolaroidLayoutId[] = [
      "collage-hero",
      "collage-duet",
      "collage-trio",
      "collage-strip",
    ];
    const edLayouts: EditorialLayoutId[] = [
      "cover",
      "asymmetric",
      "diptych",
      "architecture",
      "quote",
      "triptych",
    ];
    const airLayouts: AirmailLayoutId[] = [
      "airmail-postcard",
      "kraft-envelope",
      "stamp-sheet",
      "telegram-passport",
    ];

    const applyToPg = (pg: WrapbookPage, idx: number): WrapbookPage => {
      const filmLy = FILM35MM_LAYOUTS[idx % FILM35MM_LAYOUTS.length].id;
      const filmSt = FILM_STOCKS[idx % FILM_STOCKS.length].id;
      return {
        ...pg,
        style: (isWide ? "widescreen" : isHobo ? "hobonichi" : isPantone ? "pantone" : isSwiss ? "photobook" : isCafe ? "cafe-receipt" : isGps ? "gps-map" : isFilm ? "darkroom" : isAir ? "airmail" : isPol ? "cosmos" : "kinfolk") as WrapbookStyleId,
        paperBg: defaultPaper,
        extras: {
          ...(pg.extras || {}),
          templateId: tpl,
          accentHex: defaultAccent,
          paperGrain: defaultGrain,
          editorialLayout:
            pg.extras?.editorialLayout ||
            (idx === 0 ? "cover" : edLayouts[idx % edLayouts.length]),
          polaroidLayout:
            pg.extras?.polaroidLayout || polLayouts[idx % polLayouts.length],
          airmailLayout:
            pg.extras?.airmailLayout || airLayouts[idx % airLayouts.length],
          film35mmLayout: pg.extras?.film35mmLayout || filmLy,
          gpsMapLayout: pg.extras?.gpsMapLayout || GPSMAP_LAYOUTS[idx % GPSMAP_LAYOUTS.length].id,
          gpsRouteHex: pg.extras?.gpsRouteHex || "#B44B32",
          gpsShowGrid: pg.extras?.gpsShowGrid ?? "true",
          gpsShowCompass: pg.extras?.gpsShowCompass ?? "true",
          gpsShowLegend: pg.extras?.gpsShowLegend ?? "true",
          cafeReceiptLayout: pg.extras?.cafeReceiptLayout || CAFE_RECEIPT_LAYOUTS[idx % CAFE_RECEIPT_LAYOUTS.length].id,
          cafePalette: pg.extras?.cafePalette || "coffee",
          cafeShowStain: pg.extras?.cafeShowStain ?? "true",
          cafeShowJagged: pg.extras?.cafeShowJagged ?? "true",
          cafeShowWashi: pg.extras?.cafeShowWashi ?? "true",
          swissJpLayout: pg.extras?.swissJpLayout || SWISS_JP_LAYOUTS[idx % SWISS_JP_LAYOUTS.length].id,
          swissJpPaper: pg.extras?.swissJpPaper || "washi",
          swissShowGrid: pg.extras?.swissShowGrid ?? "false",
          swissShowHanko: pg.extras?.swissShowHanko ?? "true",
          swissShowJp: pg.extras?.swissShowJp ?? "true",
          pantoneLayout: pg.extras?.pantoneLayout || PANTONE_LAYOUTS[idx % PANTONE_LAYOUTS.length].id,
          pantoneTheme: pg.extras?.pantoneTheme || "dalat",
          pantoneShowEyedropper: pg.extras?.pantoneShowEyedropper ?? "true",
          pantoneShowCropMarks: pg.extras?.pantoneShowCropMarks ?? "true",
          pantoneShowTracing: pg.extras?.pantoneShowTracing ?? "true",
          pantoneShowMaterials: pg.extras?.pantoneShowMaterials ?? "true",
          hoboLayout: pg.extras?.hoboLayout || HOBONICHI_LAYOUTS[idx % HOBONICHI_LAYOUTS.length].id,
          hoboPaper: pg.extras?.hoboPaper || "cream",
          hoboShowGrid: pg.extras?.hoboShowGrid ?? "true",
          hoboShowWashi: pg.extras?.hoboShowWashi ?? "true",
          hoboShowDoodles: pg.extras?.hoboShowDoodles ?? "true",
          hoboShowStickers: pg.extras?.hoboShowStickers ?? "true",
          wideLayout: pg.extras?.wideLayout || WIDESCREEN_LAYOUTS[idx % WIDESCREEN_LAYOUTS.length].id,
          petLayout: pg.extras?.petLayout || PET_EDITORIAL_LAYOUTS[idx % PET_EDITORIAL_LAYOUTS.length].id,
          petPaper: pg.extras?.petPaper || "ivory",
          ppLayout: pg.extras?.ppLayout || PET_POSTCARDS_LAYOUTS[idx % PET_POSTCARDS_LAYOUTS.length].id,
          pcLayout: pg.extras?.pcLayout || PET_CLUB_LAYOUTS[idx % PET_CLUB_LAYOUTS.length].id,
          wwLayout: pg.extras?.wwLayout || PET_WILD_LAYOUTS[idx % PET_WILD_LAYOUTS.length].id,
          wwPaper: pg.extras?.wwPaper || "ivory",
          wwShowBotanicals: pg.extras?.wwShowBotanicals ?? "true",
          pcoutLayout: pg.extras?.pcoutLayout || PET_COUTURE_LAYOUTS[idx % PET_COUTURE_LAYOUTS.length].id,
          pcoutPaper: pg.extras?.pcoutPaper || "auto",
          pcoutShowRules: pg.extras?.pcoutShowRules ?? "true",
          lsLayout: pg.extras?.lsLayout || LOVE_STORY_LAYOUTS[idx % LOVE_STORY_LAYOUTS.length].id,
          lsPaper: pg.extras?.lsPaper || "cream",
          lsShowDecor: pg.extras?.lsShowDecor ?? "true",
          losLayout: pg.extras?.losLayout || LOVE_SUNDAY_LAYOUTS[idx % LOVE_SUNDAY_LAYOUTS.length].id,
          losPaper: pg.extras?.losPaper || "auto",
          losShowStripes: pg.extras?.losShowStripes ?? "true",
          lnLayout: pg.extras?.lnLayout || LOVE_NIGHT_LAYOUTS[idx % LOVE_NIGHT_LAYOUTS.length].id,
          lnPaper: pg.extras?.lnPaper || "auto",
          lnShowChrome: pg.extras?.lnShowChrome ?? "true",
          lgLayout: pg.extras?.lgLayout || LOVE_GREEN_LAYOUTS[idx % LOVE_GREEN_LAYOUTS.length].id,
          lgPaper: pg.extras?.lgPaper || "auto",
          lgShowWashi: pg.extras?.lgShowWashi ?? "true",
          lcLayout: pg.extras?.lcLayout || LOVE_COSMOS_LAYOUTS[idx % LOVE_COSMOS_LAYOUTS.length].id,
          lcPaper: pg.extras?.lcPaper || "auto",
          lcShowStars: pg.extras?.lcShowStars ?? "true",
          fwLayout: pg.extras?.fwLayout || FAMILY_WORLD_LAYOUTS[idx % FAMILY_WORLD_LAYOUTS.length].id,
          fwPaper: pg.extras?.fwPaper || "auto",
          fwShowStickers: pg.extras?.fwShowStickers ?? "true",
          fbLayout: pg.extras?.fbLayout || FAMILY_BESTIES_LAYOUTS[idx % FAMILY_BESTIES_LAYOUTS.length].id,
          fbPaper: pg.extras?.fbPaper || "auto",
          fbShowStickers: pg.extras?.fbShowStickers ?? "true",
          fgLayout: pg.extras?.fgLayout || FAMILY_GRANDMA_LAYOUTS[idx % FAMILY_GRANDMA_LAYOUTS.length].id,
          fgPaper: pg.extras?.fgPaper || "auto",
          fgShowStickers: pg.extras?.fgShowStickers ?? "true",
          fhLayout: pg.extras?.fhLayout || FAMILY_HEIRLOOM_LAYOUTS[idx % FAMILY_HEIRLOOM_LAYOUTS.length].id,
          fhPaper: pg.extras?.fhPaper || "auto",
          fhShowBotanicals: pg.extras?.fhShowBotanicals ?? "true",
          fkLayout: pg.extras?.fkLayout || FAMILY_HOURS_LAYOUTS[idx % FAMILY_HOURS_LAYOUTS.length].id,
          fkPaper: pg.extras?.fkPaper || "auto",
          fkShowRibbon: pg.extras?.fkShowRibbon ?? "true",
          llLayout: pg.extras?.llLayout || EVERYDAY_LITTLE_LAYOUTS[idx % EVERYDAY_LITTLE_LAYOUTS.length].id,
          llPaper: pg.extras?.llPaper || "auto",
          llShowDetails: pg.extras?.llShowDetails ?? "true",
          deLayout: pg.extras?.deLayout || EVERYDAY_DEAR_LAYOUTS[idx % EVERYDAY_DEAR_LAYOUTS.length].id,
          dePaper: pg.extras?.dePaper || "auto",
          deShowEphemera: pg.extras?.deShowEphemera ?? "true",
          emLayout: pg.extras?.emLayout || EVERYDAY_MORNING_LAYOUTS[idx % EVERYDAY_MORNING_LAYOUTS.length].id,
          emPaper: pg.extras?.emPaper || "auto",
          emShowDetails: pg.extras?.emShowDetails ?? "true",
          odLayout: pg.extras?.odLayout || EVERYDAY_OLDDAYS_LAYOUTS[idx % EVERYDAY_OLDDAYS_LAYOUTS.length].id,
          odPaper: pg.extras?.odPaper || "auto",
          odShowDetails: pg.extras?.odShowDetails ?? "true",
          ppPaper: pg.extras?.ppPaper || "aged",
          wideGrade: pg.extras?.wideGrade || "deep",
          wideShowReticle: pg.extras?.wideShowReticle ?? "true",
          wideShowBrackets: pg.extras?.wideShowBrackets ?? "true",
          wideShowLetterbox: pg.extras?.wideShowLetterbox ?? "false",
          wideShowGrain: pg.extras?.wideShowGrain ?? "true",
          filmStock: pg.extras?.filmStock || filmSt,
          filmDust: pg.extras?.filmDust ?? (idx % 2 === 0 ? "true" : "false"),
          filmSafelight:
            pg.extras?.filmSafelight ??
            (filmLy === "darkroom-hang" || filmLy === "developing-trays" ? "true" : "false"),
          filmLightLeak: pg.extras?.filmLightLeak ?? (idx % 3 === 0 ? "true" : "false"),
          airmailBorder: pg.extras?.airmailBorder || "classic",
          showTicket: pg.extras?.showTicket ?? "true",
          showPostmark: pg.extras?.showPostmark ?? "true",
          showWaxSeal: pg.extras?.showWaxSeal ?? (idx % 2 === 1 ? "true" : "false"),
          waxHex: pg.extras?.waxHex || "#9D3D26",
          showStamp: pg.extras?.showStamp ?? "true",
          showRoute: pg.extras?.showRoute ?? "true",
          showNote: pg.extras?.showNote ?? "true",
        },
      };
    };

    const next =
      scope === "page"
        ? pages.map((pg, idx) => (idx === activeIndex ? applyToPg(pg, idx) : pg))
        : pages.map((pg, idx) => applyToPg(pg, idx));

    commitPages(next);
    setExtractedPairs([]);
    setOpenPopover(null);
    const meta = getTemplateMeta(tpl);
    showToast(
      scope === "page"
        ? `Đã áp dụng ${meta.shortName} cho Trang ${String(activeIndex + 1).padStart(2, "0")}`
        : `Đã chuyển cả sổ sang ${meta.shortName}`
    );
  };

  const applyColorPair = (
    paperHex: string | null,
    accentHex: string | null,
    label?: string
  ) => {
    if (colorScope === "page") {
      updatePageAt(activeIndex, (pg) => ({
        ...pg,
        ...(paperHex ? { paperBg: paperHex } : {}),
        extras: {
          ...(pg.extras || {}),
          ...(accentHex ? { accentHex } : {}),
        },
      }));
      if (label) showToast(label);
    } else {
      commitPages(
        pages.map((pg) => ({
          ...pg,
          ...(paperHex ? { paperBg: paperHex } : {}),
          extras: {
            ...(pg.extras || {}),
            ...(accentHex ? { accentHex } : {}),
          },
        }))
      );
      if (label) showToast(label);
    }
  };

  const handleAddPage = () => {
    const cur = activePage;
    const tpl = getPageTemplate(cur);
    const n = pages.length + 1;
    const newPg = createDefaultWrapbookPage(
      tripTitle,
      [],
      tpl === "widescreen" ? "widescreen" : tpl === "hobonichi" ? "hobonichi" : tpl === "pantone" ? "pantone" : tpl === "swissjp" ? "photobook" : tpl === "cafereceipt" ? "cafe-receipt" : tpl === "gpsmap" ? "gps-map" : tpl === "film35mm" ? "darkroom" : tpl === "airmail" ? "airmail" : tpl === "polaroid" ? "cosmos" : "kinfolk",
      n
    );

    const edBase: EditorialLayoutId[] = [
      "cover",
      "asymmetric",
      "diptych",
      "architecture",
      "quote",
      "triptych",
    ];
    const polBase: PolaroidLayoutId[] = [
      "collage-hero",
      "collage-duet",
      "collage-trio",
      "collage-strip",
    ];
    const airBase: AirmailLayoutId[] = [
      "airmail-postcard",
      "kraft-envelope",
      "stamp-sheet",
      "telegram-passport",
    ];

    const nextEd =
      edBase[(Math.max(0, edBase.indexOf(getEditorialLayout(cur, activeIndex))) + 1) % edBase.length];
    const nextPol =
      polBase[(Math.max(0, polBase.indexOf(getPolaroidLayout(cur, activeIndex))) + 1) % polBase.length];
    const nextAir =
      airBase[(Math.max(0, airBase.indexOf(getAirmailLayout(cur, activeIndex))) + 1) % airBase.length];
    const filmIds = FILM35MM_LAYOUTS.map((l) => l.id);
    const nextFilm35 =
      filmIds[(Math.max(0, filmIds.indexOf(getFilm35mmLayout(cur, activeIndex))) + 1) % filmIds.length];
    const gpsIds = GPSMAP_LAYOUTS.map((l) => l.id);
    const nextGps =
      gpsIds[(Math.max(0, gpsIds.indexOf(getGpsMapLayout(cur, activeIndex))) + 1) % gpsIds.length];
    const cafeIds = CAFE_RECEIPT_LAYOUTS.map((l) => l.id);
    const nextCafe =
      cafeIds[(Math.max(0, cafeIds.indexOf(getCafeReceiptLayout(cur, activeIndex))) + 1) % cafeIds.length];
    const swissIds = SWISS_JP_LAYOUTS.map((l) => l.id);
    const nextSwiss =
      swissIds[(Math.max(0, swissIds.indexOf(getSwissJpLayout(cur, activeIndex))) + 1) % swissIds.length];
    const pantoneIds = PANTONE_LAYOUTS.map((l) => l.id);
    const nextPantone =
      pantoneIds[(Math.max(0, pantoneIds.indexOf(getPantoneLayout(cur, activeIndex))) + 1) % pantoneIds.length];
    const hoboIds = HOBONICHI_LAYOUTS.map((l) => l.id);
    const nextHobo =
      hoboIds[(Math.max(0, hoboIds.indexOf(getHobonichiLayout(cur, activeIndex))) + 1) % hoboIds.length];
    const wideIds = WIDESCREEN_LAYOUTS.map((l) => l.id);
    const petIds = PET_EDITORIAL_LAYOUTS.map((l) => l.id);
    const ppIds = PET_POSTCARDS_LAYOUTS.map((l) => l.id);
    const pcIds = PET_CLUB_LAYOUTS.map((l) => l.id);
    const wwIds = PET_WILD_LAYOUTS.map((l) => l.id);
    const pcoutIds = PET_COUTURE_LAYOUTS.map((l) => l.id);
    const lsIds = LOVE_STORY_LAYOUTS.map((l) => l.id);
    const losIds = LOVE_SUNDAY_LAYOUTS.map((l) => l.id);
    const lnIds = LOVE_NIGHT_LAYOUTS.map((l) => l.id);
    const lgIds = LOVE_GREEN_LAYOUTS.map((l) => l.id);
    const lcIds = LOVE_COSMOS_LAYOUTS.map((l) => l.id);
    const fwIds = FAMILY_WORLD_LAYOUTS.map((l) => l.id);
    const fbIds = FAMILY_BESTIES_LAYOUTS.map((l) => l.id);
    const fgIds = FAMILY_GRANDMA_LAYOUTS.map((l) => l.id);
    const fhIds = FAMILY_HEIRLOOM_LAYOUTS.map((l) => l.id);
    const fkIds = FAMILY_HOURS_LAYOUTS.map((l) => l.id);
    const llIds = EVERYDAY_LITTLE_LAYOUTS.map((l) => l.id);
    const deIds = EVERYDAY_DEAR_LAYOUTS.map((l) => l.id);
    const emIds = EVERYDAY_MORNING_LAYOUTS.map((l) => l.id);
    const odIds = EVERYDAY_OLDDAYS_LAYOUTS.map((l) => l.id);
    const nextWide =
      wideIds[(Math.max(0, wideIds.indexOf(getWidescreenLayout(cur, activeIndex))) + 1) % wideIds.length];
    const nextPet =
      petIds[(Math.max(0, petIds.indexOf(getPetEditorialLayout(cur, activeIndex))) + 1) % petIds.length];
    const nextPp =
      ppIds[(Math.max(0, ppIds.indexOf(getPetPostcardsLayout(cur, activeIndex))) + 1) % ppIds.length];
    const nextPc =
      pcIds[(Math.max(0, pcIds.indexOf(getPetClubLayout(cur, activeIndex))) + 1) % pcIds.length];
    const nextWw =
      wwIds[(Math.max(0, wwIds.indexOf(getPetWildLayout(cur, activeIndex))) + 1) % wwIds.length];
    const nextPcout =
      pcoutIds[(Math.max(0, pcoutIds.indexOf(getPetCoutureLayout(cur, activeIndex))) + 1) % pcoutIds.length];
    const nextLs =
      lsIds[(Math.max(0, lsIds.indexOf(getLoveStoryLayout(cur, activeIndex))) + 1) % lsIds.length];
    const nextLos =
      losIds[(Math.max(0, losIds.indexOf(getLoveSundayLayout(cur, activeIndex))) + 1) % losIds.length];
    const nextLn =
      lnIds[(Math.max(0, lnIds.indexOf(getLoveNightLayout(cur, activeIndex))) + 1) % lnIds.length];
    const nextLg =
      lgIds[(Math.max(0, lgIds.indexOf(getLoveGreenLayout(cur, activeIndex))) + 1) % lgIds.length];
    const nextLc =
      lcIds[(Math.max(0, lcIds.indexOf(getLoveCosmosLayout(cur, activeIndex))) + 1) % lcIds.length];
    const nextFw =
      fwIds[(Math.max(0, fwIds.indexOf(getFamilyWorldLayout(cur, activeIndex))) + 1) % fwIds.length];
    const nextFb =
      fbIds[(Math.max(0, fbIds.indexOf(getFamilyBestiesLayout(cur, activeIndex))) + 1) % fbIds.length];
    const nextFg =
      fgIds[(Math.max(0, fgIds.indexOf(getFamilyGrandmaLayout(cur, activeIndex))) + 1) % fgIds.length];
    const nextFh =
      fhIds[(Math.max(0, fhIds.indexOf(getFamilyHeirloomLayout(cur, activeIndex))) + 1) % fhIds.length];
    const nextFk =
      fkIds[(Math.max(0, fkIds.indexOf(getFamilyHoursLayout(cur, activeIndex))) + 1) % fkIds.length];
    const nextEverydayLittle =
      llIds[(Math.max(0, llIds.indexOf(getEverydayLittleLayout(cur, activeIndex))) + 1) % llIds.length];
    const nextEverydayDear =
      deIds[(Math.max(0, deIds.indexOf(getEverydayDearLayout(cur, activeIndex))) + 1) % deIds.length];
    const nextEverydayMorning =
      emIds[(Math.max(0, emIds.indexOf(getEverydayMorningLayout(cur, activeIndex))) + 1) % emIds.length];
    const nextEverydayOlddays =
      odIds[(Math.max(0, odIds.indexOf(getEverydayOlddaysLayout(cur, activeIndex))) + 1) % odIds.length];

    // Strict format lock: inherit current template, paper, accent, grain, sunlight, washi, frame, airmail & 35mm settings!
    newPg.paperBg = getPagePaper(cur);
    newPg.date = cur.date;
    newPg.location = cur.location;
    newPg.extras = {
      ...(newPg.extras || {}),
      templateId: tpl,
      editorialLayout: nextEd,
      polaroidLayout: nextPol,
      airmailLayout: nextAir,
      film35mmLayout: nextFilm35,
      gpsMapLayout: nextGps,
      gpsRouteHex: cur.extras?.gpsRouteHex || "#B44B32",
      gpsShowGrid: cur.extras?.gpsShowGrid ?? "true",
      gpsShowCompass: cur.extras?.gpsShowCompass ?? "true",
      gpsShowLegend: cur.extras?.gpsShowLegend ?? "true",
      cafeReceiptLayout: nextCafe,
      cafePalette: cur.extras?.cafePalette || "coffee",
      cafeShowStain: cur.extras?.cafeShowStain ?? "true",
      cafeShowJagged: cur.extras?.cafeShowJagged ?? "true",
      cafeShowWashi: cur.extras?.cafeShowWashi ?? "true",
      swissJpLayout: nextSwiss,
      swissJpPaper: cur.extras?.swissJpPaper || "washi",
      swissShowGrid: cur.extras?.swissShowGrid ?? "false",
      swissShowHanko: cur.extras?.swissShowHanko ?? "true",
      swissShowJp: cur.extras?.swissShowJp ?? "true",
      pantoneLayout: nextPantone,
      pantoneTheme: cur.extras?.pantoneTheme || "dalat",
      pantoneShowEyedropper: cur.extras?.pantoneShowEyedropper ?? "true",
      pantoneShowCropMarks: cur.extras?.pantoneShowCropMarks ?? "true",
      pantoneShowTracing: cur.extras?.pantoneShowTracing ?? "true",
      pantoneShowMaterials: cur.extras?.pantoneShowMaterials ?? "true",
      hoboLayout: nextHobo,
      hoboPaper: cur.extras?.hoboPaper || "cream",
      hoboShowGrid: cur.extras?.hoboShowGrid ?? "true",
      hoboShowWashi: cur.extras?.hoboShowWashi ?? "true",
      hoboShowDoodles: cur.extras?.hoboShowDoodles ?? "true",
      hoboShowStickers: cur.extras?.hoboShowStickers ?? "true",
      wideLayout: nextWide,
      petLayout: nextPet,
      ppLayout: nextPp,
      pcLayout: nextPc,
      lsLayout: nextLs,
      lsPaper: cur.extras?.lsPaper || "cream",
      lsShowDecor: cur.extras?.lsShowDecor ?? "true",
      losLayout: nextLos,
      losPaper: cur.extras?.losPaper || "auto",
      losShowStripes: cur.extras?.losShowStripes ?? "true",
      lnLayout: nextLn,
      lnPaper: cur.extras?.lnPaper || "auto",
      lnShowChrome: cur.extras?.lnShowChrome ?? "true",
      lgLayout: nextLg,
      lgPaper: cur.extras?.lgPaper || "auto",
      lgShowWashi: cur.extras?.lgShowWashi ?? "true",
      lcLayout: nextLc,
      lcPaper: cur.extras?.lcPaper || "auto",
      lcShowStars: cur.extras?.lcShowStars ?? "true",
      fwLayout: nextFw,
      fwPaper: cur.extras?.fwPaper || "auto",
      fwShowStickers: cur.extras?.fwShowStickers ?? "true",
      fbLayout: nextFb,
      fbPaper: cur.extras?.fbPaper || "auto",
      fbShowStickers: cur.extras?.fbShowStickers ?? "true",
      fgLayout: nextFg,
      fgPaper: cur.extras?.fgPaper || "auto",
      fgShowStickers: cur.extras?.fgShowStickers ?? "true",
      fhLayout: nextFh,
      fhPaper: cur.extras?.fhPaper || "auto",
      fhShowBotanicals: cur.extras?.fhShowBotanicals ?? "true",
      fkLayout: nextFk,
      fkPaper: cur.extras?.fkPaper || "auto",
      fkShowRibbon: cur.extras?.fkShowRibbon ?? "true",
      llLayout: nextEverydayLittle,
      llPaper: cur.extras?.llPaper || "auto",
      llShowDetails: cur.extras?.llShowDetails ?? "true",
      deLayout: nextEverydayDear,
      dePaper: cur.extras?.dePaper || "auto",
      deShowEphemera: cur.extras?.deShowEphemera ?? "true",
      emLayout: nextEverydayMorning,
      emPaper: cur.extras?.emPaper || "auto",
      emShowDetails: cur.extras?.emShowDetails ?? "true",
      odLayout: nextEverydayOlddays,
      odPaper: cur.extras?.odPaper || "auto",
      odShowDetails: cur.extras?.odShowDetails ?? "true",
      topicPack: cur.extras?.topicPack || "auto",
      wbFont: cur.extras?.wbFont || "default",
      wbTitleStyle: cur.extras?.wbTitleStyle || "default",
      wbSpacing: cur.extras?.wbSpacing || "default",
      wbPhotoRadius: cur.extras?.wbPhotoRadius || "default",
      wwLayout: nextWw,
      wwPaper: cur.extras?.wwPaper || "ivory",
      wwShowBotanicals: cur.extras?.wwShowBotanicals ?? "true",
      pcoutLayout: nextPcout,
      pcoutPaper: cur.extras?.pcoutPaper || "auto",
      pcoutShowRules: cur.extras?.pcoutShowRules ?? "true",
      wideGrade: cur.extras?.wideGrade || "deep",
      wideShowReticle: cur.extras?.wideShowReticle ?? "true",
      wideShowBrackets: cur.extras?.wideShowBrackets ?? "true",
      wideShowLetterbox: cur.extras?.wideShowLetterbox ?? "false",
      wideShowGrain: cur.extras?.wideShowGrain ?? "true",
      filmStock: getFilmStock(cur, n - 1),
      filmDust: cur.extras?.filmDust || "true",
      filmSafelight:
        nextFilm35 === "darkroom-hang" || nextFilm35 === "developing-trays"
          ? "true"
          : cur.extras?.filmSafelight || "false",
      filmLightLeak: cur.extras?.filmLightLeak || "false",
      airmailBorder: getAirmailBorder(cur),
      waxHex: cur.extras?.waxHex || "#9D3D26",
      accentHex: getPageAccent(cur),
      paperGrain: getPageGrain(cur),
      sunlightMode: getSunlightEnabled(cur) ? "true" : "false",
      washiStyle: getWashiStyle(cur),
      polaroidFrame: getPolaroidFrame(cur),
    };

    const next = [...pages, newPg];
    commitPages(next);
    onSelectPage(newPg.id);
    setOpenPopover(null);
    setExtractedPairs([]);
    showToast(`Đã thêm Trang ${String(n).padStart(2, "0")} · Chuẩn ${getTemplateMeta(tpl).shortName}`);
  };

  const unusedPhotos = useMemo(
    () => getUnusedPhotos(photos, pages),
    [photos, pages]
  );

  const analysisStats = useMemo(() => {
    let person = 0;
    let scenery = 0;
    let portrait = 0;
    let landscape = 0;
    for (const ph of photos) {
      const a = photoAnalysisMap.get(ph.photoId);
      if (!a) continue;
      if (a.subject === "person") person++;
      else if (a.subject === "scenery") scenery++;
      if (a.orientation === "portrait") portrait++;
      else if (a.orientation === "landscape") landscape++;
    }
    const duplicates =
      photoAnalysisMap.size > 0 ? countDuplicateBursts(photos, photoAnalysisMap) : 0;
    const sceneClusters =
      photoAnalysisMap.size > 0 ? countMultiPhotoSceneClusters(photos, photoAnalysisMap) : 0;
    return {
      person,
      scenery,
      portrait,
      landscape,
      duplicates,
      sceneClusters,
      ready: photoAnalysisMap.size > 0,
    };
  }, [photos, photoAnalysisMap]);

  const handleChangeAutoFitMode = (nextMode: AutoPhotoFitMode) => {
    setAutoFitMode(nextMode);
    commitPages(
      pages.map((pg) => ({
        ...pg,
        extras: {
          ...(pg.extras || {}),
          photoFit: nextMode === "contain" ? "contain" : "cover",
          smartCrop: nextMode === "smart-crop" ? "true" : "false",
        },
      }))
    );
  };

  const handleAutoLayout = async (mode: AutoLayoutMode) => {
    if (!activePage || photos.length === 0) {
      showToast("Chuyến đi chưa có ảnh nào để tự dàn trang.");
      return;
    }
    let mapToUse = photoAnalysisMap;
    if (mapToUse.size < photos.length) {
      setAnalyzingPhotos(true);
      try {
        mapToUse = await analyzePhotosBatch(photos);
        setPhotoAnalysisMap(mapToUse);
      } finally {
        setAnalyzingPhotos(false);
      }
    }
    const tpl = getPageTemplate(activePage);
    const result = buildAutoLayoutPages({
      photos,
      existingPages: pages,
      templatePage: activePage,
      templateId: tpl,
      tripTitle,
      mode,
      density: autoDensity,
      fitMode: autoFitMode,
      burstMode,
      photoAnalysis: mapToUse,
      createPage: createDefaultWrapbookPage,
    });
    if (result.placedCount === 0) {
      showToast("Tất cả ảnh trong chuyến đi đều đã được xếp lên trang rồi!");
      setOpenPopover(null);
      return;
    }
    commitPages(result.pages);
    onSelectPage(result.focusPageId);
    setReadingMode((prev) => (prev === "cover" ? "spread" : prev));
    setOpenPopover(null);
    setExtractedPairs([]);
    const dupNote =
      burstMode === "group-poses"
        ? result.skippedDuplicates > 0
          ? ` · gom cùng bối cảnh & lọc ${result.skippedDuplicates} ảnh trùng hệt`
          : " · đã gom ảnh cùng bối cảnh chung trang"
        : result.skippedDuplicates > 0
        ? ` · đã lọc ${result.skippedDuplicates} ảnh trùng góc`
        : "";
    showToast(
      mode === "rebuild"
        ? `Đã dàn ${result.placedCount} ảnh vào ${result.pages.length} trang${dupNote}`
        : `Đã tự xếp ${result.placedCount} ảnh (+${result.addedPageCount} trang)${dupNote}`
    );
  };

  const handleAiWriteStories = async (scope: "current" | "all") => {
    if (!tripId) {
      showToast("Chưa xác định được cuốn sổ để gọi AI viết lời.");
      return;
    }
    if (aiWritingProgress) return;

    const isDefaultTitle = (t: string) =>
      !t || /^(trang|page|khoảnh khắc|khoảnh khắc trang)\s*\d*$/i.test(t.trim());

    let targetPages: Array<{ pg: WrapbookPage; pageNumber: number }> = [];
    if (scope === "current") {
      if (readingMode === "spread") {
        const leftIdx = activeIndex % 2 === 0 ? activeIndex : activeIndex - 1;
        [leftIdx, leftIdx + 1].forEach((idx) => {
          const p = pages[idx];
          if (p && (p.photoIds || []).length > 0) {
            targetPages.push({ pg: p, pageNumber: idx + 1 });
          }
        });
      } else if (activePage && (activePage.photoIds || []).length > 0) {
        targetPages.push({ pg: activePage, pageNumber: activeIndex + 1 });
      }
    } else {
      targetPages = pages
        .map((pg, idx) => ({ pg, pageNumber: idx + 1 }))
        .filter(({ pg }) => {
          if ((pg.photoIds || []).length === 0) return false;
          if (aiOnlyEmpty) {
            const hasCustomTitle = !isDefaultTitle(pg.title || "");
            const hasStory = Boolean(pg.story && pg.story.trim() && !pg.story.startsWith("Bấm trực tiếp"));
            if (hasCustomTitle && hasStory) return false;
          }
          return true;
        });
    }

    if (targetPages.length === 0) {
      showToast(
        scope === "all" && aiOnlyEmpty
          ? "Tất cả các trang có ảnh đều đã có tiêu đề & tâm sự rồi (tắt mục 'Chỉ viết trang trống' để viết lại)."
          : "Trang đang mở chưa có ảnh nào để AI quan sát."
      );
      return;
    }

    setAiKeyMissing(false);
    const BATCH_SIZE = 1;
    let workingPages = [...pages];
    let pushedUndo = false;
    let writtenCount = 0;
    let stoppedEarlyMsg: string | null = null;

    try {
      for (let i = 0; i < targetPages.length; i += BATCH_SIZE) {
        const chunk = targetPages.slice(i, i + BATCH_SIZE);
        const doneEnd = Math.min(targetPages.length, i + chunk.length);
        setAiWritingProgress(
          targetPages.length <= BATCH_SIZE
            ? "AI đang nhìn ảnh & viết lời..."
            : `AI đang nhìn ảnh & viết trang ${i + 1}–${doneEnd}/${targetPages.length} (đã lưu ${writtenCount})...`
        );

        const res = await fetch(`/api/trips/${encodeURIComponent(tripId)}/ai-captions`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            pages: chunk.map(({ pg, pageNumber }) => ({
              pageId: pg.id,
              pageNumber,
              photoIds: pg.photoIds || [],
              existingTitle: pg.title,
            })),
            tone: aiTone,
            prompt: aiCustomPrompt,
            includePhotoCaptions: aiIncludeCaptions,
          }),
        });

        const data = await res.json().catch(() => ({}));
        if (data?.mode === "missing-key") {
          setAiKeyMissing(true);
          showToast("Chưa có GEMINI_API_KEY trong file .env.");
          return;
        }
        if (!res.ok) {
          stoppedEarlyMsg = data?.error || "AI tạm dừng do hết lượt hoặc quá tải.";
          break;
        }

        const list = Array.isArray(data?.results) ? data.results : [];
        const batchMap = new Map<
          string,
          { title: string; story: string; photoCaptions?: Record<string, string> }
        >();
        for (const item of list) {
          if (item?.pageId) {
            batchMap.set(item.pageId, {
              title: item.title || "",
              story: item.story || "",
              photoCaptions: item.photoCaptions,
            });
          }
        }

        if (batchMap.size > 0) {
          // Save incrementally after EVERY batch so written pages are never lost if a later batch hits rate limit
          if (!pushedUndo) {
            historyPastRef.current = [...historyPastRef.current.slice(-29), pages];
            historyFutureRef.current = [];
            setHistoryMeta({ canUndo: true, canRedo: false });
            pushedUndo = true;
          }
          workingPages = workingPages.map((pg) => {
            const hit = batchMap.get(pg.id);
            if (!hit) return pg;
            return {
              ...pg,
              title: hit.title || pg.title,
              story: hit.story || pg.story,
            };
          });
          onChangePages(workingPages);
          writtenCount += batchMap.size;

          if (aiIncludeCaptions) {
            batchMap.forEach((hit) => {
              if (!hit.photoCaptions) return;
              for (const [pid, cap] of Object.entries(hit.photoCaptions)) {
                if (pid && typeof cap === "string" && cap.trim()) {
                  onUpdatePhotoCaption(pid, cap.trim());
                }
              }
            });
          }
        }
      }

      if (writtenCount === 0) {
        showToast(stoppedEarlyMsg || "AI chưa trả về nội dung nào. Bạn thử bấm lại nhé.");
        return;
      }

      setOpenPopover(null);
      if (stoppedEarlyMsg) {
        showToast(
          `Đã lưu ${writtenCount}/${targetPages.length} trang AI vừa viết (${stoppedEarlyMsg}). Đợi chút bấm chạy lại sẽ tự viết tiếp các trang còn trống!`
        );
      } else {
        showToast(
          `AI đã viết & lưu tiêu đề, tâm sự cho ${writtenCount} trang (bấm Cmd+Z để hoàn tác nếu cần)`
        );
      }
    } catch {
      if (writtenCount > 0) {
        showToast(
          `Mất kết nối giữa chừng — đã giữ lại ${writtenCount}/${targetPages.length} trang vừa viết. Bấm chạy lại để viết tiếp nhé!`
        );
      } else {
        showToast("Không kết nối được tới AI viết lời. Bạn kiểm tra mạng và thử lại nhé.");
      }
    } finally {
      setAiWritingProgress(null);
    }
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable);
      if (isTyping) return;

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "z") {
        if (!effectiveCanEdit) return;
        e.preventDefault();
        if (e.shiftKey) {
          handleRedo();
        } else {
          handleUndo();
        }
        return;
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "y") {
        if (!effectiveCanEdit) return;
        e.preventDefault();
        handleRedo();
        return;
      }
      if ((isCleanReader || readingMode === "cover") && readingMode !== "scroll") {
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          goPrev();
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          goNext();
        } else if (e.key === "Escape" && readerPreview) {
          setReaderPreview(false);
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  const handleReorderPages = (fromIdx: number, toIdx: number) => {
    if (fromIdx === toIdx || fromIdx < 0 || toIdx < 0 || fromIdx >= pages.length || toIdx >= pages.length) {
      return;
    }
    const next = [...pages];
    const [moved] = next.splice(fromIdx, 1);
    next.splice(toIdx, 0, moved);
    commitPages(next);
    showToast(`Đã chuyển Trang ${String(fromIdx + 1).padStart(2, "0")} sang vị trí ${String(toIdx + 1).padStart(2, "0")}`);
  };

  const handleDuplicatePage = (index: number) => {
    const src = pages[index];
    if (!src) return;
    const clone: WrapbookPage = {
      ...src,
      id: `wb-dup-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 5)}`,
      photoIds: [...(src.photoIds || [])],
      photoFocals: src.photoFocals ? { ...src.photoFocals } : undefined,
      photoTransforms: src.photoTransforms ? { ...src.photoTransforms } : undefined,
      extras: src.extras ? { ...src.extras } : undefined,
    };
    const next = [...pages];
    next.splice(index + 1, 0, clone);
    commitPages(next);
    onSelectPage(clone.id);
    showToast(`Đã nhân bản Trang ${String(index + 1).padStart(2, "0")}`);
  };

  const handleDeletePageAt = (index: number) => {
    if (pages.length <= 1) {
      showToast("Cuốn sổ cần giữ ít nhất 1 trang.");
      return;
    }
    const next = pages.filter((_, i) => i !== index);
    const nextIdx = Math.max(0, Math.min(index, next.length - 1));
    commitPages(next);
    onSelectPage(next[nextIdx].id);
    showToast(`Đã xóa Trang ${String(index + 1).padStart(2, "0")}`);
  };

  const handleSwapPhotoSlots = (
    pageA: number,
    slotA: number,
    pageB: number,
    slotB: number
  ) => {
    if (pageA === pageB && slotA === slotB) return;
    const pgA = pages[pageA];
    const pgB = pages[pageB];
    if (!pgA || !pgB) return;
    const idA = pgA.photoIds?.[slotA] || "";
    const idB = pgB.photoIds?.[slotB] || "";
    if (!idA && !idB) return;

    const next = pages.map((pg, idx) => {
      if (idx !== pageA && idx !== pageB) return pg;
      const ids = [...(pg.photoIds || [])];
      if (idx === pageA) {
        while (ids.length <= slotA) ids.push("");
        ids[slotA] = idB;
      }
      if (idx === pageB) {
        while (ids.length <= slotB) ids.push("");
        ids[slotB] = idA;
      }
      return { ...pg, photoIds: ids };
    });
    commitPages(next);
    setSwapPick(null);
    showToast("Đã hoán đổi vị trí 2 ảnh");
  };

  const handleUpdatePhotoTransform = (patch: Partial<PhotoTransform> | null) => {
    if (!currentTargetPhotoId) return;
    const { pageIndex } = photoTarget;
    const next = pages.map((pg, idx) => {
      if (idx !== pageIndex) return pg;
      const prevMap = { ...(pg.photoTransforms || {}) };
      if (patch === null) {
        delete prevMap[currentTargetPhotoId];
      } else {
        prevMap[currentTargetPhotoId] = {
          ...(prevMap[currentTargetPhotoId] || {}),
          ...patch,
        };
      }
      return { ...pg, photoTransforms: prevMap };
    });
    commitPages(next);
  };

  // Build scoped CSS rules for per-photo fine Zoom & Pan transforms across all 29 templates
  const photoTransformCss = useMemo(() => {
    const rules: string[] = [];
    for (const pg of pages) {
      if (!pg.photoTransforms) continue;
      for (const [pid, tr] of Object.entries(pg.photoTransforms)) {
        const scale = tr.scale ?? 1;
        const x = tr.x ?? 0;
        const y = tr.y ?? 0;
        if (scale === 1 && x === 0 && y === 0) continue;
        const ph = photoMap.get(pid);
        if (!ph?.imageUrl) continue;
        const safeUrl = ph.imageUrl.replace(/"/g, '\"');
        rules.push(
          `img[src="${safeUrl}"] { transform: translate(${x}%, ${y}%) scale(${scale}) !important; transition: transform 150ms ease-out; }`
        );
      }
    }
    return rules.join("\n");
  }, [pages, photoMap]);

  // Helper to locate (pageIndex, slotIndex) by rendered image src for direct canvas drag-and-swap
  const findSlotByImgSrc = (src: string): { pageIndex: number; slotIndex: number } | null => {
    if (!src) return null;
    for (let pi = 0; pi < pages.length; pi++) {
      const ids = pages[pi].photoIds || [];
      for (let si = 0; si < ids.length; si++) {
        const ph = photoMap.get(ids[si]);
        if (ph && (ph.imageUrl === src || src.endsWith(ph.imageUrl))) {
          return { pageIndex: pi, slotIndex: si };
        }
      }
    }
    return null;
  };

  const handleDeleteActivePage = () => {
    if (pages.length <= 1) {
      showToast("Cuốn sổ cần giữ ít nhất 1 trang.");
      return;
    }
    const next = pages.filter((_, idx) => idx !== activeIndex);
    const nextIdx = Math.max(0, Math.min(activeIndex, next.length - 1));
    commitPages(next);
    onSelectPage(next[nextIdx].id);
    setOpenPopover(null);
    showToast("Đã xóa trang đang chọn.");
  };

  const handleAssignPhoto = (photoId: string) => {
    const { pageIndex, slotIndex } = photoTarget;
    updatePageAt(pageIndex, (pg) => {
      const ids = [...(pg.photoIds || [])];
      while (ids.length <= slotIndex) ids.push("");
      ids[slotIndex] = photoId;
      return { ...pg, photoIds: ids };
    });
    setOpenPopover(null);
    setExtractedPairs([]);
    showToast("Đã cập nhật ảnh vào khung.");
  };

  const handleRemovePhotoFromSlot = () => {
    const { pageIndex, slotIndex } = photoTarget;
    updatePageAt(pageIndex, (pg) => {
      const ids = [...(pg.photoIds || [])];
      if (slotIndex < ids.length) ids[slotIndex] = "";
      return { ...pg, photoIds: ids };
    });
    setOpenPopover(null);
    showToast("Đã gỡ ảnh khỏi khung.");
  };

  const handleSetPhotoFocal = (pos: PhotoFocalPos) => {
    const { pageIndex } = photoTarget;
    const targetPhotoId = currentTargetPhotoId;
    if (!targetPhotoId) return;
    updatePageAt(pageIndex, (pg) => ({
      ...pg,
      photoFocals: {
        ...(pg.photoFocals || {}),
        [targetPhotoId]: pos,
      },
    }));
  };


  const handleExtractPalette = () => {
    const firstPhotoId = (activePage?.photoIds || []).find((id) => id && photoMap.has(id));
    const ph = firstPhotoId ? photoMap.get(firstPhotoId) : null;
    if (!ph?.imageUrl) {
      showToast("Trang này chưa có ảnh để rút bảng màu.");
      return;
    }
    extractPaletteFromUrl(ph.imageUrl, (pairs) => {
      if (!pairs) {
        showToast("Ảnh ngoài miền chưa hỗ trợ rút màu tự động — hãy chọn từ bảng màu bên dưới.");
        return;
      }
      setExtractedPairs(pairs);
      applyColorPair(pairs[0].paper, pairs[0].accent, "Đã rút 3 cặp màu hài hòa từ ảnh!");
    });
  };

  const triggerStageAnim = (anim: "cover-in" | "spread-in" | "flip-next" | "flip-prev") => {
    setStageAnim(anim);
    setStageAnimKey((k) => k + 1);
  };

  const openBookToPage = (targetIdx = 0) => {
    if (pages.length === 0) return;
    const safeIdx = Math.max(0, Math.min(pages.length - 1, targetIdx));
    setOpenPopover(null);
    setExtractedPairs([]);
    if (readingMode === "cover") {
      if (coverExiting) return;
      setCoverExiting(true);
      window.setTimeout(() => {
        onSelectPage(pages[safeIdx].id);
        setReadingMode(lastInnerMode);
        setCoverExiting(false);
        triggerStageAnim("spread-in");
      }, 210);
    } else {
      onSelectPage(pages[safeIdx].id);
      triggerStageAnim(safeIdx >= activeIndex ? "flip-next" : "flip-prev");
    }
  };

  const closeBookToCover = () => {
    setOpenPopover(null);
    setExtractedPairs([]);
    setCoverExiting(false);
    setReadingMode("cover");
    triggerStageAnim("cover-in");
  };

  const canPrev =
    readingMode === "cover"
      ? false
      : readingMode === "scroll"
      ? activeIndex > 0
      : true; // On Page 01 in spread/single, Prev smoothly closes back to Cover
  const canNext =
    readingMode === "cover"
      ? pages.length > 0
      : readingMode === "spread"
      ? Math.floor(activeIndex / 2) * 2 + 2 < pages.length
      : activeIndex < pages.length - 1;

  const goPrev = () => {
    if (readingMode === "cover") return;
    const isAtStart =
      readingMode === "spread" ? Math.floor(activeIndex / 2) === 0 : activeIndex === 0;
    if (isAtStart && readingMode !== "scroll") {
      closeBookToCover();
      return;
    }
    const targetIdx =
      readingMode === "spread"
        ? Math.max(0, Math.floor(activeIndex / 2) * 2 - 2)
        : Math.max(0, activeIndex - 1);
    onSelectPage(pages[targetIdx].id);
    setOpenPopover(null);
    setExtractedPairs([]);
    triggerStageAnim("flip-prev");
  };

  const goNext = () => {
    if (readingMode === "cover") {
      openBookToPage(0);
      return;
    }
    const targetIdx =
      readingMode === "spread"
        ? Math.min(pages.length - 1, Math.floor(activeIndex / 2) * 2 + 2)
        : Math.min(pages.length - 1, activeIndex + 1);
    if (targetIdx === activeIndex) return;
    onSelectPage(pages[targetIdx].id);
    setOpenPopover(null);
    setExtractedPairs([]);
    triggerStageAnim("flip-next");
  };

  const renderGrainAndSunlight = (pg: WrapbookPage, dark: boolean) => {
    const grain = getPageGrain(pg);
    const sun = getSunlightEnabled(pg);
    return (
      <>
        {grain === "cotton" && <div className="wb-grain-overlay wb-grain-cotton" />}
        {grain === "film" && <div className="wb-grain-overlay wb-grain-film" />}
        {grain === "kraft" && <div className="wb-grain-overlay wb-grain-kraft" />}
        {grain === "dots" && <div className="wb-grain-overlay wb-pat-dots" />}
        {grain === "grid" && <div className="wb-grain-overlay wb-pat-grid" />}
        {grain === "lined" && <div className="wb-grain-overlay wb-pat-lined" />}
        {sun && <div className={dark ? "wb-sunlight-dark" : "wb-sunlight-light"} />}
      </>
    );
  };

  /* ========================================================= */
  /* MẪU 01: MINIMALIST EDITORIAL RENDERERS                    */
  /* ========================================================= */
  const renderEditorialMetaStrip = (pg: WrapbookPage, pageIndex: number) => {
    const showGps = pg.extras?.showGps === "true";
    const showWeather = pg.extras?.showWeather === "true";
    const showMusic = pg.extras?.showMusic === "true";
    if (!showGps && !showWeather && !showMusic) return null;

    const parts: React.ReactNode[] = [];
    if (showGps) {
      parts.push(
        <span key="gps" className="inline-flex items-center gap-1.5">
          <Crosshair className="h-3 w-3 shrink-0" style={{ color: "var(--wb-accent)" }} />
          <InlineText
            value={pg.extras?.gpsText || ""}
            placeholder="11.9404° N · 108.4583° E"
            canEdit={canEdit}
            onCommit={(v) => updatePageExtra(pageIndex, "gpsText", v)}
          />
        </span>
      );
    }
    if (showWeather) {
      parts.push(
        <span key="weather" className="inline-flex items-center gap-1.5">
          <CloudSun className="h-3 w-3 shrink-0" style={{ color: "var(--wb-accent)" }} />
          <InlineText
            value={pg.extras?.weatherText || ""}
            placeholder="16°C · SƯƠNG SỚM · 06:30"
            canEdit={canEdit}
            onCommit={(v) => updatePageExtra(pageIndex, "weatherText", v)}
          />
        </span>
      );
    }
    if (showMusic) {
      parts.push(
        <span key="music" className="inline-flex items-center gap-1.5">
          <Disc3 className="h-3 w-3 shrink-0" style={{ color: "var(--wb-accent)" }} />
          <InlineText
            value={pg.extras?.musicText || ""}
            placeholder="Bình Yên — Vũ."
            canEdit={canEdit}
            onCommit={(v) => updatePageExtra(pageIndex, "musicText", v)}
          />
        </span>
      );
    }

    return (
      <div
        className="mt-4 flex flex-wrap items-center gap-x-3.5 gap-y-1.5 border-t pt-3 font-mono-meta text-[9.5px] uppercase tracking-[0.14em] opacity-75"
        style={{ borderColor: "var(--wb-hairline)" }}
      >
        {parts.map((node, i) => (
          <span key={i} className="inline-flex items-center gap-3.5">
            {i > 0 && <span className="opacity-30">·</span>}
            {node}
          </span>
        ))}
      </div>
    );
  };

  const renderPhotoSlot = (
    pg: WrapbookPage,
    pageIndex: number,
    slotIndex: number,
    aspectClass: string,
    showCaption: boolean,
    fallbackCaption?: string
  ) => {
    const pid = pg.photoIds?.[slotIndex];
    const photo = pid ? photoMap.get(pid) : undefined;
    const dark = isHexDark(getPagePaper(pg));
    const filmFrame = pg.extras?.filmFrame === "true";

    const openPicker = (e: React.MouseEvent) => {
      e.stopPropagation();
      if (!canEdit) return;
      onSelectPage(pg.id);
      setPhotoTarget({ pageIndex, slotIndex });
      setOpenPopover("photo");
    };

    if (!photo) {
      return (
        <div className="space-y-2">
          <button
            type="button"
            onClick={openPicker}
            disabled={!canEdit}
            className={`group flex w-full ${aspectClass} flex-col items-center justify-center gap-1.5 border border-dashed transition cursor-pointer ${
              dark
                ? "border-white/15 bg-white/5 text-[#B9ABA3] hover:border-[var(--wb-accent)]"
                : "border-black/15 bg-[#F7F4EF] text-[#6D5D53] hover:border-[var(--wb-accent)]"
            }`}
          >
            <ImagePlus className="h-5 w-5 opacity-60 group-hover:opacity-100" />
            <span className="font-mono-meta text-[10px] uppercase tracking-wider">
              {canEdit ? "Chọn ảnh" : "Chưa có ảnh"}
            </span>
          </button>
        </div>
      );
    }

    const imgBox = (
      <div
        onClick={openPicker}
        className={`group relative w-full ${aspectClass} overflow-hidden bg-black/5 ${
          canEdit ? "cursor-pointer" : ""
        }`}
      >
        <img
          src={photo.imageUrl}
          alt={photo.caption || pg.title}
          crossOrigin="anonymous"
          className={`h-full w-full object-cover ${getPhotoFocalClass(pg, photo.photoId)} transition duration-500 group-hover:scale-[1.02]`}
          loading="lazy"
          decoding="async"
        />
        {canEdit && (
          <div className="no-print pointer-events-none absolute inset-0 flex items-center justify-center bg-black/0 transition group-hover:bg-black/25">
            <span className="rounded-full bg-black/75 px-3 py-1 font-mono-meta text-[10px] uppercase tracking-wider text-white opacity-0 transition group-hover:opacity-100">
              Đổi ảnh
            </span>
          </div>
        )}
      </div>
    );

    const expCode = `EXP ${String(pageIndex + 1).padStart(2, "0")}${String.fromCharCode(
      65 + slotIndex
    )}`;

    return (
      <figure className="space-y-2">
        {filmFrame ? (
          <div className="wb-film-frame">
            {imgBox}
            <div className="wb-film-meta">
              <span>KODAK PORTRA 400 · 35MM</span>
              <span>{expCode}</span>
            </div>
          </div>
        ) : (
          imgBox
        )}
        {showCaption && (
          <InlineText
            as="figcaption"
            value={
              photo.caption &&
              !/^(0[1-9]\s*·\s*(KHOẢNH KHẮC|GÓC NHÌN|DƯ ÂM)|FIG\s*\d+(?:\.[A-Z])?)$/i.test(
                photo.caption.trim()
              )
                ? photo.caption
                : ""
            }
            placeholder={fallbackCaption || `FIG ${String(pageIndex + 1).padStart(2, "0")}`}
            canEdit={canEdit}
            onCommit={(val) => onUpdatePhotoCaption(photo.photoId, val)}
            className="block font-mono-meta text-[10px] uppercase tracking-[0.14em] opacity-65"
          />
        )}
      </figure>
    );
  };

  /* ========================================================= */
  /* MẪU 02: VINTAGE POLAROID COLLAGE RENDERERS                */
  /* ========================================================= */
  const renderPolaroidCard = (
    pg: WrapbookPage,
    pageIndex: number,
    slotIndex: number,
    opts: { aspect?: string; tilt?: string; compact?: boolean } = {}
  ) => {
    const { aspect = "aspect-[4/3]", tilt = "0deg", compact = false } = opts;
    const pid = pg.photoIds?.[slotIndex];
    const photo = pid ? photoMap.get(pid) : undefined;
    const washi = getWashiStyle(pg);
    const frame = getPolaroidFrame(pg);

    const washiOrder: WashiStyleId[] = ["terra", "sage", "cobalt", "butter"];
    const resolvedWashi =
      washi === "none"
        ? ""
        : slotIndex === 0
        ? `wb-washi-base wb-washi-${washi}`
        : `wb-washi-base wb-washi-${
            washiOrder[(Math.max(0, washiOrder.indexOf(washi)) + slotIndex) % washiOrder.length]
          }`;

    const frameWrapCls =
      frame === "film"
        ? "bg-[#171615] text-[#E6B368] p-2.5 pb-6"
        : frame === "instax"
        ? "bg-white text-[#2A2421] p-2 pb-4 rounded-[3px]"
        : frame === "deckle"
        ? "bg-[#FAF5EE] text-[#2A2421] p-2.5 pb-4 wb-deckle-edge"
        : "bg-white text-[#2A2421] p-2.5 pb-4 rounded-[2px]";

    const openPicker = (e: React.MouseEvent) => {
      e.stopPropagation();
      if (!canEdit) return;
      onSelectPage(pg.id);
      setPhotoTarget({ pageIndex, slotIndex });
      setOpenPopover("photo");
    };

    return (
      <figure
        className={`relative ${frameWrapCls} wb-polaroid-shadow transition-transform duration-300 hover:z-30`}
        style={{ transform: `rotate(${tilt})` }}
      >
        {resolvedWashi && <div className={resolvedWashi} />}
        {photo ? (
          <div
            onClick={openPicker}
            className={`group relative w-full ${aspect} overflow-hidden bg-black/5 ${
              canEdit ? "cursor-pointer" : ""
            }`}
          >
            <img
              src={photo.imageUrl}
              alt={photo.caption || pg.title}
              crossOrigin="anonymous"
              className={`h-full w-full object-cover ${getPhotoFocalClass(pg, photo.photoId)} transition duration-500 group-hover:scale-[1.03]`}
              loading="lazy"
              decoding="async"
            />
            {canEdit && (
              <div className="no-print pointer-events-none absolute inset-0 flex items-center justify-center bg-black/0 transition group-hover:bg-black/25">
                <span className="rounded-full bg-black/75 px-2.5 py-0.5 font-mono-meta text-[9.5px] uppercase tracking-wider text-white opacity-0 transition group-hover:opacity-100">
                  Đổi ảnh
                </span>
              </div>
            )}
          </div>
        ) : (
          <button
            type="button"
            onClick={openPicker}
            disabled={!canEdit}
            className={`flex w-full ${aspect} flex-col items-center justify-center gap-1 border border-dashed border-black/15 bg-[#F6F1EC] text-[#6A5851] hover:border-[var(--wb-accent)] hover:text-[var(--wb-accent)] cursor-pointer`}
          >
            <ImagePlus className="h-4 w-4 opacity-60" />
            <span className="font-mono-meta text-[9.5px] uppercase tracking-wider">
              {canEdit ? "Chọn ảnh" : "Chưa có ảnh"}
            </span>
          </button>
        )}

        <InlineText
          as="figcaption"
          value={photo?.caption || ""}
          placeholder={`Khoảnh khắc ${String(slotIndex + 1).padStart(2, "0")}`}
          canEdit={canEdit && Boolean(photo)}
          onCommit={(val) => {
            if (photo) onUpdatePhotoCaption(photo.photoId, val);
          }}
          className={`mt-2.5 block ${
            frame === "film"
              ? "font-mono-meta text-[9px] uppercase tracking-[0.16em] text-[#E6B368]"
              : compact
              ? "font-handwriting text-[16px] leading-snug"
              : "font-handwriting text-[19px] leading-snug"
          }`}
        />
      </figure>
    );
  };

  const pageRenderCtx: WrapbookPageRenderContext = {
    tripTitle,
    authorName,
    totalDistanceKm,
    photos,
    photoMap,
    canEdit,
    cover,
    pages,
    onSelectPage,
    onUpdatePhotoCaption,
    setOpenPopover,
    setPhotoTarget,
    showToast,
    updatePageAt,
    updatePageExtra,
    renderEditorialMetaStrip,
    renderPhotoSlot,
    renderPolaroidCard,
  };

  const renderPageCard = (
    pg: WrapbookPage,
    pageIndex: number,
    mode: "spread" | "single" | "scroll",
    side: "left" | "right" | null
  ) => {
    const isFocused = pageIndex === activeIndex;
    const isSpreadHalf = mode === "spread";
    const tpl = getPageTemplate(pg);
    const paper = getPagePaper(pg);
    const accent = getPageAccent(pg);
    const fontPreset = getPageFontPreset(pg);
    const titleStyle = getPageTitleStyle(pg);
    const spacingPreset = getPageSpacingPreset(pg);
    const photoRadius = getPagePhotoRadius(pg);
    const customStyleCls = [
      fontPreset !== "default" ? `wb-font-${fontPreset}` : "",
      titleStyle !== "default" ? `wb-title-${titleStyle}` : "",
      spacingPreset !== "default" ? `wb-space-${spacingPreset}` : "",
      photoRadius !== "default" ? `wb-radius-${photoRadius}` : "",
    ]
      .filter(Boolean)
      .join(" ");
    const dark = isHexDark(paper);
    const hairline = dark ? "rgba(255,255,255,0.15)" : "rgba(27,28,26,0.14)";

    const roundCls =
      side === "left"
        ? "rounded-t-[10px] lg:rounded-l-[10px] lg:rounded-r-none"
        : side === "right"
        ? "rounded-b-[10px] lg:rounded-r-[10px] lg:rounded-l-none lg:border-l-0"
        : "rounded-[8px]";

    const heightCls = isSpreadHalf ? "h-full min-h-[760px] flex-1" : "min-h-[900px]";

    return (
      <article
        key={pg.id}
        onClick={() => {
          if (pageIndex !== activeIndex) {
            onSelectPage(pg.id);
            setExtractedPairs([]);
          }
        }}
        className={`wb-page-sheet relative overflow-hidden flex flex-col justify-between border transition-shadow duration-150 ${heightCls} ${roundCls} ${customStyleCls} ${
          mode === "single"
            ? "wb-sheet-shadow wb-page-fade"
            : mode === "scroll"
            ? "wb-sheet-shadow"
            : ""
        }`}
        style={
          {
            backgroundColor: paper,
            color: dark ? "#F2EFEA" : "#1B1C1A",
            borderColor:
              (isSpreadHalf || mode === "scroll") && isFocused ? accent : hairline,
            "--wb-accent": accent,
            "--wb-hairline": hairline,
          } as React.CSSProperties
        }
      >
        {renderGrainAndSunlight(pg, dark)}
        {(() => {
          const rendererFn = getCachedRenderer(tpl);
          if (rendererFn) {
            return rendererFn(pg, pageIndex, isSpreadHalf, pageRenderCtx);
          }
          return (
            <div className="relative z-10 flex flex-1 h-full w-full flex-col items-center justify-center gap-2 p-8 opacity-45">
              <Loader2 className="w-5 h-5 animate-spin" />
              <span className="text-[10px] font-mono uppercase tracking-[0.22em]">
                Đang tải bố cục…
              </span>
            </div>
          );
        })()}
        {(tpl.startsWith("pet-") || tpl.startsWith("love-") || tpl.startsWith("family-") || tpl.startsWith("everyday-")) &&
          (pg.extras?.showGps === "true" ||
            pg.extras?.showWeather === "true" ||
            pg.extras?.showMusic === "true") && (
            <div className="relative z-20 px-5 pb-3.5 pt-0.5">
              {renderEditorialMetaStrip(pg, pageIndex)}
            </div>
          )}
        <KeepsakeStickerOverlay
          artifacts={pg.artifacts}
          canEdit={effectiveCanEdit}
          onUpdateArtifact={(artId, updater) =>
            updatePageAt(pageIndex, (prev) => ({
              ...prev,
              artifacts: (prev.artifacts || []).map((a) =>
                a.id === artId ? updater(a) : a
              ),
            }))
          }
          onDeleteArtifact={(artId) =>
            updatePageAt(pageIndex, (prev) => ({
              ...prev,
              artifacts: (prev.artifacts || []).filter((a) => a.id !== artId),
            }))
          }
        />
      </article>
    );
  };

  const renderFullBleedSpread = (pg: WrapbookPage, pageIndex: number) => {
    const numLeft = String(pageIndex + 1).padStart(2, "0");
    const numRight = String(Math.min(pageIndex + 2, pages.length)).padStart(2, "0");
    const pid = pg.photoIds?.[0];
    const photo = pid ? photoMap.get(pid) : undefined;
    const sun = getSunlightEnabled(pg);

    return (
      <article
        key={pg.id}
        onClick={() => onSelectPage(pg.id)}
        className="wb-book-shadow relative overflow-hidden rounded-[10px] min-h-[740px] flex flex-col justify-between bg-[#161514] text-white"
      >
        {photo ? (
          <img
            src={photo.imageUrl}
            alt={pg.title}
            crossOrigin="anonymous"
            onClick={(e) => {
              e.stopPropagation();
              if (!canEdit) return;
              onSelectPage(pg.id);
              setPhotoTarget({ pageIndex, slotIndex: 0 });
              setOpenPopover("photo");
            }}
            className={`absolute inset-0 h-full w-full object-cover ${getPhotoFocalClass(pg, photo.photoId)} cursor-pointer transition duration-700 hover:scale-[1.01]`}
            loading="lazy"
            decoding="async"
          />
        ) : (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              if (!canEdit) return;
              onSelectPage(pg.id);
              setPhotoTarget({ pageIndex, slotIndex: 0 });
              setOpenPopover("photo");
            }}
            className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-white/75 cursor-pointer"
          >
            <ImagePlus className="h-7 w-7" />
            <span className="font-mono-meta text-[11px] uppercase tracking-widest">
              Chọn ảnh
            </span>
          </button>
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/38" />
        {sun && <div className="wb-sunlight-dark" />}
        <div
          className="pointer-events-none hidden lg:block absolute inset-y-0 left-1/2 z-20 w-10 -translate-x-1/2"
          style={{
            background:
              "linear-gradient(to right, transparent, rgba(0,0,0,0.42) 48%, rgba(255,255,255,0.16) 53%, transparent)",
          }}
        />
        <header className="relative z-10 flex items-center justify-between px-9 pt-7 font-mono-meta text-[10px] uppercase tracking-[0.22em] text-white/85">
          <InlineText
            value={pg.extras?.chapter || ""}
            placeholder={`WANDERLOG · CHƯƠNG ${numLeft}`}
            canEdit={canEdit}
            onCommit={(v) => updatePageExtra(pageIndex, "chapter", v)}
          />
          <span>
            TRANG {numLeft} — {numRight} · ẢNH TRÀN GÁY
          </span>
        </header>
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8 items-end px-9 pb-8 pt-24">
          <div className="space-y-2 max-w-md">
            <InlineText
              as="div"
              value={pg.extras?.eyebrow || ""}
              placeholder={pg.location}
              canEdit={canEdit}
              onCommit={(v) => updatePageExtra(pageIndex, "eyebrow", v)}
              className="font-mono-meta text-[10px] uppercase tracking-[0.24em] text-[#F5C6A5]"
            />
            <InlineText
              as="h2"
              value={pg.title}
              placeholder="Tiêu đề toàn cảnh"
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
              className="font-editorial text-[34px] sm:text-[42px] font-semibold italic leading-[1.1]"
            />
          </div>
          <div className="lg:pl-8 space-y-3">
            <InlineText
              as="p"
              value={pg.story}
              placeholder="Viết cảm xúc cho khung hình tràn gáy..."
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
              className="text-[13.5px] leading-relaxed text-white/90"
            />
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/25 pt-3 font-mono-meta text-[9.5px] uppercase tracking-[0.16em] text-white/75">
              <InlineText
                value={pg.extras?.gpsText || pg.location}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "gpsText", v)}
              />
              <InlineText
                value={pg.date}
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, date: v }))}
              />
            </div>
          </div>
        </div>
      </article>
    );
  };

  const pairStart = Math.floor(activeIndex / 2) * 2;
  const leftPg = pages[pairStart];
  const rightPg = pages[pairStart + 1];
  const curPaperForPicker =
    colorScope === "page" ? getPagePaper(activePage) : bookPaperHex;
  const curAccentForPicker =
    colorScope === "page" ? getPageAccent(activePage) : bookAccentHex;
  const activeEdLayout = activePage ? getEditorialLayout(activePage, activeIndex) : "asymmetric";
  const activePolLayout = activePage
    ? getPolaroidLayout(activePage, activeIndex)
    : "collage-hero";
  const activeAirLayout = activePage
    ? getAirmailLayout(activePage, activeIndex)
    : "airmail-postcard";
  const activeFilm35Layout = activePage
    ? getFilm35mmLayout(activePage, activeIndex)
    : "cover-archive";
  const activeFilmStock = getFilmStock(activePage, activeIndex);
  const activeGpsLayout = activePage ? getGpsMapLayout(activePage, activeIndex) : "atlas-overview";
  const activeGpsRouteHex = activePage?.extras?.gpsRouteHex || "#B44B32";
  const activeCafeLayout = activePage ? getCafeReceiptLayout(activePage, activeIndex) : "receipt-hero";
  const activeCafePalette = activePage?.extras?.cafePalette || "coffee";
  const activeSwissLayout = activePage ? getSwissJpLayout(activePage, activeIndex) : "fullbleed-hero";
  const activeSwissPaper = activePage?.extras?.swissJpPaper || "washi";
  const activePantoneLayout = activePage ? getPantoneLayout(activePage, activeIndex) : "pantone-hero";
  const activePantoneTheme = activePage?.extras?.pantoneTheme || "dalat";
  const activeHoboLayout = activePage ? getHobonichiLayout(activePage, activeIndex) : "morning-timeline";
  const activeHoboPaper = activePage?.extras?.hoboPaper || "cream";
  const activeWideLayout = activePage ? getWidescreenLayout(activePage, activeIndex) : "horizon-cinema";
  const activeWideGrade = activePage?.extras?.wideGrade || "deep";
  const activePetLayout = activePage ? getPetEditorialLayout(activePage, activeIndex) : "pet-cover";
  const activePetPaper = activePage?.extras?.petPaper || "ivory";
  const activePetPostcardsLayout = activePage ? getPetPostcardsLayout(activePage, activeIndex) : "pp-cover";
  const activePetPostcardsPaper = activePage?.extras?.ppPaper || "aged";
  const activePetClubLayout = activePage ? getPetClubLayout(activePage, activeIndex) : "pc-cover";
  const activePetClubPaper = activePage?.extras?.pcPaper || "auto";
  const activePetWildLayout = activePage ? getPetWildLayout(activePage, activeIndex) : "ww-cover";
  const activePetWildPaper = activePage?.extras?.wwPaper || "ivory";
  const activePetWildBotanicals = activePage?.extras?.wwShowBotanicals !== "false";
  const activePetCoutureLayout = activePage ? getPetCoutureLayout(activePage, activeIndex) : "cout-cover";
  const activePetCouturePaper = activePage?.extras?.pcoutPaper || "auto";
  const activePetCoutureRules = activePage?.extras?.pcoutShowRules !== "false";
  const activeLoveStoryLayout = activePage ? getLoveStoryLayout(activePage, activeIndex) : "ls-cover";
  const activeLoveStoryPaper = activePage?.extras?.lsPaper || "cream";
  const activeLoveStoryDecor = activePage?.extras?.lsShowDecor !== "false";
  const activeLoveSundayLayout = activePage ? getLoveSundayLayout(activePage, activeIndex) : "los-cover";
  const activeLoveSundayPaper = activePage?.extras?.losPaper || "auto";
  const activeLoveSundayStripes = activePage?.extras?.losShowStripes !== "false";
  const activeLoveNightLayout = activePage ? getLoveNightLayout(activePage, activeIndex) : "ln-cover";
  const activeLoveNightPaper = activePage?.extras?.lnPaper || "auto";
  const activeLoveNightChrome = activePage?.extras?.lnShowChrome !== "false";
  const activeLoveGreenLayout = activePage ? getLoveGreenLayout(activePage, activeIndex) : "lg-cover";
  const activeLoveGreenPaper = activePage?.extras?.lgPaper || "auto";
  const activeLoveGreenWashi = activePage?.extras?.lgShowWashi !== "false";
  const activeLoveCosmosLayout = activePage ? getLoveCosmosLayout(activePage, activeIndex) : "lc-cover";
  const activeLoveCosmosPaper = activePage?.extras?.lcPaper || "auto";
  const activeLoveCosmosStars = activePage?.extras?.lcShowStars !== "false";
  const activeFamilyWorldLayout = activePage ? getFamilyWorldLayout(activePage, activeIndex) : "fw-cover";
  const activeFamilyWorldPaper = activePage?.extras?.fwPaper || "auto";
  const activeFamilyWorldStickers = activePage?.extras?.fwShowStickers !== "false";
  const activeFamilyBestiesLayout = activePage ? getFamilyBestiesLayout(activePage, activeIndex) : "fb-cover";
  const activeFamilyBestiesPaper = activePage?.extras?.fbPaper || "auto";
  const activeFamilyBestiesStickers = activePage?.extras?.fbShowStickers !== "false";
  const activeFamilyGrandmaLayout = activePage ? getFamilyGrandmaLayout(activePage, activeIndex) : "fg-cover";
  const activeFamilyGrandmaPaper = activePage?.extras?.fgPaper || "auto";
  const activeFamilyGrandmaStickers = activePage?.extras?.fgShowStickers !== "false";
  const activeFamilyHeirloomLayout = activePage ? getFamilyHeirloomLayout(activePage, activeIndex) : "fh-cover";
  const activeFamilyHeirloomPaper = activePage?.extras?.fhPaper || "auto";
  const activeFamilyHeirloomBotanicals = activePage?.extras?.fhShowBotanicals !== "false";
  const activeFamilyHoursLayout = activePage ? getFamilyHoursLayout(activePage, activeIndex) : "fk-cover";
  const activeFamilyHoursPaper = activePage?.extras?.fkPaper || "auto";
  const activeFamilyHoursRibbon = activePage?.extras?.fkShowRibbon !== "false";
  const activeEverydayLittleLayout = activePage ? getEverydayLittleLayout(activePage, activeIndex) : "ll-cover";
  const activeEverydayLittlePaper = activePage?.extras?.llPaper || "auto";
  const activeEverydayLittleDetails = activePage?.extras?.llShowDetails !== "false";
  const activeEverydayDearLayout = activePage ? getEverydayDearLayout(activePage, activeIndex) : "de-cover";
  const activeEverydayDearPaper = activePage?.extras?.dePaper || "auto";
  const activeEverydayDearEphemera = activePage?.extras?.deShowEphemera !== "false";
  const activeEverydayMorningLayout = activePage ? getEverydayMorningLayout(activePage, activeIndex) : "em-horizon";
  const activeEverydayMorningPaper = activePage?.extras?.emPaper || "auto";
  const activeEverydayMorningDetails = activePage?.extras?.emShowDetails !== "false";
  const activeEverydayOlddaysLayout = activePage ? getEverydayOlddaysLayout(activePage, activeIndex) : "od-cover";
  const activeEverydayOlddaysPaper = activePage?.extras?.odPaper || "auto";
  const activeEverydayOlddaysDetails = activePage?.extras?.odShowDetails !== "false";
  const activeTopicPack = ((activePage?.extras?.topicPack as WrapbookTopicPackId) || "auto");
  const activeTopicMeta = getTopicPackMeta(activeTopicPack);

  const applyTopicPack = (
    topicId: WrapbookTopicPackId,
    scope: "book" | "page" = templateScope
  ) => {
    const pack = getTopicPackMeta(topicId);
    commitPages(
      pages.map((pg, idx) => {
        if (scope === "page" && idx !== activeIndex) return pg;
        const tpl = getPageTemplate(pg);
        const tplMeta = getTemplateMeta(tpl);
        const nextAccent = topicId === "auto" ? tplMeta.accent : pack.accent || tplMeta.accent;
        return {
          ...pg,
          extras: {
            ...(pg.extras || {}),
            topicPack: topicId,
            accentHex: nextAccent,
          },
        };
      })
    );
  };
  const activeFontPreset = getPageFontPreset(activePage);
  const activeTitleStyle = getPageTitleStyle(activePage);
  const activeSpacingPreset = getPageSpacingPreset(activePage);
  const activePhotoRadius = getPagePhotoRadius(activePage);
  const [typoScope, setTypoScope] = useState<"page" | "book">("page");

  const applyTypographyExtra = (key: string, val: string, label?: string) => {
    if (typoScope === "book") {
      commitPages(
        pages.map((p) => ({
          ...p,
          extras: { ...(p.extras || {}), [key]: val },
        }))
      );
      if (label) showToast(`Đã áp dụng "${label}" cho cả cuốn sổ`);
    } else {
      updatePageExtra(activeIndex, key, val);
      if (label) showToast(`Đã đổi "${label}" cho trang ${activeIndex + 1}`);
    }
  };

  const resetTypographyToDefault = () => {
    const patch = {
      wbFont: "default",
      wbTitleStyle: "default",
      wbSpacing: "default",
      wbPhotoRadius: "default",
    };
    if (typoScope === "book") {
      commitPages(
        pages.map((p) => ({
          ...p,
          extras: { ...(p.extras || {}), ...patch },
        }))
      );
      showToast("Đã khôi phục kiểu chữ mặc định của mẫu cho cả cuốn");
    } else {
      updatePageAt(activeIndex, (p) => ({
        ...p,
        extras: { ...(p.extras || {}), ...patch },
      }));
      showToast(`Đã khôi phục mặc định của mẫu cho trang ${activeIndex + 1}`);
    }
  };
  const activeAirBorder = getAirmailBorder(activePage);
  const activeTemplateMeta = getTemplateMeta(activeTemplate);
  const currentTargetPhotoId =
    pages[photoTarget.pageIndex]?.photoIds?.[photoTarget.slotIndex] || "";
  const grainsList =
    activeTemplate === "airmail"
      ? AIRMAIL_GRAINS
      : activeTemplate === "polaroid"
      ? POLAROID_GRAINS
      : EDITORIAL_GRAINS;

  return (
    <div
      className="min-h-full w-full pb-32 pt-5 px-4 sm:px-6 transition-colors duration-200"
      style={
        {
          backgroundColor: deskBg,
          "--wb-accent": bookAccentHex,
        } as React.CSSProperties
      }
    >
      <style>{`
        .wb-sheet-shadow {
          box-shadow: 0 24px 48px -18px rgba(28, 24, 20, 0.16), 0 4px 12px -4px rgba(28, 24, 20, 0.06);
        }
        .wb-book-shadow {
          box-shadow: 0 28px 64px -20px rgba(28, 24, 20, 0.22), 0 6px 18px -6px rgba(28, 24, 20, 0.08);
        }
        .wb-polaroid-shadow {
          box-shadow: 0 14px 28px -10px rgba(35, 26, 22, 0.24), 0 3px 8px -2px rgba(35, 26, 22, 0.1);
        }
        .wb-editable {
          outline: none;
          border-radius: 2px;
          transition: background-color 140ms ease;
        }
        .wb-editable:hover { background-color: rgba(157, 61, 38, 0.055); }
        .wb-editable:focus {
          background-color: rgba(157, 61, 38, 0.09);
          box-shadow: 0 0 0 2px rgba(157, 61, 38, 0.18);
        }
        @keyframes wbGentleFade { from { opacity: 0.58; } to { opacity: 1; } }
        .wb-page-fade { animation: wbGentleFade 180ms ease-out both; }
        .wb-dropcap::first-letter {
          font-family: var(--font-lora), Georgia, serif;
          font-size: 3.05rem;
          font-weight: 600;
          font-style: italic;
          float: left;
          line-height: 0.82;
          padding-right: 0.55rem;
          padding-top: 0.18rem;
          color: var(--wb-accent);
        }
        .wb-grain-overlay {
          pointer-events: none;
          position: absolute;
          inset: 0;
          z-index: 2;
          border-radius: inherit;
        }
        .wb-pat-dots {
          background-image: radial-gradient(rgba(120, 95, 80, 0.18) 1.2px, transparent 1.2px);
          background-size: 20px 20px;
        }
        .wb-pat-grid {
          background-image:
            linear-gradient(to right, rgba(120, 95, 80, 0.09) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(120, 95, 80, 0.09) 1px, transparent 1px);
          background-size: 22px 22px;
        }
        .wb-grain-cotton {
          opacity: 0.045;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.95' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
        }
        .wb-grain-film {
          opacity: 0.075;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 140 140' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='f'%3E%3CfeTurbulence type='turbulence' baseFrequency='1.35' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23f)'/%3E%3C/svg%3E");
        }
        .wb-grain-kraft {
          opacity: 0.08;
          background-image:
            repeating-linear-gradient(12deg, rgba(110, 82, 54, 0.22) 0px, rgba(110, 82, 54, 0.22) 1px, transparent 1px, transparent 5px),
            url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='k'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23k)'/%3E%3C/svg%3E");
        }
        .wb-sunlight-light {
          pointer-events: none;
          position: absolute;
          inset: 0;
          z-index: 6;
          border-radius: inherit;
          background:
            radial-gradient(ellipse 68% 42% at 88% 12%, rgba(255, 241, 208, 0.34) 0%, rgba(255, 241, 208, 0.08) 48%, transparent 76%),
            linear-gradient(128deg, transparent 0%, rgba(42, 33, 24, 0.05) 20%, transparent 30%, rgba(42, 33, 24, 0.06) 44%, transparent 56%, rgba(42, 33, 24, 0.04) 70%, transparent 84%);
          mix-blend-mode: multiply;
        }
        .wb-sunlight-dark {
          pointer-events: none;
          position: absolute;
          inset: 0;
          z-index: 6;
          border-radius: inherit;
          background: radial-gradient(ellipse 65% 42% at 86% 12%, rgba(255, 224, 172, 0.12) 0%, transparent 72%);
          mix-blend-mode: screen;
        }
        .wb-film-frame {
          background: #161514;
          padding: 10px 10px 26px 10px;
          position: relative;
          box-shadow: 0 10px 24px -12px rgba(0, 0, 0, 0.45);
        }
        .wb-film-meta {
          position: absolute;
          left: 12px; right: 12px; bottom: 6px;
          display: flex; align-items: center; justify-content: space-between;
          font-family: var(--font-jetbrains), ui-monospace, monospace;
          font-size: 8.5px; letter-spacing: 0.18em; text-transform: uppercase;
          color: #E3A857; opacity: 0.85; pointer-events: none;
        }
        .wb-torn-paper {
          clip-path: polygon(
            0% 2%, 7% 0%, 15% 2.5%, 24% 0%, 34% 2%, 44% 0%, 54% 2.5%, 64% 0%, 73% 2%, 83% 0%, 92% 2.5%, 100% 1%,
            99% 97%, 91% 100%, 82% 97.5%, 72% 100%, 62% 98%, 51% 100%, 41% 97.5%, 30% 100%, 20% 98%, 10% 100%, 1% 97.5%
          );
        }
        .wb-deckle-edge {
          clip-path: polygon(
            1% 1%, 8% 0%, 16% 1.5%, 26% 0%, 36% 1.3%, 47% 0%, 58% 1.4%, 69% 0%, 80% 1.3%, 91% 0%, 99% 1.2%,
            100% 12%, 98.8% 26%, 100% 42%, 99% 58%, 100% 74%, 98.9% 88%, 99% 99%,
            90% 100%, 79% 98.8%, 68% 100%, 56% 98.9%, 44% 100%, 32% 98.8%, 20% 100%, 9% 99%, 1% 98.8%,
            0% 85%, 1.1% 68%, 0% 50%, 1.1% 32%, 0% 15%
          );
        }
        .wb-washi-base {
          position: absolute;
          top: -11px; left: 50%;
          transform: translateX(-50%) rotate(-2deg);
          width: 68px; height: 18px;
          z-index: 20; opacity: 0.88;
          box-shadow: 0 2px 5px rgba(35, 26, 22, 0.14);
          clip-path: polygon(2% 0%, 98% 0%, 100% 18%, 97% 50%, 100% 84%, 98% 100%, 2% 100%, 0% 82%, 3% 48%, 0% 16%);
          pointer-events: none;
        }
        .wb-washi-terra {
          background-image: repeating-linear-gradient(-45deg, rgba(182, 79, 54, 0.72) 0 5px, rgba(249, 223, 214, 0.86) 5px 10px);
        }
        .wb-washi-sage {
          background-color: rgba(196, 222, 186, 0.84);
          background-image: linear-gradient(rgba(76, 101, 68, 0.25) 1px, transparent 1px), linear-gradient(90deg, rgba(76, 101, 68, 0.25) 1px, transparent 1px);
          background-size: 7px 7px;
        }
        .wb-washi-butter {
          background-color: rgba(255, 241, 186, 0.88);
          background-image: radial-gradient(rgba(179, 77, 52, 0.42) 1.4px, transparent 1.4px);
          background-size: 8px 8px;
        }
        .wb-washi-cobalt {
          background-image: repeating-linear-gradient(45deg, rgba(50, 88, 156, 0.62) 0 5px, rgba(235, 243, 252, 0.86) 5px 10px);
        }
        .wb-pat-lined {
          background-image: repeating-linear-gradient(transparent, transparent 27px, rgba(53, 91, 159, 0.14) 27px, rgba(53, 91, 159, 0.14) 28px);
        }
        .wb-airmail-classic {
          background-image: repeating-linear-gradient(-45deg, #9D3D26 0 11px, #FAF8F5 11px 19px, #355B9F 19px 30px, #FAF8F5 30px 38px);
        }
        .wb-airmail-med {
          background-image: repeating-linear-gradient(-45deg, #2B5B84 0 11px, #FAF8F5 11px 19px, #D49B38 19px 30px, #FAF8F5 30px 38px);
        }
        .wb-airmail-pine {
          background-image: repeating-linear-gradient(-45deg, #4C6544 0 11px, #FAF8F5 11px 19px, #B5654D 19px 30px, #FAF8F5 30px 38px);
        }
        @media print {
          .no-print { display: none !important; }
          .wb-sheet-shadow, .wb-book-shadow, .wb-polaroid-shadow { box-shadow: none !important; }
        }
        ${photoTransformCss}
      `}</style>

      {/* SLIM CENTERED TOP BOOK BAR (PINNED ON SCROLL) */}
      {!isCleanReader && (
      <div className="no-print sticky top-3 z-[580] mb-6 flex justify-center">
        <div className="inline-flex max-w-full flex-wrap items-center justify-center gap-1.5 rounded-full border border-black/10 bg-white/95 px-2.5 py-1.5 shadow-md backdrop-blur-md">
          {/* Scalable Visual Template Trigger Chip */}
          {canEdit && (
            <>
              <button
                type="button"
                onClick={() =>
                  setOpenPopover(openPopover === "templates" ? null : "templates")
                }
                title="Đổi mẫu sổ (Mẫu 01, 02, 03...)"
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11.5px] font-semibold transition cursor-pointer ${
                  openPopover === "templates"
                    ? "border-[#1B1C1A] bg-[#1B1C1A] text-white"
                    : "border-black/10 bg-[#F6F2EC] text-[#1B1C1A] hover:border-black/25 hover:bg-white"
                }`}
              >
                <span
                  className="h-2.5 w-2.5 rounded-full border border-white/60 shrink-0"
                  style={{ backgroundColor: activeTemplateMeta.accent }}
                />
                <span>{activeTemplateMeta.shortName}</span>
                {activeTopicPack !== "auto" && (
                  <span
                    className="rounded-full px-1.5 py-0.5 text-[9px] font-semibold text-white"
                    style={{ backgroundColor: activeTopicMeta.color }}
                  >
                    {activeTopicMeta.shortName}
                  </span>
                )}
                <ChevronDown
                  className={`h-3.5 w-3.5 opacity-70 transition-transform ${
                    openPopover === "templates" ? "rotate-180" : ""
                  }`}
                />
              </button>
              <span className="mx-0.5 hidden h-4 w-[1px] bg-black/12 sm:inline-block" />
            </>
          )}

          <button
            type="button"
            onClick={goPrev}
            disabled={!canPrev}
            title="Trang trước"
            className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[#1B1C1A] transition hover:bg-[#F3EFE9] disabled:opacity-25 cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div className="flex items-center gap-0.5 px-0.5">
            {(() => {
              const total = pages.length;
              const items: Array<{ type: "page"; idx: number } | { type: "dots"; key: string }> = [];
              if (total <= 7) {
                for (let i = 0; i < total; i++) items.push({ type: "page", idx: i });
              } else {
                const visible = new Set<number>([0, total - 1, activeIndex]);
                if (activeIndex > 0) visible.add(activeIndex - 1);
                if (activeIndex < total - 1) visible.add(activeIndex + 1);
                if (readingMode === "spread") {
                  const partner = activeIndex % 2 === 0 ? activeIndex + 1 : activeIndex - 1;
                  if (partner >= 0 && partner < total) visible.add(partner);
                }
                if (activeIndex <= 2) {
                  visible.add(1);
                  visible.add(2);
                  visible.add(3);
                } else if (activeIndex >= total - 3) {
                  visible.add(total - 2);
                  visible.add(total - 3);
                  visible.add(total - 4);
                }
                const sorted = Array.from(visible).sort((a, b) => a - b);
                sorted.forEach((idx, i) => {
                  if (i > 0 && idx - sorted[i - 1] > 1) {
                    items.push({ type: "dots", key: `dots-${sorted[i - 1]}-${idx}` });
                  }
                  items.push({ type: "page", idx });
                });
              }

              return items.map((item) => {
                if (item.type === "dots") {
                  return (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => {
                        setOpenPopover(null);
                        setStoryboardOpen(true);
                      }}
                      title="Mở tổng quan để chọn nhanh trang bất kỳ"
                      className="inline-flex h-7 w-6 items-center justify-center rounded-full font-mono-meta text-[11px] text-[#94877F] transition hover:bg-[#F3EFE9] hover:text-[#1B1C1A] cursor-pointer"
                    >
                      ···
                    </button>
                  );
                }
                const idx = item.idx;
                const pg = pages[idx];
                const isAct = readingMode !== "cover" && idx === activeIndex;
                const isPartner =
                  readingMode === "spread" &&
                  !isAct &&
                  Math.floor(idx / 2) === Math.floor(activeIndex / 2);
                return (
                  <button
                    key={pg.id}
                    type="button"
                    onClick={() => openBookToPage(idx)}
                    style={isAct ? { backgroundColor: bookAccentHex } : undefined}
                    className={`shrink-0 rounded-full px-2.5 py-1 font-mono-meta text-[11px] transition cursor-pointer ${
                      isAct
                        ? "text-white font-semibold"
                        : isPartner
                        ? "bg-[#FAF0EB] text-[#9D3D26] font-semibold"
                        : "text-[#56423D] hover:bg-[#F3EFE9]"
                    }`}
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </button>
                );
              });
            })()}
          </div>

          {canEdit && (
            <button
              type="button"
              onClick={handleAddPage}
              title={`Thêm trang mới (giữ chuẩn ${activeTemplateMeta.shortName})`}
              className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-dashed border-[#9D3D26]/45 text-[#9D3D26] transition hover:border-[#9D3D26] hover:bg-[#FAF0EB] cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
          )}

          <button
            type="button"
            onClick={goNext}
            disabled={!canNext}
            title="Trang sau"
            className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[#1B1C1A] transition hover:bg-[#F3EFE9] disabled:opacity-25 cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" />
          </button>

          <span className="mx-1 hidden h-4 w-[1px] bg-black/12 sm:inline-block" />

          <div className="inline-flex items-center gap-0.5 text-[11.5px] font-medium">
            {(
              [
                { id: "cover", label: "Bìa sổ", Icon: BookMarked },
                { id: "spread", label: "Mở đôi", Icon: Columns2 },
                { id: "single", label: "Từng trang", Icon: FileText },
                { id: "scroll", label: "Cuộn dọc", Icon: ScrollText },
              ] as const
            ).map(({ id, label, Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => {
                  if (id === "cover") {
                    closeBookToCover();
                  } else if (readingMode === "cover") {
                    if (id === "spread" || id === "single") setLastInnerMode(id);
                    setOpenPopover(null);
                    setCoverExiting(true);
                    window.setTimeout(() => {
                      setReadingMode(id);
                      setCoverExiting(false);
                      triggerStageAnim("spread-in");
                    }, 210);
                  } else {
                    if (id === "spread" || id === "single") setLastInnerMode(id);
                    setReadingMode(id);
                    setOpenPopover(null);
                    triggerStageAnim("spread-in");
                  }
                }}
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 transition cursor-pointer ${
                  readingMode === id
                    ? "bg-[#1B1C1A] text-white font-semibold"
                    : "text-[#56423D] hover:text-[#1B1C1A]"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{label}</span>
              </button>
            ))}
          </div>

          <span className="mx-0.5 hidden h-4 w-[1px] bg-black/12 sm:inline-block" />

          <button
            type="button"
            onClick={() => {
              setOpenPopover(null);
              setStoryboardOpen(true);
            }}
            title="Xem tổng quan toàn bộ trang & kéo đổi thứ tự"
            className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11.5px] font-medium text-[#56423D] transition hover:bg-[#F3EFE9] hover:text-[#1B1C1A] cursor-pointer"
          >
            <LayoutGrid className="h-3.5 w-3.5" style={{ color: bookAccentHex }} />
            <span className="hidden md:inline">Tổng quan</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setOpenPopover(null);
              setReaderPreview(true);
            }}
            title="Chế độ đọc lật trang sạch thanh công cụ"
            className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11.5px] font-medium text-[#56423D] transition hover:bg-[#F3EFE9] hover:text-[#1B1C1A] cursor-pointer"
          >
            <Eye className="h-3.5 w-3.5" style={{ color: bookAccentHex }} />
            <span className="hidden md:inline">Đọc sổ</span>
          </button>
        </div>
      </div>
      )}

      {/* BOOK / MAGAZINE STAGE (with direct drag-and-swap + swipe flip in Reader Mode) */}
      <div
        onDragStart={(e) => {
          if (!effectiveCanEdit) return;
          const img = (e.target as HTMLElement)?.closest("img") as HTMLImageElement | null;
          if (!img?.src) return;
          const loc = findSlotByImgSrc(img.getAttribute("src") || img.src);
          if (loc) {
            setDragSwapSource(loc);
            e.dataTransfer.effectAllowed = "move";
          }
        }}
        onDragOver={(e) => {
          if (!effectiveCanEdit || !dragSwapSource) return;
          const img = (e.target as HTMLElement)?.closest("img") as HTMLImageElement | null;
          if (img) e.preventDefault();
        }}
        onDrop={(e) => {
          if (!effectiveCanEdit || !dragSwapSource) return;
          const img = (e.target as HTMLElement)?.closest("img") as HTMLImageElement | null;
          if (!img) {
            setDragSwapSource(null);
            return;
          }
          e.preventDefault();
          const targetLoc = findSlotByImgSrc(img.getAttribute("src") || img.src);
          if (targetLoc) {
            handleSwapPhotoSlots(
              dragSwapSource.pageIndex,
              dragSwapSource.slotIndex,
              targetLoc.pageIndex,
              targetLoc.slotIndex
            );
          }
          setDragSwapSource(null);
        }}
        onDragEnd={() => setDragSwapSource(null)}
        onTouchStart={(e) => {
          if (!isCleanReader) return;
          touchStartXRef.current = e.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(e) => {
          if (!isCleanReader || touchStartXRef.current === null) return;
          const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
          const dx = endX - touchStartXRef.current;
          touchStartXRef.current = null;
          if (Math.abs(dx) > 48) {
            if (dx < 0) goNext();
            else goPrev();
          }
        }}
      >
      {readingMode === "cover" ? (() => {
        const coverPhoto = cover.coverPhotoId ? photoMap.get(cover.coverPhotoId) || null : null;
        return (
          <div className={`wb-stage-perspective mx-auto flex max-w-[920px] flex-col items-center py-4 transition-all duration-300 ${openPopover === "cover" ? "lg:pr-[380px]" : ""}`}>
            <div
              key={`cover-${stageAnimKey}`}
              className={`w-full flex justify-center ${
                coverExiting
                  ? "wb-anim-cover-out"
                  : stageAnim === "cover-in"
                  ? "wb-anim-cover-in"
                  : ""
              }`}
            >
              <WrapbookCoverRenderer
                cover={cover}
                tripTitle={tripTitle}
                authorName={authorName}
                pageCount={pages.length}
                photoCount={photos.length}
                totalDistanceKm={totalDistanceKm}
                coverPhoto={coverPhoto}
                canEdit={true}
                exportStageRef={exportStageRef}
                onClickCover={() => {
                  if (isCleanReader || !effectiveCanEdit) {
                    openBookToPage(0);
                  } else {
                    setOpenPopover(openPopover === "cover" ? null : "cover");
                  }
                }}
              />
            </div>

            <div className={`no-print mt-6 flex flex-wrap items-center justify-center gap-2.5 transition-opacity duration-200 ${coverExiting ? "opacity-0" : "opacity-100"}`}>
              {effectiveCanEdit && (
                <button
                  type="button"
                  onClick={() => setOpenPopover(openPopover === "cover" ? null : "cover")}
                  className="inline-flex items-center gap-1.5 rounded-full border border-black/15 bg-white px-4 py-2 text-[12px] font-medium text-[#1B1C1A] shadow-xs transition hover:bg-[#FAF8F5] cursor-pointer"
                >
                  <BookMarked className="h-3.5 w-3.5 text-[#9D3D26]" />
                  <span>Tùy chỉnh bìa sổ</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => openBookToPage(0)}
                style={{ backgroundColor: bookAccentHex }}
                className="inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-[12px] font-medium text-white shadow-sm transition hover:opacity-90 cursor-pointer"
              >
                <span>Mở vào Trang 01</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
            {isCleanReader && (
              <p className="no-print mt-2.5 font-mono-meta text-[10px] uppercase tracking-[0.18em] text-[#8A7D74]">
                Bấm vào bìa hoặc nhấn phím → để mở sổ
              </p>
            )}
          </div>
        );
      })() : readingMode === "spread" ? (
        <div
          key={`spread-${stageAnimKey}`}
          ref={exportStageRef}
          className={`wb-print-page mx-auto max-w-[1220px] ${
            stageAnim === "spread-in"
              ? "wb-anim-spread-in"
              : stageAnim === "flip-next"
              ? "wb-anim-flip-next"
              : stageAnim === "flip-prev"
              ? "wb-anim-flip-prev"
              : ""
          }`}
        >
          {leftPg &&
          getPageTemplate(leftPg) === "editorial" &&
          getEditorialLayout(leftPg, pairStart) === "fullbleed" ? (
            renderFullBleedSpread(leftPg, pairStart)
          ) : rightPg &&
            getPageTemplate(rightPg) === "editorial" &&
            getEditorialLayout(rightPg, pairStart + 1) === "fullbleed" ? (
            renderFullBleedSpread(rightPg, pairStart + 1)
          ) : (
            <div className="wb-book-shadow relative grid grid-cols-1 lg:grid-cols-2 items-stretch rounded-[10px]">
              <div
                className="pointer-events-none hidden lg:block absolute inset-y-0 left-1/2 z-30 w-9 -translate-x-1/2"
                style={{
                  background:
                    "linear-gradient(to right, transparent, rgba(27,24,20,0.10) 47%, rgba(255,255,255,0.45) 53%, transparent)",
                }}
              />
              <div className="min-w-0 flex flex-col">
                {leftPg && renderPageCard(leftPg, pairStart, "spread", "left")}
              </div>
              <div className="min-w-0 flex flex-col">
                {rightPg ? (
                  renderPageCard(rightPg, pairStart + 1, "spread", "right")
                ) : (
                  <div
                    className="flex h-full min-h-[760px] flex-1 flex-col items-center justify-center rounded-b-[10px] border p-10 text-center lg:rounded-r-[10px] lg:rounded-l-none lg:border-l-0"
                    style={{
                      backgroundColor: bookPaperHex,
                      borderColor: isHexDark(bookPaperHex)
                        ? "rgba(255,255,255,0.15)"
                        : "rgba(27,28,26,0.14)",
                      color: isHexDark(bookPaperHex) ? "#F2EFEA" : "#1B1C1A",
                    }}
                  >
                    <span className="font-mono-meta text-[10px] uppercase tracking-[0.22em] opacity-50">
                      TRANG {String(pages.length + 1).padStart(2, "0")} · TRANG ĐỐI DIỆN
                    </span>
                    <p className="mt-2.5 max-w-[240px] font-editorial text-[16px] italic opacity-70">
                      Thêm trang phải để hoàn thiện cặp trang mở đôi này.
                    </p>
                    {canEdit && (
                      <button
                        type="button"
                        onClick={handleAddPage}
                        style={{ backgroundColor: bookAccentHex }}
                        className="no-print mt-5 inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[12px] font-medium text-white transition hover:opacity-90 cursor-pointer"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        <span>Thêm Trang {String(pages.length + 1).padStart(2, "0")}</span>
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      ) : readingMode === "scroll" ? (
        <div className="mx-auto max-w-[820px] space-y-8">
          {pages.map((pg, idx) => (
            <div key={pg.id} data-wb-page-id={pg.id} className="wb-print-page">
              {renderPageCard(pg, idx, "scroll", null)}
            </div>
          ))}
          {canEdit && (
            <div className="no-print flex justify-center pt-2">
              <button
                type="button"
                onClick={handleAddPage}
                className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-[#9D3D26]/45 bg-white/90 px-5 py-2.5 text-[12.5px] font-medium text-[#9D3D26] transition hover:border-[#9D3D26] hover:bg-white cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                <span>
                  Thêm Trang {String(pages.length + 1).padStart(2, "0")} (giữ chuẩn{" "}
                  {activeTemplateMeta.shortName})
                </span>
              </button>
            </div>
          )}
        </div>
      ) : (
        <div ref={exportStageRef} className="wb-print-page mx-auto max-w-[820px]">
          {activePage && renderPageCard(activePage, activeIndex, "single", null)}
        </div>
      )}

      </div>

      {/* RIGHT-DOCKED COVER STUDIO PANEL (never blocks the live book cover) */}
      {openPopover === "cover" && (
        <div className="no-print fixed right-4 top-20 bottom-24 z-[630] w-[min(365px,92vw)]">
          <CoverStudioPopover
            cover={cover}
            tripTitle={tripTitle}
            photos={photos}
            accentHex={bookAccentHex}
            swatches={WRAPBOOK_COVER_SWATCHES}
            onChangeCover={onChangeCover}
            onClose={() => setOpenPopover(null)}
          />
        </div>
      )}

      {/* SLEEK BOTTOM FLOATING DOCK + POPOVERS */}
      <div className="no-print fixed bottom-5 left-1/2 z-[620] -translate-x-1/2 max-w-[95vw]">

        {/* Popover: Modular 12-Theme Template Gallery */}
        {openPopover === "templates" && activePage && (
          <TemplateGalleryPopover
            activeTemplateId={activeTemplate}
            bookAccentHex={bookAccentHex}
            templateScope={templateScope}
            onChangeScope={setTemplateScope}
            activeTopicPack={activeTopicPack}
            onSelectTopicPack={applyTopicPack}
            onSelectTemplate={(entry: WrapbookTemplateEntry, scope) => {
              switchBookTemplate(
                entry.baseEngine,
                scope,
                entry.mode === "blueprint"
                  ? { paper: entry.paper, accent: entry.accent, grain: entry.grain }
                  : undefined
              );
            }}
            onClose={() => setOpenPopover(null)}
          />
        )}

        {/* Popover: Layout */}
        {openPopover === "layout" && activePage && (
          <div className="mb-2.5 mx-auto w-[min(480px,92vw)] rounded-2xl border border-black/10 bg-white/98 p-3.5 shadow-xl backdrop-blur-md">
            <div className="mb-2.5 flex items-center justify-between">
              <span
                className="font-mono-meta text-[10px] font-semibold uppercase tracking-[0.18em]"
                style={{ color: bookAccentHex }}
              >
                Bố cục · {activeTemplateMeta.shortName} · Trang{" "}
                {String(activeIndex + 1).padStart(2, "0")}
              </span>
              <button
                type="button"
                onClick={() => setOpenPopover(null)}
                className="rounded-full p-1 text-[#56423D] hover:bg-black/5 cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {activeTemplate === "everyday-olddays" ? (
              <div className="grid max-h-[52vh] grid-cols-2 gap-1.5 overflow-y-auto pr-1">
                {EVERYDAY_OLDDAYS_LAYOUTS.map((l) => {
                  const isAct = activeEverydayOlddaysLayout === l.id;
                  return (
                    <button
                      key={l.id}
                      type="button"
                      onClick={() => updatePageExtra(activeIndex, "odLayout", l.id)}
                      className={`flex flex-col gap-0.5 rounded-xl border p-2.5 text-left transition cursor-pointer ${
                        isAct
                          ? "border-[#2F483E] bg-[#2F483E] text-[#F4EFE6]"
                          : "border-black/10 bg-[#FAF8F5] text-[#1B1C1A] hover:border-black/25"
                      }`}
                    >
                      <span className="text-[11px] font-bold">{l.name}</span>
                      <span
                        className={`text-[9.5px] leading-snug ${
                          isAct ? "text-[#F4EFE6]/80" : "text-[#6D635B]"
                        }`}
                      >
                        {l.desc}
                      </span>
                    </button>
                  );
                })}
              </div>
            ) : activeTemplate === "everyday-morning" ? (
              <div className="grid max-h-[52vh] grid-cols-2 gap-1.5 overflow-y-auto pr-1">
                {EVERYDAY_MORNING_LAYOUTS.map((l) => {
                  const isAct = activeEverydayMorningLayout === l.id;
                  return (
                    <button
                      key={l.id}
                      type="button"
                      onClick={() => updatePageExtra(activeIndex, "emLayout", l.id)}
                      className={`flex flex-col gap-0.5 rounded-xl border p-2.5 text-left transition cursor-pointer ${
                        isAct
                          ? "border-[#1D3549] bg-[#1D3549] text-[#F7F5F0]"
                          : "border-black/10 bg-[#FAF8F5] text-[#1B1C1A] hover:border-black/25"
                      }`}
                    >
                      <span className="text-[11px] font-bold">{l.name}</span>
                      <span
                        className={`text-[9.5px] leading-snug ${
                          isAct ? "text-[#F7F5F0]/80" : "text-[#6D635B]"
                        }`}
                      >
                        {l.desc}
                      </span>
                    </button>
                  );
                })}
              </div>
            ) : activeTemplate === "everyday-dear" ? (
              <div className="grid max-h-[52vh] grid-cols-2 gap-1.5 overflow-y-auto pr-1">
                {EVERYDAY_DEAR_LAYOUTS.map((l) => {
                  const isAct = activeEverydayDearLayout === l.id;
                  return (
                    <button
                      key={l.id}
                      type="button"
                      onClick={() => updatePageExtra(activeIndex, "deLayout", l.id)}
                      className={`flex flex-col gap-0.5 rounded-xl border p-2.5 text-left transition cursor-pointer ${
                        isAct
                          ? "border-[#C77D67] bg-[#C77D67] text-[#F4EBDD]"
                          : "border-black/10 bg-[#FAF8F5] text-[#1B1C1A] hover:border-black/25"
                      }`}
                    >
                      <span className="text-[11px] font-bold">{l.name}</span>
                      <span
                        className={`text-[9.5px] leading-snug ${
                          isAct ? "text-[#F4EBDD]/85" : "text-[#6D635B]"
                        }`}
                      >
                        {l.desc}
                      </span>
                    </button>
                  );
                })}
              </div>
            ) : activeTemplate === "everyday-little" ? (
              <div className="grid max-h-[52vh] grid-cols-2 gap-1.5 overflow-y-auto pr-1">
                {EVERYDAY_LITTLE_LAYOUTS.map((l) => {
                  const isAct = activeEverydayLittleLayout === l.id;
                  return (
                    <button
                      key={l.id}
                      type="button"
                      onClick={() => updatePageExtra(activeIndex, "llLayout", l.id)}
                      className={`flex flex-col gap-0.5 rounded-xl border p-2.5 text-left transition cursor-pointer ${
                        isAct
                          ? "border-[#2855D9] bg-[#2855D9] text-[#FFF9EE]"
                          : "border-black/10 bg-[#FAF8F5] text-[#1B1C1A] hover:border-black/25"
                      }`}
                    >
                      <div className="text-[11px] font-bold leading-tight">{l.name}</div>
                      <div className={`text-[9.5px] leading-snug ${isAct ? "text-[#F6D96B]" : "text-[#6D635B]"}`}>
                        {l.desc}
                      </div>
                    </button>
                  );
                })}
              </div>
            ) : activeTemplate === "family-hours" ? (
              <div className="grid max-h-[52vh] grid-cols-2 gap-1.5 overflow-y-auto pr-1">
                {FAMILY_HOURS_LAYOUTS.map((l) => {
                  const isAct = activeFamilyHoursLayout === l.id;
                  return (
                    <button
                      key={l.id}
                      type="button"
                      onClick={() => updatePageExtra(activeIndex, "fkLayout", l.id)}
                      className={`flex flex-col gap-0.5 rounded-xl border p-2.5 text-left transition cursor-pointer ${
                        isAct
                          ? "border-[#623C49] bg-[#623C49] text-[#FEF9F1]"
                          : "border-black/10 bg-[#FAF8F5] text-[#1B1C1A] hover:border-black/25"
                      }`}
                    >
                      <div className="text-[11px] font-bold leading-tight">{l.name}</div>
                      <div className={`text-[9.5px] leading-snug ${isAct ? "text-[#DFC296]" : "text-[#6D635B]"}`}>
                        {l.desc}
                      </div>
                    </button>
                  );
                })}
              </div>
            ) : activeTemplate === "family-heirloom" ? (
              <div className="grid max-h-[52vh] grid-cols-2 gap-1.5 overflow-y-auto pr-1">
                {FAMILY_HEIRLOOM_LAYOUTS.map((l) => {
                  const isAct = activeFamilyHeirloomLayout === l.id;
                  return (
                    <button
                      key={l.id}
                      type="button"
                      onClick={() => {
                        updatePageExtra(activeIndex, "fhLayout", l.id);
                        setOpenPopover(null);
                      }}
                      className={`rounded-xl border p-2.5 text-left transition cursor-pointer ${
                        isAct
                          ? "border-[#34453D] bg-[#34453D] text-[#F7F4ED]"
                          : "border-black/10 bg-[#FAF8F5] text-[#1B1C1A] hover:border-[#34453D]/50"
                      }`}
                    >
                      <div className="text-[11px] font-bold">{l.name}</div>
                      <div
                        className={`mt-0.5 text-[9.5px] leading-snug ${
                          isAct ? "text-[#D9BD8C]" : "text-[#6D635B]"
                        }`}
                      >
                        {l.desc}
                      </div>
                    </button>
                  );
                })}
              </div>
            ) : activeTemplate === "family-grandma" ? (
              <div className="grid max-h-[52vh] grid-cols-2 gap-1.5 overflow-y-auto pr-1">
                {FAMILY_GRANDMA_LAYOUTS.map((l) => {
                  const isAct = activeFamilyGrandmaLayout === l.id;
                  return (
                    <button
                      key={l.id}
                      type="button"
                      onClick={() => {
                        updatePageExtra(activeIndex, "fgLayout", l.id);
                        setOpenPopover(null);
                      }}
                      className={`rounded-xl border p-2.5 text-left transition cursor-pointer ${
                        isAct
                          ? "border-[#49342B] bg-[#E95B48] text-[#FFF9ED]"
                          : "border-black/10 bg-[#FAF8F5] text-[#1B1C1A] hover:border-[#E95B48]/50"
                      }`}
                    >
                      <div className="text-[11px] font-bold">{l.name}</div>
                      <div
                        className={`mt-0.5 text-[9.5px] leading-snug ${
                          isAct ? "text-[#FFE69A]" : "text-[#6D635B]"
                        }`}
                      >
                        {l.desc}
                      </div>
                    </button>
                  );
                })}
              </div>
            ) : activeTemplate === "family-besties" ? (
              <div className="grid max-h-[52vh] grid-cols-2 gap-1.5 overflow-y-auto pr-1">
                {FAMILY_BESTIES_LAYOUTS.map((l) => {
                  const isAct = activeFamilyBestiesLayout === l.id;
                  return (
                    <button
                      key={l.id}
                      type="button"
                      onClick={() => {
                        updatePageExtra(activeIndex, "fbLayout", l.id);
                        setOpenPopover(null);
                      }}
                      className={`rounded-xl border p-2.5 text-left transition cursor-pointer ${
                        isAct
                          ? "border-[#191919] bg-[#2855D9] text-white"
                          : "border-black/10 bg-[#FAF8F5] text-[#1B1C1A] hover:border-[#2855D9]/50"
                      }`}
                    >
                      <div className="text-[11px] font-bold">{l.name}</div>
                      <div
                        className={`mt-0.5 text-[9.5px] leading-snug ${
                          isAct ? "text-[#FFE44D]" : "text-[#6D635B]"
                        }`}
                      >
                        {l.desc}
                      </div>
                    </button>
                  );
                })}
              </div>
            ) : activeTemplate === "family-world" ? (
              <div className="grid max-h-[52vh] grid-cols-2 gap-1.5 overflow-y-auto pr-1">
                {FAMILY_WORLD_LAYOUTS.map((l) => {
                  const isAct = activeFamilyWorldLayout === l.id;
                  return (
                    <button
                      key={l.id}
                      type="button"
                      onClick={() => {
                        updatePageExtra(activeIndex, "fwLayout", l.id);
                        setOpenPopover(null);
                      }}
                      className={`rounded-xl border p-2.5 text-left transition cursor-pointer ${
                        isAct
                          ? "border-[#FF9E9E] bg-[#343A40] text-[#FFF9EC]"
                          : "border-black/10 bg-[#FAF8F5] text-[#1B1C1A] hover:border-[#FF9E9E]/60"
                      }`}
                    >
                      <div className="text-[11px] font-bold">{l.name}</div>
                      <div
                        className={`mt-0.5 text-[9.5px] leading-snug ${
                          isAct ? "text-[#FFF0C4]/90" : "text-[#6D635B]"
                        }`}
                      >
                        {l.desc}
                      </div>
                    </button>
                  );
                })}
              </div>
            ) : activeTemplate === "love-cosmos" ? (
              <div className="grid max-h-[52vh] grid-cols-2 gap-1.5 overflow-y-auto pr-1">
                {LOVE_COSMOS_LAYOUTS.map((l) => {
                  const isAct = activeLoveCosmosLayout === l.id;
                  return (
                    <button
                      key={l.id}
                      type="button"
                      onClick={() => {
                        updatePageExtra(activeIndex, "lcLayout", l.id);
                        setOpenPopover(null);
                      }}
                      className={`rounded-xl border p-2.5 text-left transition cursor-pointer ${
                        isAct
                          ? "border-[#425AE8] bg-[#111A3A] text-[#FFF9E9]"
                          : "border-black/10 bg-[#FAF8F5] text-[#1B1C1A] hover:border-[#425AE8]/50"
                      }`}
                    >
                      <div className="text-[11px] font-bold">{l.name}</div>
                      <div
                        className={`mt-0.5 text-[9.5px] leading-snug ${
                          isAct ? "text-[#DDE6F5]/85" : "text-[#6D635B]"
                        }`}
                      >
                        {l.desc}
                      </div>
                    </button>
                  );
                })}
              </div>
            ) : activeTemplate === "love-green" ? (
              <div className="grid max-h-[52vh] grid-cols-2 gap-1.5 overflow-y-auto pr-1">
                {LOVE_GREEN_LAYOUTS.map((l) => {
                  const isAct = activeLoveGreenLayout === l.id;
                  return (
                    <button
                      key={l.id}
                      type="button"
                      onClick={() => {
                        updatePageExtra(activeIndex, "lgLayout", l.id);
                        setOpenPopover(null);
                        showToast(`Đã đổi bố cục Into The Green: ${l.name}`);
                      }}
                      className={`rounded-xl border px-2.5 py-2 text-left transition cursor-pointer ${
                        isAct
                          ? "border-[#21664B] bg-[#21664B] text-[#FFFDF3]"
                          : "border-[#8FBF83]/60 bg-[#FFFDF3] text-[#21664B] hover:border-[#21664B]"
                      }`}
                    >
                      <div className="text-[11.5px] font-semibold leading-tight">{l.name}</div>
                      <div className="mt-0.5 text-[10px] opacity-80 leading-snug">{l.desc}</div>
                    </button>
                  );
                })}
              </div>
            ) : activeTemplate === "love-night" ? (
              <div className="grid max-h-[52vh] grid-cols-2 gap-1.5 overflow-y-auto pr-1">
                {LOVE_NIGHT_LAYOUTS.map((l) => {
                  const isAct = activeLoveNightLayout === l.id;
                  return (
                    <button
                      key={l.id}
                      type="button"
                      onClick={() => {
                        updatePageExtra(activeIndex, "lnLayout", l.id);
                        setOpenPopover(null);
                        showToast(`Đã đổi bố cục After Hours: ${l.name}`);
                      }}
                      className={`rounded-xl border px-2.5 py-2 text-left transition cursor-pointer ${
                        isAct
                          ? "border-[#FF416C] bg-[#17152F] text-[#F7F5FF]"
                          : "border-[#8557F6]/45 bg-[#F7F5FF] text-[#17152F] hover:border-[#FF416C]"
                      }`}
                    >
                      <div className="text-[11.5px] font-semibold leading-tight">{l.name}</div>
                      <div className="mt-0.5 text-[10px] opacity-80 leading-snug">{l.desc}</div>
                    </button>
                  );
                })}
              </div>
            ) : activeTemplate === "love-sunday" ? (
              <div className="grid max-h-[52vh] grid-cols-2 gap-1.5 overflow-y-auto pr-1">
                {LOVE_SUNDAY_LAYOUTS.map((l) => {
                  const isAct = activeLoveSundayLayout === l.id;
                  return (
                    <button
                      key={l.id}
                      type="button"
                      onClick={() => {
                        updatePageExtra(activeIndex, "losLayout", l.id);
                        setOpenPopover(null);
                        showToast(`Đã đổi bố cục Love On Sunday: ${l.name}`);
                      }}
                      className={`rounded-xl border px-2.5 py-2 text-left transition cursor-pointer ${
                        isAct
                          ? "border-[#507D78] bg-[#507D78] text-[#F5F0DF]"
                          : "border-[#8EC9D8]/65 bg-[#F5F0DF] text-[#1D3532] hover:border-[#507D78]"
                      }`}
                    >
                      <div className="text-[11.5px] font-semibold leading-tight">{l.name}</div>
                      <div className="mt-0.5 text-[10px] opacity-80 leading-snug">{l.desc}</div>
                    </button>
                  );
                })}
              </div>
            ) : activeTemplate === "love-story" ? (
              <div className="grid max-h-[52vh] grid-cols-2 gap-1.5 overflow-y-auto pr-1">
                {LOVE_STORY_LAYOUTS.map((l) => {
                  const isAct = activeLoveStoryLayout === l.id;
                  return (
                    <button
                      key={l.id}
                      type="button"
                      onClick={() => {
                        updatePageExtra(activeIndex, "lsLayout", l.id);
                        setOpenPopover(null);
                        showToast(`Đã đổi bố cục Our Love Story: ${l.name}`);
                      }}
                      className={`rounded-xl border px-2.5 py-2 text-left transition cursor-pointer ${
                        isAct
                          ? "border-[#803D50] bg-[#803D50] text-[#FFF8F0]"
                          : "border-[#D99AA8]/50 bg-[#FFF8F0] text-[#3D272E] hover:border-[#803D50]"
                      }`}
                    >
                      <div className="text-[11.5px] font-semibold leading-tight">{l.name}</div>
                      <div className="mt-0.5 text-[10px] opacity-80 leading-snug">{l.desc}</div>
                    </button>
                  );
                })}
              </div>
            ) : activeTemplate === "pet-couture" ? (
              <div className="grid max-h-[52vh] grid-cols-2 gap-1.5 overflow-y-auto pr-1">
                {PET_COUTURE_LAYOUTS.map((l) => {
                  const isAct = activePetCoutureLayout === l.id;
                  return (
                    <button
                      key={l.id}
                      type="button"
                      onClick={() => {
                        updatePageExtra(activeIndex, "pcoutLayout", l.id);
                        setOpenPopover(null);
                        showToast(`Đã đổi bố cục Paw Couture: ${l.name}`);
                      }}
                      className={`rounded-xl border px-2.5 py-2 text-left transition cursor-pointer ${
                        isAct
                          ? "border-[#C6A875] bg-[#171717] text-[#F4F0E8]"
                          : "border-[#D8D0C3] bg-[#F4F0E8] text-[#171717] hover:border-[#171717]"
                      }`}
                    >
                      <div className="text-[11.5px] font-semibold leading-tight">{l.name}</div>
                      <div className="mt-0.5 text-[10px] opacity-80 leading-snug">{l.desc}</div>
                    </button>
                  );
                })}
              </div>
            ) : activeTemplate === "pet-wild" ? (
              <div className="grid max-h-[52vh] grid-cols-2 gap-1.5 overflow-y-auto pr-1">
                {PET_WILD_LAYOUTS.map((l) => {
                  const isAct = activePetWildLayout === l.id;
                  return (
                    <button
                      key={l.id}
                      type="button"
                      onClick={() => {
                        updatePageExtra(activeIndex, "wwLayout", l.id);
                        setOpenPopover(null);
                        showToast(`Đã đổi bố cục Wild & Wonder: ${l.name}`);
                      }}
                      className={`rounded-xl border px-2.5 py-2 text-left transition cursor-pointer ${
                        isAct
                          ? "border-[#344C3B] bg-[#344C3B] text-[#F3EFE3]"
                          : "border-[#B8BCA2] bg-[#F3EFE3] text-[#353A32] hover:border-[#344C3B]"
                      }`}
                    >
                      <div className="text-[11.5px] font-semibold leading-tight">{l.name}</div>
                      <div className="mt-0.5 text-[10px] opacity-80 leading-snug">{l.desc}</div>
                    </button>
                  );
                })}
              </div>
            ) : activeTemplate === "pet-club" ? (
              <div className="grid max-h-[52vh] grid-cols-2 gap-1.5 overflow-y-auto pr-1">
                {PET_CLUB_LAYOUTS.map((l) => {
                  const isAct = activePetClubLayout === l.id;
                  return (
                    <button
                      key={l.id}
                      type="button"
                      onClick={() => {
                        updatePageExtra(activeIndex, "pcLayout", l.id);
                        setOpenPopover(null);
                        showToast(`Đã đổi bố cục Pet Club: ${l.name}`);
                      }}
                      className={`rounded-xl border-2 px-2.5 py-2 text-left transition cursor-pointer ${
                        isAct
                          ? "border-[#252525] bg-[#3155D9] text-[#FFF6E8]"
                          : "border-[#252525]/20 bg-[#FFF6E8] text-[#252525] hover:border-[#3155D9]"
                      }`}
                    >
                      <div className="text-[11.5px] font-bold leading-tight">{l.name}</div>
                      <div className="mt-0.5 text-[10px] opacity-80 leading-snug">{l.desc}</div>
                    </button>
                  );
                })}
              </div>
            ) : activeTemplate === "pet-postcards" ? (
              <div className="grid max-h-[52vh] grid-cols-2 gap-1.5 overflow-y-auto pr-1">
                {PET_POSTCARDS_LAYOUTS.map((l) => {
                  const isAct = activePetPostcardsLayout === l.id;
                  return (
                    <button
                      key={l.id}
                      type="button"
                      onClick={() => {
                        updatePageExtra(activeIndex, "ppLayout", l.id);
                        setOpenPopover(null);
                        showToast(`Đã đổi bố cục Paws & Postcards: ${l.name}`);
                      }}
                      className={`rounded-xl border px-2.5 py-2 text-left transition cursor-pointer ${
                        isAct
                          ? "border-[#263B52] bg-[#263B52] text-[#FAF4E8]"
                          : "border-black/10 bg-[#FAF4E8] text-[#263B52] hover:border-[#B95D49]"
                      }`}
                    >
                      <div className="text-[11.5px] font-semibold leading-tight">{l.name}</div>
                      <div className="mt-0.5 text-[10px] opacity-75 leading-snug">{l.desc}</div>
                    </button>
                  );
                })}
              </div>
            ) : activeTemplate === "pet-editorial" ? (
              <div className="grid max-h-[52vh] grid-cols-2 gap-1.5 overflow-y-auto pr-1">
                {PET_EDITORIAL_LAYOUTS.map((l) => {
                  const isAct = activePetLayout === l.id;
                  return (
                    <button
                      key={l.id}
                      type="button"
                      onClick={() => {
                        updatePageExtra(activeIndex, "petLayout", l.id);
                        setOpenPopover(null);
                        showToast(`Đã đổi bố cục Pet Life: ${l.name}`);
                      }}
                      className={`rounded-xl border px-2.5 py-2 text-left transition cursor-pointer ${
                        isAct
                          ? "border-[#292929] bg-[#292929] text-[#F7F5EF]"
                          : "border-black/10 bg-[#F7F5EF] text-[#292929] hover:border-[#A77C5B]"
                      }`}
                    >
                      <div className="text-[11.5px] font-semibold leading-tight">{l.name}</div>
                      <div className="mt-0.5 text-[10px] opacity-75 leading-snug">{l.desc}</div>
                    </button>
                  );
                })}
              </div>
            ) : activeTemplate === "widescreen" ? (
              <div className="grid max-h-[52vh] grid-cols-2 gap-1.5 overflow-y-auto pr-1">
                {WIDESCREEN_LAYOUTS.map((l) => {
                  const isAct = activeWideLayout === l.id;
                  return (
                    <button
                      key={l.id}
                      type="button"
                      onClick={() => {
                        updatePageExtra(activeIndex, "wideLayout", l.id);
                        setOpenPopover(null);
                        showToast(`Đã đổi bố cục Cinematic HUD: ${l.name}`);
                      }}
                      className={`rounded-xl border px-2.5 py-2 text-left transition cursor-pointer ${
                        isAct
                          ? "border-[#101C27] bg-[#101C27] text-[#E5B98A]"
                          : "border-black/10 bg-[#FAF8F5] text-[#1B1C1A] hover:border-black/25"
                      }`}
                    >
                      <div className="text-[11.5px] font-semibold leading-tight">{l.name}</div>
                      <div className="mt-0.5 text-[10px] opacity-75 leading-snug">{l.desc}</div>
                    </button>
                  );
                })}
              </div>
            ) : activeTemplate === "hobonichi" ? (
              <div className="grid max-h-[52vh] grid-cols-2 gap-1.5 overflow-y-auto pr-1">
                {HOBONICHI_LAYOUTS.map((l) => {
                  const isAct = activeHoboLayout === l.id;
                  return (
                    <button
                      key={l.id}
                      type="button"
                      onClick={() => {
                        updatePageExtra(activeIndex, "hoboLayout", l.id);
                        setOpenPopover(null);
                        showToast(`Đã đổi bố cục Hobonichi: ${l.name}`);
                      }}
                      className={`rounded-xl border px-2.5 py-2 text-left transition cursor-pointer ${
                        isAct
                          ? "border-[#C77B72] bg-[#FDF3EE] text-[#A15249]"
                          : "border-black/10 bg-[#FAF8F5] text-[#1B1C1A] hover:border-black/25"
                      }`}
                    >
                      <div className="text-[11.5px] font-semibold leading-tight">{l.name}</div>
                      <div className="mt-0.5 text-[10px] opacity-75 leading-snug">{l.desc}</div>
                    </button>
                  );
                })}
              </div>
            ) : activeTemplate === "pantone" ? (
              <div className="grid max-h-[52vh] grid-cols-2 gap-1.5 overflow-y-auto pr-1">
                {PANTONE_LAYOUTS.map((l) => {
                  const isAct = activePantoneLayout === l.id;
                  return (
                    <button
                      key={l.id}
                      type="button"
                      onClick={() => {
                        updatePageExtra(activeIndex, "pantoneLayout", l.id);
                        setOpenPopover(null);
                        showToast(`Đã đổi bố cục Pantone: ${l.name}`);
                      }}
                      className={`rounded-xl border px-2.5 py-2 text-left transition cursor-pointer ${
                        isAct
                          ? "border-[#9D3D26] bg-[#FDF2EE] text-[#9D3D26]"
                          : "border-black/10 bg-[#FAF8F5] text-[#1B1C1A] hover:border-black/25"
                      }`}
                    >
                      <div className="text-[11.5px] font-semibold leading-tight">{l.name}</div>
                      <div className="mt-0.5 text-[10px] opacity-75 leading-snug">{l.desc}</div>
                    </button>
                  );
                })}
              </div>
            ) : activeTemplate === "swissjp" ? (
              <div className="grid max-h-[52vh] grid-cols-2 gap-1.5 overflow-y-auto pr-1">
                {SWISS_JP_LAYOUTS.map((l) => {
                  const isAct = activeSwissLayout === l.id;
                  return (
                    <button
                      key={l.id}
                      type="button"
                      onClick={() => {
                        updatePageExtra(activeIndex, "swissJpLayout", l.id);
                        setOpenPopover(null);
                        showToast(`Đã đổi bố cục Art Book: ${l.name}`);
                      }}
                      className={`rounded-xl border px-2.5 py-2 text-left transition cursor-pointer ${
                        isAct
                          ? "border-[#1B1C1A] bg-[#F3F1EC] text-[#1B1C1A]"
                          : "border-black/10 bg-[#FAF8F5] text-[#1B1C1A] hover:border-black/25"
                      }`}
                    >
                      <div className="text-[11.5px] font-semibold leading-tight">{l.name}</div>
                      <div className="mt-0.5 text-[10px] opacity-75 leading-snug">{l.desc}</div>
                    </button>
                  );
                })}
              </div>
            ) : activeTemplate === "cafereceipt" ? (
              <div className="grid max-h-[52vh] grid-cols-2 gap-1.5 overflow-y-auto pr-1">
                {CAFE_RECEIPT_LAYOUTS.map((l) => {
                  const isAct = activeCafeLayout === l.id;
                  return (
                    <button
                      key={l.id}
                      type="button"
                      onClick={() => {
                        updatePageExtra(activeIndex, "cafeReceiptLayout", l.id);
                        setOpenPopover(null);
                        showToast(`Đã đổi bố cục quán cà phê: ${l.name}`);
                      }}
                      className={`rounded-xl border px-2.5 py-2 text-left transition cursor-pointer ${
                        isAct
                          ? "border-[#9D3D26] bg-[#FAF1EC] text-[#7D2B17]"
                          : "border-black/10 bg-[#FAF8F5] text-[#1B1C1A] hover:border-black/25"
                      }`}
                    >
                      <div className="text-[11.5px] font-semibold leading-tight">{l.name}</div>
                      <div className="mt-0.5 text-[10px] opacity-75 leading-snug">{l.desc}</div>
                    </button>
                  );
                })}
              </div>
            ) : activeTemplate === "gpsmap" ? (
              <div className="grid max-h-[52vh] grid-cols-2 gap-1.5 overflow-y-auto pr-1">
                {GPSMAP_LAYOUTS.map((l) => {
                  const isAct = activeGpsLayout === l.id;
                  return (
                    <button
                      key={l.id}
                      type="button"
                      onClick={() => {
                        updatePageExtra(activeIndex, "gpsMapLayout", l.id);
                        setOpenPopover(null);
                        showToast(`Đã đổi bố cục bản đồ: ${l.name}`);
                      }}
                      className={`rounded-xl border px-2.5 py-2 text-left transition cursor-pointer ${
                        isAct
                          ? "border-[#4C6544] bg-[#EFF5EC] text-[#2F4728]"
                          : "border-black/10 bg-[#FAF8F5] text-[#1B1C1A] hover:border-black/25"
                      }`}
                    >
                      <div className="text-[11.5px] font-semibold leading-tight">{l.name}</div>
                      <div className="mt-0.5 text-[10px] opacity-75 leading-snug">{l.desc}</div>
                    </button>
                  );
                })}
              </div>
            ) : activeTemplate === "film35mm" ? (
              <div className="grid max-h-[52vh] grid-cols-2 gap-1.5 overflow-y-auto pr-1 sm:grid-cols-3">
                {FILM35MM_LAYOUTS.map((l) => {
                  const isAct = activeFilm35Layout === l.id;
                  return (
                    <button
                      key={l.id}
                      type="button"
                      onClick={() => {
                        updatePageExtra(activeIndex, "film35mmLayout", l.id);
                        if (l.id === "darkroom-hang" || l.id === "developing-trays") {
                          updatePageExtra(activeIndex, "filmSafelight", "true");
                        }
                        setOpenPopover(null);
                        showToast(`Đã đổi bố cục: ${l.name}`);
                      }}
                      className={`rounded-xl border px-2.5 py-2 text-left transition cursor-pointer ${
                        isAct
                          ? "border-[#C4682E] bg-[#FDF6F1] text-[#9A471A]"
                          : "border-black/10 bg-[#FAF8F5] text-[#1B1C1A] hover:border-black/25"
                      }`}
                    >
                      <div className="text-[11.5px] font-semibold leading-tight">{l.name}</div>
                      <div className="mt-0.5 text-[10px] opacity-75 leading-snug">{l.desc}</div>
                    </button>
                  );
                })}
              </div>
            ) : activeTemplate === "airmail" ? (
              <div className="grid grid-cols-2 gap-1.5">
                {AIRMAIL_LAYOUTS.map((l) => {
                  const isAct = activeAirLayout === l.id;
                  return (
                    <button
                      key={l.id}
                      type="button"
                      onClick={() => {
                        updatePageExtra(activeIndex, "airmailLayout", l.id);
                        setOpenPopover(null);
                        showToast(`Đã đổi bố cục: ${l.name}`);
                      }}
                      className={`rounded-xl border px-3 py-2 text-left transition cursor-pointer ${
                        isAct
                          ? "border-[#9D3D26] bg-[#FAF0EB] text-[#9D3D26]"
                          : "border-black/10 bg-[#FAF8F5] text-[#1B1C1A] hover:border-black/25"
                      }`}
                    >
                      <div className="text-[12px] font-semibold">{l.name}</div>
                      <div className="mt-0.5 text-[10.5px] opacity-75">{l.desc}</div>
                    </button>
                  );
                })}
              </div>
            ) : activeTemplate === "polaroid" ? (
              <div className="grid grid-cols-2 gap-1.5">
                {POLAROID_LAYOUTS.map((l) => {
                  const isAct = activePolLayout === l.id;
                  return (
                    <button
                      key={l.id}
                      type="button"
                      onClick={() => {
                        updatePageExtra(activeIndex, "polaroidLayout", l.id);
                        setOpenPopover(null);
                      }}
                      className={`rounded-xl border px-3 py-2 text-left transition cursor-pointer ${
                        isAct
                          ? "border-[#B34D34] bg-[#FDF2EF] text-[#B34D34]"
                          : "border-black/10 bg-[#FAF8F5] text-[#1B1C1A] hover:border-[#B34D34]/50"
                      }`}
                    >
                      <div className="text-[12px] font-semibold">{l.name}</div>
                      <div className="text-[10px] opacity-65">{l.desc}</div>
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
                {EDITORIAL_LAYOUTS.map((l) => {
                  const isAct = activeEdLayout === l.id;
                  return (
                    <button
                      key={l.id}
                      type="button"
                      onClick={() => {
                        updatePageExtra(activeIndex, "editorialLayout", l.id);
                        setOpenPopover(null);
                      }}
                      className={`rounded-xl border px-3 py-2 text-left transition cursor-pointer ${
                        isAct
                          ? "border-[#9D3D26] bg-[#FAF0EB] text-[#9D3D26]"
                          : "border-black/10 bg-[#FAF8F5] text-[#1B1C1A] hover:border-[#9D3D26]/50"
                      }`}
                    >
                      <div className="text-[12px] font-semibold">{l.name}</div>
                      <div className="text-[10px] opacity-65">{l.desc}</div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* Popover: Color Studio + Auto-Palette + Surface Pattern + Sunlight */}
        {openPopover === "typography" && activePage && (
          <div className="no-print mb-2.5 w-[min(92vw,520px)] rounded-2xl border border-black/10 bg-white/95 p-4 shadow-2xl backdrop-blur-xl">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="font-mono-meta text-[10px] uppercase tracking-[0.16em] text-[#8A726C]">
                  Chữ &amp; Kiểu · Tự do tùy biến trên mọi mẫu
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="inline-flex rounded-full border border-black/10 bg-[#F5F1EB] p-0.5 text-[10.5px]">
                  <button
                    type="button"
                    onClick={() => setTypoScope("page")}
                    className={`rounded-full px-2.5 py-0.5 font-medium transition cursor-pointer ${
                      typoScope === "page"
                        ? "bg-white text-[#1B1C1A] shadow-xs"
                        : "text-[#6D5A52]"
                    }`}
                  >
                    Trang {String(activeIndex + 1).padStart(2, "0")}
                  </button>
                  <button
                    type="button"
                    onClick={() => setTypoScope("book")}
                    className={`rounded-full px-2.5 py-0.5 font-medium transition cursor-pointer ${
                      typoScope === "book"
                        ? "bg-white text-[#1B1C1A] shadow-xs"
                        : "text-[#6D5A52]"
                    }`}
                  >
                    Cả cuốn
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => setOpenPopover(null)}
                  className="rounded-full p-1 text-[#56423D] hover:bg-black/5 cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div className="max-h-[58vh] space-y-3.5 overflow-y-auto pr-0.5">
              <div>
                <div className="mb-1.5 font-mono-meta text-[9.5px] uppercase tracking-wider text-[#8A726C]">
                  Bộ Font tiếng Việt (giữ nguyên bố cục 16 mẫu)
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {WRAPBOOK_FONT_PRESETS.map((f) => {
                    const isAct = activeFontPreset === f.id;
                    return (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => applyTypographyExtra("wbFont", f.id, f.name)}
                        className={`rounded-xl border px-3 py-2 text-left transition cursor-pointer ${
                          isAct
                            ? "border-[#1B1C1A] bg-[#1B1C1A] text-white"
                            : "border-black/10 bg-[#FAF8F5] text-[#1B1C1A] hover:border-black/30"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-[11px] font-semibold">{f.name}</span>
                          {isAct && <Check className="h-3 w-3 shrink-0" />}
                        </div>
                        <div
                          className="mt-0.5 truncate text-[15px] leading-snug"
                          style={{ fontFamily: f.previewFont }}
                        >
                          {f.sample}
                        </div>
                        <div className={`mt-0.5 text-[9.5px] leading-tight ${isAct ? "text-white/75" : "text-[#7A6860]"}`}>
                          {f.desc}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <div className="mb-1.5 font-mono-meta text-[9.5px] uppercase tracking-wider text-[#8A726C]">
                    Kiểu tiêu đề
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {WRAPBOOK_TITLE_STYLES.map((st) => {
                      const isAct = activeTitleStyle === st.id;
                      return (
                        <button
                          key={st.id}
                          type="button"
                          onClick={() => applyTypographyExtra("wbTitleStyle", st.id, st.label)}
                          className={`rounded-lg border px-2.5 py-1.5 text-[11px] font-medium transition cursor-pointer ${
                            isAct
                              ? "border-[#1B1C1A] bg-[#1B1C1A] text-white"
                              : "border-black/10 bg-[#FAF8F5] text-[#1B1C1A] hover:border-black/30"
                          }`}
                        >
                          {st.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <div className="mb-1.5 font-mono-meta text-[9.5px] uppercase tracking-wider text-[#8A726C]">
                    Bo góc khung ảnh
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {WRAPBOOK_PHOTO_RADII.map((rd) => {
                      const isAct = activePhotoRadius === rd.id;
                      return (
                        <button
                          key={rd.id}
                          type="button"
                          onClick={() => applyTypographyExtra("wbPhotoRadius", rd.id, rd.label)}
                          className={`rounded-lg border px-2.5 py-1.5 text-[11px] font-medium transition cursor-pointer ${
                            isAct
                              ? "border-[#1B1C1A] bg-[#1B1C1A] text-white"
                              : "border-black/10 bg-[#FAF8F5] text-[#1B1C1A] hover:border-black/30"
                          }`}
                        >
                          {rd.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div>
                <div className="mb-1.5 font-mono-meta text-[9.5px] uppercase tracking-wider text-[#8A726C]">
                  Độ thoáng dòng chữ
                </div>
                <div className="grid grid-cols-3 gap-1.5">
                  {WRAPBOOK_SPACING_PRESETS.map((sp) => {
                    const isAct = activeSpacingPreset === sp.id;
                    return (
                      <button
                        key={sp.id}
                        type="button"
                        onClick={() => applyTypographyExtra("wbSpacing", sp.id, sp.label)}
                        className={`rounded-lg border px-2.5 py-1.5 text-[11px] font-medium transition cursor-pointer ${
                          isAct
                            ? "border-[#1B1C1A] bg-[#1B1C1A] text-white"
                            : "border-black/10 bg-[#FAF8F5] text-[#1B1C1A] hover:border-black/30"
                        }`}
                      >
                        {sp.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-black/10 pt-2.5">
                <span className="text-[10.5px] text-[#7A6860]">
                  Không làm thay đổi bản gốc của 16 mẫu thiết kế.
                </span>
                <button
                  type="button"
                  onClick={resetTypographyToDefault}
                  className="rounded-full border border-black/15 bg-white px-3 py-1 text-[10.5px] font-semibold text-[#1B1C1A] transition hover:bg-[#F3EFE9] cursor-pointer"
                >
                  Khôi phục mặc định
                </button>
              </div>
            </div>
          </div>
        )}

        {openPopover === "paper" && activePage && (
          <div className="mb-2.5 mx-auto w-[min(460px,92vw)] max-h-[70vh] overflow-y-auto rounded-2xl border border-black/10 bg-white/98 p-4 shadow-xl backdrop-blur-md">
            <div className="mb-3 flex items-center justify-between gap-2">
              <span
                className="font-mono-meta text-[10px] font-semibold uppercase tracking-[0.18em]"
                style={{ color: bookAccentHex }}
              >
                Màu sắc & Chất liệu giấy
              </span>
              <div className="flex items-center gap-1.5">
                <div className="inline-flex rounded-full bg-[#F3EFE9] p-0.5 text-[10.5px] font-medium">
                  {(
                    [
                      { id: "book", label: "Cả sổ" },
                      { id: "page", label: "Trang này" },
                    ] as const
                  ).map((sc) => (
                    <button
                      key={sc.id}
                      type="button"
                      onClick={() => setColorScope(sc.id)}
                      className={`rounded-full px-2.5 py-0.5 transition cursor-pointer ${
                        colorScope === sc.id
                          ? "bg-[#1B1C1A] text-white font-semibold"
                          : "text-[#56423D] hover:text-[#1B1C1A]"
                      }`}
                    >
                      {sc.label}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setOpenPopover(null)}
                  className="rounded-full p-1 text-[#56423D] hover:bg-black/5 cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div className="space-y-3.5">
              {activeTemplate === "everyday-olddays" && (
                <div className="space-y-3">
                  <div>
                    <div className="mb-1.5 font-mono-meta text-[9.5px] uppercase tracking-wider text-[#8A726C]">
                      Giấy Hoài Niệm · Somewhere in the Old Days
                    </div>
                    <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
                      {EVERYDAY_OLDDAYS_PAPERS.map((p) => {
                        const isAct = activeEverydayOlddaysPaper === p.id;
                        return (
                          <button
                            key={p.id}
                            type="button"
                            onClick={() => updatePageExtra(activeIndex, "odPaper", p.id)}
                            className={`flex items-center gap-1.5 rounded-xl border px-2 py-1.5 text-left transition cursor-pointer ${
                              isAct
                                ? "border-[#2F483E] bg-[#2F483E] text-[#F4EFE6]"
                                : "border-black/10 bg-[#FAF8F5] text-[#1B1C1A]"
                            }`}
                          >
                            <span
                              className="h-3.5 w-3.5 shrink-0 rounded-full border border-black/15"
                              style={{ backgroundColor: p.bg }}
                            />
                            <span className="truncate text-[10px] font-semibold">{p.name}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  <div className="flex items-center justify-between rounded-xl border border-black/10 bg-[#FAF8F5] px-3 py-2">
                    <div>
                      <div className="text-[11px] font-bold text-[#1B1C1A]">
                        Kỷ vật giấy &amp; Tem ngày phim
                      </div>
                      <div className="text-[9.5px] text-[#6D635B]">
                        Tem 400đ, vé giữ xe, hóa đơn tạp hóa, cassette &amp; dấu lưu trữ
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        updatePageExtra(
                          activeIndex,
                          "odShowDetails",
                          activeEverydayOlddaysDetails ? "false" : "true"
                        )
                      }
                      className={`rounded-full px-2.5 py-1 font-mono-meta text-[9px] uppercase tracking-wider transition cursor-pointer ${
                        activeEverydayOlddaysDetails
                          ? "bg-[#2F483E] text-[#F4EFE6]"
                          : "bg-black/10 text-[#49443D]"
                      }`}
                    >
                      {activeEverydayOlddaysDetails ? "BẬT" : "TẮT"}
                    </button>
                  </div>
                </div>
              )}

              {activeTemplate === "everyday-morning" && (
                <div className="space-y-3">
                  <div>
                    <div className="mb-1.5 font-mono-meta text-[9.5px] uppercase tracking-wider text-[#8A726C]">
                      Giấy Sách Ảnh · The Morning We Almost Forgot
                    </div>
                    <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
                      {EVERYDAY_MORNING_PAPERS.map((p) => {
                        const isAct = activeEverydayMorningPaper === p.id;
                        return (
                          <button
                            key={p.id}
                            type="button"
                            onClick={() => updatePageExtra(activeIndex, "emPaper", p.id)}
                            className={`flex items-center gap-1.5 rounded-xl border px-2 py-1.5 text-left transition cursor-pointer ${
                              isAct
                                ? "border-[#1D3549] bg-[#1D3549] text-[#F7F5F0]"
                                : "border-black/10 bg-[#FAF8F5] text-[#1B1C1A]"
                            }`}
                          >
                            <span
                              className="h-3.5 w-3.5 shrink-0 rounded-full border border-black/15"
                              style={{ backgroundColor: p.bg }}
                            />
                            <span className="truncate text-[10px] font-semibold">{p.name}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  <div className="flex items-center justify-between rounded-xl border border-black/10 bg-[#FAF8F5] px-3 py-2">
                    <div>
                      <div className="text-[11px] font-bold text-[#1B1C1A]">
                        Chi tiết điền dã &amp; Tem phim
                      </div>
                      <div className="text-[9.5px] text-[#6D635B]">
                        Tọa độ, thông số phim 35mm, hóa đơn, kẹp giấy &amp; con dấu
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        updatePageExtra(
                          activeIndex,
                          "emShowDetails",
                          activeEverydayMorningDetails ? "false" : "true"
                        )
                      }
                      className={`rounded-full px-2.5 py-1 font-mono-meta text-[9px] uppercase tracking-wider transition cursor-pointer ${
                        activeEverydayMorningDetails
                          ? "bg-[#1D3549] text-[#F7F5F0]"
                          : "bg-black/10 text-[#49443D]"
                      }`}
                    >
                      {activeEverydayMorningDetails ? "BẬT" : "TẮT"}
                    </button>
                  </div>
                </div>
              )}

              {activeTemplate === "everyday-dear" && (
                <div className="space-y-3">
                  <div>
                    <div className="mb-1.5 font-mono-meta text-[9.5px] uppercase tracking-wider text-[#8A726C]">
                      Giấy Scrapbook · Dear Everyday
                    </div>
                    <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
                      {EVERYDAY_DEAR_PAPERS.map((p) => {
                        const isAct = activeEverydayDearPaper === p.id;
                        return (
                          <button
                            key={p.id}
                            type="button"
                            onClick={() => updatePageExtra(activeIndex, "dePaper", p.id)}
                            className={`flex items-center gap-1.5 rounded-xl border px-2 py-1.5 text-left transition cursor-pointer ${
                              isAct
                                ? "border-[#C77D67] bg-[#C77D67] text-[#F4EBDD]"
                                : "border-black/10 bg-[#FAF8F5] text-[#1B1C1A]"
                            }`}
                          >
                            <span
                              className="h-3.5 w-3.5 shrink-0 rounded-full border border-black/15"
                              style={{ backgroundColor: p.bg }}
                            />
                            <span className="truncate text-[10px] font-semibold">{p.name}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  <div className="flex items-center justify-between rounded-xl border border-black/10 bg-[#FAF8F5] px-3 py-2">
                    <div>
                      <div className="text-[11px] font-bold text-[#1B1C1A]">
                        Băng keo &amp; Phụ kiện
                      </div>
                      <div className="text-[9.5px] text-[#6D635B]">
                        Kẹp giấy, băng keo dán, tem &amp; hóa đơn
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        updatePageExtra(
                          activeIndex,
                          "deShowEphemera",
                          activeEverydayDearEphemera ? "false" : "true"
                        )
                      }
                      className={`rounded-full px-2.5 py-1 font-mono-meta text-[9px] uppercase tracking-wider transition cursor-pointer ${
                        activeEverydayDearEphemera
                          ? "bg-[#C77D67] text-[#F4EBDD]"
                          : "bg-black/10 text-[#49443D]"
                      }`}
                    >
                      {activeEverydayDearEphemera ? "BẬT" : "TẮT"}
                    </button>
                  </div>
                </div>
              )}

              {activeTemplate === "everyday-little" && (
                <div className="space-y-3">
                  <div>
                    <div className="mb-1.5 font-mono-meta text-[9.5px] uppercase tracking-wider text-[#8A726C]">
                      Giấy tạp chí · The Little Life
                    </div>
                    <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
                      {EVERYDAY_LITTLE_PAPERS.map((p) => {
                        const isAct = activeEverydayLittlePaper === p.id;
                        return (
                          <button
                            key={p.id}
                            type="button"
                            onClick={() => updatePageExtra(activeIndex, "llPaper", p.id)}
                            className={`flex items-center gap-1.5 rounded-xl border px-2 py-1.5 text-left transition cursor-pointer ${
                              isAct
                                ? "border-[#2855D9] bg-[#2855D9] text-[#FFF9EE]"
                                : "border-black/10 bg-[#FAF8F5] text-[#1B1C1A]"
                            }`}
                          >
                            <span
                              className="h-3.5 w-3.5 shrink-0 rounded-full border border-black/15"
                              style={{ backgroundColor: p.bg }}
                            />
                            <span className="truncate text-[10.5px] font-medium">{p.name}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  <div className="flex items-center justify-between rounded-xl border border-black/10 bg-[#FAF8F5] px-3 py-2">
                    <div>
                      <div className="text-[11px] font-semibold text-[#1B1C1A]">Chi tiết &amp; Tem tạp chí</div>
                      <div className="text-[9.5px] text-[#6D635B]">
                        Bật/tắt tem đỏ, dải vàng bơ, tuyến đường, đánh số &amp; ghi chú
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        updatePageExtra(
                          activeIndex,
                          "llShowDetails",
                          activeEverydayLittleDetails ? "false" : "true"
                        )
                      }
                      className={`rounded-full px-2.5 py-1 font-mono-meta text-[9px] uppercase tracking-wider transition cursor-pointer ${
                        activeEverydayLittleDetails
                          ? "bg-[#2855D9] text-[#F6D96B]"
                          : "bg-black/10 text-[#2855D9]"
                      }`}
                    >
                      {activeEverydayLittleDetails ? "BẬT" : "TẮT"}
                    </button>
                  </div>
                </div>
              )}

              {activeTemplate === "family-hours" && (
                <div className="space-y-3">
                  <div>
                    <div className="mb-1.5 font-mono-meta text-[9.5px] uppercase tracking-wider text-[#8A726C]">
                      Giấy lưu trữ · The Hours We Keep
                    </div>
                    <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
                      {FAMILY_HOURS_PAPERS.map((p) => {
                        const isAct = activeFamilyHoursPaper === p.id;
                        return (
                          <button
                            key={p.id}
                            type="button"
                            onClick={() => updatePageExtra(activeIndex, "fkPaper", p.id)}
                            className={`flex items-center gap-1.5 rounded-xl border px-2 py-1.5 text-left transition cursor-pointer ${
                              isAct
                                ? "border-[#623C49] bg-[#623C49] text-[#FEF9F1]"
                                : "border-black/10 bg-[#FAF8F5] text-[#1B1C1A]"
                            }`}
                          >
                            <span
                              className="h-3.5 w-3.5 shrink-0 rounded-full border border-black/15"
                              style={{ backgroundColor: p.bg }}
                            />
                            <span className="truncate text-[10.5px] font-medium">{p.name}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  <div className="flex items-center justify-between rounded-xl border border-black/10 bg-[#FAF8F5] px-3 py-2">
                    <div>
                      <div className="text-[11px] font-semibold text-[#1B1C1A]">Ruy-băng &amp; Dấu sáp</div>
                      <div className="text-[9.5px] text-[#6D635B]">
                        Bật/tắt ruy-băng đánh dấu, dấu sáp niêm phong &amp; góc ảnh
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        updatePageExtra(
                          activeIndex,
                          "fkShowRibbon",
                          activeFamilyHoursRibbon ? "false" : "true"
                        )
                      }
                      className={`rounded-full px-2.5 py-1 font-mono-meta text-[9px] uppercase tracking-wider transition cursor-pointer ${
                        activeFamilyHoursRibbon
                          ? "bg-[#623C49] text-[#DFC296]"
                          : "bg-black/10 text-[#623C49]"
                      }`}
                    >
                      {activeFamilyHoursRibbon ? "BẬT" : "TẮT"}
                    </button>
                  </div>
                </div>
              )}

              {activeTemplate === "family-heirloom" && (
                <div className="space-y-3">
                  <div>
                    <div className="mb-1.5 font-mono-meta text-[9.5px] uppercase tracking-wider text-[#8A726C]">
                      Giấy lưu trữ · The Art of Being Together
                    </div>
                    <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
                      {FAMILY_HEIRLOOM_PAPERS.map((p) => {
                        const isAct = activeFamilyHeirloomPaper === p.id;
                        return (
                          <button
                            key={p.id}
                            type="button"
                            onClick={() => updatePageExtra(activeIndex, "fhPaper", p.id)}
                            className={`flex items-center gap-1.5 rounded-xl border px-2 py-1.5 text-left transition cursor-pointer ${
                              isAct
                                ? "border-[#34453D] bg-[#34453D]/10 ring-1 ring-[#34453D]"
                                : "border-black/10 bg-white hover:border-[#34453D]/40"
                            }`}
                          >
                            <span
                              className="h-4 w-4 shrink-0 rounded-full border border-[#34453D]/30"
                              style={{ backgroundColor: p.bg }}
                            />
                            <span className="truncate text-[10.5px] font-semibold text-[#1B1C1A]">
                              {p.name}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  <div className="flex items-center justify-between rounded-xl border border-[#34453D]/25 bg-[#F7F4ED] px-3 py-2">
                    <div>
                      <div className="text-[11px] font-semibold text-[#34453D]">
                        Họa tiết mực thực vật &amp; góc kẹp ảnh
                      </div>
                      <div className="text-[10px] text-[#5E5F5A]">
                        Bật/tắt khung kẻ đôi dập chìm, góc kẹp ảnh và hình vẽ mực
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        updatePageExtra(
                          activeIndex,
                          "fhShowBotanicals",
                          activeFamilyHeirloomBotanicals ? "false" : "true"
                        )
                      }
                      className={`rounded-full px-2.5 py-1 font-mono-meta text-[9px] uppercase tracking-wider transition cursor-pointer ${
                        activeFamilyHeirloomBotanicals
                          ? "bg-[#34453D] text-[#D9BD8C]"
                          : "bg-black/10 text-[#34453D]"
                      }`}
                    >
                      {activeFamilyHeirloomBotanicals ? "ĐANG BẬT" : "ĐÃ TẮT"}
                    </button>
                  </div>
                </div>
              )}

              {activeTemplate === "family-grandma" && (
                <div className="space-y-3">
                  <div>
                    <div className="mb-1.5 font-mono-meta text-[9.5px] uppercase tracking-wider text-[#8A726C]">
                      Tông màu sách tranh · Sunday at Grandma&apos;s
                    </div>
                    <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
                      {FAMILY_GRANDMA_PAPERS.map((p) => {
                        const isAct = activeFamilyGrandmaPaper === p.id;
                        return (
                          <button
                            key={p.id}
                            type="button"
                            onClick={() => updatePageExtra(activeIndex, "fgPaper", p.id)}
                            className={`flex items-center gap-1.5 rounded-xl border px-2 py-1.5 text-left transition cursor-pointer ${
                              isAct
                                ? "border-[#E95B48] bg-[#E95B48]/10 ring-1 ring-[#E95B48]"
                                : "border-black/10 bg-white hover:border-[#E95B48]/40"
                            }`}
                          >
                            <span
                              className="h-4 w-4 shrink-0 rounded-full border border-[#49342B]/30"
                              style={{ backgroundColor: p.bg }}
                            />
                            <span className="truncate text-[10.5px] font-semibold text-[#1B1C1A]">
                              {p.name}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  <div className="flex items-center justify-between rounded-xl border border-[#E95B48]/25 bg-[#FFE69A]/35 px-3 py-2">
                    <div>
                      <div className="text-[11px] font-semibold text-[#49342B]">
                        Sticker, băng keo caro &amp; trang trí
                      </div>
                      <div className="text-[10px] text-[#6D5A4E]">
                        Bật/tắt sticker vẽ tay, băng keo gingham và góc giấy rách
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        updatePageExtra(
                          activeIndex,
                          "fgShowStickers",
                          activeFamilyGrandmaStickers ? "false" : "true"
                        )
                      }
                      className={`rounded-full px-2.5 py-1 font-mono-meta text-[9px] uppercase tracking-wider transition cursor-pointer ${
                        activeFamilyGrandmaStickers
                          ? "bg-[#E95B48] text-[#FFF9ED]"
                          : "bg-black/10 text-[#49342B]"
                      }`}
                    >
                      {activeFamilyGrandmaStickers ? "ĐANG BẬT" : "ĐÃ TẮT"}
                    </button>
                  </div>
                </div>
              )}

              {activeTemplate === "family-besties" && (
                <div className="space-y-3">
                  <div>
                    <div className="mb-1.5 font-mono-meta text-[9.5px] uppercase tracking-wider text-[#8A726C]">
                      Tông màu Pop-Art · Besties Club
                    </div>
                    <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
                      {FAMILY_BESTIES_PAPERS.map((p) => {
                        const isAct = activeFamilyBestiesPaper === p.id;
                        const dark = p.id === "cobalt" || p.id === "auto";
                        return (
                          <button
                            key={p.id}
                            type="button"
                            onClick={() => updatePageExtra(activeIndex, "fbPaper", p.id)}
                            className={`flex items-center gap-1.5 rounded-xl border px-2 py-1.5 text-left transition cursor-pointer ${
                              isAct
                                ? "border-[#2855D9] bg-[#2855D9]/10 ring-1 ring-[#2855D9]"
                                : "border-black/10 bg-white hover:border-[#2855D9]/40"
                            }`}
                          >
                            <span
                              className={`h-4 w-4 shrink-0 rounded-full border ${
                                dark ? "border-white/30" : "border-black/20"
                              }`}
                              style={{ backgroundColor: p.bg }}
                            />
                            <span className="truncate text-[10.5px] font-semibold text-[#1B1C1A]">
                              {p.name}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  <div className="flex items-center justify-between rounded-xl border border-[#2855D9]/25 bg-[#2855D9]/5 px-3 py-2">
                    <div>
                      <div className="text-[11px] font-semibold text-[#191919]">
                        Sticker Pop-Art, hình khối & băng keo
                      </div>
                      <div className="text-[10px] text-[#5B6282]">
                        Bật/tắt sticker tia sét, đĩa CD, kính râm và băng keo dán ảnh
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        updatePageExtra(
                          activeIndex,
                          "fbShowStickers",
                          activeFamilyBestiesStickers ? "false" : "true"
                        )
                      }
                      className={`rounded-full px-2.5 py-1 font-mono-meta text-[9px] uppercase tracking-wider transition cursor-pointer ${
                        activeFamilyBestiesStickers
                          ? "bg-[#2855D9] text-[#FFE44D]"
                          : "bg-black/10 text-[#191919]"
                      }`}
                    >
                      {activeFamilyBestiesStickers ? "ĐANG BẬT" : "ĐÃ TẮT"}
                    </button>
                  </div>
                </div>
              )}

              {activeTemplate === "family-world" && (
                <div className="space-y-3">
                  <div>
                    <div className="mb-1.5 font-mono-meta text-[9.5px] uppercase tracking-wider text-[#8A726C]">
                      Tông giấy pastel · Our Little World
                    </div>
                    <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
                      {FAMILY_WORLD_PAPERS.map((p) => {
                        const isAct = activeFamilyWorldPaper === p.id;
                        return (
                          <button
                            key={p.id}
                            type="button"
                            onClick={() => updatePageExtra(activeIndex, "fwPaper", p.id)}
                            className={`flex items-center gap-1.5 rounded-xl border px-2 py-1.5 text-left transition cursor-pointer ${
                              isAct
                                ? "border-[#FF9E9E] bg-[#FFEDEC] ring-1 ring-[#FF9E9E]"
                                : "border-black/10 bg-white hover:border-[#FF9E9E]/50"
                            }`}
                          >
                            <span
                              className="h-4 w-4 shrink-0 rounded-full border border-black/15"
                              style={{ backgroundColor: p.bg }}
                            />
                            <span className="truncate text-[10.5px] font-semibold text-[#1B1C1A]">
                              {p.name}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  <div className="flex items-center justify-between rounded-xl border border-[#CBC6BA] bg-[#FFF9EC] px-3 py-2">
                    <div>
                      <div className="text-[11px] font-semibold text-[#343A40]">
                        Sticker vẽ tay, băng keo washi & mảng giấy cắt
                      </div>
                      <div className="text-[10px] text-[#595F65]">
                        Bật/tắt hình dán doodle, băng keo sọc và hình nền pastel
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        updatePageExtra(
                          activeIndex,
                          "fwShowStickers",
                          activeFamilyWorldStickers ? "false" : "true"
                        )
                      }
                      className={`rounded-full px-2.5 py-1 font-mono-meta text-[9px] uppercase tracking-wider transition cursor-pointer ${
                        activeFamilyWorldStickers
                          ? "bg-[#343A40] text-[#FFE58A]"
                          : "bg-black/10 text-[#343A40]"
                      }`}
                    >
                      {activeFamilyWorldStickers ? "ĐANG BẬT" : "ĐÃ TẮT"}
                    </button>
                  </div>
                </div>
              )}

              {activeTemplate === "love-cosmos" && (
                <div className="space-y-3">
                  <div>
                    <div className="mb-1.5 font-mono-meta text-[9.5px] uppercase tracking-wider text-[#8A726C]">
                      Tông màu ngân hà · The Universe Picked Us
                    </div>
                    <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-5">
                      {LOVE_COSMOS_PAPERS.map((p) => {
                        const isAct = activeLoveCosmosPaper === p.id;
                        const dark = p.id === "cosmic" || p.id === "auto";
                        return (
                          <button
                            key={p.id}
                            type="button"
                            onClick={() => updatePageExtra(activeIndex, "lcPaper", p.id)}
                            className={`flex items-center gap-1.5 rounded-xl border px-2 py-1.5 text-left transition cursor-pointer ${
                              isAct
                                ? "border-[#425AE8] bg-[#425AE8]/10 ring-1 ring-[#425AE8]"
                                : "border-black/10 bg-white hover:border-[#425AE8]/40"
                            }`}
                          >
                            <span
                              className={`h-4 w-4 shrink-0 rounded-full border ${
                                dark ? "border-white/30" : "border-black/15"
                              }`}
                              style={{ backgroundColor: p.bg }}
                            />
                            <span className="truncate text-[10.5px] font-semibold text-[#1B1C1A]">
                              {p.name}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  <div className="flex items-center justify-between rounded-xl border border-[#425AE8]/20 bg-[#111A3A]/5 px-3 py-2">
                    <div>
                      <div className="text-[11px] font-semibold text-[#111A3A]">
                        Chòm sao, tem bạc & băng keo ánh sao
                      </div>
                      <div className="text-[10px] text-[#5B6282]">
                        Bật/tắt đường nối chòm sao, huy hiệu ép bạc và băng dán góc ảnh
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        updatePageExtra(
                          activeIndex,
                          "lcShowStars",
                          activeLoveCosmosStars ? "false" : "true"
                        )
                      }
                      className={`rounded-full px-2.5 py-1 font-mono-meta text-[9px] uppercase tracking-wider transition cursor-pointer ${
                        activeLoveCosmosStars
                          ? "bg-[#111A3A] text-[#F7E77D]"
                          : "bg-black/10 text-[#111A3A]"
                      }`}
                    >
                      {activeLoveCosmosStars ? "ĐANG BẬT" : "ĐÃ TẮT"}
                    </button>
                  </div>
                </div>
              )}

              {activeTemplate === "love-green" && (
                <div className="space-y-3">
                  <div>
                    <div className="mb-1.5 font-mono-meta text-[9.5px] uppercase tracking-wider text-[#8A726C]">
                      Tông màu rừng nhiệt đới · Into The Green
                    </div>
                    <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-5">
                      {LOVE_GREEN_PAPERS.map((p) => {
                        const isAct = activeLoveGreenPaper === p.id;
                        const dark = p.id === "nightforest";
                        return (
                          <button
                            key={p.id}
                            type="button"
                            onClick={() => updatePageExtra(activeIndex, "lgPaper", p.id)}
                            className={`flex flex-col gap-1 rounded-xl border p-2 text-left transition cursor-pointer ${
                              isAct
                                ? "border-[#21664B] ring-2 ring-[#D7EB79]"
                                : "border-[#8FBF83]/60 hover:border-[#21664B]"
                            }`}
                            style={{ backgroundColor: p.bg }}
                          >
                            <span
                              className="h-3.5 w-3.5 rounded-full border border-[#21664B]/30"
                              style={{
                                backgroundColor:
                                  p.id === "nightforest"
                                    ? "#D7EB79"
                                    : p.id === "mist"
                                    ? "#16866B"
                                    : "#21664B",
                              }}
                            />
                            <div
                              className={`text-[10px] font-semibold leading-tight ${
                                dark ? "text-[#FFFDF3]" : "text-[#21664B]"
                              }`}
                            >
                              {p.name}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  <div className="flex items-center justify-between rounded-xl border border-[#8FBF83]/60 bg-[#FFFDF3] px-3 py-2 text-[#21664B]">
                    <div>
                      <div className="text-[11px] font-semibold">
                        Washi Xanh Sương &amp; Sticker Lá
                      </div>
                      <div className="text-[10px] text-[#16866B]">
                        Bật hoặc tắt dải băng keo washi, sticker trái tim lá và la bàn
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        updatePageExtra(
                          activeIndex,
                          "lgShowWashi",
                          activeLoveGreenWashi ? "false" : "true"
                        )
                      }
                      className={`rounded-full px-2.5 py-1 font-mono-meta text-[9px] uppercase tracking-wider transition cursor-pointer ${
                        activeLoveGreenWashi
                          ? "bg-[#21664B] text-[#FFFDF3]"
                          : "bg-black/10 text-[#21664B]"
                      }`}
                    >
                      {activeLoveGreenWashi ? "ĐANG BẬT" : "ĐÃ TẮT"}
                    </button>
                  </div>
                </div>
              )}
              {activeTemplate === "love-night" && (
                <div className="space-y-3">
                  <div>
                    <div className="mb-1.5 font-mono-meta text-[9.5px] uppercase tracking-wider text-[#8A726C]">
                      Tông màu đêm thành phố · After Hours
                    </div>
                    <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-5">
                      {LOVE_NIGHT_PAPERS.map((p) => {
                        const isAct = activeLoveNightPaper === p.id;
                        const dark = p.id !== "softwhite";
                        return (
                          <button
                            key={p.id}
                            type="button"
                            onClick={() => updatePageExtra(activeIndex, "lnPaper", p.id)}
                            className={`flex flex-col gap-1 rounded-xl border p-2 text-left transition cursor-pointer ${
                              isAct
                                ? "border-[#FF416C] ring-2 ring-[#A9E5FF]/70"
                                : "border-[#8557F6]/45 hover:border-[#FF416C]"
                            }`}
                            style={{ backgroundColor: p.bg }}
                          >
                            <span
                              className="h-3.5 w-3.5 rounded-full border border-white/40"
                              style={{
                                backgroundColor:
                                  p.id === "cherry"
                                    ? "#17152F"
                                    : p.id === "violet"
                                    ? "#A9E5FF"
                                    : "#FF416C",
                              }}
                            />
                            <div
                              className={`text-[10px] font-semibold leading-tight ${
                                dark ? "text-[#F7F5FF]" : "text-[#17152F]"
                              }`}
                            >
                              {p.name}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  <div className="flex items-center justify-between rounded-xl border border-[#8557F6]/45 bg-[#17152F] px-3 py-2 text-[#F7F5FF]">
                    <div>
                      <div className="text-[11px] font-semibold">
                        Tem Chrome &amp; Băng Keo Xanh Băng
                      </div>
                      <div className="text-[10px] text-[#D8D9E5]">
                        Bật hoặc tắt sticker sao chrome, tim pixel 8-bit và dải băng keo
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        updatePageExtra(
                          activeIndex,
                          "lnShowChrome",
                          activeLoveNightChrome ? "false" : "true"
                        )
                      }
                      className={`rounded-full px-2.5 py-1 font-mono-meta text-[9px] uppercase tracking-wider transition cursor-pointer ${
                        activeLoveNightChrome
                          ? "bg-[#FF416C] text-[#F7F5FF]"
                          : "bg-white/15 text-[#D8D9E5]"
                      }`}
                    >
                      {activeLoveNightChrome ? "ĐANG BẬT" : "ĐÃ TẮT"}
                    </button>
                  </div>
                </div>
              )}
              {activeTemplate === "love-sunday" && (
                <div className="space-y-3">
                  <div>
                    <div className="mb-1.5 font-mono-meta text-[9.5px] uppercase tracking-wider text-[#8A726C]">
                      Tông giấy Địa Trung Hải · Love On Sunday
                    </div>
                    <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-5">
                      {LOVE_SUNDAY_PAPERS.map((p) => {
                        const isAct = activeLoveSundayPaper === p.id;
                        return (
                          <button
                            key={p.id}
                            type="button"
                            onClick={() => updatePageExtra(activeIndex, "losPaper", p.id)}
                            className={`flex flex-col gap-1 rounded-xl border p-2 text-left transition cursor-pointer ${
                              isAct
                                ? "border-[#507D78] ring-2 ring-[#8EC9D8]/60"
                                : "border-[#8EC9D8]/55 hover:border-[#507D78]"
                            }`}
                            style={{ backgroundColor: p.bg }}
                          >
                            <span
                              className="h-3.5 w-3.5 rounded-full border border-[#1D3532]/25"
                              style={{ backgroundColor: p.id === "lemon" ? "#F5D65E" : p.id === "sky" ? "#8EC9D8" : "#507D78" }}
                            />
                            <div className="text-[10px] font-semibold leading-tight text-[#1D3532]">
                              {p.name}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  <div className="flex items-center justify-between rounded-xl border border-[#8EC9D8]/60 bg-[#F5F0DF] px-3 py-2">
                    <div>
                      <div className="text-[11px] font-semibold text-[#1D3532]">
                        Sọc Địa Trung Hải &amp; Tem Chanh
                      </div>
                      <div className="text-[10px] text-[#507D78]">
                        Bật hoặc tắt dải sọc xanh-trắng, viền ca-rô và dấu tem trái chanh
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        updatePageExtra(
                          activeIndex,
                          "losShowStripes",
                          activeLoveSundayStripes ? "false" : "true"
                        )
                      }
                      className={`rounded-full px-2.5 py-1 font-mono-meta text-[9px] uppercase tracking-wider transition cursor-pointer ${
                        activeLoveSundayStripes
                          ? "bg-[#507D78] text-[#F5F0DF]"
                          : "bg-black/10 text-[#1D3532]"
                      }`}
                    >
                      {activeLoveSundayStripes ? "ĐANG BẬT" : "ĐÃ TẮT"}
                    </button>
                  </div>
                </div>
              )}
              {activeTemplate === "love-story" && (
                <div className="space-y-3">
                  <div>
                    <div className="mb-1.5 font-mono-meta text-[9.5px] uppercase tracking-wider text-[#8A726C]">
                      Tông giấy lãng mạn · Our Love Story
                    </div>
                    <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
                      {LOVE_STORY_PAPERS.map((p) => {
                        const isAct = activeLoveStoryPaper === p.id;
                        const dark = p.id === "burgundy";
                        return (
                          <button
                            key={p.id}
                            type="button"
                            onClick={() => updatePageExtra(activeIndex, "lsPaper", p.id)}
                            className={`flex flex-col gap-1 rounded-xl border p-2 text-left transition cursor-pointer ${
                              isAct
                                ? "border-[#803D50] ring-2 ring-[#D99AA8]/50"
                                : "border-[#D99AA8]/45 hover:border-[#803D50]"
                            }`}
                            style={{ backgroundColor: p.bg }}
                          >
                            <span
                              className="h-3.5 w-3.5 rounded-full border border-[#D99AA8]"
                              style={{ backgroundColor: dark ? "#F4C8D2" : "#803D50" }}
                            />
                            <div
                              className={`text-[10px] font-semibold leading-tight ${
                                dark ? "text-[#FFF8F0]" : "text-[#3D272E]"
                              }`}
                            >
                              {p.name}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  <div className="flex items-center justify-between rounded-xl border border-[#D99AA8]/45 bg-[#FFF8F0] px-3 py-2">
                    <div>
                      <div className="text-[11px] font-semibold text-[#3D272E]">
                        Hoa ép &amp; Washi Tape
                      </div>
                      <div className="text-[10px] text-[#5E453C]">
                        Bật hoặc tắt hoa ép góc giấy và dải washi tape hồng phấn
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        updatePageExtra(
                          activeIndex,
                          "lsShowDecor",
                          activeLoveStoryDecor ? "false" : "true"
                        )
                      }
                      className={`rounded-full px-2.5 py-1 font-mono-meta text-[9px] uppercase tracking-wider transition cursor-pointer ${
                        activeLoveStoryDecor
                          ? "bg-[#803D50] text-[#FFF8F0]"
                          : "bg-black/10 text-[#5E453C]"
                      }`}
                    >
                      {activeLoveStoryDecor ? "ĐANG BẬT" : "ĐÃ TẮT"}
                    </button>
                  </div>
                </div>
              )}
              {activeTemplate === "pet-couture" && (
                <div className="space-y-3">
                  <div>
                    <div className="mb-1.5 font-mono-meta text-[9.5px] uppercase tracking-wider text-[#8A726C]">
                      Tông nền tạp chí · Paw Couture
                    </div>
                    <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
                      {PET_COUTURE_PAPERS.map((p) => {
                        const isAct = activePetCouturePaper === p.id;
                        const dark = p.bg === "#171717" || p.bg === "#692F3B";
                        return (
                          <button
                            key={p.id}
                            type="button"
                            onClick={() => updatePageExtra(activeIndex, "pcoutPaper", p.id)}
                            className={`flex flex-col gap-1 rounded-xl border p-2 text-left transition cursor-pointer ${
                              isAct
                                ? "border-[#C6A875] ring-2 ring-[#C6A875]/40"
                                : "border-black/15 hover:border-[#171717]"
                            }`}
                            style={{ backgroundColor: p.bg }}
                          >
                            <span
                              className="h-3.5 w-3.5 rounded-full border border-[#C6A875]"
                              style={{ backgroundColor: dark ? "#C6A875" : "#692F3B" }}
                            />
                            <div
                              className={`text-[10px] font-semibold leading-tight ${
                                dark ? "text-[#F4F0E8]" : "text-[#171717]"
                              }`}
                            >
                              {p.name}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  <div className="flex items-center justify-between rounded-xl border border-[#D8D0C3] bg-[#F4F0E8] px-3 py-2">
                    <div>
                      <div className="text-[11px] font-semibold text-[#171717]">
                        Đường kẻ &amp; khung mảnh (Frames)
                      </div>
                      <div className="text-[10px] text-[#6E5D4F]">
                        Bật hoặc tắt viền khung tạp chí và đường kẻ phân tách
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        updatePageExtra(
                          activeIndex,
                          "pcoutShowRules",
                          activePetCoutureRules ? "false" : "true"
                        )
                      }
                      className={`rounded-full px-3 py-1 font-mono-meta text-[10px] font-bold transition cursor-pointer ${
                        activePetCoutureRules
                          ? "bg-[#171717] text-[#C6A875]"
                          : "border border-[#D8D0C3] bg-white text-[#6E5D4F]"
                      }`}
                    >
                      {activePetCoutureRules ? "ĐANG BẬT" : "ĐÃ TẮT"}
                    </button>
                  </div>
                </div>
              )}

              {activeTemplate === "pet-wild" && (
                <div className="space-y-3">
                  <div>
                    <div className="mb-1.5 font-mono-meta text-[9.5px] uppercase tracking-wider text-[#8A726C]">
                      Giấy mỹ thuật · Wild &amp; Wonder
                    </div>
                    <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
                      {PET_WILD_PAPERS.map((p) => {
                        const isAct = activePetWildPaper === p.id;
                        return (
                          <button
                            key={p.id}
                            type="button"
                            onClick={() => updatePageExtra(activeIndex, "wwPaper", p.id)}
                            className={`flex flex-col gap-1 rounded-xl border p-2 text-left transition cursor-pointer ${
                              isAct
                                ? "border-[#344C3B] ring-2 ring-[#78866B]/35"
                                : "border-[#B8BCA2] hover:border-[#344C3B]"
                            }`}
                            style={{ backgroundColor: p.bg }}
                          >
                            <span
                              className="h-3.5 w-3.5 rounded-full border border-[#344C3B]/40"
                              style={{
                                backgroundColor:
                                  p.id === "moss"
                                    ? "#78866B"
                                    : p.id === "rose"
                                    ? "#D9B9A5"
                                    : "#344C3B",
                              }}
                            />
                            <div className="text-[10px] font-semibold leading-tight text-[#353A32]">
                              {p.name}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  <div className="flex items-center justify-between rounded-xl border border-[#B8BCA2] bg-[#F3EFE3]/70 px-3 py-2">
                    <div>
                      <div className="text-[11px] font-semibold text-[#344C3B]">
                        Nét vẽ thực vật (Botanical Sketches)
                      </div>
                      <div className="text-[10px] text-[#56423D]">
                        Bật hoặc tắt cành lá, gân cánh, đường đồng mức &amp; ký họa dấu chân
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        updatePageExtra(
                          activeIndex,
                          "wwShowBotanicals",
                          activePetWildBotanicals ? "false" : "true"
                        )
                      }
                      className={`rounded-full px-3 py-1 font-mono-meta text-[10px] font-bold transition cursor-pointer ${
                        activePetWildBotanicals
                          ? "bg-[#344C3B] text-[#F3EFE3]"
                          : "border border-[#B8BCA2] bg-white text-[#56423D]"
                      }`}
                    >
                      {activePetWildBotanicals ? "ĐANG BẬT" : "ĐÃ TẮT"}
                    </button>
                  </div>
                </div>
              )}

              {activeTemplate === "pet-club" && (
                <div>
                  <div className="mb-1.5 font-mono-meta text-[9.5px] uppercase tracking-wider text-[#8A726C]">
                    Tông nền Pop Art · Pet Club
                  </div>
                  <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
                    {PET_CLUB_PAPERS.map((p) => {
                      const isAct = activePetClubPaper === p.id;
                      const dark = p.bg === "#3155D9";
                      return (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => updatePageExtra(activeIndex, "pcPaper", p.id)}
                          className={`flex flex-col gap-1 rounded-xl border-2 p-2 text-left transition cursor-pointer ${
                            isAct
                              ? "border-[#252525] ring-2 ring-[#3155D9]/35"
                              : "border-black/15 hover:border-[#252525]"
                          }`}
                          style={{ backgroundColor: p.bg }}
                        >
                          <span
                            className="h-3.5 w-3.5 rounded-full border border-[#252525]"
                            style={{ backgroundColor: dark ? "#F6D85B" : "#3155D9" }}
                          />
                          <div
                            className={`text-[10px] font-bold leading-tight ${
                              dark ? "text-[#FFF6E8]" : "text-[#252525]"
                            }`}
                          >
                            {p.name}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
              {activeTemplate === "pet-postcards" && (
                <div>
                  <div className="mb-1.5 font-mono-meta text-[9.5px] uppercase tracking-wider text-[#8A726C]">
                    Tông giấy Paws &amp; Postcards
                  </div>
                  <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
                    {PET_POSTCARDS_PAPERS.map((p) => {
                      const isAct = activePetPostcardsPaper === p.id;
                      const dark = p.bg === "#263B52";
                      return (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => updatePageExtra(activeIndex, "ppPaper", p.id)}
                          className={`flex flex-col gap-1 rounded-xl border p-2 text-left transition cursor-pointer ${
                            isAct
                              ? "border-[#B95D49] ring-1 ring-[#B95D49]/30"
                              : "border-black/10 hover:border-black/25"
                          }`}
                          style={{ backgroundColor: p.bg }}
                        >
                          <span
                            className="h-3.5 w-3.5 rounded-full border border-black/15"
                            style={{ backgroundColor: dark ? "#DFC9A6" : "#B95D49" }}
                          />
                          <div
                            className={`text-[10px] font-semibold leading-tight ${
                              dark ? "text-[#FAF4E8]" : "text-[#263B52]"
                            }`}
                          >
                            {p.name}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
              {activeTemplate === "pet-editorial" && (
                <div>
                  <div className="mb-1.5 font-mono-meta text-[9.5px] uppercase tracking-wider text-[#8A726C]">
                    Tông giấy Pet Life Editorial
                  </div>
                  <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
                    {PET_EDITORIAL_PAPERS.map((p) => {
                      const isAct = activePetPaper === p.id;
                      const dark = p.bg === "#292929";
                      return (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => updatePageExtra(activeIndex, "petPaper", p.id)}
                          className={`flex flex-col gap-1 rounded-xl border p-2 text-left transition cursor-pointer ${
                            isAct
                              ? "border-[#A77C5B] ring-1 ring-[#A77C5B]/30"
                              : "border-black/10 hover:border-black/25"
                          }`}
                          style={{ backgroundColor: p.bg }}
                        >
                          <span
                            className="h-3.5 w-3.5 rounded-full border border-black/15"
                            style={{ backgroundColor: dark ? "#A77C5B" : "#292929" }}
                          />
                          <div
                            className={`text-[10px] font-semibold leading-tight ${
                              dark ? "text-[#F7F5EF]" : "text-[#292929]"
                            }`}
                          >
                            {p.name}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
              <div className="rounded-xl border border-black/8 bg-[#FAF8F5] p-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <div className="text-[11.5px] font-semibold text-[#1B1C1A]">
                      Rút bảng màu từ ảnh trang này
                    </div>
                    <div className="text-[10px] text-[#6D5D53]">
                      Tự động trích sắc độ chủ đạo để phối giấy & mực hài hòa
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleExtractPalette}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#1B1C1A] px-3 py-1.5 text-[11px] font-medium text-white transition hover:opacity-90 cursor-pointer"
                  >
                    <Sparkles className="h-3 w-3" />
                    <span>Rút màu</span>
                  </button>
                </div>
                {extractedPairs.length > 0 && (
                  <div className="mt-2.5 grid grid-cols-3 gap-1.5">
                    {extractedPairs.map((pair, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() =>
                          applyColorPair(
                            pair.paper,
                            pair.accent,
                            `Đã áp dụng cặp màu "${pair.label}"`
                          )
                        }
                        className="flex flex-col gap-1.5 rounded-lg border border-black/10 bg-white p-2 text-left transition hover:border-[#9D3D26] cursor-pointer"
                      >
                        <div className="flex items-center gap-1">
                          <span
                            className="h-4 flex-1 rounded-sm border border-black/12"
                            style={{ backgroundColor: pair.paper }}
                          />
                          <span
                            className="h-4 w-4 rounded-sm border border-black/12"
                            style={{ backgroundColor: pair.accent }}
                          />
                        </div>
                        <span className="text-[10px] font-medium text-[#1B1C1A] truncate">
                          {pair.label}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <span className="font-mono-meta text-[9.5px] uppercase tracking-wider text-[#8A726C]">
                    Màu giấy nền
                  </span>
                  <label className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#56423D] cursor-pointer hover:text-[#1B1C1A]">
                    <span>Tự chọn</span>
                    <input
                      type="color"
                      value={curPaperForPicker}
                      onChange={(e) => applyColorPair(e.target.value, null)}
                      className="h-5 w-5 cursor-pointer rounded-full border border-black/15 bg-transparent p-0"
                    />
                  </label>
                </div>
                <div className="grid grid-cols-4 gap-1.5">
                  {PAPER_THEMES.map((th) => {
                    const isAct =
                      th.paper.toLowerCase() === curPaperForPicker.toLowerCase();
                    return (
                      <button
                        key={th.id}
                        type="button"
                        onClick={() =>
                          applyColorPair(
                            th.paper,
                            null,
                            colorScope === "page"
                              ? `Đã đổi màu giấy Trang ${String(activeIndex + 1).padStart(2, "0")}`
                              : "Đã áp dụng màu giấy cho cả cuốn sổ"
                          )
                        }
                        className={`flex flex-col items-center gap-1 rounded-xl border p-2 text-center transition cursor-pointer ${
                          isAct
                            ? "border-[#9D3D26] ring-1 ring-[#9D3D26]/35 bg-[#FAF8F5]"
                            : "border-black/10 hover:border-black/25"
                        }`}
                      >
                        <span
                          className="h-6 w-6 rounded-full border border-black/15"
                          style={{ backgroundColor: th.paper }}
                        />
                        <span className="text-[10.5px] font-medium text-[#1B1C1A] leading-tight">
                          {th.name}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="border-t border-black/8 pt-3">
                <div className="mb-1.5 flex items-center justify-between">
                  <span className="font-mono-meta text-[9.5px] uppercase tracking-wider text-[#8A726C]">
                    Màu mực nhấn
                  </span>
                  <label className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#56423D] cursor-pointer hover:text-[#1B1C1A]">
                    <span>Tự chọn</span>
                    <input
                      type="color"
                      value={curAccentForPicker}
                      onChange={(e) => applyColorPair(null, e.target.value)}
                      className="h-5 w-5 cursor-pointer rounded-full border border-black/15 bg-transparent p-0"
                    />
                  </label>
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  {ACCENT_INKS.map((ink) => {
                    const isAct =
                      ink.hex.toLowerCase() === curAccentForPicker.toLowerCase();
                    return (
                      <button
                        key={ink.id}
                        type="button"
                        onClick={() => applyColorPair(null, ink.hex)}
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium transition cursor-pointer ${
                          isAct
                            ? "border-[#1B1C1A] bg-[#1B1C1A] text-white"
                            : "border-black/10 bg-[#FAF8F5] text-[#1B1C1A] hover:border-black/30"
                        }`}
                      >
                        <span
                          className="h-3 w-3 rounded-full border border-white/40"
                          style={{ backgroundColor: ink.hex }}
                        />
                        <span>{ink.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="border-t border-black/8 pt-3 space-y-2.5">
                <div className="font-mono-meta text-[9.5px] uppercase tracking-wider text-[#8A726C]">
                  Họa tiết giấy & Ánh nắng
                </div>
                <div className="grid grid-cols-4 gap-1.5">
                  {grainsList.map((g) => (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => applyBookExtra("paperGrain", g.id)}
                      className={`rounded-xl border px-2 py-1.5 text-[11px] font-medium transition cursor-pointer ${
                        bookGrain === g.id
                          ? "border-[#1B1C1A] bg-[#1B1C1A] text-white"
                          : "border-black/10 bg-[#FAF8F5] text-[#1B1C1A] hover:border-black/30"
                      }`}
                    >
                      {g.name}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() =>
                    applyBookExtra("sunlightMode", bookSunlight ? "false" : "true")
                  }
                  className={`flex w-full items-center justify-between rounded-xl border px-3 py-2 text-left transition cursor-pointer ${
                    bookSunlight
                      ? "border-[#B4782B]/45 bg-[#FFF9ED]"
                      : "border-black/10 bg-[#FAF8F5]"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Sun className="h-3.5 w-3.5 text-[#B4782B]" />
                    <div>
                      <div className="text-[11.5px] font-semibold text-[#1B1C1A]">
                        Ánh nắng xiên qua lá
                      </div>
                      <div className="text-[10px] text-[#6D5D53]">
                        Phủ bóng nắng nhẹ lên góc trang như đọc tạp chí thật
                      </div>
                    </div>
                  </div>
                  <span
                    className={`rounded-full px-2 py-0.5 font-mono-meta text-[9.5px] uppercase ${
                      bookSunlight
                        ? "bg-[#1B1C1A] text-white"
                        : "bg-black/8 text-[#56423D]"
                    }`}
                  >
                    {bookSunlight ? "Đang bật" : "Đang tắt"}
                  </span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Popover: Contextual Craft / Editorial Details */}
        {openPopover === "editorial" && activePage && (
          <div className="mb-2.5 mx-auto w-[min(460px,92vw)] rounded-2xl border border-black/10 bg-white/98 p-4 shadow-xl backdrop-blur-md">
            <div className="mb-3 flex items-center justify-between">
              <span
                className="font-mono-meta text-[10px] font-semibold uppercase tracking-[0.18em]"
                style={{ color: bookAccentHex }}
              >
                Chi tiết · {activeTemplateMeta.shortName} · Trang{" "}
                {String(activeIndex + 1).padStart(2, "0")}
              </span>
              <button
                type="button"
                onClick={() => setOpenPopover(null)}
                className="rounded-full p-1 text-[#56423D] hover:bg-black/5 cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {activeTemplate === "widescreen" ? (
              <div className="space-y-3.5">
                <div>
                  <div className="mb-1.5 font-mono-meta text-[9.5px] uppercase tracking-wider text-[#8A726C]">
                    Hệ màu điện ảnh (Color Grading)
                  </div>
                  <div className="grid grid-cols-3 gap-1.5">
                    {WIDESCREEN_GRADES.map((g) => {
                      const isAct = activeWideGrade === g.id;
                      return (
                        <button
                          key={g.id}
                          type="button"
                          onClick={() => updatePageExtra(activeIndex, "wideGrade", g.id)}
                          className={`flex flex-col gap-1 rounded-xl border p-2 text-left transition cursor-pointer ${
                            isAct
                              ? "border-[#E5B98A] ring-1 ring-[#E5B98A]/40"
                              : "border-black/15 hover:border-black/35"
                          }`}
                          style={{ backgroundColor: g.bg, color: "#F4F2EC" }}
                        >
                          <span className="h-3.5 w-3.5 rounded-full" style={{ backgroundColor: g.accent }} />
                          <div className="text-[10.5px] font-semibold leading-tight">{g.name}</div>
                          <div className="text-[9px] opacity-75">{g.desc}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="border-t border-black/8 pt-3">
                  <div className="mb-1.5 font-mono-meta text-[9.5px] uppercase tracking-wider text-[#8A726C]">
                    Chi tiết Frosted HUD & Điện ảnh
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {(
                      [
                        { key: "wideShowReticle", label: "Tâm ngắm HUD", desc: "Target Lock & Scale", def: "true" },
                        { key: "wideShowBrackets", label: "Khung viền góc", desc: "Viewfinder Brackets", def: "true" },
                        { key: "wideShowLetterbox", label: "Thanh điện ảnh 2.39:1", desc: "Cinema Letterbox", def: "false" },
                        { key: "wideShowGrain", label: "Hạt phim tài liệu", desc: "Subtle Film Grain", def: "true" },
                      ] as const
                    ).map(({ key, label, desc, def }) => {
                      const isAct = def === "true" ? activePage.extras?.[key] !== "false" : activePage.extras?.[key] === "true";
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => updatePageExtra(activeIndex, key, isAct ? "false" : "true")}
                          className={`flex flex-col gap-0.5 rounded-xl border p-2 text-left transition cursor-pointer ${
                            isAct
                              ? "border-[#101C27] bg-[#101C27] text-[#E5B98A]"
                              : "border-black/10 bg-[#FAF8F5] text-[#1B1C1A]"
                          }`}
                        >
                          <div className="text-[11px] font-semibold leading-tight">{label}</div>
                          <div className="text-[9.5px] opacity-75">{desc}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            ) : activeTemplate === "hobonichi" ? (
              <div className="space-y-3.5">
                <div>
                  <div className="mb-1.5 font-mono-meta text-[9.5px] uppercase tracking-wider text-[#8A726C]">
                    Giấy Tomoe River (Hobonichi Paper)
                  </div>
                  <div className="grid grid-cols-4 gap-1.5">
                    {HOBONICHI_PAPERS.map((p) => {
                      const isAct = activeHoboPaper === p.id;
                      return (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => updatePageExtra(activeIndex, "hoboPaper", p.id)}
                          className={`flex flex-col gap-1 rounded-xl border p-2 text-left transition cursor-pointer ${
                            isAct
                              ? "border-[#C77B72] ring-1 ring-[#C77B72]/25"
                              : "border-black/10 hover:border-black/25"
                          }`}
                          style={{ backgroundColor: p.bg }}
                        >
                          <span className="h-3.5 w-3.5 rounded-full border border-black/15" style={{ backgroundColor: p.dot }} />
                          <div className="text-[10px] font-semibold leading-tight text-[#1B1C1A]">{p.name}</div>
                          <div className="text-[8.5px] text-[#66635E]">{p.desc}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="border-t border-black/8 pt-3">
                  <div className="mb-1.5 font-mono-meta text-[9.5px] uppercase tracking-wider text-[#8A726C]">
                    Chi tiết sổ tay Hobonichi
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {(
                      [
                        { key: "hoboShowGrid", label: "Lưới ô 5mm", desc: "Tomoe River Grid" },
                        { key: "hoboShowWashi", label: "Băng keo Washi", desc: "Dán góc ảnh nhỏ" },
                        { key: "hoboShowDoodles", label: "Hình vẽ Doodle", desc: "Nét vẽ tay mộc mạc" },
                        { key: "hoboShowStickers", label: "Sticker & Con dấu", desc: "Tem ngày & cảm xúc" },
                      ] as const
                    ).map(({ key, label, desc }) => {
                      const isAct = activePage.extras?.[key] !== "false";
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => updatePageExtra(activeIndex, key, isAct ? "false" : "true")}
                          className={`flex flex-col gap-0.5 rounded-xl border p-2 text-left transition cursor-pointer ${
                            isAct
                              ? "border-[#C77B72] bg-[#C77B72] text-white"
                              : "border-black/10 bg-[#FAF8F5] text-[#1B1C1A]"
                          }`}
                        >
                          <div className="text-[11px] font-semibold leading-tight">{label}</div>
                          <div className="text-[9.5px] opacity-75">{desc}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            ) : activeTemplate === "pantone" ? (
              <div className="space-y-3.5">
                <div>
                  <div className="mb-1.5 font-mono-meta text-[9.5px] uppercase tracking-wider text-[#8A726C]">
                    Bảng màu chủ đề (Moodboard Theme)
                  </div>
                  <div className="grid grid-cols-3 gap-1.5">
                    {PANTONE_THEMES.map((t) => {
                      const isAct = activePantoneTheme === t.id;
                      return (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => updatePageExtra(activeIndex, "pantoneTheme", t.id)}
                          className={`flex flex-col gap-1 rounded-xl border p-2 text-left transition cursor-pointer ${
                            isAct
                              ? "border-[#9D3D26] bg-[#FDF2EE] ring-1 ring-[#9D3D26]/20"
                              : "border-black/10 bg-white hover:border-black/25"
                          }`}
                        >
                          <div className="flex gap-1">
                            {t.swatches.slice(0, 3).map((s, idx) => (
                              <span key={idx} className="h-3.5 w-3.5 rounded-full border border-black/15" style={{ backgroundColor: s.hex }} />
                            ))}
                          </div>
                          <div className="text-[10.5px] font-semibold leading-tight text-[#1B1C1A]">{t.name}</div>
                          <div className="text-[9px] text-[#66635E]">{t.desc}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="border-t border-black/8 pt-3">
                  <div className="mb-1.5 font-mono-meta text-[9.5px] uppercase tracking-wider text-[#8A726C]">
                    Chi tiết Moodboard & Chất liệu
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {(
                      [
                        { key: "pantoneShowEyedropper", label: "Đường trích màu", desc: "Eyedropper SVG" },
                        { key: "pantoneShowCropMarks", label: "Dấu cắt góc (+)", desc: "Studio Crop Marks" },
                        { key: "pantoneShowTracing", label: "Giấy can mờ", desc: "Tracing Layer" },
                        { key: "pantoneShowMaterials", label: "Mẫu chất liệu", desc: "Vải lanh & Kraft" },
                      ] as const
                    ).map(({ key, label, desc }) => {
                      const isAct = activePage.extras?.[key] !== "false";
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => updatePageExtra(activeIndex, key, isAct ? "false" : "true")}
                          className={`flex flex-col gap-0.5 rounded-xl border p-2 text-left transition cursor-pointer ${
                            isAct
                              ? "border-[#9D3D26] bg-[#9D3D26] text-white"
                              : "border-black/10 bg-[#FAF8F5] text-[#1B1C1A]"
                          }`}
                        >
                          <div className="text-[11px] font-semibold leading-tight">{label}</div>
                          <div className="text-[9.5px] opacity-75">{desc}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            ) : activeTemplate === "swissjp" ? (
              <div className="space-y-3.5">
                <div>
                  <div className="mb-1.5 font-mono-meta text-[9.5px] uppercase tracking-wider text-[#8A726C]">
                    Chất liệu giấy Art Book (Swiss-JP Paper)
                  </div>
                  <div className="grid grid-cols-3 gap-1.5">
                    {SWISS_JP_PAPERS.map((p) => {
                      const isAct = activeSwissPaper === p.id;
                      return (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => updatePageExtra(activeIndex, "swissJpPaper", p.id)}
                          className={`flex flex-col gap-1 rounded-xl border p-2 text-left transition cursor-pointer ${
                            isAct
                              ? "border-[#1B1C1A] bg-[#F3F1EC] ring-1 ring-black/15"
                              : "border-black/10 bg-white hover:border-black/25"
                          }`}
                        >
                          <div className="flex gap-1">
                            <span className="h-3.5 w-3.5 rounded-full border border-black/15" style={{ backgroundColor: p.bg }} />
                            <span className="h-3.5 w-3.5 rounded-full border border-black/15" style={{ backgroundColor: p.accent }} />
                          </div>
                          <div className="text-[10.5px] font-semibold leading-tight text-[#1B1C1A]">{p.name}</div>
                          <div className="text-[9px] text-[#66635E]">{p.desc}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="border-t border-black/8 pt-3">
                  <div className="mb-1.5 font-mono-meta text-[9.5px] uppercase tracking-wider text-[#8A726C]">
                    Chi tiết biên tập Swiss-Japanese
                  </div>
                  <div className="grid grid-cols-3 gap-1.5">
                    {(
                      [
                        { key: "swissShowGrid", label: "Lưới 12 cột", desc: "Swiss Grid", def: "false" },
                        { key: "swissShowHanko", label: "Con dấu đỏ", desc: "Hanko Seal", def: "true" },
                        { key: "swissShowJp", label: "Chữ dọc Nhật", desc: "Vertical JP", def: "true" },
                      ] as const
                    ).map(({ key, label, desc, def }) => {
                      const isAct = def === "true" ? activePage.extras?.[key] !== "false" : activePage.extras?.[key] === "true";
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => updatePageExtra(activeIndex, key, isAct ? "false" : "true")}
                          className={`flex flex-col gap-0.5 rounded-xl border p-2.5 text-left transition cursor-pointer ${
                            isAct
                              ? "border-[#1B1C1A] bg-[#1B1C1A] text-white"
                              : "border-black/10 bg-[#FAF8F5] text-[#1B1C1A]"
                          }`}
                        >
                          <div className="text-[11px] font-semibold leading-tight">{label}</div>
                          <div className="text-[9.5px] opacity-70">{desc}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            ) : activeTemplate === "cafereceipt" ? (
              <div className="space-y-3.5">
                <div>
                  <div className="mb-1.5 font-mono-meta text-[9.5px] uppercase tracking-wider text-[#8A726C]">
                    Bảng màu quán cà phê (Café Palette)
                  </div>
                  <div className="grid grid-cols-3 gap-1.5">
                    {CAFE_PALETTES.map((p) => {
                      const isAct = activeCafePalette === p.id;
                      return (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => updatePageExtra(activeIndex, "cafePalette", p.id)}
                          className={`flex flex-col gap-1 rounded-xl border p-2 text-left transition cursor-pointer ${
                            isAct
                              ? "border-[#9D3D26] bg-[#FAF1EC] ring-1 ring-[#9D3D26]/20"
                              : "border-black/10 bg-white hover:border-black/25"
                          }`}
                        >
                          <div className="flex gap-1">
                            <span className="h-3.5 w-3.5 rounded-full border border-black/15" style={{ backgroundColor: p.bg }} />
                            <span className="h-3.5 w-3.5 rounded-full border border-black/15" style={{ backgroundColor: p.accent }} />
                          </div>
                          <div className="text-[10.5px] font-semibold leading-tight text-[#1B1C1A]">{p.name}</div>
                          <div className="text-[9px] text-[#6C5E53]">{p.desc}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="border-t border-black/8 pt-3">
                  <div className="mb-1.5 font-mono-meta text-[9.5px] uppercase tracking-wider text-[#8A726C]">
                    Vật liệu giấy &amp; chi tiết thủ công
                  </div>
                  <div className="grid grid-cols-3 gap-1.5">
                    {(
                      [
                        { key: "cafeShowStain", label: "Vòng cà phê", desc: "Coffee Ring" },
                        { key: "cafeShowJagged", label: "Răng cưa POS", desc: "Giấy nhiệt" },
                        { key: "cafeShowWashi", label: "Băng keo", desc: "Washi Tape" },
                      ] as const
                    ).map(({ key, label, desc }) => {
                      const isAct = activePage.extras?.[key] !== "false";
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => updatePageExtra(activeIndex, key, isAct ? "false" : "true")}
                          className={`flex flex-col gap-0.5 rounded-xl border p-2.5 text-left transition cursor-pointer ${
                            isAct
                              ? "border-[#1B1C1A] bg-[#1B1C1A] text-white"
                              : "border-black/10 bg-[#FAF8F5] text-[#1B1C1A]"
                          }`}
                        >
                          <div className="text-[11px] font-semibold leading-tight">{label}</div>
                          <div className="text-[9.5px] opacity-70">{desc}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            ) : activeTemplate === "gpsmap" ? (
              <div className="space-y-3.5">
                <div>
                  <div className="mb-1.5 font-mono-meta text-[9.5px] uppercase tracking-wider text-[#8A726C]">
                    Màu tuyến đường GPS (Route Accent)
                  </div>
                  <div className="grid grid-cols-4 gap-1.5">
                    {GPS_ROUTE_COLORS.map((c) => {
                      const isAct = activeGpsRouteHex.toLowerCase() === c.hex.toLowerCase();
                      return (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => updatePageExtra(activeIndex, "gpsRouteHex", c.hex)}
                          className={`flex flex-col items-center gap-1 rounded-xl border p-2 text-center transition cursor-pointer ${
                            isAct
                              ? "border-[#1B1C1A] bg-[#FAF8F5] ring-1 ring-[#1B1C1A]/20"
                              : "border-black/10 bg-white hover:border-black/25"
                          }`}
                        >
                          <span className="h-4 w-8 rounded-full" style={{ backgroundColor: c.hex }} />
                          <span className="text-[10.5px] font-medium text-[#1B1C1A]">{c.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="border-t border-black/8 pt-3">
                  <div className="mb-1.5 font-mono-meta text-[9.5px] uppercase tracking-wider text-[#8A726C]">
                    Chi tiết bản đồ học
                  </div>
                  <div className="grid grid-cols-3 gap-1.5">
                    {(
                      [
                        { key: "gpsShowGrid", label: "Lưới tọa độ", desc: "Kinh vĩ độ" },
                        { key: "gpsShowCompass", label: "La bàn Bắc", desc: "Compass Rose" },
                        { key: "gpsShowLegend", label: "Chú giải", desc: "Map Legend" },
                      ] as const
                    ).map(({ key, label, desc }) => {
                      const isAct = activePage.extras?.[key] !== "false";
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => updatePageExtra(activeIndex, key, isAct ? "false" : "true")}
                          className={`flex flex-col gap-0.5 rounded-xl border p-2.5 text-left transition cursor-pointer ${
                            isAct
                              ? "border-[#1B1C1A] bg-[#1B1C1A] text-white"
                              : "border-black/10 bg-[#FAF8F5] text-[#1B1C1A]"
                          }`}
                        >
                          <div className="text-[11px] font-semibold leading-tight">{label}</div>
                          <div className="text-[9.5px] opacity-70">{desc}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            ) : activeTemplate === "film35mm" ? (
              <div className="space-y-3.5">
                <div>
                  <div className="mb-1.5 font-mono-meta text-[9.5px] uppercase tracking-wider text-[#8A726C]">
                    Dòng phim (Film Stock) · Trang {String(activeIndex + 1).padStart(2, "0")}
                  </div>
                  <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
                    {FILM_STOCKS.map((st) => {
                      const isAct = activeFilmStock === st.id;
                      return (
                        <button
                          key={st.id}
                          type="button"
                          onClick={() => updatePageExtra(activeIndex, "filmStock", st.id)}
                          className={`rounded-xl border px-2.5 py-2 text-left transition cursor-pointer ${
                            isAct
                              ? "border-[#C4682E] bg-[#FDF6F1] text-[#9A471A]"
                              : "border-black/10 bg-[#FAF8F5] text-[#1B1C1A] hover:border-black/25"
                          }`}
                        >
                          <div className="text-[11.5px] font-semibold">{st.name}</div>
                          <div className="mt-0.5 text-[9.5px] opacity-70">{st.desc}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="border-t border-black/8 pt-3">
                  <div className="mb-1.5 font-mono-meta text-[9.5px] uppercase tracking-wider text-[#8A726C]">
                    Hiệu ứng phòng tối 35mm
                  </div>
                  <div className="grid grid-cols-3 gap-1.5">
                    {(
                      [
                        { key: "filmSafelight", label: "Đèn đỏ Safelight", desc: "Ánh sáng phòng tối" },
                        { key: "filmLightLeak", label: "Vệt lọt sáng", desc: "Light Leak cạnh phim" },
                        { key: "filmDust", label: "Bụi & xước phim", desc: "Chất liệu analog cổ" },
                      ] as const
                    ).map(({ key, label, desc }) => {
                      const isAct =
                        key === "filmDust"
                          ? activePage.extras?.[key] !== "false"
                          : activePage.extras?.[key] === "true";
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() =>
                            updatePageExtra(activeIndex, key, isAct ? "false" : "true")
                          }
                          className={`flex flex-col gap-0.5 rounded-xl border p-2.5 text-left transition cursor-pointer ${
                            isAct
                              ? "border-[#1B1C1A] bg-[#1B1C1A] text-white"
                              : "border-black/10 bg-[#FAF8F5] text-[#1B1C1A]"
                          }`}
                        >
                          <div className="text-[11px] font-semibold leading-tight">{label}</div>
                          <div className="text-[9.5px] opacity-70">{desc}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            ) : activeTemplate === "airmail" ? (
              <div className="space-y-3.5">
                <div>
                  <div className="mb-1.5 font-mono-meta text-[9.5px] uppercase tracking-wider text-[#8A726C]">
                    Viền kẻ Airmail
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {AIRMAIL_BORDERS.map((b) => (
                      <button
                        key={b.id}
                        type="button"
                        onClick={() => applyBookExtra("airmailBorder", b.id)}
                        className={`rounded-xl border px-2.5 py-1.5 text-[11px] font-medium transition cursor-pointer ${
                          activeAirBorder === b.id
                            ? "border-[#9D3D26] bg-[#FAF0EB] text-[#9D3D26]"
                            : "border-black/10 bg-[#FAF8F5] text-[#1B1C1A]"
                        }`}
                      >
                        {b.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="border-t border-black/8 pt-3">
                  <div className="mb-1.5 font-mono-meta text-[9.5px] uppercase tracking-wider text-[#8A726C]">
                    Chi tiết bưu điện (Bấm thẳng lên giấy để sửa chữ)
                  </div>
                  <div className="grid grid-cols-3 gap-1.5">
                    {(
                      [
                        { key: "showTicket", label: "Cuống vé bay", desc: "Boarding Pass", Icon: Ticket },
                        { key: "showPostmark", label: "Tem & Dấu mộc", desc: "Bưu điện tròn", Icon: Stamp },
                        { key: "showWaxSeal", label: "Dấu sáp đỏ", desc: "Niêm phong thư", Icon: Feather },
                      ] as const
                    ).map(({ key, label, desc, Icon }) => {
                      const isAct =
                        key === "showWaxSeal"
                          ? activePage.extras?.[key] === "true"
                          : activePage.extras?.[key] !== "false";
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() =>
                            updatePageExtra(activeIndex, key, isAct ? "false" : "true")
                          }
                          className={`flex flex-col gap-1 rounded-xl border p-2.5 text-left transition cursor-pointer ${
                            isAct
                              ? "border-[#1B1C1A] bg-[#1B1C1A] text-white"
                              : "border-black/10 bg-[#FAF8F5] text-[#1B1C1A]"
                          }`}
                        >
                          <Icon className="h-3.5 w-3.5" />
                          <div className="text-[11px] font-semibold leading-tight">{label}</div>
                          <div className="text-[9.5px] opacity-70">{desc}</div>
                        </button>
                      );
                    })}
                  </div>
                  <div className="mt-2.5 flex items-center justify-between px-1">
                    <span className="font-mono-meta text-[9.5px] uppercase tracking-wider text-[#8A726C]">
                      Màu sáp niêm phong
                    </span>
                    <div className="flex items-center gap-1.5">
                      {WAX_COLORS.map((w) => (
                        <button
                          key={w.id}
                          type="button"
                          title={w.name}
                          onClick={() => {
                            updatePageExtra(activeIndex, "waxHex", w.hex);
                            updatePageExtra(activeIndex, "showWaxSeal", "true");
                          }}
                          className={`h-5 w-5 rounded-full border-2 transition cursor-pointer ${
                            (activePage.extras?.waxHex || "#9D3D26") === w.hex
                              ? "border-[#1B1C1A] scale-110"
                              : "border-white shadow-sm"
                          }`}
                          style={{ backgroundColor: w.hex }}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                <div className="border-t border-black/8 pt-3">
                  <div className="mb-1.5 font-mono-meta text-[9.5px] uppercase tracking-wider text-[#8A726C]">
                    Dấu ấn hành trình chân trang
                  </div>
                  <div className="grid grid-cols-3 gap-1.5">
                    {(
                      [
                        { key: "showGps", label: "Tọa độ GPS", desc: "Kinh độ & độ cao", Icon: Crosshair },
                        { key: "showWeather", label: "Thời tiết & giờ", desc: "Nhiệt độ lúc chụp", Icon: CloudSun },
                        { key: "showMusic", label: "Nhạc đang nghe", desc: "1 dòng chân trang", Icon: Disc3 },
                      ] as const
                    ).map(({ key, label, desc, Icon }) => {
                      const isAct = activePage.extras?.[key] === "true";
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() =>
                            updatePageExtra(activeIndex, key, isAct ? "false" : "true")
                          }
                          className={`flex flex-col gap-1 rounded-xl border p-2.5 text-left transition cursor-pointer ${
                            isAct
                              ? "border-[#1B1C1A] bg-[#1B1C1A] text-white"
                              : "border-black/10 bg-[#FAF8F5] text-[#1B1C1A]"
                          }`}
                        >
                          <Icon className="h-3.5 w-3.5" />
                          <div className="text-[11px] font-semibold leading-tight">{label}</div>
                          <div className="text-[9.5px] opacity-70">{desc}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            ) : activeTemplate === "polaroid" ? (
              <div className="space-y-3.5">
                <div>
                  <div className="mb-1.5 font-mono-meta text-[9.5px] uppercase tracking-wider text-[#8A726C]">
                    Băng keo Washi dán ảnh
                  </div>
                  <div className="grid grid-cols-5 gap-1.5">
                    {WASHI_STYLES.map((w) => (
                      <button
                        key={w.id}
                        type="button"
                        onClick={() => applyBookExtra("washiStyle", w.id)}
                        className={`rounded-xl border px-2 py-1.5 text-[10.5px] font-medium transition cursor-pointer ${
                          bookWashi === w.id
                            ? "border-[#1B1C1A] bg-[#1B1C1A] text-white"
                            : "border-black/10 bg-[#FAF8F5] text-[#1B1C1A]"
                        }`}
                      >
                        {w.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="border-t border-black/8 pt-3">
                  <div className="mb-1.5 font-mono-meta text-[9.5px] uppercase tracking-wider text-[#8A726C]">
                    Kiểu khung ảnh
                  </div>
                  <div className="grid grid-cols-4 gap-1.5">
                    {POLAROID_FRAMES.map((f) => (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => applyBookExtra("polaroidFrame", f.id)}
                        className={`rounded-xl border px-2 py-1.5 text-[11px] font-medium transition cursor-pointer ${
                          bookPolaroidFrame === f.id
                            ? "border-[#B34D34] bg-[#FDF2EF] text-[#B34D34]"
                            : "border-black/10 bg-[#FAF8F5] text-[#1B1C1A]"
                        }`}
                      >
                        {f.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="border-t border-black/8 pt-3">
                  <div className="mb-1.5 font-mono-meta text-[9.5px] uppercase tracking-wider text-[#8A726C]">
                    Chi tiết dán sổ (Bấm lên giấy để sửa chữ)
                  </div>
                  <div className="grid grid-cols-3 gap-1.5">
                    {(
                      [
                        { key: "showStamp", label: "Dấu mộc tròn", desc: "Tem bưu điện", Icon: Stamp },
                        { key: "showRoute", label: "Đường nối đứt", desc: "Tuyến hành trình", Icon: Route },
                        { key: "showNote", label: "Giấy xé Kraft", desc: "Ghi chú viết tay", Icon: StickyNote },
                      ] as const
                    ).map(({ key, label, desc, Icon }) => {
                      const isAct = activePage.extras?.[key] !== "false";
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() =>
                            updatePageExtra(activeIndex, key, isAct ? "false" : "true")
                          }
                          className={`flex flex-col gap-1 rounded-xl border p-2.5 text-left transition cursor-pointer ${
                            isAct
                              ? "border-[#1B1C1A] bg-[#1B1C1A] text-white"
                              : "border-black/10 bg-[#FAF8F5] text-[#1B1C1A]"
                          }`}
                        >
                          <Icon className="h-3.5 w-3.5" />
                          <div className="text-[11px] font-semibold leading-tight">{label}</div>
                          <div className="text-[9.5px] opacity-70">{desc}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            ) : activeTemplate.startsWith("pet-") || activeTemplate.startsWith("love-") || activeTemplate.startsWith("family-") ? (
              <div className="space-y-3.5">
                <div>
                  <div className="mb-1.5 font-mono-meta text-[9.5px] uppercase tracking-wider text-[#8A726C]">
                    Hiệu ứng &amp; Chi tiết trang ({activeTemplateMeta.shortName})
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {activeTemplate === "everyday-olddays" && (
                      <button
                        type="button"
                        onClick={() =>
                          updatePageExtra(
                            activeIndex,
                            "odShowDetails",
                            activeEverydayOlddaysDetails ? "false" : "true"
                          )
                        }
                        className={`flex flex-col gap-0.5 rounded-xl border p-2.5 text-left transition cursor-pointer ${
                          activeEverydayOlddaysDetails
                            ? "border-[#2F483E] bg-[#2F483E] text-[#F4EFE6]"
                            : "border-black/10 bg-[#FAF8F5] text-[#1B1C1A]"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-bold">Kỷ vật &amp; Tem phim</span>
                          <span className="font-mono-meta text-[9px] uppercase">
                            {activeEverydayOlddaysDetails ? "BẬT" : "TẮT"}
                          </span>
                        </div>
                        <span
                          className={`text-[9.5px] ${
                            activeEverydayOlddaysDetails ? "text-[#F4EFE6]/80" : "text-[#6D635B]"
                          }`}
                        >
                          Tem 400đ, vé xe, hóa đơn, cassette &amp; dấu cũ
                        </span>
                      </button>
                    )}

                    {activeTemplate === "everyday-morning" && (
                      <button
                        type="button"
                        onClick={() =>
                          updatePageExtra(
                            activeIndex,
                            "emShowDetails",
                            activeEverydayMorningDetails ? "false" : "true"
                          )
                        }
                        className={`flex flex-col gap-0.5 rounded-xl border p-2.5 text-left transition cursor-pointer ${
                          activeEverydayMorningDetails
                            ? "border-[#1D3549] bg-[#1D3549] text-[#F7F5F0]"
                            : "border-black/10 bg-[#FAF8F5] text-[#1B1C1A]"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-bold">Chi tiết &amp; Tem phim</span>
                          <span className="font-mono-meta text-[9px] uppercase">
                            {activeEverydayMorningDetails ? "BẬT" : "TẮT"}
                          </span>
                        </div>
                        <span
                          className={`text-[9.5px] ${
                            activeEverydayMorningDetails ? "text-[#F7F5F0]/80" : "text-[#6D635B]"
                          }`}
                        >
                          Tọa độ, thông số 35mm, hóa đơn &amp; con dấu
                        </span>
                      </button>
                    )}

                    {activeTemplate === "everyday-dear" && (
                      <button
                        type="button"
                        onClick={() =>
                          updatePageExtra(
                            activeIndex,
                            "deShowEphemera",
                            activeEverydayDearEphemera ? "false" : "true"
                          )
                        }
                        className={`flex flex-col gap-0.5 rounded-xl border p-2.5 text-left transition cursor-pointer ${
                          activeEverydayDearEphemera
                            ? "border-[#C77D67] bg-[#C77D67] text-[#F4EBDD]"
                            : "border-black/10 bg-[#FAF8F5] text-[#1B1C1A]"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-bold">Băng keo &amp; Phụ kiện</span>
                          <span className="font-mono-meta text-[9px] uppercase">
                            {activeEverydayDearEphemera ? "BẬT" : "TẮT"}
                          </span>
                        </div>
                        <span
                          className={`text-[9.5px] ${
                            activeEverydayDearEphemera ? "text-[#F4EBDD]/85" : "text-[#6D635B]"
                          }`}
                        >
                          Kẹp giấy, băng keo dán, tem &amp; hóa đơn
                        </span>
                      </button>
                    )}

                    {activeTemplate === "everyday-little" && (
                      <button
                        type="button"
                        onClick={() =>
                          updatePageExtra(
                            activeIndex,
                            "llShowDetails",
                            activeEverydayLittleDetails ? "false" : "true"
                          )
                        }
                        className={`flex flex-col gap-0.5 rounded-xl border p-2.5 text-left transition cursor-pointer ${
                          activeEverydayLittleDetails
                            ? "border-[#2855D9] bg-[#2855D9] text-[#FFF9EE]"
                            : "border-black/10 bg-[#FAF8F5] text-[#1B1C1A]"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-bold">Chi tiết &amp; Tem</span>
                          <span className="font-mono-meta text-[9px] uppercase">
                            {activeEverydayLittleDetails ? "BẬT" : "TẮT"}
                          </span>
                        </div>
                        <span
                          className={`text-[9.5px] ${
                            activeEverydayLittleDetails ? "text-[#F6D96B]" : "text-[#6D635B]"
                          }`}
                        >
                          Tem đỏ, dải vàng bơ, tuyến &amp; đánh số
                        </span>
                      </button>
                    )}

                    {activeTemplate === "family-hours" && (
                      <button
                        type="button"
                        onClick={() =>
                          updatePageExtra(
                            activeIndex,
                            "fkShowRibbon",
                            activeFamilyHoursRibbon ? "false" : "true"
                          )
                        }
                        className={`flex flex-col gap-0.5 rounded-xl border p-2.5 text-left transition cursor-pointer ${
                          activeFamilyHoursRibbon
                            ? "border-[#623C49] bg-[#623C49] text-[#FEF9F1]"
                            : "border-black/10 bg-[#FAF8F5] text-[#1B1C1A]"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-bold">Ruy-băng &amp; Dấu sáp</span>
                          <span className="font-mono-meta text-[9px] uppercase">
                            {activeFamilyHoursRibbon ? "BẬT" : "TẮT"}
                          </span>
                        </div>
                        <span
                          className={`text-[9.5px] ${
                            activeFamilyHoursRibbon ? "text-[#DFC296]" : "text-[#6D635B]"
                          }`}
                        >
                          Ruy-băng gáy, dấu sáp &amp; góc ảnh
                        </span>
                      </button>
                    )}

                    {activeTemplate === "family-heirloom" && (
                      <button
                        type="button"
                        onClick={() =>
                          updatePageExtra(
                            activeIndex,
                            "fhShowBotanicals",
                            activeFamilyHeirloomBotanicals ? "false" : "true"
                          )
                        }
                        className={`flex flex-col gap-0.5 rounded-xl border p-2.5 text-left transition cursor-pointer ${
                          activeFamilyHeirloomBotanicals
                            ? "border-[#34453D] bg-[#34453D] text-[#F7F4ED]"
                            : "border-black/10 bg-[#FAF8F5] text-[#1B1C1A]"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-bold">Mực vẽ &amp; Góc ảnh</span>
                          <span className="font-mono-meta text-[9px] uppercase">
                            {activeFamilyHeirloomBotanicals ? "BẬT" : "TẮT"}
                          </span>
                        </div>
                        <span
                          className={`text-[9.5px] ${
                            activeFamilyHeirloomBotanicals ? "text-[#D9BD8C]" : "text-[#6D635B]"
                          }`}
                        >
                          Khung dập chìm, góc ảnh &amp; thực vật
                        </span>
                      </button>
                    )}

                    {activeTemplate === "family-grandma" && (
                      <button
                        type="button"
                        onClick={() =>
                          updatePageExtra(
                            activeIndex,
                            "fgShowStickers",
                            activeFamilyGrandmaStickers ? "false" : "true"
                          )
                        }
                        className={`flex flex-col gap-0.5 rounded-xl border p-2.5 text-left transition cursor-pointer ${
                          activeFamilyGrandmaStickers
                            ? "border-[#49342B] bg-[#E95B48] text-[#FFF9ED]"
                            : "border-black/10 bg-[#FAF8F5] text-[#1B1C1A]"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-bold">Sticker &amp; Băng keo</span>
                          <span className="font-mono-meta text-[9px] uppercase">
                            {activeFamilyGrandmaStickers ? "BẬT" : "TẮT"}
                          </span>
                        </div>
                        <span
                          className={`text-[9.5px] ${
                            activeFamilyGrandmaStickers ? "text-[#FFE69A]" : "text-[#6D635B]"
                          }`}
                        >
                          Băng keo caro, giấy rách &amp; hình vẽ tay
                        </span>
                      </button>
                    )}

                    {activeTemplate === "family-besties" && (
                      <button
                        type="button"
                        onClick={() =>
                          updatePageExtra(
                            activeIndex,
                            "fbShowStickers",
                            activeFamilyBestiesStickers ? "false" : "true"
                          )
                        }
                        className={`flex flex-col gap-0.5 rounded-xl border p-2.5 text-left transition cursor-pointer ${
                          activeFamilyBestiesStickers
                            ? "border-[#191919] bg-[#2855D9] text-[#FFE44D]"
                            : "border-black/10 bg-[#FAF8F5] text-[#1B1C1A]"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-bold">Sticker & Băng keo</span>
                          <span className="font-mono-meta text-[9px] uppercase">
                            {activeFamilyBestiesStickers ? "BẬT" : "TẮT"}
                          </span>
                        </div>
                        <span
                          className={`text-[9.5px] ${
                            activeFamilyBestiesStickers ? "text-white/85" : "text-[#6D635B]"
                          }`}
                        >
                          Hình khối Pop-Art & washi
                        </span>
                      </button>
                    )}

                    {activeTemplate === "family-world" && (
                      <button
                        type="button"
                        onClick={() =>
                          updatePageExtra(
                            activeIndex,
                            "fwShowStickers",
                            activeFamilyWorldStickers ? "false" : "true"
                          )
                        }
                        className={`flex flex-col gap-0.5 rounded-xl border p-2.5 text-left transition cursor-pointer ${
                          activeFamilyWorldStickers
                            ? "border-[#343A40] bg-[#343A40] text-[#FFE58A]"
                            : "border-black/10 bg-[#FAF8F5] text-[#1B1C1A]"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-bold">Sticker & Băng keo</span>
                          <span className="font-mono-meta text-[9px] uppercase">
                            {activeFamilyWorldStickers ? "BẬT" : "TẮT"}
                          </span>
                        </div>
                        <span
                          className={`text-[9.5px] ${
                            activeFamilyWorldStickers ? "text-[#FFF9EC]/80" : "text-[#6D635B]"
                          }`}
                        >
                          Doodle, washi & giấy cắt pastel
                        </span>
                      </button>
                    )}

                    {activeTemplate === "love-cosmos" && (
                      <button
                        type="button"
                        onClick={() =>
                          updatePageExtra(
                            activeIndex,
                            "lcShowStars",
                            activeLoveCosmosStars ? "false" : "true"
                          )
                        }
                        className={`flex flex-col gap-0.5 rounded-xl border p-2.5 text-left transition cursor-pointer ${
                          activeLoveCosmosStars
                            ? "border-[#111A3A] bg-[#111A3A] text-[#F7E77D]"
                            : "border-black/10 bg-[#FAF8F5] text-[#1B1C1A]"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-bold">Chòm sao & Tem bạc</span>
                          <span className="font-mono-meta text-[9px] uppercase">
                            {activeLoveCosmosStars ? "BẬT" : "TẮT"}
                          </span>
                        </div>
                        <span
                          className={`text-[9.5px] ${
                            activeLoveCosmosStars ? "text-[#DDE6F5]/80" : "text-[#6D635B]"
                          }`}
                        >
                          Đường sao & băng keo ánh sao
                        </span>
                      </button>
                    )}

                    {activeTemplate === "love-green" && (
                      <button
                        type="button"
                        onClick={() =>
                          updatePageExtra(
                            activeIndex,
                            "lgShowWashi",
                            activeLoveGreenWashi ? "false" : "true"
                          )
                        }
                        className={`flex flex-col gap-0.5 rounded-xl border p-2.5 text-left transition cursor-pointer ${
                          activeLoveGreenWashi
                            ? "border-[#21664B] bg-[#21664B] text-[#FFFDF3]"
                            : "border-black/10 bg-[#FAF8F5] text-[#1B1C1A]"
                        }`}
                      >
                        <div className="text-[11px] font-semibold leading-tight">Washi &amp; Sticker Lá</div>
                        <div className="text-[9.5px] opacity-75">Băng keo sương, tim lá &amp; la bàn</div>
                      </button>
                    )}
                    {activeTemplate === "love-night" && (
                      <button
                        type="button"
                        onClick={() =>
                          updatePageExtra(
                            activeIndex,
                            "lnShowChrome",
                            activeLoveNightChrome ? "false" : "true"
                          )
                        }
                        className={`flex flex-col gap-0.5 rounded-xl border p-2.5 text-left transition cursor-pointer ${
                          activeLoveNightChrome
                            ? "border-[#FF416C] bg-[#17152F] text-[#F7F5FF]"
                            : "border-black/10 bg-[#FAF8F5] text-[#1B1C1A]"
                        }`}
                      >
                        <div className="text-[11px] font-semibold leading-tight">Tem Chrome &amp; Băng Keo</div>
                        <div className="text-[9.5px] opacity-75">Sao chrome, tim 8-bit &amp; washi</div>
                      </button>
                    )}
                    {activeTemplate === "love-sunday" && (
                      <button
                        type="button"
                        onClick={() =>
                          updatePageExtra(
                            activeIndex,
                            "losShowStripes",
                            activeLoveSundayStripes ? "false" : "true"
                          )
                        }
                        className={`flex flex-col gap-0.5 rounded-xl border p-2.5 text-left transition cursor-pointer ${
                          activeLoveSundayStripes
                            ? "border-[#507D78] bg-[#507D78] text-[#F5F0DF]"
                            : "border-black/10 bg-[#FAF8F5] text-[#1B1C1A]"
                        }`}
                      >
                        <div className="text-[11px] font-semibold leading-tight">Sọc Xanh &amp; Tem Chanh</div>
                        <div className="text-[9.5px] opacity-75">Họa tiết Địa Trung Hải</div>
                      </button>
                    )}
                    {activeTemplate === "love-story" && (
                      <button
                        type="button"
                        onClick={() =>
                          updatePageExtra(
                            activeIndex,
                            "lsShowDecor",
                            activeLoveStoryDecor ? "false" : "true"
                          )
                        }
                        className={`flex flex-col gap-0.5 rounded-xl border p-2.5 text-left transition cursor-pointer ${
                          activeLoveStoryDecor
                            ? "border-[#803D50] bg-[#803D50] text-[#FFF8F0]"
                            : "border-black/10 bg-[#FAF8F5] text-[#1B1C1A]"
                        }`}
                      >
                        <div className="text-[11px] font-semibold leading-tight">Hoa ép &amp; Washi Tape</div>
                        <div className="text-[9.5px] opacity-75">Hoa góc giấy &amp; dải băng keo</div>
                      </button>
                    )}
                    {activeTemplate === "pet-couture" && (
                      <button
                        type="button"
                        onClick={() =>
                          updatePageExtra(
                            activeIndex,
                            "pcoutShowRules",
                            activePetCoutureRules ? "false" : "true"
                          )
                        }
                        className={`flex flex-col gap-0.5 rounded-xl border p-2.5 text-left transition cursor-pointer ${
                          activePetCoutureRules
                            ? "border-[#C6A875] bg-[#171717] text-[#F4F0E8]"
                            : "border-black/10 bg-[#FAF8F5] text-[#1B1C1A]"
                        }`}
                      >
                        <div className="text-[11px] font-semibold leading-tight">Đường viền Couture</div>
                        <div className="text-[9.5px] opacity-75">Khung chỉ vàng ánh kim</div>
                      </button>
                    )}
                    {activeTemplate === "pet-wild" && (
                      <button
                        type="button"
                        onClick={() =>
                          updatePageExtra(
                            activeIndex,
                            "wwShowBotanicals",
                            activePetWildBotanicals ? "false" : "true"
                          )
                        }
                        className={`flex flex-col gap-0.5 rounded-xl border p-2.5 text-left transition cursor-pointer ${
                          activePetWildBotanicals
                            ? "border-[#344C3B] bg-[#344C3B] text-[#F3EFE3]"
                            : "border-black/10 bg-[#FAF8F5] text-[#1B1C1A]"
                        }`}
                      >
                        <div className="text-[11px] font-semibold leading-tight">Lá ép &amp; Thực vật</div>
                        <div className="text-[9.5px] opacity-75">Họa tiết góc thảo mộc</div>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() =>
                        updatePageExtra(
                          activeIndex,
                          "sunlight",
                          getSunlightEnabled(activePage) ? "false" : "true"
                        )
                      }
                      className={`flex flex-col gap-0.5 rounded-xl border p-2.5 text-left transition cursor-pointer ${
                        getSunlightEnabled(activePage)
                          ? "border-[#1B1C1A] bg-[#1B1C1A] text-white"
                          : "border-black/10 bg-[#FAF8F5] text-[#1B1C1A]"
                      }`}
                    >
                      <div className="text-[11px] font-semibold leading-tight">Ánh nắng qua cửa sổ</div>
                      <div className="text-[9.5px] opacity-75">Vệt sáng nghiêng nhẹ trên giấy</div>
                    </button>
                  </div>
                </div>

                <div className="border-t border-black/8 pt-3">
                  <div className="mb-1.5 font-mono-meta text-[9.5px] uppercase tracking-wider text-[#8A726C]">
                    Dấu ấn kỷ niệm (Bấm thẳng lên chân trang để sửa)
                  </div>
                  <div className="grid grid-cols-3 gap-1.5">
                    {(
                      [
                        { key: "showGps", label: "Tọa độ GPS", desc: "Kinh độ & địa điểm", Icon: Crosshair },
                        { key: "showWeather", label: "Thời tiết & giờ", desc: "Nhiệt độ lúc chụp", Icon: CloudSun },
                        { key: "showMusic", label: "Nhạc đang nghe", desc: "1 dòng chân trang", Icon: Disc3 },
                      ] as const
                    ).map(({ key, label, desc, Icon }) => {
                      const isAct = activePage.extras?.[key] === "true";
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() =>
                            updatePageExtra(activeIndex, key, isAct ? "false" : "true")
                          }
                          className={`flex flex-col gap-1 rounded-xl border p-2.5 text-left transition cursor-pointer ${
                            isAct
                              ? "border-[#1B1C1A] bg-[#1B1C1A] text-white"
                              : "border-black/10 bg-[#FAF8F5] text-[#1B1C1A]"
                          }`}
                        >
                          <Icon className="h-3.5 w-3.5" />
                          <div className="text-[11px] font-semibold leading-tight">{label}</div>
                          <div className="text-[9.5px] opacity-70">{desc}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-3.5">
                <div>
                  <div className="mb-1.5 font-mono-meta text-[9.5px] uppercase tracking-wider text-[#8A726C]">
                    Điểm nhấn dàn trang (Kinfolk / Cereal)
                  </div>
                  <div className="grid grid-cols-3 gap-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        updatePageExtra(
                          activeIndex,
                          "dropCap",
                          activePage.extras?.dropCap === "true" ? "false" : "true"
                        )
                      }
                      className={`flex flex-col gap-1 rounded-xl border p-2.5 text-left transition cursor-pointer ${
                        activePage.extras?.dropCap === "true"
                          ? "border-[#9D3D26] bg-[#FAF0EB] text-[#9D3D26]"
                          : "border-black/10 bg-[#FAF8F5] text-[#1B1C1A]"
                      }`}
                    >
                      <Type className="h-3.5 w-3.5" />
                      <div className="text-[11.5px] font-semibold leading-tight">Chữ thả lớn</div>
                      <div className="text-[9.5px] opacity-70">Drop Cap đầu đoạn</div>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        updatePageExtra(
                          activeIndex,
                          "filmFrame",
                          activePage.extras?.filmFrame === "true" ? "false" : "true"
                        )
                      }
                      className={`flex flex-col gap-1 rounded-xl border p-2.5 text-left transition cursor-pointer ${
                        activePage.extras?.filmFrame === "true"
                          ? "border-[#9D3D26] bg-[#FAF0EB] text-[#9D3D26]"
                          : "border-black/10 bg-[#FAF8F5] text-[#1B1C1A]"
                      }`}
                    >
                      <Film className="h-3.5 w-3.5" />
                      <div className="text-[11.5px] font-semibold leading-tight">
                        Khung phim 35mm
                      </div>
                      <div className="text-[9.5px] opacity-70">Viền Kodak Portra</div>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const nextL =
                          activeEdLayout === "fullbleed" ? "asymmetric" : "fullbleed";
                        updatePageExtra(activeIndex, "editorialLayout", nextL);
                        showToast(
                          nextL === "fullbleed"
                            ? "Đã bật chế độ Ảnh tràn gáy!"
                            : "Đã quay lại bố cục chuẩn"
                        );
                      }}
                      className={`flex flex-col gap-1 rounded-xl border p-2.5 text-left transition cursor-pointer ${
                        activeEdLayout === "fullbleed"
                          ? "border-[#9D3D26] bg-[#FAF0EB] text-[#9D3D26]"
                          : "border-black/10 bg-[#FAF8F5] text-[#1B1C1A]"
                      }`}
                    >
                      <Maximize2 className="h-3.5 w-3.5" />
                      <div className="text-[11.5px] font-semibold leading-tight">Ảnh tràn gáy</div>
                      <div className="text-[9.5px] opacity-70">Xuyên 2 trang mở đôi</div>
                    </button>
                  </div>
                </div>

                <div className="border-t border-black/8 pt-3">
                  <div className="mb-1.5 font-mono-meta text-[9.5px] uppercase tracking-wider text-[#8A726C]">
                    Dấu ấn hành trình (Bấm thẳng lên giấy để sửa)
                  </div>
                  <div className="grid grid-cols-3 gap-1.5">
                    {(
                      [
                        { key: "showGps", label: "Tọa độ GPS", desc: "Kinh độ & độ cao", Icon: Crosshair },
                        { key: "showWeather", label: "Thời tiết & giờ", desc: "Nhiệt độ lúc chụp", Icon: CloudSun },
                        { key: "showMusic", label: "Nhạc đang nghe", desc: "1 dòng chân trang", Icon: Disc3 },
                      ] as const
                    ).map(({ key, label, desc, Icon }) => {
                      const isAct = activePage.extras?.[key] === "true";
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() =>
                            updatePageExtra(activeIndex, key, isAct ? "false" : "true")
                          }
                          className={`flex flex-col gap-1 rounded-xl border p-2.5 text-left transition cursor-pointer ${
                            isAct
                              ? "border-[#1B1C1A] bg-[#1B1C1A] text-white"
                              : "border-black/10 bg-[#FAF8F5] text-[#1B1C1A]"
                          }`}
                        >
                          <Icon className="h-3.5 w-3.5" />
                          <div className="text-[11.5px] font-semibold leading-tight">{label}</div>
                          <div className="text-[9.5px] opacity-70">{desc}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Popover: Smart Auto-Layout */}
        {openPopover === "autofill" && activePage && (
          <div className="mb-2.5 mx-auto w-[min(450px,92vw)] rounded-2xl border border-black/10 bg-white/98 p-4 shadow-xl backdrop-blur-md">
            <div className="mb-2.5 flex items-center justify-between">
              <span
                className="font-mono-meta text-[10px] font-semibold uppercase tracking-[0.18em]"
                style={{ color: bookAccentHex }}
              >
                Tự dàn trang thông minh · {activeTemplateMeta.shortName}
              </span>
              <button
                type="button"
                onClick={() => setOpenPopover(null)}
                className="rounded-full p-1 text-[#56423D] hover:bg-black/5 cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="mb-3 space-y-1.5 rounded-xl border border-[#EAE2D9] bg-[#FAF8F5] px-3 py-2 text-[11.5px]">
              <div className="flex items-center justify-between">
                <span className="text-[#56423D]">
                  Đã xếp{" "}
                  <strong className="font-semibold text-[#1B1C1A]">
                    {photos.length - unusedPhotos.length}/{photos.length}
                  </strong>{" "}
                  ảnh
                </span>
                <span
                  className="font-mono-meta text-[10.5px] font-semibold"
                  style={{ color: unusedPhotos.length > 0 ? bookAccentHex : "#4C6544" }}
                >
                  {unusedPhotos.length > 0
                    ? `Còn ${unusedPhotos.length} ảnh chưa lên trang`
                    : "Đã xếp đủ ảnh"}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2 border-t border-black/5 pt-1.5 text-[10.5px] text-[#6D5D53]">
                {analyzingPhotos ? (
                  <span className="inline-flex items-center gap-1.5 text-[#9D3D26]">
                    <Loader2 className="h-3 w-3 animate-spin" />
                    Đang nhận diện hướng ảnh &amp; người / cảnh...
                  </span>
                ) : analysisStats.ready ? (
                  <>
                    <span>👤 {analysisStats.person} người</span>
                    <span>·</span>
                    <span>🏞️ {analysisStats.scenery} cảnh</span>
                    <span>·</span>
                    <span>↕ {analysisStats.portrait} dọc / ↔ {analysisStats.landscape} ngang</span>
                    {analysisStats.sceneClusters > 0 && (
                      <>
                        <span>·</span>
                        <span className="font-medium text-[#9D3D26]">
                          {analysisStats.sceneClusters} cụm cùng bối cảnh
                        </span>
                      </>
                    )}
                  </>
                ) : (
                  <span>Đang quét ảnh người, cảnh &amp; phát hiện ảnh chụp trùng góc</span>
                )}
              </div>
            </div>

            <div className="mb-3">
              <p className="mb-1.5 font-mono-meta text-[9.5px] uppercase tracking-[0.16em] text-[#8A726C]">
                Nhịp dàn trang
              </p>
              <div className="grid grid-cols-3 gap-1.5">
                {(
                  [
                    { id: "airy", title: "Thoáng", sub: "1–2 ảnh/trang" },
                    { id: "balanced", title: "Cân bằng", sub: "2–4 ảnh/trang" },
                    { id: "dense", title: "Gọn nhiều", sub: "3–6 ảnh/trang" },
                  ] as const
                ).map((opt) => {
                  const act = autoDensity === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setAutoDensity(opt.id)}
                      style={act ? { borderColor: bookAccentHex, backgroundColor: `${bookAccentHex}12` } : undefined}
                      className={`rounded-xl border px-2.5 py-2 text-left transition cursor-pointer ${
                        act
                          ? "text-[#1B1C1A]"
                          : "border-black/10 bg-[#FAF8F5] text-[#56423D] hover:border-black/25"
                      }`}
                    >
                      <div className="text-[11.5px] font-semibold">{opt.title}</div>
                      <div className="text-[10px] opacity-75">{opt.sub}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Cloudinary AI face-crop vs contain selector */}
            <div className="mb-2.5">
              <p className="mb-1.5 font-mono-meta text-[9.5px] uppercase tracking-[0.16em] text-[#8A726C]">
                Cách căn khung ảnh
              </p>
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() => handleChangeAutoFitMode("smart-crop")}
                  style={
                    autoFitMode === "smart-crop"
                      ? { borderColor: bookAccentHex, backgroundColor: `${bookAccentHex}12` }
                      : undefined
                  }
                  className={`rounded-xl border px-2.5 py-2 text-left transition cursor-pointer ${
                    autoFitMode === "smart-crop"
                      ? "text-[#1B1C1A]"
                      : "border-black/10 bg-[#FAF8F5] text-[#56423D] hover:border-black/25"
                  }`}
                >
                  <div className="text-[11.5px] font-semibold">AI căn mặt (Cloudinary)</div>
                  <div className="text-[10px] opacity-75">Tràn khung đẹp, không cắt đầu</div>
                </button>
                <button
                  type="button"
                  onClick={() => handleChangeAutoFitMode("contain")}
                  style={
                    autoFitMode === "contain"
                      ? { borderColor: bookAccentHex, backgroundColor: `${bookAccentHex}12` }
                      : undefined
                  }
                  className={`rounded-xl border px-2.5 py-2 text-left transition cursor-pointer ${
                    autoFitMode === "contain"
                      ? "text-[#1B1C1A]"
                      : "border-black/10 bg-[#FAF8F5] text-[#56423D] hover:border-black/25"
                  }`}
                >
                  <div className="text-[11.5px] font-semibold">Giữ nguyên ảnh gốc</div>
                  <div className="text-[10px] opacity-75">Hiển thị 100%, không cắt mép</div>
                </button>
              </div>
            </div>

            {/* 3-way scene/pose grouping vs dedupe selector */}
            <div className="mb-3">
              <p className="mb-1.5 font-mono-meta text-[9.5px] uppercase tracking-[0.16em] text-[#8A726C]">
                Xử lý ảnh cùng bối cảnh / đổi dáng
              </p>
              <div className="grid grid-cols-3 gap-1.5">
                {(
                  [
                    {
                      id: "group-poses",
                      title: "Gom chung trang",
                      sub: "Cùng cảnh · bỏ ảnh trùng",
                    },
                    {
                      id: "dedupe",
                      title: "Lọc ảnh trùng",
                      sub:
                        analysisStats.duplicates > 0
                          ? `Bỏ ~${analysisStats.duplicates} tấm`
                          : "Giữ 1 tấm/loạt",
                    },
                    {
                      id: "spread",
                      title: "Tách khác trang",
                      sub: "Giữ hết, xếp xa",
                    },
                  ] as const
                ).map((opt) => {
                  const act = burstMode === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setBurstMode(opt.id)}
                      style={
                        act
                          ? { borderColor: bookAccentHex, backgroundColor: `${bookAccentHex}12` }
                          : undefined
                      }
                      className={`rounded-xl border px-2 py-2 text-left transition cursor-pointer ${
                        act
                          ? "text-[#1B1C1A]"
                          : "border-black/10 bg-[#FAF8F5] text-[#56423D] hover:border-black/25"
                      }`}
                    >
                      <div className="text-[11px] font-semibold leading-tight">{opt.title}</div>
                      <div className="mt-0.5 text-[9.5px] opacity-75">{opt.sub}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <button
                type="button"
                disabled={unusedPhotos.length === 0 || analyzingPhotos}
                onClick={() => void handleAutoLayout("unused")}
                style={{ backgroundColor: bookAccentHex }}
                className="flex w-full items-center justify-center gap-2 rounded-xl px-3.5 py-2.5 text-[12.5px] font-semibold text-white shadow-sm transition hover:opacity-90 disabled:opacity-45 cursor-pointer"
              >
                <Wand2 className="h-4 w-4" />
                <span>
                  {unusedPhotos.length > 0
                    ? `Tự dàn ${unusedPhotos.length} ảnh chưa lên trang`
                    : "Không còn ảnh chưa xếp"}
                </span>
              </button>
              <button
                type="button"
                disabled={photos.length === 0 || analyzingPhotos}
                onClick={() => void handleAutoLayout("rebuild")}
                className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-black/10 bg-[#FAF8F5] px-3 py-2 text-[11.5px] font-medium text-[#56423D] transition hover:bg-[#F3EFE9] disabled:opacity-45 cursor-pointer"
              >
                <span>Dàn lại toàn bộ cuốn sổ ({photos.length} ảnh)</span>
              </button>
            </div>
            <p className="mt-2 text-center text-[10.5px] text-[#8A726C]">
              Ảnh người tự lấy nét phía trên vào khung dọc/vuông; ảnh cảnh ưu tiên khung ngang rộng.
            </p>
          </div>
        )}

        {/* Popover: AI Story & Caption Writer */}
        {openPopover === "ai-story" && activePage && (
          <div className="mb-2.5 mx-auto w-[min(430px,92vw)] max-h-[72vh] overflow-y-auto rounded-2xl border border-black/10 bg-white/98 p-4 shadow-xl backdrop-blur-md">
            <div className="mb-2.5 flex items-center justify-between">
              <span
                className="inline-flex items-center gap-1.5 font-mono-meta text-[10px] font-semibold uppercase tracking-[0.18em]"
                style={{ color: bookAccentHex }}
              >
                <Sparkles className="h-3.5 w-3.5" />
                AI nhìn ảnh viết tiêu đề &amp; tâm sự
              </span>
              <button
                type="button"
                onClick={() => setOpenPopover(null)}
                className="rounded-full p-1 text-[#56423D] hover:bg-black/5 cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {aiKeyMissing && (
              <div className="mb-3 rounded-xl border border-amber-300 bg-amber-50 px-3 py-2.5 text-[11.5px] leading-relaxed text-amber-900">
                <p className="font-semibold">Cần thêm GEMINI_API_KEY để AI xem ảnh</p>
                <p className="mt-0.5 text-[11px]">
                  Lấy key miễn phí tại <strong>aistudio.google.com</strong>, thêm dòng{" "}
                  <code className="rounded bg-amber-100 px-1 py-0.5 text-[10.5px]">
                    GEMINI_API_KEY=AIza...
                  </code>{" "}
                  vào file <code className="rounded bg-amber-100 px-1 py-0.5 text-[10.5px]">.env</code> rồi chạy lại{" "}
                  <code className="rounded bg-amber-100 px-1 py-0.5 text-[10.5px]">npm run dev</code>.
                </p>
              </div>
            )}

            <div className="mb-3">
              <p className="mb-1.5 font-mono-meta text-[9.5px] uppercase tracking-[0.16em] text-[#8A726C]">
                Chọn giọng văn
              </p>
              <div className="grid grid-cols-3 gap-1.5">
                {(
                  [
                    { id: "poetic", title: "Nhật ký ấm áp", sub: "Sâu lắng, tự nhiên" },
                    { id: "playful", title: "Bạn thân vui", sub: "Dí dỏm, gần gũi" },
                    { id: "editorial", title: "Tạp chí", sub: "Tinh giản, sắc sảo" },
                  ] as const
                ).map((opt) => {
                  const act = aiTone === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setAiTone(opt.id)}
                      style={
                        act
                          ? { borderColor: bookAccentHex, backgroundColor: `${bookAccentHex}12` }
                          : undefined
                      }
                      className={`rounded-xl border px-2 py-2 text-left transition cursor-pointer ${
                        act
                          ? "text-[#1B1C1A]"
                          : "border-black/10 bg-[#FAF8F5] text-[#56423D] hover:border-black/25"
                      }`}
                    >
                      <div className="text-[11px] font-semibold leading-tight">{opt.title}</div>
                      <div className="mt-0.5 text-[9.5px] opacity-75">{opt.sub}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mb-3">
              <p className="mb-1 font-mono-meta text-[9.5px] uppercase tracking-[0.16em] text-[#8A726C]">
                Gợi ý bối cảnh cho AI (tùy chọn)
              </p>
              <input
                type="text"
                value={aiCustomPrompt}
                onChange={(e) => setAiCustomPrompt(e.target.value)}
                placeholder="Vd: Chuyến đi Nam Du cùng nhóm bạn 5 đứa, thích giọng vui..."
                className="w-full rounded-xl border border-black/10 bg-[#FAF8F5] px-3 py-2 text-[12px] text-[#1B1C1A] placeholder:text-[#8A726C]/70 focus:border-black/25 focus:outline-none"
              />
            </div>

            <div className="mb-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11.5px] text-[#56423D]">
              <label className="inline-flex items-center gap-1.5 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={aiIncludeCaptions}
                  onChange={(e) => setAiIncludeCaptions(e.target.checked)}
                  className="rounded border-black/20"
                />
                <span>Viết luôn chú thích dưới từng ảnh</span>
              </label>
              <label className="inline-flex items-center gap-1.5 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={aiOnlyEmpty}
                  onChange={(e) => setAiOnlyEmpty(e.target.checked)}
                  className="rounded border-black/20"
                />
                <span>Chỉ điền trang trống</span>
              </label>
            </div>

            {aiWritingProgress && (
              <div className="mb-3 flex items-center gap-2 rounded-xl border border-black/10 bg-[#FAF8F5] px-3 py-2 text-[11.5px] font-medium text-[#56423D]">
                <Loader2 className="h-3.5 w-3.5 animate-spin shrink-0" style={{ color: bookAccentHex }} />
                <span>{aiWritingProgress}</span>
              </div>
            )}

            <div className="flex flex-col gap-2">
              <button
                type="button"
                disabled={Boolean(aiWritingProgress)}
                onClick={() => void handleAiWriteStories("current")}
                style={{ backgroundColor: bookAccentHex }}
                className="flex w-full items-center justify-center gap-2 rounded-xl px-3.5 py-2.5 text-[12.5px] font-semibold text-white shadow-sm transition hover:opacity-90 disabled:opacity-45 cursor-pointer"
              >
                <Sparkles className="h-4 w-4" />
                <span>
                  {readingMode === "spread"
                    ? "Nhìn ảnh & viết cho cặp trang đang mở"
                    : `Nhìn ảnh & viết cho Trang ${String(activeIndex + 1).padStart(2, "0")}`}
                </span>
              </button>
              <button
                type="button"
                disabled={Boolean(aiWritingProgress)}
                onClick={() => void handleAiWriteStories("all")}
                className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-black/10 bg-[#FAF8F5] px-3 py-2 text-[11.5px] font-medium text-[#56423D] transition hover:bg-[#F3EFE9] disabled:opacity-45 cursor-pointer"
              >
                <span>Viết tự động cho toàn bộ cuốn sổ ({pages.length} trang)</span>
              </button>
            </div>
            <p className="mt-2 text-center text-[10.5px] text-[#8A726C]">
              Giữ nguyên 100% ảnh &amp; bố cục hiện tại · Bấm Cmd+Z nếu muốn quay lại bản cũ.
            </p>
          </div>
        )}

        {/* Popover: Smart Keepsakes Builder */}
        {openPopover === "keepsake" && activePage && (
          <KeepsakeBuilderPopover
            tripId={tripId}
            tripTitle={tripTitle}
            pageDate={activePage.date}
            pageLocation={activePage.location}
            accentHex={bookAccentHex}
            existingArtifacts={activePage.artifacts || []}
            onAddArtifact={(art) =>
              updatePageAt(activeIndex, (prev) => ({
                ...prev,
                artifacts: [...(prev.artifacts || []), art],
              }))
            }
            onDeleteArtifact={(artId) =>
              updatePageAt(activeIndex, (prev) => ({
                ...prev,
                artifacts: (prev.artifacts || []).filter((a) => a.id !== artId),
              }))
            }
            onClose={() => setOpenPopover(null)}
            showToast={showToast}
          />
        )}

        {/* Popover: Photo Picker / Upload */}
        {openPopover === "photo" && (
          <div className="mb-2.5 mx-auto w-[min(440px,92vw)] max-h-[65vh] overflow-y-auto rounded-2xl border border-black/10 bg-white/98 p-3.5 shadow-xl backdrop-blur-md">
            <div className="mb-2.5 flex items-center justify-between">
              <span
                className="font-mono-meta text-[10px] font-semibold uppercase tracking-[0.18em]"
                style={{ color: bookAccentHex }}
              >
                Chọn ảnh · Trang {String(photoTarget.pageIndex + 1).padStart(2, "0")} (Khung{" "}
                {photoTarget.slotIndex + 1})
              </span>
              <button
                type="button"
                onClick={() => setOpenPopover(null)}
                className="rounded-full p-1 text-[#56423D] hover:bg-black/5 cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="mb-3 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={onTriggerUpload}
                disabled={uploadingPhoto}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-dashed border-[#9D3D26]/45 bg-[#FAF6F2] px-3 py-2 text-[12px] font-medium text-[#9D3D26] transition hover:border-[#9D3D26] hover:bg-[#FAF0EB] cursor-pointer disabled:opacity-50"
              >
                {uploadingPhoto ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Upload className="h-3.5 w-3.5" />
                )}
                <span>{uploadingPhoto ? "Đang tải lên..." : "Tải ảnh mới từ máy"}</span>
              </button>
              {currentTargetPhotoId && onCyclePhotoFilter && (
                <button
                  type="button"
                  onClick={() => onCyclePhotoFilter(currentTargetPhotoId)}
                  className="inline-flex items-center gap-1 rounded-xl border border-black/10 bg-[#FAF8F5] px-2.5 py-2 text-[11px] font-medium text-[#1B1C1A] hover:bg-[#F3EFE9] cursor-pointer"
                >
                  <Wand2 className="h-3.5 w-3.5" />
                  <span>Lọc màu</span>
                </button>
              )}
              {currentTargetPhotoId && (
                <button
                  type="button"
                  onClick={handleRemovePhotoFromSlot}
                  className="inline-flex items-center gap-1 rounded-xl border border-black/10 bg-[#FAF8F5] px-2.5 py-2 text-[11px] font-medium text-[#BA1A1A] hover:bg-[#FFDAD6]/40 cursor-pointer"
                >
                  <span>Gỡ ảnh</span>
                </button>
              )}
            </div>

            {currentTargetPhotoId && (
              <div className="mb-3 flex items-center justify-between gap-2 rounded-xl border border-black/8 bg-[#FAF8F5] px-3 py-2">
                <span className="font-mono-meta text-[9.5px] uppercase tracking-wider text-[#6D5D53]">
                  Điểm lấy nét ảnh
                </span>
                <div className="inline-flex rounded-full bg-white p-0.5 border border-black/10">
                  {PHOTO_FOCAL_OPTIONS.map((opt) => {
                    const activeFocal: PhotoFocalPos =
                      pages[photoTarget.pageIndex]?.photoFocals?.[currentTargetPhotoId] || "center";
                    const isAct = activeFocal === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => handleSetPhotoFocal(opt.id)}
                        className={`rounded-full px-2.5 py-0.5 text-[10.5px] font-medium transition cursor-pointer ${
                          isAct
                            ? "bg-[#1B1C1A] text-white font-semibold"
                            : "text-[#56423D] hover:text-[#1B1C1A]"
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Fine Zoom & Pan Controls */}
            {currentTargetPhotoId && (() => {
              const curTr = pages[photoTarget.pageIndex]?.photoTransforms?.[currentTargetPhotoId] || {};
              const scaleVal = curTr.scale ?? 1;
              const xVal = curTr.x ?? 0;
              const yVal = curTr.y ?? 0;
              const isModified = scaleVal !== 1 || xVal !== 0 || yVal !== 0;
              return (
                <div className="mb-3 space-y-2 rounded-xl border border-black/8 bg-[#FAF8F5] px-3 py-2.5">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1 font-mono-meta text-[9.5px] uppercase tracking-wider text-[#6D5D53]">
                      <ZoomIn className="h-3 w-3" />
                      Thu phóng &amp; Căn vị trí
                    </span>
                    {isModified && (
                      <button
                        type="button"
                        onClick={() => handleUpdatePhotoTransform(null)}
                        className="inline-flex items-center gap-1 text-[10px] font-medium text-[#9D3D26] hover:underline cursor-pointer"
                      >
                        <RotateCcw className="h-2.5 w-2.5" />
                        Đặt lại
                      </button>
                    )}
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-[10px] text-[#56423D]">
                    <label className="flex flex-col gap-1">
                      <span>Phóng {Math.round(scaleVal * 100)}%</span>
                      <input
                        type="range"
                        min={1}
                        max={1.6}
                        step={0.05}
                        value={scaleVal}
                        onChange={(e) =>
                          handleUpdatePhotoTransform({ scale: parseFloat(e.target.value) })
                        }
                        className="w-full accent-[#9D3D26] cursor-pointer"
                      />
                    </label>
                    <label className="flex flex-col gap-1">
                      <span>Ngang {xVal > 0 ? `+${xVal}%` : `${xVal}%`}</span>
                      <input
                        type="range"
                        min={-25}
                        max={25}
                        step={1}
                        value={xVal}
                        onChange={(e) =>
                          handleUpdatePhotoTransform({ x: parseInt(e.target.value, 10) })
                        }
                        className="w-full accent-[#9D3D26] cursor-pointer"
                      />
                    </label>
                    <label className="flex flex-col gap-1">
                      <span>Dọc {yVal > 0 ? `+${yVal}%` : `${yVal}%`}</span>
                      <input
                        type="range"
                        min={-25}
                        max={25}
                        step={1}
                        value={yVal}
                        onChange={(e) =>
                          handleUpdatePhotoTransform({ y: parseInt(e.target.value, 10) })
                        }
                        className="w-full accent-[#9D3D26] cursor-pointer"
                      />
                    </label>
                  </div>
                </div>
              );
            })()}

            {/* Quick Swap between photos on active page */}
            {(() => {
              const pgPhotos = (pages[photoTarget.pageIndex]?.photoIds || [])
                .map((pid, si) => ({ pid, si, ph: photoMap.get(pid) }))
                .filter((item): item is { pid: string; si: number; ph: OpenPhotoItem } => Boolean(item.ph));
              if (pgPhotos.length < 2) return null;
              return (
                <div className="mb-3 rounded-xl border border-black/8 bg-[#FAF8F5] px-3 py-2">
                  <div className="mb-1.5 flex items-center justify-between text-[10px] text-[#6D5D53]">
                    <span className="inline-flex items-center gap-1 font-mono-meta uppercase tracking-wider">
                      <ArrowLeftRight className="h-3 w-3" />
                      Đổi chỗ ảnh trong trang
                    </span>
                    <span className="text-[9.5px] text-[#94877F]">
                      {swapPick ? "Bấm ảnh thứ 2 để hoán đổi" : "Bấm chọn 2 ảnh hoặc kéo thả trực tiếp"}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
                    {pgPhotos.map(({ pid, si, ph }) => {
                      const isPicked =
                        swapPick?.pageIndex === photoTarget.pageIndex &&
                        swapPick?.slotIndex === si;
                      return (
                        <button
                          key={`${pid}-${si}`}
                          type="button"
                          onClick={() => {
                            if (!swapPick) {
                              setSwapPick({ pageIndex: photoTarget.pageIndex, slotIndex: si });
                            } else if (
                              swapPick.pageIndex === photoTarget.pageIndex &&
                              swapPick.slotIndex === si
                            ) {
                              setSwapPick(null);
                            } else {
                              handleSwapPhotoSlots(
                                swapPick.pageIndex,
                                swapPick.slotIndex,
                                photoTarget.pageIndex,
                                si
                              );
                            }
                          }}
                          style={isPicked ? { borderColor: bookAccentHex } : undefined}
                          className={`relative h-11 w-11 shrink-0 overflow-hidden rounded-lg border-2 transition cursor-pointer ${
                            isPicked ? "ring-2 ring-[#9D3D26]/40 scale-95" : "border-white shadow-2xs"
                          }`}
                        >
                          <img src={ph.imageUrl} alt="" className="h-full w-full object-cover" />
                          <span className="absolute bottom-0.5 right-0.5 rounded bg-black/65 px-1 font-mono-meta text-[8.5px] text-white">
                            {si + 1}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })()}

            {unusedPhotos.length >= 2 && (
              <button
                type="button"
                onClick={() => setOpenPopover("autofill")}
                style={{ borderColor: `${bookAccentHex}45`, color: bookAccentHex }}
                className="mb-2.5 flex w-full items-center justify-between rounded-xl border bg-[#FAF8F5] px-3 py-2 text-[11.5px] font-semibold transition hover:bg-[#F3EFE9] cursor-pointer"
              >
                <span className="inline-flex items-center gap-1.5">
                  <Wand2 className="h-3.5 w-3.5" />
                  Còn {unusedPhotos.length} ảnh chưa lên trang
                </span>
                <span className="text-[11px] underline underline-offset-2">
                  Tự dàn trang ngay →
                </span>
              </button>
            )}

            <div className="font-mono-meta text-[9.5px] uppercase tracking-wider text-[#8A726C] mb-1.5">
              Thư viện ảnh trong chuyến đi ({photos.length})
            </div>
            {photos.length === 0 ? (
              <div className="rounded-xl bg-[#FAF8F5] p-4 text-center text-[12px] text-[#6D5D53]">
                Chuyến đi chưa có ảnh nào. Hãy bấm “Tải ảnh mới từ máy” ở trên nhé.
              </div>
            ) : (
              <div className="grid grid-cols-4 gap-2">
                {photos.map((ph) => {
                  const selected = currentTargetPhotoId === ph.photoId;
                  return (
                    <button
                      key={ph.photoId}
                      type="button"
                      onClick={() => handleAssignPhoto(ph.photoId)}
                      className={`group overflow-hidden border transition cursor-pointer ${
                        selected
                          ? "border-[#9D3D26] ring-2 ring-[#9D3D26]/35"
                          : "border-black/10 hover:border-[#9D3D26]"
                      }`}
                    >
                      <img
                        src={ph.imageUrl}
                        alt={ph.caption || "Ảnh chuyến đi"}
                        className="aspect-square w-full object-cover transition group-hover:scale-105"
                        loading="lazy"
                        decoding="async"
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* Popover: Design Hub (Bố cục · Màu & Giấy · Chữ & Kiểu · Chi tiết) */}
        {openPopover === "design" && (
          <div className="mb-2.5 mx-auto w-[min(320px,92vw)] rounded-2xl border border-black/10 bg-white/98 p-3 shadow-xl backdrop-blur-md">
            <div className="mb-2 flex items-center justify-between px-1">
              <span
                className="font-mono-meta text-[10px] font-semibold uppercase tracking-[0.18em]"
                style={{ color: bookAccentHex }}
              >
                Thiết kế trang
              </span>
              <button
                type="button"
                onClick={() => setOpenPopover(null)}
                className="rounded-full p-1 text-[#56423D] hover:bg-black/5 cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {(
                [
                  { id: "layout", label: "Bố cục", sub: "Chia khung ảnh", icon: LayoutTemplate },
                  { id: "paper", label: "Màu & Giấy", sub: "Nền giấy, màu nhấn", icon: Palette },
                  { id: "typography", label: "Chữ & Kiểu", sub: "Font, kích thước", icon: Type },
                  { id: "editorial", label: "Chi tiết", sub: "GPS, thời tiết, nhạc", icon: Sparkles },
                ] as const
              ).map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setOpenPopover(item.id)}
                    className="flex items-start gap-2 rounded-xl border border-black/8 bg-[#FAF8F5] px-2.5 py-2 text-left transition hover:border-black/20 hover:bg-[#F3EFE9] cursor-pointer"
                  >
                    <Icon className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color: bookAccentHex }} />
                    <span className="min-w-0">
                      <span className="block text-[11.5px] font-semibold text-[#1B1C1A]">
                        {item.label}
                      </span>
                      <span className="block text-[9.5px] text-[#7D6D62]">{item.sub}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Popover: Export Hub (PDF chuẩn sách · PNG 2x · In nhanh) */}
        {openPopover === "export" && (
          <div className="mb-2.5 mx-auto w-[min(280px,90vw)] rounded-2xl border border-black/10 bg-white/98 p-2 shadow-xl backdrop-blur-md space-y-1">
            <button
              type="button"
              onClick={() => {
                setOpenPopover(null);
                setPrintBookletOpen(true);
              }}
              className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-[12.5px] font-semibold text-[#1B1C1A] hover:bg-[#F3EFE9] cursor-pointer"
            >
              <BookOpen className="h-4 w-4 shrink-0" style={{ color: bookAccentHex }} />
              <span>Xuất PDF chuẩn in sách</span>
            </button>
            <button
              type="button"
              disabled={exportingPng}
              onClick={() => {
                setOpenPopover(null);
                void handleExportPng();
              }}
              className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-[12.5px] font-medium text-[#1B1C1A] hover:bg-[#F3EFE9] disabled:opacity-50 cursor-pointer"
            >
              {exportingPng ? (
                <Loader2 className="h-4 w-4 shrink-0 animate-spin" style={{ color: bookAccentHex }} />
              ) : (
                <Download className="h-4 w-4 shrink-0 text-[#56423D]" />
              )}
              <span>{exportingPng ? "Đang xuất ảnh PNG..." : "Tải trang PNG nét cao (2x)"}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setOpenPopover(null);
                setTimeout(() => window.print(), 100);
              }}
              className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-[12.5px] font-medium text-[#56423D] hover:bg-[#F3EFE9] cursor-pointer"
            >
              <Printer className="h-4 w-4 shrink-0" />
              <span>In nhanh trang hiện tại</span>
            </button>
          </div>
        )}

        {/* Popover: More */}
        {openPopover === "more" && (
          <div className="mb-2.5 mx-auto w-[min(280px,90vw)] rounded-2xl border border-black/10 bg-white/98 p-2 shadow-xl backdrop-blur-md space-y-1">
            <button
              type="button"
              onClick={() => {
                setOpenPopover(null);
                onStartTour();
              }}
              className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-[12.5px] font-medium text-[#1B1C1A] hover:bg-[#F3EFE9] cursor-pointer"
            >
              <Play className="h-3.5 w-3.5 text-[#9D3D26]" />
              <span>Phát trình chiếu hành trình</span>
            </button>
            {canGuestbook && (
              <button
                type="button"
                onClick={() => {
                  setOpenPopover(null);
                  onOpenGuestbook();
                }}
                className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-[12.5px] font-medium text-[#1B1C1A] hover:bg-[#F3EFE9] cursor-pointer"
              >
                <HeartHandshake className="h-3.5 w-3.5 text-[#9D3D26]" />
                <span>Mở sổ lưu bút</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                setOpenPopover(null);
                onExitToFreeform();
              }}
              className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-[12.5px] font-medium text-[#56423D] hover:bg-[#F3EFE9] cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Chuyển sang Bàn vẽ tự do</span>
            </button>
          </div>
        )}

        {/* COMPACT FLOATING DOCK (or Clean Reader Mode Pill) */}
        {isCleanReader ? (
          <nav
            aria-label="Điều hướng đọc sổ"
            className="inline-flex max-w-[96vw] flex-nowrap items-center gap-1 rounded-full border border-black/10 bg-white/95 px-2.5 py-1.5 shadow-xl backdrop-blur-md"
          >
            <button
              type="button"
              onClick={goPrev}
              disabled={!canPrev}
              title="Trang trước (←)"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#1B1C1A] transition hover:bg-[#F3EFE9] disabled:opacity-25 cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setStoryboardOpen(true)}
              className="rounded-full px-2.5 py-1 font-mono-meta text-[11px] font-semibold text-[#1B1C1A] hover:bg-[#F3EFE9] cursor-pointer"
            >
              {readingMode === "cover"
                ? "Bìa sổ"
                : `Trang ${String(activeIndex + 1).padStart(2, "0")} / ${String(pages.length).padStart(2, "0")}`}
            </button>
            <button
              type="button"
              onClick={goNext}
              disabled={!canNext}
              title="Trang sau (→)"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#1B1C1A] transition hover:bg-[#F3EFE9] disabled:opacity-25 cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            <span className="mx-0.5 h-4 w-[1px] bg-black/10" />
            {(
              [
                { id: "cover", label: "Bìa" },
                { id: "spread", label: "Mở đôi" },
                { id: "single", label: "1 trang" },
              ] as const
            ).map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => {
                  if (m.id === "cover") {
                    closeBookToCover();
                  } else if (readingMode === "cover") {
                    setLastInnerMode(m.id);
                    setCoverExiting(true);
                    window.setTimeout(() => {
                      setReadingMode(m.id);
                      setCoverExiting(false);
                      triggerStageAnim("spread-in");
                    }, 210);
                  } else {
                    setLastInnerMode(m.id);
                    setReadingMode(m.id);
                    triggerStageAnim("spread-in");
                  }
                }}
                className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition cursor-pointer ${
                  readingMode === m.id
                    ? "bg-[#1B1C1A] text-white"
                    : "text-[#56423D] hover:bg-[#F3EFE9]"
                }`}
              >
                {m.label}
              </button>
            ))}
            {hasGpsPhotos && (
              <>
                <span className="mx-0.5 h-4 w-[1px] bg-black/10" />
                <button
                  type="button"
                  onClick={() => setReaderMapOpen(true)}
                  title="Xem bản đồ lộ trình GPS của chuyến đi"
                  className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium text-[#56423D] transition hover:bg-[#F3EFE9] hover:text-[#1B1C1A] cursor-pointer"
                >
                  <MapPin className="h-3.5 w-3.5" style={{ color: bookAccentHex }} />
                  <span>Bản đồ</span>
                </button>
              </>
            )}
            {canEdit && readerPreview && (
              <>
                <span className="mx-0.5 h-4 w-[1px] bg-black/10" />
                <button
                  type="button"
                  onClick={() => setReaderPreview(false)}
                  style={{ backgroundColor: bookAccentHex }}
                  className="rounded-full px-3 py-1 text-[11px] font-semibold text-white transition hover:opacity-90 cursor-pointer"
                >
                  Chỉnh sửa
                </button>
              </>
            )}
          </nav>
        ) : (
        <nav
          aria-label="Công cụ biên tập Wrapbook"
          className="inline-flex max-w-[96vw] flex-nowrap items-center gap-0.5 overflow-x-auto rounded-full border border-black/10 bg-white/96 p-1.5 shadow-xl backdrop-blur-md [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {canEdit && (
            <>
              <button
                type="button"
                onClick={handleUndo}
                disabled={!historyMeta.canUndo}
                title="Hoàn tác (Cmd+Z)"
                className="inline-flex shrink-0 items-center justify-center rounded-full p-1.5 text-[#56423D] transition hover:bg-[#F3EFE9] disabled:opacity-25 cursor-pointer"
              >
                <Undo2 className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={handleRedo}
                disabled={!historyMeta.canRedo}
                title="Làm lại (Cmd+Shift+Z)"
                className="inline-flex shrink-0 items-center justify-center rounded-full p-1.5 text-[#56423D] transition hover:bg-[#F3EFE9] disabled:opacity-25 cursor-pointer"
              >
                <Redo2 className="h-3.5 w-3.5" />
              </button>
              <span className="mx-0.5 h-4 w-[1px] shrink-0 bg-black/10" />
              <button
                type="button"
                onClick={() => {
                  setPhotoTarget({ pageIndex: activeIndex, slotIndex: 0 });
                  setOpenPopover(openPopover === "photo" ? null : "photo");
                }}
                style={{ backgroundColor: bookAccentHex }}
                className="inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 rounded-full px-3 py-1.5 text-[11.5px] font-medium text-white transition hover:opacity-90 cursor-pointer"
              >
                <ImagePlus className="h-3.5 w-3.5" />
                <span>Ảnh</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  setOpenPopover(openPopover === "autofill" ? null : "autofill")
                }
                className={`inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[11.5px] font-medium transition cursor-pointer ${
                  openPopover === "autofill"
                    ? "bg-[#F3EFE9] text-[#1B1C1A]"
                    : "text-[#1B1C1A] hover:bg-[#F3EFE9]"
                }`}
              >
                <Wand2 className="h-3.5 w-3.5" style={{ color: bookAccentHex }} />
                <span>Tự dàn trang</span>
                {unusedPhotos.length > 0 && (
                  <span
                    style={{ backgroundColor: bookAccentHex }}
                    className="rounded-full px-1.5 py-0.2 text-[9.5px] font-semibold text-white"
                  >
                    {unusedPhotos.length}
                  </span>
                )}
              </button>
              <button
                type="button"
                onClick={() =>
                  setOpenPopover(openPopover === "ai-story" ? null : "ai-story")
                }
                className={`inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[11.5px] font-medium transition cursor-pointer ${
                  openPopover === "ai-story"
                    ? "bg-[#F3EFE9] text-[#1B1C1A]"
                    : "text-[#1B1C1A] hover:bg-[#F3EFE9]"
                }`}
              >
                {aiWritingProgress ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" style={{ color: bookAccentHex }} />
                ) : (
                  <Sparkles className="h-3.5 w-3.5" style={{ color: bookAccentHex }} />
                )}
                <span>AI Viết lời</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  setOpenPopover(openPopover === "keepsake" ? null : "keepsake")
                }
                className={`inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[11.5px] font-medium transition cursor-pointer ${
                  openPopover === "keepsake"
                    ? "bg-[#F3EFE9] text-[#1B1C1A]"
                    : "text-[#1B1C1A] hover:bg-[#F3EFE9]"
                }`}
              >
                <Stamp className="h-3.5 w-3.5" style={{ color: bookAccentHex }} />
                <span>Thẻ lưu niệm</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  setOpenPopover(openPopover === "templates" ? null : "templates")
                }
                className={`inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[11.5px] font-medium transition cursor-pointer ${
                  openPopover === "templates"
                    ? "bg-[#F3EFE9] text-[#1B1C1A]"
                    : "text-[#1B1C1A] hover:bg-[#F3EFE9]"
                }`}
              >
                <BookOpen className="h-3.5 w-3.5" style={{ color: bookAccentHex }} />
                <span>Mẫu sổ</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setReadingMode("cover");
                  setOpenPopover(openPopover === "cover" ? null : "cover");
                }}
                className={`inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[11.5px] font-medium transition cursor-pointer ${
                  openPopover === "cover" || readingMode === "cover"
                    ? "bg-[#F3EFE9] text-[#1B1C1A]"
                    : "text-[#1B1C1A] hover:bg-[#F3EFE9]"
                }`}
              >
                <BookMarked className="h-3.5 w-3.5" style={{ color: bookAccentHex }} />
                <span>Bìa sổ</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  setOpenPopover(openPopover === "design" ? null : "design")
                }
                className={`inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[11.5px] font-medium transition cursor-pointer ${
                  openPopover === "design" ||
                  openPopover === "layout" ||
                  openPopover === "paper" ||
                  openPopover === "typography" ||
                  openPopover === "editorial"
                    ? "bg-[#F3EFE9] text-[#1B1C1A]"
                    : "text-[#1B1C1A] hover:bg-[#F3EFE9]"
                }`}
              >
                <Palette className="h-3.5 w-3.5" style={{ color: bookAccentHex }} />
                <span>Thiết kế</span>
              </button>
              <button
                type="button"
                onClick={handleDeleteActivePage}
                title="Xóa trang đang chọn"
                className="inline-flex shrink-0 items-center justify-center rounded-full p-1.5 text-[#56423D] transition hover:bg-[#FFDAD6]/45 hover:text-[#BA1A1A] cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
              <span className="mx-0.5 h-4 w-[1px] shrink-0 bg-black/10" />
            </>
          )}

          {canEdit && onSaveNow && (
            <button
              type="button"
              onClick={onSaveNow}
              className="inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[11.5px] font-medium text-[#1B1C1A] transition hover:bg-[#F3EFE9] cursor-pointer"
            >
              {savingState === "saving" ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin text-[#9D3D26]" />
              ) : savingState === "saved" ? (
                <Check className="h-3.5 w-3.5 text-[#4C6544]" />
              ) : (
                <Save className="h-3.5 w-3.5" />
              )}
              <span className="hidden sm:inline">
                {savingState === "saving"
                  ? "Đang lưu"
                  : savingState === "saved"
                  ? "Đã lưu"
                  : "Lưu"}
              </span>
            </button>
          )}

          <button
            type="button"
            onClick={() =>
              setOpenPopover(openPopover === "export" ? null : "export")
            }
            className={`inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[11.5px] font-medium transition cursor-pointer ${
              openPopover === "export"
                ? "bg-[#F3EFE9] text-[#1B1C1A]"
                : "text-[#1B1C1A] hover:bg-[#F3EFE9]"
            }`}
          >
            {exportingPng ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" style={{ color: bookAccentHex }} />
            ) : (
              <Download className="h-3.5 w-3.5" />
            )}
            <span className="hidden sm:inline">Xuất</span>
          </button>

          <button
            type="button"
            onClick={() => setOpenPopover(openPopover === "more" ? null : "more")}
            title="Thêm tùy chọn"
            className="inline-flex items-center justify-center rounded-full p-2 text-[#56423D] transition hover:bg-[#F3EFE9] cursor-pointer"
          >
            <MoreHorizontal className="h-4 w-4" />
          </button>
        </nav>
        )}
      </div>

      {/* PAGE STORYBOARD MODAL */}
      <ReaderGpsMapModal
        open={readerMapOpen}
        onClose={() => setReaderMapOpen(false)}
        tripTitle={tripTitle}
        totalDistanceKm={totalDistanceKm}
        accentHex={bookAccentHex}
        photos={photos}
        pages={pages}
        onJumpToPage={(pid) => {
          onSelectPage(pid);
          setReadingMode((prev) => (prev === "cover" ? "spread" : prev));
        }}
      />

      <PrintBookletModal
        open={printBookletOpen}
        onClose={() => setPrintBookletOpen(false)}
        tripTitle={tripTitle}
        authorName={authorName}
        totalDistanceKm={totalDistanceKm}
        accentHex={bookAccentHex}
        cover={cover}
        pages={pages}
        photos={photos}
        photoMap={photoMap}
        onQuickPrintCurrent={() => window.print()}
      />

      <PageStoryboardModal
        open={storyboardOpen}
        pages={pages}
        activePageId={activePage?.id || ""}
        photoMap={photoMap}
        accentHex={bookAccentHex}
        canEdit={effectiveCanEdit}
        onSelectPage={(id) => {
          onSelectPage(id);
          setReadingMode((prev) => (prev === "cover" ? "spread" : prev));
        }}
        onReorderPages={handleReorderPages}
        onDuplicatePage={handleDuplicatePage}
        onDeletePage={handleDeletePageAt}
        onAddPage={handleAddPage}
        onClose={() => setStoryboardOpen(false)}
      />

      {/* TOAST */}
      {toastMsg && (
        <div className="no-print pointer-events-none fixed left-1/2 top-20 z-[650] -translate-x-1/2 rounded-full bg-[#1B1C1A] px-4 py-1.5 text-[12px] font-medium text-white shadow-lg">
          {toastMsg}
        </div>
      )}
    </div>
  );
}
