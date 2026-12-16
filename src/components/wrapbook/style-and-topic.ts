import type { WrapbookThemeId } from "./types";

export type WrapbookStyleId =
  | "editorial"
  | "scrapbook"
  | "film"
  | "ephemera"
  | "fieldnotes"
  | "popart"
  | "dark";

export interface WrapbookStyleMeta {
  id: WrapbookStyleId;
  name: string;
  shortName: string;
  color: string;
  description: string;
}

export const WRAPBOOK_STYLES: WrapbookStyleMeta[] = [
  {
    id: "editorial",
    name: "Tạp chí & Quiet Luxury",
    shortName: "Tạp chí",
    color: "#34453D",
    description: "Lưới sạch, khoảng thở rộng, chữ serif tinh tế & sang trọng",
  },
  {
    id: "scrapbook",
    name: "Scrapbook & Sổ dán",
    shortName: "Scrapbook",
    color: "#C77D67",
    description: "Ảnh nghiêng, băng keo washi, giấy xé, kẹp giấy & ghi chú tay",
  },
  {
    id: "film",
    name: "Phim 35mm & Tài liệu",
    shortName: "Phim 35mm",
    color: "#1D3549",
    description: "Contact sheet, tem ngày phim, góc nhìn tài liệu & điện ảnh",
  },
  {
    id: "ephemera",
    name: "Bưu thiếp & Hóa đơn",
    shortName: "Bưu thiếp",
    color: "#B95D49",
    description: "Tem thư, dấu bưu điện, hóa đơn nhiệt, thực đơn & vé giấy",
  },
  {
    id: "fieldnotes",
    name: "Điền dã, Ô lưới & Bản đồ",
    shortName: "Điền dã",
    color: "#344C3B",
    description: "Bản đồ lộ trình, giấy kẻ ô 5mm, ghi chép thiên nhiên & tọa độ",
  },
  {
    id: "popart",
    name: "Pop-Art & Màu khối",
    shortName: "Pop-Art",
    color: "#2855D9",
    description: "Màu khối nổi bật, năng lượng trẻ trung, Y2K & bảng màu Pantone",
  },
  {
    id: "dark",
    name: "Đêm Phố & Vũ trụ",
    shortName: "Nền tối",
    color: "#425AE8",
    description: "Nền tối sâu, ánh neon thành phố & bầu trời sao lãng mạn",
  },
];

export const TEMPLATE_STYLE_MAP: Record<string, WrapbookStyleId> = {
  // 1. Editorial & Quiet Luxury (6)
  editorial: "editorial",
  swissjp: "editorial",
  "everyday-little": "editorial",
  "family-heirloom": "editorial",
  "family-hours": "editorial",
  "pet-couture": "editorial",

  // 2. Scrapbook & Handcrafted (6)
  polaroid: "scrapbook",
  "everyday-dear": "scrapbook",
  "family-world": "scrapbook",
  "family-grandma": "scrapbook",
  "love-story": "scrapbook",
  "pet-editorial": "scrapbook",

  // 3. 35mm Film, Documentary & Cinema (4)
  film35mm: "film",
  "everyday-morning": "film",
  "everyday-olddays": "film",
  widescreen: "film",

  // 4. Postcards, Receipts & Paper Ephemera (4)
  airmail: "ephemera",
  cafereceipt: "ephemera",
  "pet-postcards": "ephemera",
  "love-sunday": "ephemera",

  // 5. Field Notes, Grid & Maps (4)
  gpsmap: "fieldnotes",
  hobonichi: "fieldnotes",
  "pet-wild": "fieldnotes",
  "love-green": "fieldnotes",

  // 6. Pop-Art, Y2K & Color Block (3)
  "family-besties": "popart",
  "pet-club": "popart",
  pantone: "popart",

  // 7. Dark Aesthetic / Night & Cosmos (2)
  "love-night": "dark",
  "love-cosmos": "dark",
};

export function getTemplateStyleId(templateId: string): WrapbookStyleId {
  return TEMPLATE_STYLE_MAP[templateId] ?? "editorial";
}

export function getStyleMeta(styleId: WrapbookStyleId): WrapbookStyleMeta {
  return WRAPBOOK_STYLES.find((s) => s.id === styleId) ?? WRAPBOOK_STYLES[0];
}

/**
 * Recommended template IDs for every theme — unlocks cross-theme reuse for all 12 themes,
 * especially the 7 themes that do not yet have dedicated standalone engines.
 */
export const RECOMMENDED_TEMPLATES_BY_THEME: Record<WrapbookThemeId, string[]> = {
  travel: ["editorial", "film35mm", "gpsmap", "airmail", "widescreen", "everyday-morning", "polaroid"],
  pets: ["pet-editorial", "pet-postcards", "pet-club", "pet-wild", "pet-couture", "everyday-dear"],
  love: ["love-story", "love-sunday", "love-night", "love-green", "love-cosmos", "everyday-morning"],
  "family-friends": ["family-world", "family-besties", "family-grandma", "family-heirloom", "family-hours", "everyday-olddays"],
  everyday: ["everyday-little", "everyday-dear", "everyday-morning", "everyday-olddays", "hobonichi", "cafereceipt"],
  food: ["cafereceipt", "everyday-morning", "everyday-little", "polaroid", "love-sunday", "swissjp", "everyday-olddays"],
  self: ["editorial", "everyday-dear", "hobonichi", "pet-couture", "family-hours", "pantone", "everyday-morning"],
  events: ["family-heirloom", "family-besties", "love-night", "polaroid", "editorial", "widescreen", "everyday-olddays"],
  nature: ["love-green", "pet-wild", "gpsmap", "widescreen", "everyday-morning", "swissjp", "film35mm"],
  hobbies: ["hobonichi", "everyday-dear", "pantone", "film35mm", "everyday-little", "swissjp", "everyday-olddays"],
  collections: ["everyday-dear", "everyday-morning", "everyday-olddays", "pantone", "family-heirloom", "cafereceipt"],
  "work-study": ["hobonichi", "swissjp", "everyday-little", "editorial", "pantone", "gpsmap"],
};

// ---------------------------------------------------------------------------
// Topic Swap (Tráo Chủ Đề Nội Dung)
// ---------------------------------------------------------------------------

export type WrapbookTopicPackId = "auto" | WrapbookThemeId;

export interface WrapbookTopicPack {
  id: WrapbookTopicPackId;
  name: string;
  shortName: string;
  color: string;
  accent: string;
  kicker: string;
  stamp: string;
  subtitle: string;
  overrides: Record<string, string>;
}

export const WRAPBOOK_TOPIC_PACKS: WrapbookTopicPack[] = [
  {
    id: "auto",
    name: "Mặc định của mẫu",
    shortName: "Mặc định",
    color: "#6D5D53",
    accent: "",
    kicker: "",
    stamp: "",
    subtitle: "Giữ nguyên ngôn ngữ & nhãn gốc của mẫu",
    overrides: {},
  },
  {
    id: "travel",
    name: "Du lịch & Hành trình",
    shortName: "Du lịch",
    color: "#32589C",
    accent: "#32589C",
    kicker: "TRAVEL EDITION · ON THE ROAD",
    stamp: "PASSPORT VERIFIED",
    subtitle: "Hành trình, tọa độ & những vùng đất đi qua",
    overrides: {
      em01Title: "The Journey We Kept",
      em01Sub: "Miles, maps, and quiet stops along the way.",
      em01Chapter: "DAY 01 / ARRIVAL",
      em02ChapNum: "01. First Stop",
      em03Title: "02. 07:12 — Check-In & Coffee",
      em04Title: "03. Corner Table Abroad",
      em04MenuHead: "LOCAL CAFÉ · TRAVEL CARD",
      em05Title: "04. Road Breakfast Log",
      em06Title: "05. Streets Passing By — Contact Sheet",
      em08Title: "06. Horizon Observation",
      em12Title: "08. Walking Route — 2.4 km Loop",
      em14Title: "09. Souvenirs & Transit Stubs",
      em17Title: "10. Until Next Departure",
      em18Title: "The Journey We Kept",
      em18Sub: "A travel log worth returning to.",
      od01Title: "POSTCARDS FROM\nTHE ROAD",
      od01Sub: "TRAVEL DIARY & TRANSIT ARCHIVE",
      od03Title: "02 / WALKING MAP",
      od06Title: "Local Coffee & Boarding Stub",
      od16Mast: "THE TRAVELER CHRONICLE",
      od18Title: "10. MILES TO REMEMBER",
    },
  },
  {
    id: "everyday",
    name: "Cuộc sống thường ngày",
    shortName: "Thường ngày",
    color: "#B57B2E",
    accent: "#B57B2E",
    kicker: "EVERYDAY LOG · QUIET HOURS",
    stamp: "ORDINARY & KEPT",
    subtitle: "Cà phê sáng, góc quen & những ngày bình yên",
    overrides: {},
  },
  {
    id: "love",
    name: "Tình yêu & Hẹn hò",
    shortName: "Tình yêu",
    color: "#B04B5E",
    accent: "#B04B5E",
    kicker: "LOVE EDITION · JUST US",
    stamp: "KEPT WITH LOVE",
    subtitle: "Buổi hẹn hò, lời nhắn tay & những ngày có nhau",
    overrides: {
      em01Title: "The Morning With You",
      em01Sub: "Quiet hours, two cups, and nowhere to rush.",
      em01Chapter: "CHAPTER 01 / JUST US",
      em02ChapNum: "01. Slow Morning Together",
      em03Title: "02. 07:12 — Our Usual Corner",
      em04Title: "03. Table for Two",
      em04MenuHead: "DATE NOTE · TABLE FOR TWO",
      em05Title: "04. Breakfast For Two",
      em06Title: "05. Little Moments — Contact Sheet",
      em08Title: "06. Sitting By The Water",
      em10Title: "07. Things We Said",
      em12Title: "08. Our Favorite Walk",
      em14Title: "09. Keepsakes From Our Dates",
      em17Title: "10. Still My Favorite",
      em18Title: "The Morning With You",
      em18Sub: "Every ordinary day feels softer with you.",
      od01Title: "OUR LITTLE\nLOVE ARCHIVE",
      od01Sub: "TWO OF US · COLLECTED MEMORIES",
      od03Title: "02 / PLACES WE MET",
      od06Title: "Coffee Date & Movie Stubs",
      od16Mast: "THE TWO OF US CHRONICLE",
      od18Title: "10. ALWAYS WORTH KEEPING",
    },
  },
  {
    id: "family-friends",
    name: "Gia đình & Bạn bè",
    shortName: "Gia đình",
    color: "#4C6544",
    accent: "#4C6544",
    kicker: "FAMILY & FRIENDS · TOGETHER",
    stamp: "FAMILY ARCHIVE",
    subtitle: "Bữa cơm sum vầy, hội bạn thân & những dịp tụ họp",
    overrides: {
      em01Title: "The Days We Spent Together",
      em01Sub: "Full tables, loud laughs, and familiar voices.",
      em01Chapter: "01 / GATHERING",
      em02ChapNum: "01. Everyone's Here",
      em04Title: "03. Around The Big Table",
      em05Title: "04. Sunday Meal Record",
      em06Title: "05. Familiar Faces — Contact Sheet",
      em10Title: "07. Table Conversations",
      em14Title: "09. Family Drawer Keepsakes",
      em18Title: "The Days We Spent Together",
      od01Title: "HOME & FAMILIAR\nVOICES",
      od01Sub: "FAMILY & FRIENDS MEMORY ARCHIVE",
      od03Title: "02 / OUR HOMETOWN",
      od16Mast: "THE FAMILY TABLE CHRONICLE",
      od18Title: "10. KEPT FOR NEXT GENERATION",
    },
  },
  {
    id: "pets",
    name: "Thú cưng & Boss",
    shortName: "Thú cưng",
    color: "#C2593F",
    accent: "#C2593F",
    kicker: "PAW ARCHIVE · BEST FRIEND",
    stamp: "PAW CERTIFIED",
    subtitle: "Nhật ký đi dạo, giấc ngủ trưa & khoảnh khắc của boss",
    overrides: {
      em01Title: "Morning Walk With My Best Friend",
      em01Sub: "Wet noses, sunny naps, and daily walks.",
      em01Chapter: "01 / MORNING WALK",
      em02ChapNum: "01. Walk Telemetry",
      em04Title: "03. Treat & Nap Spot",
      em05Title: "04. Breakfast Bowl Log",
      em06Title: "05. Tail Wags — Contact Sheet",
      em12Title: "08. Park Walk Loop — 2.4 km",
      em14Title: "09. Collar Tags & Paw Keepsakes",
      em18Title: "Morning Walk With My Best Friend",
      od01Title: "PAWS IN THE\nSUNLIGHT",
      od01Sub: "DAILY PET JOURNAL & WALK LOG",
      od03Title: "02 / FAVORITE PARK SPOTS",
      od16Mast: "THE GOOD BOY CHRONICLE",
      od18Title: "10. FOREVER MY COMPANION",
    },
  },
  {
    id: "food",
    name: "Ẩm thực & Cà phê",
    shortName: "Ẩm thực",
    color: "#8C3B2B",
    accent: "#8C3B2B",
    kicker: "TASTING LOG · CAFÉ & KITCHEN",
    stamp: "TASTING APPROVED",
    subtitle: "Quán quen, ly cà phê sáng, công thức & hương vị",
    overrides: {
      em01Title: "A Taste Worth Remembering",
      em01Sub: "Morning roasts, warm bread, and favorite tables.",
      em01Chapter: "01 / FIRST SIP",
      em02ChapNum: "01. Tasting Notes",
      em04Title: "03. Table No. 04 · Menu Study",
      em04MenuHead: "TASTING MENU · HOUSE SPECIAL",
      em05Title: "04. Flavor & Receipt Record",
      em06Title: "05. Kitchen & Café — Contact Sheet",
      em14Title: "09. Coasters, Labels & Recipes",
      em18Title: "A Taste Worth Remembering",
      od01Title: "FLAVORS OF\nTHE CORNER",
      od01Sub: "FOOD & COFFEE TASTING ARCHIVE",
      od03Title: "02 / FAVORITE FOOD SPOTS",
      od16Mast: "THE NEIGHBORHOOD FOOD GUIDE",
      od18Title: "10. RECIPES TO KEEP",
    },
  },
  {
    id: "self",
    name: "Bản thân (Me & Self)",
    shortName: "Bản thân",
    color: "#7D4E6D",
    accent: "#7D4E6D",
    kicker: "SELF PORTRAIT · PERSONAL CHAPTER",
    stamp: "NOTE TO SELF",
    subtitle: "Chân dung, nhật ký nội tâm & hành trình trưởng thành",
    overrides: {
      em01Title: "Notes To Myself",
      em01Sub: "Who I was, what I noticed, and how I grew.",
      em01Chapter: "01 / SELF CHECK-IN",
      em11Title: "What This Season Taught Me",
      em18Title: "Notes To Myself",
      od01Title: "CHAPTERS OF\nBECOMING",
      od01Sub: "PERSONAL PORTRAIT & REFLECTION",
      od18Title: "10. A LETTER TO FUTURE ME",
    },
  },
  {
    id: "events",
    name: "Sự kiện & Cột mốc",
    shortName: "Sự kiện",
    color: "#A6633C",
    accent: "#A6633C",
    kicker: "MILESTONE EDITION · SPECIAL DAY",
    stamp: "MILESTONE SAVED",
    subtitle: "Sinh nhật, tốt nghiệp, lễ hội & ngày đáng nhớ",
    overrides: {
      em01Title: "A Day To Celebrate",
      em01Sub: "Milestones, candles, and people who showed up.",
      em01Chapter: "01 / THE BIG DAY",
      em18Title: "A Day To Celebrate",
      od01Title: "A MILESTONE\nWORTH KEEPING",
      od01Sub: "CELEBRATION & SPECIAL EVENT ARCHIVE",
      od18Title: "10. HERE'S TO WHAT COMES NEXT",
    },
  },
  {
    id: "nature",
    name: "Thiên nhiên & Bầu trời",
    shortName: "Thiên nhiên",
    color: "#3F7355",
    accent: "#3F7355",
    kicker: "FIELD BOTANICAL · OPEN SKY",
    stamp: "FIELD SPECIMEN",
    subtitle: "Hoàng hôn, hoa lá, biển sóng & những buổi dạo ngoài trời",
    overrides: {
      em01Title: "Under The Open Sky",
      em01Sub: "Light, wind, leaves, and shifting horizons.",
      em01Chapter: "01 / DAWN SKY",
      em08Title: "06. Water & Sky Study",
      em18Title: "Under The Open Sky",
      od01Title: "SKIES, LEAVES\n& SEASONS",
      od01Sub: "NATURE OBSERVATION FIELD LOG",
      od18Title: "10. PRESSED IN MEMORY",
    },
  },
  {
    id: "hobbies",
    name: "Sở thích & Sáng tạo",
    shortName: "Sở thích",
    color: "#495C8A",
    accent: "#495C8A",
    kicker: "CREATIVE LOG · MAKING THINGS",
    stamp: "STUDIO ARCHIVE",
    subtitle: "Sách hay, âm nhạc, nhiếp ảnh, vẽ & thủ công",
    overrides: {
      em01Title: "Hours Spent Creating",
      em01Sub: "Books, music, sketches, and small obsessions.",
      em01Chapter: "01 / IN THE STUDIO",
      em18Title: "Hours Spent Creating",
      od01Title: "THINGS MADE\nBY HAND",
      od01Sub: "HOBBY & CREATIVE PROCESS LOG",
      od18Title: "10. WORK IN PROGRESS",
    },
  },
  {
    id: "collections",
    name: "Đồ vật & Bộ sưu tập",
    shortName: "Bộ sưu tập",
    color: "#735847",
    accent: "#735847",
    kicker: "OBJECT CATALOG · CURATED",
    stamp: "CATALOGED ITEM",
    subtitle: "Kỷ vật giữ lại, góc sưu tầm & đồ vật có câu chuyện",
    overrides: {
      em01Title: "Catalog Of Small Things",
      em01Sub: "Objects kept, numbered, and remembered.",
      em01Chapter: "01 / ARCHIVE INDEX",
      em18Title: "Catalog Of Small Things",
      od01Title: "THE OBJECT\nCATALOG",
      od01Sub: "CURATED COLLECTION & SPECIMENS",
      od18Title: "10. END OF CATALOG",
    },
  },
  {
    id: "work-study",
    name: "Công việc & Học tập",
    shortName: "Học tập",
    color: "#3F5161",
    accent: "#3F5161",
    kicker: "DESK LOG · STUDY & PROJECTS",
    stamp: "PROJECT LOGGED",
    subtitle: "Góc bàn làm việc, ghi chép học tập & dự án cá nhân",
    overrides: {
      em01Title: "Notes From The Desk",
      em01Sub: "Projects built, late nights, and lessons learned.",
      em01Chapter: "01 / PROJECT LOG",
      em18Title: "Notes From The Desk",
      od01Title: "STUDY NOTES\n& PROJECTS",
      od01Sub: "WORK, RESEARCH & LEARNING ARCHIVE",
      od18Title: "10. CHAPTER COMPLETED",
    },
  },
];

export function getTopicPackMeta(id?: string): WrapbookTopicPack {
  return (
    WRAPBOOK_TOPIC_PACKS.find((t) => t.id === id) ?? WRAPBOOK_TOPIC_PACKS[0]
  );
}

/**
 * Resolves default copy for a template key, respecting any active Topic Pack swap
 * while never overwriting text the user has manually edited in `pg.extras`.
 */
export function resolveTopicText(
  extras: Record<string, string> | undefined,
  key: string,
  fallback: string
): string {
  if (extras?.[key] !== undefined) return extras[key];
  const topicId = extras?.topicPack as WrapbookTopicPackId | undefined;
  if (topicId && topicId !== "auto") {
    const pack = getTopicPackMeta(topicId);
    if (pack.overrides[key]) return pack.overrides[key];
  }
  return fallback;
}
