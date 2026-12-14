import type { WrapbookTemplateEntry } from "../types";

/**
 * Thư viện mẫu Wrapbook cho chủ đề: Đồ vật & Bộ sưu tập
 *
 * Cách thêm mẫu mới (chỉ ~12 dòng/mẫu, tự hiện trong Studio & tự có thumbnail):
 * {
 *   id: "collections-sample-01",
 *   mode: "blueprint",
 *   theme: "collections",
 *   baseEngine: "polaroid", // Chọn 1 trong 10 engine: editorial | polaroid | airmail | film35mm | gpsmap | cafereceipt | swissjp | pantone | hobonichi | widescreen
 *   num: "01",
 *   shortName: "Đồ vật & Bộ sưu tập · 01",
 *   name: "Tên mẫu mới",
 *   vibe: "Mô tả ngắn phong cách mẫu",
 *   badge: "4 bố cục",
 *   accent: "#A9472F",
 *   paper: "#FAF8F5",
 *   grain: "dots",
 * }
 */
export const COLLECTIONS_TEMPLATES: WrapbookTemplateEntry[] = [];
