import type { BookTemplateId, PaperGrainId } from "./wrapbook-catalog";

export type WrapbookThemeId =
  | "travel"
  | "pets"
  | "love"
  | "family-friends"
  | "everyday"
  | "food"
  | "self"
  | "events"
  | "nature"
  | "hobbies"
  | "collections"
  | "work-study";

export interface WrapbookThemeMeta {
  id: WrapbookThemeId;
  name: string;
  shortName: string;
  color: string;
  description: string;
}

export const WRAPBOOK_THEMES: WrapbookThemeMeta[] = [
  {
    id: "travel",
    name: "Du lịch & Địa điểm",
    shortName: "Du lịch",
    color: "#32589C",
    description: "Hành trình, thành phố, biển đảo, bản đồ GPS & hộ chiếu",
  },
  {
    id: "pets",
    name: "Thú cưng & Động vật",
    shortName: "Thú cưng",
    color: "#C2593F",
    description: "Nhật ký chó mèo, khoảnh khắc đáng yêu & lớn lên từng ngày",
  },
  {
    id: "love",
    name: "Tình yêu & Hẹn hò",
    shortName: "Tình yêu",
    color: "#B04B5E",
    description: "Buổi hẹn hò, ngày kỷ niệm, thư tay & hành trình của tụi mình",
  },
  {
    id: "family-friends",
    name: "Gia đình & Bạn bè",
    shortName: "Gia đình",
    color: "#4C6544",
    description: "Bữa cơm sum vầy, hội bạn thân, những dịp gặp lại",
  },
  {
    id: "everyday",
    name: "Cuộc sống thường ngày",
    shortName: "Thường ngày",
    color: "#B57B2E",
    description: "Góc phòng, ly cà phê sáng, cuối tuần bình yên",
  },
  {
    id: "food",
    name: "Ẩm thực & Đồ uống",
    shortName: "Ẩm thực",
    color: "#8C3B2B",
    description: "Quán ngon, cà phê & trà, tự nấu ở nhà, bánh ngọt",
  },
  {
    id: "self",
    name: "Bản thân (Me & Self)",
    shortName: "Bản thân",
    color: "#7D4E6D",
    description: "Chân dung, nhật ký trang phục, hành trình trưởng thành",
  },
  {
    id: "events",
    name: "Sự kiện & Cột mốc",
    shortName: "Sự kiện",
    color: "#A6633C",
    description: "Sinh nhật, tốt nghiệp, lễ hội & Tết, cột mốc đáng nhớ",
  },
  {
    id: "nature",
    name: "Thiên nhiên & Bầu trời",
    shortName: "Thiên nhiên",
    color: "#3F7355",
    description: "Bầu trời hoàng hôn, hoa lá, biển sóng, dạo công viên",
  },
  {
    id: "hobbies",
    name: "Sở thích & Sáng tạo",
    shortName: "Sở thích",
    color: "#495C8A",
    description: "Sách & đọc, âm nhạc, nhiếp ảnh, vẽ & thủ công",
  },
  {
    id: "collections",
    name: "Đồ vật & Bộ sưu tập",
    shortName: "Bộ sưu tập",
    color: "#735847",
    description: "Kỷ vật giữ lại, góc sưu tầm, đồ decor & sổ tay",
  },
  {
    id: "work-study",
    name: "Công việc & Học tập",
    shortName: "Học tập",
    color: "#3F5161",
    description: "Bàn làm việc, ghi chép học tập, dự án cá nhân",
  },
];

/**
 * Unified Wrapbook Template Definition (Hybrid Architecture):
 * - mode: "custom"    -> Your bespoke handcrafted templates (e.g., the 10 Travel templates).
 * - mode: "blueprint" -> Lightweight 15-line presets powered by any baseEngine (add 10–20 per theme easily!).
 */
export interface WrapbookTemplateEntry {
  id: string;
  mode: "custom" | "blueprint";
  theme: WrapbookThemeId;
  /** Underlying renderer engine (for "custom", matches id; for "blueprint", picks any of the 10 engines). */
  baseEngine: BookTemplateId;
  num: string;
  shortName: string;
  name: string;
  vibe: string;
  badge: string;
  accent: string;
  paper: string;
  grain?: PaperGrainId;
  coverBg?: string;
  defaultSubtitle?: string;
  starterStickerKeys?: string[];
}
