export interface VietnamStampDef {
  id: string;
  name: string;
  code: string;
  tagline: string;
  color: string;
  keywords: string[];
  // Approximate GPS bounding box [minLat, maxLat, minLng, maxLng]
  bounds: [number, number, number, number];
  emblem: string;
}

export const VIETNAM_PASSPORT_STAMPS: VietnamStampDef[] = [
  {
    id: "dalat",
    name: "Đà Lạt",
    code: "DLI",
    tagline: "Thành phố ngàn sương",
    color: "#4C6544",
    keywords: ["đà lạt", "da lat", "dalat", "lâm đồng", "lam dong"],
    bounds: [11.75, 12.15, 108.25, 108.65],
    emblem: "🌲",
  },
  {
    id: "hoian",
    name: "Hội An",
    code: "HIA",
    tagline: "Phố cổ đèn lồng",
    color: "#C2593F",
    keywords: ["hội an", "hoi an", "quảng nam", "quang nam"],
    bounds: [15.78, 15.98, 108.22, 108.45],
    emblem: "🏮",
  },
  {
    id: "phuquoc",
    name: "Phú Quốc",
    code: "PQC",
    tagline: "Đảo ngọc hoàng hôn",
    color: "#355B9F",
    keywords: ["phú quốc", "phu quoc", "kiên giang", "kien giang"],
    bounds: [9.9, 10.5, 103.8, 104.2],
    emblem: "🏝️",
  },
  {
    id: "hagiang",
    name: "Hà Giang",
    code: "HGG",
    tagline: "Cung đường cực Bắc",
    color: "#7D4E6D",
    keywords: ["hà giang", "ha giang", "đồng văn", "mèo vạc", "mã pí lèng"],
    bounds: [22.4, 23.4, 104.3, 105.6],
    emblem: "🏔️",
  },
  {
    id: "cantho",
    name: "Cần Thơ",
    code: "VCA",
    tagline: "Chợ nổi Tây Đô",
    color: "#D97706",
    keywords: ["cần thơ", "can tho", "cái răng", "an giang", "miền tây", "long xuyên"],
    bounds: [9.8, 10.8, 104.8, 106.0],
    emblem: "🛶",
  },
  {
    id: "hanoi",
    name: "Hà Nội",
    code: "HAN",
    tagline: "Thủ đô nghìn năm",
    color: "#9D3D26",
    keywords: ["hà nội", "ha noi", "hanoi", "hoàn kiếm", "tây hồ"],
    bounds: [20.75, 21.35, 105.45, 106.05],
    emblem: "🏛️",
  },
  {
    id: "saigon",
    name: "TP.HCM",
    code: "SGN",
    tagline: "Sài Gòn không ngủ",
    color: "#B45309",
    keywords: ["hồ chí minh", "ho chi minh", "sài gòn", "sai gon", "tphcm", "tp.hcm"],
    bounds: [10.55, 11.15, 106.45, 107.0],
    emblem: "☕",
  },
  {
    id: "danang",
    name: "Đà Nẵng",
    code: "DAD",
    tagline: "Thành phố những cây cầu",
    color: "#0284C7",
    keywords: ["đà nẵng", "da nang", "danang", "bà nà", "sơn trà"],
    bounds: [15.95, 16.25, 107.9, 108.35],
    emblem: "🌉",
  },
  {
    id: "hue",
    name: "Huế",
    code: "HUI",
    tagline: "Cố đô mộng mơ",
    color: "#6D28D9",
    keywords: ["huế", "hue", "thừa thiên", "sông hương"],
    bounds: [16.2, 16.75, 107.1, 107.9],
    emblem: "🏯",
  },
  {
    id: "nhatrang",
    name: "Nha Trang",
    code: "CXR",
    tagline: "Vịnh biển xanh ngọc",
    color: "#0D9488",
    keywords: ["nha trang", "khánh hòa", "cam ranh"],
    bounds: [11.8, 12.6, 108.9, 109.45],
    emblem: "🐚",
  },
  {
    id: "sapa",
    name: "Sa Pa",
    code: "SPA",
    tagline: "Thị trấn trong mây",
    color: "#3F6212",
    keywords: ["sa pa", "sapa", "lào cai", "fansipan"],
    bounds: [22.15, 22.6, 103.65, 104.15],
    emblem: "☁️",
  },
  {
    id: "ninhbinh",
    name: "Ninh Bình",
    code: "NBI",
    tagline: "Tràng An non nước",
    color: "#15803D",
    keywords: ["ninh bình", "ninh binh", "tràng an", "tam cốc"],
    bounds: [20.0, 20.45, 105.6, 106.2],
    emblem: "🪷",
  },
  {
    id: "quynhon",
    name: "Quy Nhơn",
    code: "UIH",
    tagline: "Eo Gió nắng vàng",
    color: "#EA580C",
    keywords: ["quy nhơn", "quy nhon", "bình định", "kỳ co", "eo gió"],
    bounds: [13.55, 14.2, 108.9, 109.45],
    emblem: "🌅",
  },
  {
    id: "vungtau",
    name: "Vũng Tàu",
    code: "VTG",
    tagline: "Biển xanh cuối tuần",
    color: "#1D4ED8",
    keywords: ["vũng tàu", "vung tau", "bà rịa", "côn đảo"],
    bounds: [10.25, 10.65, 107.0, 107.55],
    emblem: "⚓",
  },
];

export interface StampMatchInput {
  lat?: number | null;
  lng?: number | null;
  provinceName?: string | null;
  tripTitle?: string | null;
}

export function detectUnlockedStamps(inputs: StampMatchInput[]): Set<string> {
  const unlocked = new Set<string>();
  for (const item of inputs) {
    const text = `${item.provinceName || ""} ${item.tripTitle || ""}`.toLowerCase();
    for (const stamp of VIETNAM_PASSPORT_STAMPS) {
      if (unlocked.has(stamp.id)) continue;
      // 1. GPS bounding box match
      if (typeof item.lat === "number" && typeof item.lng === "number") {
        const [minLat, maxLat, minLng, maxLng] = stamp.bounds;
        if (
          item.lat >= minLat &&
          item.lat <= maxLat &&
          item.lng >= minLng &&
          item.lng <= maxLng
        ) {
          unlocked.add(stamp.id);
          continue;
        }
      }
      // 2. Province / title keyword match
      if (text && stamp.keywords.some((kw) => text.includes(kw))) {
        unlocked.add(stamp.id);
      }
    }
  }
  return unlocked;
}
