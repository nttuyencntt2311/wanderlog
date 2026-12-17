export type OpenPhotoFrame =
  | "POLAROID"
  | "WRAPBOOK"
  | "PAPER"
  | "FILM"
  | "AIRMAIL"
  | "STAMP"
  | "ARCH"
  | "EDITORIAL";

export type PhotoMaskShape =
  | "none"
  | "circle"
  | "heart"
  | "star"
  | "cloud"
  | "ticket";

export type OpenBrushStyle = "pen" | "marker" | "highlighter";

export interface OpenCanvasItemBase {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  rotation: number;
  zIndex: number;
  locked?: boolean;
}

export interface OpenPhotoItem extends OpenCanvasItemBase {
  kind: "photo";
  photoId: string;
  imageUrl: string;
  mediaType: "image" | "gif" | "video";
  blurHash: string;
  caption: string;
  frameStyle: OpenPhotoFrame;
  maskShape: PhotoMaskShape;
  filmOverlay: string;
  flipX: boolean;
  lat: number | null;
  lng: number | null;
}

export interface OpenNoteItem extends OpenCanvasItemBase {
  kind: "note";
  text: string;
  bgColor: string;
  textColor: string;
  fontStyle: "serif" | "sans" | "mono";
  fontSize: number;
}

export interface OpenStickerItem extends OpenCanvasItemBase {
  kind: "sticker";
  stickerKind: "emoji" | "stamp" | "washi" | "svg" | "image";
  label: string;
  value: string;
  color: string;
  stickerPayload?: Record<string, unknown>;
}

export interface OpenAudioItem extends OpenCanvasItemBase {
  kind: "audio";
  audioKind: "cassette" | "vinyl";
  title: string;
  subtitle: string;
  audioUrl: string;
  spotifyEmbedUrl: string;
  color: string;
}

export interface OpenWidgetItem extends OpenCanvasItemBase {
  kind: "widget";
  widgetKind: "weather" | "food" | "guestbook";
  title: string;
  subtitle: string;
  badge: string;
  emoji: string;
  color: string;
  authorHandle?: string;
}

export type OpenCanvasItem =
  | OpenPhotoItem
  | OpenNoteItem
  | OpenStickerItem
  | OpenAudioItem
  | OpenWidgetItem;

export interface OpenStroke {
  id: string;
  points: [number, number][];
  color: string;
  size: number;
  style: OpenBrushStyle;
}

export interface GuestbookEntry {
  id: string;
  authorName: string;
  authorHandle: string;
  message: string;
  emoji: string;
  color: string;
  createdAt: string;
}

export type WrapbookStyleId =
  | "kinfolk"
  | "hobonichi"
  | "photobook"
  | "cosmos"
  | "airmail"
  | "cafe-receipt"
  | "darkroom"
  | "gps-map"
  | "pantone"
  | "widescreen";

export type PhotoFocalPos = "top" | "center" | "bottom";

export interface PhotoTransform {
  scale?: number;
  x?: number;
  y?: number;
}

export type WrapbookBookSize = "spread" | "magazine" | "square" | "pocket";

export type WrapbookDecorPreset =
  | "clean"
  | "washi"
  | "stamps"
  | "stitched"
  | "polaroid";

export interface WrapbookPageSticker {
  id: string;
  artId: string;
  x: number;
  y: number;
  rotation: number;
  scale: number;
}

export type WrapbookKeepsakeCorner =
  | "bottom-right"
  | "bottom-left"
  | "top-right"
  | "top-left";

export interface WrapbookMemoryArtifact {
  id: string;
  kind: "ticket" | "ferry" | "receipt" | "postmark";
  x: number;
  y: number;
  rotation: number;
  corner?: WrapbookKeepsakeCorner;
  // Ticket & Ferry fields
  fromCode?: string;
  fromCity?: string;
  toCode?: string;
  toCity?: string;
  carrier?: string;
  vesselName?: string;
  departureTime?: string;
  seat?: string;
  passenger?: string;
  date?: string;
  accentColor?: string;
  // Receipt fields
  shopName?: string;
  location?: string;
  items?: { name: string; price: string }[];
  total?: string;
  note?: string;
  // Postmark fields
  stampText?: string;
  postalCode?: string;
}

export interface WrapbookInkStroke {
  id: string;
  mode: "pen" | "highlighter";
  color: string;
  width: number;
  points: [number, number][];
}

export type WrapbookCoverLayoutId =
  | "swiss"
  | "quarter-cloth"
  | "crop-editorial"
  | "specimen"
  | "brutalist"
  | "monolith"
  | "classic"
  | "fullbleed"
  | "arch"
  | "polaroid"
  | "editorial"
  | "minimal";

export type WrapbookCoverTextureId = "linen" | "leather" | "paper" | "clean";
export type WrapbookCoverFontId = "serif" | "editorial" | "sans" | "mono";

export interface WrapbookCoverConfig {
  color: string;
  subtitle: string;
  coverPhotoId: string | null;
  bookSize?: WrapbookBookSize;
  layout?: WrapbookCoverLayoutId;
  texture?: WrapbookCoverTextureId;
  fontStyle?: WrapbookCoverFontId;
  foilColor?: string;
  customTitle?: string;
  badgeText?: string;
  showRibbon?: boolean;
  photoFocal?: PhotoFocalPos;
}

export interface WrapbookPage {
  id: string;
  style: WrapbookStyleId;
  title: string;
  subtitle?: string;
  date: string;
  location: string;
  mood: string;
  story: string;
  photoIds: string[];
  photoFocals?: Record<string, PhotoFocalPos>;
  photoTransforms?: Record<string, PhotoTransform>;
  paperBg?: string;
  decorPreset?: WrapbookDecorPreset;
  stickers?: WrapbookPageSticker[];
  artifacts?: WrapbookMemoryArtifact[];
  inkStrokes?: WrapbookInkStroke[];
  audioEmbed?: {
    kind: "spotify" | "voice";
    title: string;
    url: string;
  } | null;
  weather?: {
    icon: "sun" | "cloudsun" | "cloud" | "rain" | "moon";
    temp: string;
    note: string;
  } | null;
  extras?: Record<string, string>;
}

export interface OpenCanvasPayload {
  __openCanvas: true;
  version: 1;
  coopEnabled?: boolean;
  guestbook?: GuestbookEntry[];
  activeTemplateId?: string | null;
  templateTexts?: Record<string, string>;
  templatePhotoMap?: Record<string, string>;
  templateFocalMap?: Record<string, PhotoFocalPos>;
  wrapbookMode?: boolean;
  wrapbookCover?: WrapbookCoverConfig;
  wrapbookPages?: WrapbookPage[];
  activeWrapbookPageId?: string | null;
  items: OpenCanvasItem[];
  strokes: OpenStroke[];
}

export interface ScrapbookTemplateDef {
  id: string;
  name: string;
  subtitle: string;
  iconKey: "magazine" | "diary" | "food" | "film" | "ticket";
  accent: string;
}

export const OPEN_SCRAPBOOK_TEMPLATES: ScrapbookTemplateDef[] = [
  {
    id: "magazine",
    name: "Bìa tạp chí Du lịch",
    subtitle: "Tiêu đề lớn, ảnh chính, 2 khung phụ & thẻ thời tiết",
    iconKey: "magazine",
    accent: "#9D3D26",
  },
  {
    id: "day-diary",
    name: "Nhật ký 1 ngày",
    subtitle: "4 mốc Sáng – Trưa – Chiều – Tối kèm ghi chú",
    iconKey: "diary",
    accent: "#B45309",
  },
  {
    id: "food-tour",
    name: "Bản đồ Food Tour",
    subtitle: "Khung ảnh món ngon & phiếu đánh giá chi tiêu",
    iconKey: "food",
    accent: "#0F766E",
  },
  {
    id: "film-roll",
    name: "Cuộn phim 35mm",
    subtitle: "4 khung phim liên tiếp & mộc ký ức vintage",
    iconKey: "film",
    accent: "#262320",
  },
  {
    id: "ticket-corner",
    name: "Góc vé tàu & Hộ chiếu",
    subtitle: "Bưu thiếp, mộc hải quan & đĩa than nhạc nền",
    iconKey: "ticket",
    accent: "#355B9F",
  },
];

function makeTplId(prefix: string) {
  return `tpl_${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
}

export function buildOpenTemplate(
  templateId: string,
  tripTitle: string,
  existingItems: OpenCanvasItem[],
  originX: number,
  originY: number
): {
  updatedItems: OpenCanvasItem[];
  focusBounds: { x: number; y: number; w: number; h: number };
} {
  // Replace previous template placeholders cleanly while preserving all real photos & user-created items
  const preserved = existingItems
    .filter((it) => !it.id.startsWith("tpl_"))
    .map((it) => ({ ...it }));

  let maxZ = preserved.reduce((m, it) => Math.max(m, it.zIndex), 10);
  const nextZ = () => ++maxZ;

  const photoIndices = preserved
    .map((it, idx) => (it.kind === "photo" ? idx : -1))
    .filter((idx) => idx >= 0);

  const placePhoto = (
    slotIdx: number,
    x: number,
    y: number,
    w: number,
    h: number,
    frameStyle: OpenPhotoFrame,
    maskShape: PhotoMaskShape,
    rotation = 0
  ) => {
    const itemIdx = photoIndices[slotIdx];
    if (itemIdx !== undefined) {
      const target = preserved[itemIdx] as OpenPhotoItem;
      preserved[itemIdx] = {
        ...target,
        x,
        y,
        w,
        h,
        frameStyle,
        maskShape,
        rotation,
        zIndex: nextZ(),
      };
    } else {
      preserved.push({
        id: makeTplId("slot"),
        kind: "note",
        x,
        y,
        w,
        h,
        rotation,
        zIndex: nextZ(),
        text: `KHUNG ẢNH 0${slotIdx + 1}\nTải ảnh lên rồi kéo vào vị trí này`,
        bgColor: "#F6EFE7",
        textColor: "#6B544A",
        fontStyle: "serif",
        fontSize: 14,
      });
    }
  };

  if (templateId === "magazine") {
    preserved.push({
      id: makeTplId("title"),
      kind: "note",
      x: originX,
      y: originY,
      w: 520,
      h: 96,
      rotation: 0,
      zIndex: nextZ(),
      text: `WANDERLOG EDITION\n${tripTitle.toUpperCase()}`,
      bgColor: "#FAF6F0",
      textColor: "#9D3D26",
      fontStyle: "serif",
      fontSize: 22,
    });
    placePhoto(0, originX, originY + 118, 360, 420, "EDITORIAL", "none", -1);
    placePhoto(1, originX + 385, originY + 118, 250, 210, "PAPER", "none", 2);
    placePhoto(2, originX + 385, originY + 348, 250, 190, "POLAROID", "none", -2);
    preserved.push({
      id: makeTplId("widget"),
      kind: "widget",
      widgetKind: "weather",
      title: "Nắng nhẹ · 26°C",
      subtitle: "Tâm trạng: Rất chill & đáng nhớ",
      badge: "ISSUE #01",
      emoji: "sun",
      color: "#FFF8EB",
      x: originX + 540,
      y: originY,
      w: 230,
      h: 96,
      rotation: 2,
      zIndex: nextZ(),
    });
    return {
      updatedItems: preserved,
      focusBounds: { x: originX - 30, y: originY - 30, w: 830, h: 600 },
    };
  }

  if (templateId === "day-diary") {
    const slots = [
      { label: "01 · BUỔI SÁNG", sub: "Cà phê & khởi hành", bg: "#FFF7E6" },
      { label: "02 · BUỔI TRƯA", sub: "Ăn trưa & dạo phố", bg: "#EEF7F0" },
      { label: "03 · BUỔI CHIỀU", sub: "Đón hoàng hôn", bg: "#FDEEE8" },
      { label: "04 · BUỔI TỐI", sub: "Chợ đêm & tổng kết", bg: "#EEF2FA" },
    ];
    preserved.push({
      id: makeTplId("title"),
      kind: "note",
      x: originX,
      y: originY,
      w: 440,
      h: 64,
      rotation: 0,
      zIndex: nextZ(),
      text: `NHẬT KÝ 1 NGÀY · ${tripTitle}`,
      bgColor: "#FFFDF9",
      textColor: "#1E1B18",
      fontStyle: "serif",
      fontSize: 20,
    });
    slots.forEach((s, i) => {
      const colX = originX + i * 265;
      preserved.push({
        id: makeTplId("slothead"),
        kind: "note",
        x: colX,
        y: originY + 86,
        w: 240,
        h: 74,
        rotation: i % 2 === 0 ? -1 : 1,
        zIndex: nextZ(),
        text: `${s.label}\n${s.sub}`,
        bgColor: s.bg,
        textColor: "#1E1B18",
        fontStyle: "sans",
        fontSize: 13,
      });
      placePhoto(
        i,
        colX,
        originY + 178,
        240,
        275,
        "POLAROID",
        "none",
        i % 2 === 0 ? -2 : 2
      );
    });
    return {
      updatedItems: preserved,
      focusBounds: { x: originX - 30, y: originY - 30, w: 1120, h: 520 },
    };
  }

  if (templateId === "food-tour") {
    preserved.push({
      id: makeTplId("title"),
      kind: "note",
      x: originX,
      y: originY,
      w: 460,
      h: 68,
      rotation: 0,
      zIndex: nextZ(),
      text: `FOOD TOUR JOURNAL · ${tripTitle}`,
      bgColor: "#FFF5EB",
      textColor: "#9D3D26",
      fontStyle: "serif",
      fontSize: 20,
    });
    placePhoto(0, originX, originY + 90, 270, 290, "WRAPBOOK", "circle", -2);
    placePhoto(1, originX + 295, originY + 90, 270, 290, "POLAROID", "none", 2);
    preserved.push({
      id: makeTplId("widget"),
      kind: "widget",
      widgetKind: "food",
      title: "Món ngon phải thử #1",
      subtitle: "Quán địa phương siêu đỉnh · 10/10 điểm",
      badge: "45.000đ",
      emoji: "food",
      color: "#FFFDF8",
      x: originX + 590,
      y: originY + 90,
      w: 255,
      h: 132,
      rotation: -1,
      zIndex: nextZ(),
    });
    preserved.push({
      id: makeTplId("widget"),
      kind: "widget",
      widgetKind: "food",
      title: "Cà phê & Tráng miệng",
      subtitle: "Không gian đẹp, ngồi chill cả buổi",
      badge: "55.000đ",
      emoji: "coffee",
      color: "#FFFDF8",
      x: originX + 590,
      y: originY + 242,
      w: 255,
      h: 132,
      rotation: 2,
      zIndex: nextZ(),
    });
    return {
      updatedItems: preserved,
      focusBounds: { x: originX - 30, y: originY - 30, w: 910, h: 460 },
    };
  }

  if (templateId === "film-roll") {
    preserved.push({
      id: makeTplId("title"),
      kind: "note",
      x: originX,
      y: originY,
      w: 440,
      h: 64,
      rotation: 0,
      zIndex: nextZ(),
      text: `CUỘN PHIM 35MM · ${tripTitle}`,
      bgColor: "#1F1E1C",
      textColor: "#F5D08A",
      fontStyle: "mono",
      fontSize: 16,
    });
    for (let i = 0; i < 4; i++) {
      placePhoto(
        i,
        originX + i * 255,
        originY + 86,
        242,
        285,
        "FILM",
        "none",
        0
      );
    }
    return {
      updatedItems: preserved,
      focusBounds: { x: originX - 30, y: originY - 30, w: 1080, h: 440 },
    };
  }

  // ticket-corner
  preserved.push({
    id: makeTplId("title"),
    kind: "note",
    x: originX,
    y: originY,
    w: 460,
    h: 66,
    rotation: 0,
    zIndex: nextZ(),
    text: `VÉ TÀU & HỘ CHIẾU · ${tripTitle}`,
    bgColor: "#EEF3FA",
    textColor: "#355B9F",
    fontStyle: "mono",
    fontSize: 16,
  });
  placePhoto(0, originX, originY + 88, 300, 290, "AIRMAIL", "ticket", -2);
  placePhoto(1, originX + 325, originY + 88, 250, 290, "STAMP", "none", 3);
  preserved.push({
    id: makeTplId("audio"),
    kind: "audio",
    audioKind: "vinyl",
    title: "Nhạc nền chuyến đi",
    subtitle: "Dán link Spotify hoặc ghi âm tại nút Nhạc",
    audioUrl: "",
    spotifyEmbedUrl: "",
    color: "#22201E",
    x: originX + 600,
    y: originY + 88,
    w: 265,
    h: 152,
    rotation: -1,
    zIndex: nextZ(),
  });

  return {
    updatedItems: preserved,
    focusBounds: { x: originX - 30, y: originY - 30, w: 920, h: 460 },
  };
}
