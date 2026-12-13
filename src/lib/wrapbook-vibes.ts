import type {
  OpenPhotoItem,
  WrapbookCoverConfig,
  WrapbookDecorPreset,
  WrapbookPage,
  WrapbookStyleId,
} from "./open-scrapbook-types";

export type BookVibeId =
  | "dalat-mist"
  | "mediterranean"
  | "kinfolk"
  | "darkroom"
  | "saigon-90s";

export interface BookVibePreset {
  id: BookVibeId;
  name: string;
  tagline: string;
  coverColor: string;
  paperSequence: string[];
  decorPreset: WrapbookDecorPreset;
  styleSequence: WrapbookStyleId[];
  swatches: [string, string, string];
  defaultWeather: {
    icon: "sun" | "cloudsun" | "cloud" | "rain" | "moon";
    temp: string;
    note: string;
  };
}

export const BOOK_VIBE_PRESETS: BookVibePreset[] = [
  {
    id: "dalat-mist",
    name: "Đà Lạt Sương Mù",
    tagline: "Giấy kraft ấm, xanh rêu thông & nét khâu tay",
    coverColor: "#354B3B",
    paperSequence: ["#EFE7D8", "#F4EFE6", "#EBF0E8", "#F6EFE2"],
    decorPreset: "stitched",
    styleSequence: ["hobonichi", "cafe-receipt", "cosmos", "kinfolk", "photobook"],
    swatches: ["#354B3B", "#EFE7D8", "#9D3D26"],
    defaultWeather: { icon: "cloudsun", temp: "19°C", note: "Sương sớm, gió thông mát" },
  },
  {
    id: "mediterranean",
    name: "Biển Nắng Địa Trung Hải",
    tagline: "Giấy trắng ngà, xanh coban & dấu mộc bưu điện",
    coverColor: "#23354F",
    paperSequence: ["#FDFBF7", "#EEF4FA", "#FAF8F5", "#F7F3EA"],
    decorPreset: "stamps",
    styleSequence: ["airmail", "widescreen", "photobook", "gps-map", "kinfolk"],
    swatches: ["#23354F", "#EEF4FA", "#E0A458"],
    defaultWeather: { icon: "sun", temp: "29°C", note: "Nắng trong, gió biển nhẹ" },
  },
  {
    id: "kinfolk",
    name: "Tạp chí Kinfolk",
    tagline: "Khoảng trắng tinh giản, chữ serif & bố cục thoáng",
    coverColor: "#E9DFD1",
    paperSequence: ["#FAF8F5", "#FFFFFF", "#F6F3EE", "#FAF8F5"],
    decorPreset: "clean",
    styleSequence: ["kinfolk", "photobook", "widescreen", "pantone", "kinfolk"],
    swatches: ["#E9DFD1", "#FAF8F5", "#1C1B1A"],
    defaultWeather: { icon: "cloudsun", temp: "24°C", note: "Ánh sáng dịu, nhịp chậm" },
  },
  {
    id: "darkroom",
    name: "Phim Nhựa Đêm",
    tagline: "Nền đen than, viền phim 35mm Kodak & ánh hổ phách",
    coverColor: "#252321",
    paperSequence: ["#1C1B1A", "#22201E", "#191817", "#242220"],
    decorPreset: "polaroid",
    styleSequence: ["darkroom", "widescreen", "darkroom", "photobook", "darkroom"],
    swatches: ["#1C1B1A", "#FFB4A2", "#E6C79C"],
    defaultWeather: { icon: "moon", temp: "22°C", note: "Phố lên đèn, ánh phim ấm" },
  },
  {
    id: "saigon-90s",
    name: "Sài Gòn Retro 90s",
    tagline: "Giấy vàng bơ hoài niệm, băng keo washi & hóa đơn quán",
    coverColor: "#8C3B28",
    paperSequence: ["#FAF2DF", "#FBF5E8", "#F7E9E6", "#F4EFE6"],
    decorPreset: "washi",
    styleSequence: ["cosmos", "cafe-receipt", "airmail", "hobonichi", "pantone"],
    swatches: ["#8C3B28", "#FAF2DF", "#4C6544"],
    defaultWeather: { icon: "sun", temp: "31°C", note: "Nắng vàng, cà phê sữa đá" },
  },
];

const CHAPTER_TITLES = [
  "Khởi hành & Những khung hình đầu tiên",
  "Nhịp sống chậm bên góc phố nhỏ",
  "Hương vị địa phương & Chiều gió mát",
  "Ánh nắng cuối ngày & Chặng dừng chân",
  "Những mảnh ký ức mang về",
  "Khép lại hành trình đáng nhớ",
];

const CHAPTER_STORIES = [
  "Bắt đầu chuyến đi với tâm thế thong thả nhất. Mọi góc đường, ánh sáng và tiếng ồn xung quanh đều mang một nhịp điệu mới mẻ khiến mình chỉ muốn bấm máy lưu lại từng chút một.",
  "Không cần lịch trình quá dày — chỉ đi bộ qua vài con phố, ghé một quán nhỏ bên đường và ngắm mọi thứ trôi qua thật chậm. Đây là những khoảnh khắc làm nên hồn của chuyến đi.",
  "Một buổi chiều thật dễ chịu với mùi cà phê, đồ ăn ngon và những câu chuyện rôm rả. Có những nơi chỉ cần nhìn lại tấm ảnh là nhớ ngay cả mùi gió hôm đó.",
  "Khi nắng bắt đầu ngả vàng, mọi khung hình đều trở nên mềm mại hơn. Ghi lại vài dòng ngắn ở đây để sau này lật lại vẫn thấy rõ cảm giác bình yên của buổi chiều hôm ấy.",
  "Chặng cuối của hành trình trôi qua nhanh hơn dự tính, nhưng đủ đầy ảnh đẹp, dấu chân GPS và những kỷ niệm nhỏ xíu khó quên.",
];

const MOODS = ["Hào hứng", "Bình yên", "Sâu lắng", "Rực rỡ", "Thư thả"];

export function applyBookVibeToPages(
  vibeId: BookVibeId,
  pages: WrapbookPage[],
  cover: WrapbookCoverConfig,
): { nextPages: WrapbookPage[]; nextCover: WrapbookCoverConfig; vibe: BookVibePreset } {
  const vibe =
    BOOK_VIBE_PRESETS.find((v) => v.id === vibeId) || BOOK_VIBE_PRESETS[0];

  const nextCover: WrapbookCoverConfig = {
    ...cover,
    color: vibe.coverColor,
  };

  const nextPages: WrapbookPage[] = pages.map((pg, idx) => ({
    ...pg,
    style: vibe.styleSequence[idx % vibe.styleSequence.length],
    paperBg: vibe.paperSequence[idx % vibe.paperSequence.length],
    decorPreset: vibe.decorPreset,
    weather: pg.weather || vibe.defaultWeather,
  }));

  return { nextPages, nextCover, vibe };
}

export function buildAutoStoryPages(params: {
  photos: OpenPhotoItem[];
  tripTitle: string;
  dateRangeLabel: string;
  vibeId?: BookVibeId;
  getStarterStickers: (style: WrapbookStyleId) => WrapbookPage["stickers"];
}): { pages: WrapbookPage[]; heroPhotoId: string | null } {
  const { photos, tripTitle, dateRangeLabel, vibeId = "kinfolk", getStarterStickers } = params;
  const vibe =
    BOOK_VIBE_PRESETS.find((v) => v.id === vibeId) || BOOK_VIBE_PRESETS[2];

  if (photos.length === 0) {
    const firstStyle = vibe.styleSequence[0];
    return {
      heroPhotoId: null,
      pages: [
        {
          id: `wb_auto_${Date.now()}_0`,
          style: firstStyle,
          title: `Chương 1 · ${tripTitle}`,
          date: dateRangeLabel || new Date().toLocaleDateString("vi-VN"),
          location: tripTitle || "Việt Nam",
          mood: MOODS[0],
          story: CHAPTER_STORIES[0],
          photoIds: [],
          paperBg: vibe.paperSequence[0],
          decorPreset: vibe.decorPreset,
          stickers: getStarterStickers(firstStyle),
          weather: vibe.defaultWeather,
        },
      ],
    };
  }

  // Phân bổ ảnh thông minh thành từng trang 2–3 ảnh (hoặc 1 ảnh hero nếu tổng <= 3 ảnh)
  const chunks: OpenPhotoItem[][] = [];
  const perPage = photos.length <= 3 ? 1 : photos.length <= 8 ? 2 : 3;
  for (let i = 0; i < photos.length; i += perPage) {
    chunks.push(photos.slice(i, i + perPage));
  }

  const baseTs = Date.now();
  const pages: WrapbookPage[] = chunks.map((chunk, idx) => {
    const style = vibe.styleSequence[idx % vibe.styleSequence.length];
    const captionHint = chunk.find((p) => p.caption && p.caption.trim().length > 2)?.caption?.trim();
    const title =
      idx === 0
        ? `Chương 01 · ${tripTitle}`
        : captionHint
        ? `Chương ${String(idx + 1).padStart(2, "0")} · ${captionHint.slice(0, 38)}`
        : `Chương ${String(idx + 1).padStart(2, "0")} · ${CHAPTER_TITLES[idx % CHAPTER_TITLES.length]}`;

    const hasGps = chunk.some((p) => p.lat !== null && p.lng !== null);
    const location = hasGps ? `${tripTitle} · Có GPS` : tripTitle || "Việt Nam";

    return {
      id: `wb_auto_${baseTs}_${idx}`,
      style,
      title,
      date: dateRangeLabel || new Date().toLocaleDateString("vi-VN"),
      location,
      mood: MOODS[idx % MOODS.length],
      story: CHAPTER_STORIES[idx % CHAPTER_STORIES.length],
      photoIds: chunk.map((p) => p.photoId),
      paperBg: vibe.paperSequence[idx % vibe.paperSequence.length],
      decorPreset: vibe.decorPreset,
      stickers: getStarterStickers(style),
      weather: vibe.defaultWeather,
    };
  });

  return {
    pages,
    heroPhotoId: photos[0]?.photoId || null,
  };
}
