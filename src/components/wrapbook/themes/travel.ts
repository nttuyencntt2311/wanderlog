import { TEMPLATE_CATALOG } from "../wrapbook-catalog";
import type { WrapbookTemplateEntry } from "../types";

/**
 * 10 mẫu Wrapbook thiết kế riêng của chủ đề Du lịch & Địa điểm.
 * Giữ nguyên 100% giao diện, bố cục và ID gốc từ TEMPLATE_CATALOG.
 */
export const TRAVEL_TEMPLATES: WrapbookTemplateEntry[] = TEMPLATE_CATALOG.map((item) => ({
  id: item.id,
  mode: "custom",
  theme: "travel",
  baseEngine: item.id,
  num: item.num,
  shortName: item.shortName,
  name: item.name,
  vibe: item.vibe,
  badge: item.badge,
  accent: item.accent,
  paper: item.paper,
}));
