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
  Stamp,
  Route,
  StickyNote,
  ChevronDown,
  BookOpen,
  BookMarked,
  Plane,
  Feather,
  Mail,
} from "lucide-react";
import type {
  OpenPhotoItem,
  PhotoFocalPos,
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
import type { WrapbookTemplateEntry } from "./wrapbook/registry";
import { exportElementToPng } from "@/lib/wrapbook-export";
import { InlineText } from "./wrapbook/shared/InlineText";
import type { WrapbookPageRenderContext } from "./wrapbook/shared/renderer-context";
import { TRAVEL_PAGE_RENDERERS } from "./wrapbook/themes/travel/renderers";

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
  const [readingMode, setReadingMode] = useState<"cover" | "spread" | "single" | "scroll">("spread");
  const [openPopover, setOpenPopover] = useState<
    "cover" | "templates" | "layout" | "paper" | "editorial" | "photo" | "more" | null
  >(null);
  const [templateScope, setTemplateScope] = useState<"book" | "page">("book");
  const [colorScope, setColorScope] = useState<"book" | "page">("book");
  const [photoTarget, setPhotoTarget] = useState<{ pageIndex: number; slotIndex: number }>({
    pageIndex: 0,
    slotIndex: 0,
  });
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
    const m = new Map<string, OpenPhotoItem>();
    for (const ph of photos) m.set(ph.photoId, ph);
    return m;
  }, [photos]);

  const activeIndex = useMemo(() => {
    const idx = pages.findIndex((p) => p.id === activePageId);
    return idx >= 0 ? idx : 0;
  }, [pages, activePageId]);

  const activePage = pages[activeIndex] || pages[0];
  const activeTemplate: BookTemplateId = getPageTemplate(activePage);
  const bookPaperHex = getPagePaper(activePage || pages[0]);
  const bookAccentHex = getPageAccent(activePage || pages[0]);
  const bookGrain = getPageGrain(activePage || pages[0]);
  const bookSunlight = getSunlightEnabled(activePage || pages[0]);
  const bookWashi = getWashiStyle(activePage || pages[0]);
  const bookPolaroidFrame = getPolaroidFrame(activePage || pages[0]);
  const deskBg = computeDeskForPaper(bookPaperHex);

  const updatePageAt = (pageIndex: number, updater: (pg: WrapbookPage) => WrapbookPage) => {
    onChangePages(pages.map((p, i) => (i === pageIndex ? updater(p) : p)));
  };

  const updatePageExtra = (pageIndex: number, key: string, val: string) => {
    updatePageAt(pageIndex, (pg) => ({
      ...pg,
      extras: { ...(pg.extras || {}), [key]: val },
    }));
  };

  const applyBookExtra = (key: string, val: string) => {
    onChangePages(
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
    const isPol = tpl === "polaroid";
    const isAir = tpl === "airmail";
    const isFilm = tpl === "film35mm";
    const isGps = tpl === "gpsmap";
    const isCafe = tpl === "cafereceipt";
    const isSwiss = tpl === "swissjp";
    const isPantone = tpl === "pantone";
    const isHobo = tpl === "hobonichi";
    const isWide = tpl === "widescreen";
    const defaultPaper = override?.paper || (isWide ? "#101C27" : isHobo ? "#FFFDF5" : isPantone ? "#FAF8F5" : isSwiss ? "#FAF8F4" : isCafe ? "#FAF6EE" : isGps ? "#F7F4EC" : isFilm ? "#171614" : isAir ? "#FFF6D6" : isPol ? "#FFF9FA" : "#FFFFFF");
    const defaultAccent = override?.accent || (isWide ? "#E5B98A" : isHobo ? "#C77B72" : isPantone ? "#9D3D26" : isSwiss ? "#B53B27" : isCafe ? "#9D3D26" : isGps ? "#B44B32" : isFilm ? "#D79647" : isAir ? "#9D3D26" : isPol ? "#B34D34" : "#9D3D26");
    const defaultGrain: PaperGrainId = override?.grain || (isWide ? "film" : isHobo ? "grid" : isPantone ? "cotton" : isSwiss ? "cotton" : isCafe ? "cotton" : isGps ? "grid" : isFilm ? "film" : isPol ? "dots" : "cotton");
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

    onChangePages(next);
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
      onChangePages(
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
    const nextWide =
      wideIds[(Math.max(0, wideIds.indexOf(getWidescreenLayout(cur, activeIndex))) + 1) % wideIds.length];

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
    onChangePages(next);
    onSelectPage(newPg.id);
    setOpenPopover(null);
    setExtractedPairs([]);
    showToast(`Đã thêm Trang ${String(n).padStart(2, "0")} · Chuẩn ${getTemplateMeta(tpl).shortName}`);
  };

  const handleDeleteActivePage = () => {
    if (pages.length <= 1) {
      showToast("Cuốn sổ cần giữ ít nhất 1 trang.");
      return;
    }
    const next = pages.filter((_, idx) => idx !== activeIndex);
    const nextIdx = Math.max(0, Math.min(activeIndex, next.length - 1));
    onChangePages(next);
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

  const canPrev =
    readingMode === "spread" ? Math.floor(activeIndex / 2) > 0 : activeIndex > 0;
  const canNext =
    readingMode === "spread"
      ? Math.floor(activeIndex / 2) * 2 + 2 < pages.length
      : activeIndex < pages.length - 1;

  const goPrev = () => {
    const targetIdx =
      readingMode === "spread"
        ? Math.max(0, Math.floor(activeIndex / 2) * 2 - 2)
        : Math.max(0, activeIndex - 1);
    onSelectPage(pages[targetIdx].id);
    setOpenPopover(null);
    setExtractedPairs([]);
  };

  const goNext = () => {
    const targetIdx =
      readingMode === "spread"
        ? Math.min(pages.length - 1, Math.floor(activeIndex / 2) * 2 + 2)
        : Math.min(pages.length - 1, activeIndex + 1);
    onSelectPage(pages[targetIdx].id);
    setOpenPopover(null);
    setExtractedPairs([]);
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
              {canEdit ? "Bấm để chọn ảnh" : "Chưa có ảnh"}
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
            value={photo.caption || ""}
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
              {canEdit ? "Chọn ảnh" : "Trống"}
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
        className={`relative overflow-hidden flex flex-col justify-between border transition-shadow duration-150 ${heightCls} ${roundCls} ${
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
        {(TRAVEL_PAGE_RENDERERS[tpl] ?? TRAVEL_PAGE_RENDERERS.editorial)(
          pg,
          pageIndex,
          isSpreadHalf,
          pageRenderCtx
        )}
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
              Chọn ảnh toàn cảnh tràn gáy 2 trang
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
      `}</style>

      {/* SLIM CENTERED TOP BOOK BAR */}
      <div className="no-print mb-6 flex justify-center">
        <div className="inline-flex max-w-full flex-wrap items-center justify-center gap-1.5 rounded-full border border-black/10 bg-white/95 px-2.5 py-1.5 shadow-sm backdrop-blur-md">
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

          <div className="flex max-w-[40vw] items-center gap-1 overflow-x-auto sm:max-w-[320px]">
            {pages.map((pg, idx) => {
              const isAct = idx === activeIndex;
              const isPartner =
                readingMode === "spread" &&
                !isAct &&
                Math.floor(idx / 2) === Math.floor(activeIndex / 2);
              return (
                <button
                  key={pg.id}
                  type="button"
                  onClick={() => {
                    onSelectPage(pg.id);
                    setOpenPopover(null);
                    setExtractedPairs([]);
                  }}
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
            })}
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
                  setReadingMode(id);
                  setOpenPopover(null);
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
        </div>
      </div>

      {/* BOOK / MAGAZINE STAGE */}
      {readingMode === "cover" ? (() => {
        const coverBg = cover.color || "#1E2A38";
        const darkCover = isHexDark(coverBg);
        const coverText = darkCover ? "#FAF6EE" : "#1F1B18";
        const coverAccent = darkCover ? "#E7C496" : "#9D3D26";
        const coverPhoto = cover.coverPhotoId ? photoMap.get(cover.coverPhotoId) : null;
        return (
          <div className="mx-auto flex max-w-[820px] flex-col items-center py-4">
            <div
              ref={exportStageRef}
              onClick={() => {
                if (canEdit) setOpenPopover(openPopover === "cover" ? null : "cover");
              }}
              className={`relative flex aspect-[3/4] w-full max-w-[460px] flex-col justify-between overflow-hidden rounded-r-[22px] rounded-l-[6px] p-8 sm:p-10 transition-all duration-300 ${
                canEdit ? "cursor-pointer hover:-translate-y-1" : ""
              }`}
              style={{
                backgroundColor: coverBg,
                color: coverText,
                boxShadow:
                  "inset 20px 0 28px rgba(0,0,0,0.32), 0 28px 60px -18px rgba(24,18,12,0.52)",
              }}
            >
              {/* Debossed book spine groove */}
              <div
                className="pointer-events-none absolute inset-y-0 left-5 w-[2px]"
                style={{ backgroundColor: "rgba(0,0,0,0.28)" }}
              />
              {/* Silk bookmark ribbon */}
              <div
                className="pointer-events-none absolute bottom-0 right-10 h-14 w-5 shadow-sm"
                style={{
                  backgroundColor: coverAccent,
                  clipPath: "polygon(0 0, 100% 0, 100% 100%, 50% 78%, 0 100%)",
                }}
              />

              {/* Top foil meta */}
              <div className="pl-4 flex items-center justify-between font-mono-meta text-[10px] uppercase tracking-[0.26em] opacity-80">
                <span>WANDERLOG EDITION</span>
                <span>{pages.length} TRANG</span>
              </div>

              {/* Center cover artwork + typography */}
              <div className="pl-4 my-auto space-y-5 text-center">
                {coverPhoto ? (
                  <div className="mx-auto w-[72%] aspect-[4/3] overflow-hidden rounded-[6px] border-[3px] border-white/85 shadow-lg">
                    <img
                      src={coverPhoto.imageUrl}
                      alt={coverPhoto.caption || tripTitle}
                      crossOrigin="anonymous"
                      className="h-full w-full object-cover"
                    />
                  </div>
                ) : (
                  <div
                    className="mx-auto flex h-24 w-24 items-center justify-center rounded-full border border-dashed opacity-55"
                    style={{ borderColor: coverText }}
                  >
                    <BookMarked className="h-8 w-8" />
                  </div>
                )}

                <div className="space-y-2">
                  <h1 className="font-headline text-[30px] sm:text-[36px] font-bold leading-tight tracking-tight">
                    {tripTitle}
                  </h1>
                  <p className="font-editorial text-[15px] italic opacity-85">
                    {cover.subtitle || "Nhật ký hành trình & kỷ niệm"}
                  </p>
                </div>
              </div>

              {/* Bottom author + distance */}
              <div className="pl-4 flex items-center justify-between border-t pt-4 font-mono-meta text-[10px] uppercase tracking-[0.18em] opacity-80" style={{ borderColor: darkCover ? "rgba(255,255,255,0.18)" : "rgba(0,0,0,0.15)" }}>
                <span>{authorName}</span>
                <span>{totalDistanceKm > 0 ? `${totalDistanceKm} KM` : `${photos.length} ẢNH`}</span>
              </div>
            </div>

            <div className="no-print mt-6 flex flex-wrap items-center justify-center gap-2.5">
              {canEdit && (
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
                onClick={() => {
                  setReadingMode("spread");
                  setOpenPopover(null);
                }}
                style={{ backgroundColor: bookAccentHex }}
                className="inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-[12px] font-medium text-white shadow-sm transition hover:opacity-90 cursor-pointer"
              >
                <span>Mở vào Trang 01</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        );
      })() : readingMode === "spread" ? (
        <div ref={exportStageRef} className="wb-print-page mx-auto max-w-[1220px]">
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

      {/* SLEEK BOTTOM FLOATING DOCK + POPOVERS */}
      <div className="no-print fixed bottom-5 left-1/2 z-[620] -translate-x-1/2 max-w-[95vw]">
        {/* Popover: Dedicated Cover Editor (Bìa sổ) */}
        {openPopover === "cover" && (
          <div className="mb-2.5 mx-auto w-[min(440px,92vw)] max-h-[68vh] overflow-y-auto rounded-2xl border border-black/10 bg-white/98 p-4 shadow-xl backdrop-blur-md space-y-3.5">
            <div className="flex items-center justify-between gap-2">
              <div>
                <span
                  className="block font-mono-meta text-[10px] font-semibold uppercase tracking-[0.18em]"
                  style={{ color: bookAccentHex }}
                >
                  Tùy chỉnh Bìa sổ Wrapbook
                </span>
                <span className="text-[11px] text-[#6D5D53]">
                  Tự động lưu &amp; đồng bộ ra Tủ sổ Wrapbook
                </span>
              </div>
              <button
                type="button"
                onClick={() => setOpenPopover(null)}
                className="rounded-full p-1 text-[#56423D] hover:bg-black/5 cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <span className="font-mono-meta text-[9.5px] uppercase tracking-wider text-[#8A726C]">
                  Màu vải bìa cứng
                </span>
                <label className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#56423D] cursor-pointer hover:text-[#1B1C1A]">
                  <span>Tự chọn</span>
                  <input
                    type="color"
                    value={cover.color || "#1E2A38"}
                    onChange={(e) => onChangeCover({ ...cover, color: e.target.value })}
                    className="h-5 w-5 cursor-pointer rounded-full border border-black/15 bg-transparent p-0"
                  />
                </label>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                {WRAPBOOK_COVER_SWATCHES.map((sw) => {
                  const isAct = (cover.color || "").toLowerCase() === sw.hex.toLowerCase();
                  return (
                    <button
                      key={sw.id}
                      type="button"
                      onClick={() => onChangeCover({ ...cover, color: sw.hex })}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium transition cursor-pointer ${
                        isAct
                          ? "border-[#1B1C1A] bg-[#1B1C1A] text-white"
                          : "border-black/10 bg-[#FAF8F5] text-[#1B1C1A] hover:border-black/30"
                      }`}
                    >
                      <span
                        className="h-3 w-3 rounded-full border border-white/40"
                        style={{ backgroundColor: sw.hex }}
                      />
                      <span>{sw.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="block font-mono-meta text-[9.5px] uppercase tracking-wider text-[#8A726C] mb-1">
                Dòng phụ đề bìa
              </label>
              <input
                type="text"
                value={cover.subtitle || ""}
                onChange={(e) => onChangeCover({ ...cover, subtitle: e.target.value })}
                placeholder="Ví dụ: Ký sự mùa thu · 2026"
                className="w-full rounded-xl border border-black/12 bg-[#FAF8F5] px-3 py-2 text-[12.5px] text-[#1B1C1A] focus:border-[#9D3D26] focus:outline-none"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <span className="font-mono-meta text-[9.5px] uppercase tracking-wider text-[#8A726C]">
                  Ảnh bìa đại diện ({photos.length})
                </span>
                {cover.coverPhotoId && (
                  <button
                    type="button"
                    onClick={() => onChangeCover({ ...cover, coverPhotoId: null })}
                    className="text-[10.5px] font-medium text-[#BA1A1A] hover:underline cursor-pointer"
                  >
                    Bỏ ảnh bìa
                  </button>
                )}
              </div>
              {photos.length === 0 ? (
                <div className="rounded-xl bg-[#FAF8F5] p-3 text-center text-[11.5px] text-[#6D5D53]">
                  Chưa có ảnh nào trong chuyến đi.
                </div>
              ) : (
                <div className="grid grid-cols-5 gap-1.5">
                  {photos.slice(0, 15).map((ph) => {
                    const isAct = cover.coverPhotoId === ph.photoId;
                    return (
                      <button
                        key={ph.photoId}
                        type="button"
                        onClick={() => onChangeCover({ ...cover, coverPhotoId: ph.photoId })}
                        className={`aspect-square overflow-hidden rounded-lg border transition cursor-pointer ${
                          isAct
                            ? "border-[#9D3D26] ring-2 ring-[#9D3D26]/35"
                            : "border-black/12 hover:border-[#9D3D26]"
                        }`}
                      >
                        <img
                          src={ph.imageUrl}
                          alt={ph.caption || "Ảnh bìa"}
                          className="h-full w-full object-cover"
                        />
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Popover: Modular 12-Theme Template Gallery */}
        {openPopover === "templates" && activePage && (
          <TemplateGalleryPopover
            activeTemplateId={activeTemplate}
            bookAccentHex={bookAccentHex}
            templateScope={templateScope}
            onChangeScope={setTemplateScope}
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

            {activeTemplate === "widescreen" ? (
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
                      />
                    </button>
                  );
                })}
              </div>
            )}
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

        {/* COMPACT FLOATING DOCK */}
        <nav
          aria-label="Công cụ biên tập Wrapbook"
          className="inline-flex items-center gap-1 rounded-full border border-black/10 bg-white/96 p-1.5 shadow-xl backdrop-blur-md"
        >
          {canEdit && (
            <>
              <button
                type="button"
                onClick={() => {
                  setPhotoTarget({ pageIndex: activeIndex, slotIndex: 0 });
                  setOpenPopover(openPopover === "photo" ? null : "photo");
                }}
                style={{ backgroundColor: bookAccentHex }}
                className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[12px] font-medium text-white transition hover:opacity-90 cursor-pointer"
              >
                <ImagePlus className="h-3.5 w-3.5" />
                <span>Ảnh</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  setOpenPopover(openPopover === "templates" ? null : "templates")
                }
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-[12px] font-medium transition cursor-pointer ${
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
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-[12px] font-medium transition cursor-pointer ${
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
                  setOpenPopover(openPopover === "layout" ? null : "layout")
                }
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-[12px] font-medium transition cursor-pointer ${
                  openPopover === "layout"
                    ? "bg-[#F3EFE9] text-[#1B1C1A]"
                    : "text-[#1B1C1A] hover:bg-[#F3EFE9]"
                }`}
              >
                <LayoutTemplate className="h-3.5 w-3.5" style={{ color: bookAccentHex }} />
                <span>Bố cục</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  setOpenPopover(openPopover === "paper" ? null : "paper")
                }
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-[12px] font-medium transition cursor-pointer ${
                  openPopover === "paper"
                    ? "bg-[#F3EFE9] text-[#1B1C1A]"
                    : "text-[#1B1C1A] hover:bg-[#F3EFE9]"
                }`}
              >
                <Palette className="h-3.5 w-3.5" style={{ color: bookAccentHex }} />
                <span>Màu & Giấy</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  setOpenPopover(openPopover === "editorial" ? null : "editorial")
                }
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-[12px] font-medium transition cursor-pointer ${
                  openPopover === "editorial"
                    ? "bg-[#F3EFE9] text-[#1B1C1A]"
                    : "text-[#1B1C1A] hover:bg-[#F3EFE9]"
                }`}
              >
                <Sparkles className="h-3.5 w-3.5" style={{ color: bookAccentHex }} />
                <span>Chi tiết</span>
              </button>
              <button
                type="button"
                onClick={handleDeleteActivePage}
                title="Xóa trang đang chọn"
                className="inline-flex items-center justify-center rounded-full p-2 text-[#56423D] transition hover:bg-[#FFDAD6]/45 hover:text-[#BA1A1A] cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
              <span className="mx-0.5 h-4 w-[1px] bg-black/10" />
            </>
          )}

          {canEdit && onSaveNow && (
            <button
              type="button"
              onClick={onSaveNow}
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-[12px] font-medium text-[#1B1C1A] transition hover:bg-[#F3EFE9] cursor-pointer"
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
            onClick={handleExportPng}
            disabled={exportingPng}
            title="Tải trang đang xem thành ảnh PNG nét cao"
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-[12px] font-medium text-[#1B1C1A] transition hover:bg-[#F3EFE9] disabled:opacity-50 cursor-pointer"
          >
            {exportingPng ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin text-[#9D3D26]" />
            ) : (
              <Download className="h-3.5 w-3.5" />
            )}
            <span className="hidden sm:inline">{exportingPng ? "Đang xuất" : "PNG"}</span>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-[12px] font-medium text-[#1B1C1A] transition hover:bg-[#F3EFE9] cursor-pointer"
          >
            <Printer className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">In PDF</span>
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
      </div>

      {/* TOAST */}
      {toastMsg && (
        <div className="no-print pointer-events-none fixed left-1/2 top-20 z-[650] -translate-x-1/2 rounded-full bg-[#1B1C1A] px-4 py-1.5 text-[12px] font-medium text-white shadow-lg">
          {toastMsg}
        </div>
      )}
    </div>
  );
}
