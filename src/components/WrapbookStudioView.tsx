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
  Plane,
  Feather,
  Mail,
} from "lucide-react";
import type {
  OpenPhotoItem,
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

type BookTemplateId = "editorial" | "polaroid" | "airmail" | "film35mm" | "gpsmap" | "cafereceipt" | "swissjp" | "pantone" | "hobonichi" | "widescreen";

type WidescreenLayoutId =
  | "horizon-cinema"
  | "golden-target"
  | "arctic-horizon"
  | "altitude-scale"
  | "anamorphic-rail"
  | "compass-pass"
  | "blue-night"
  | "summit-wind"
  | "coastal-wide"
  | "end-credits";

type HobonichiLayoutId =
  | "morning-timeline"
  | "sunrise-grid"
  | "afternoon-doodle"
  | "cafe-photobooth"
  | "train-ephemera"
  | "checklist-packing"
  | "lantern-evening"
  | "mountain-pass"
  | "coastal-journal"
  | "trip-review";

type PantoneLayoutId =
  | "pantone-hero"
  | "highland-tonal"
  | "circular-mist"
  | "cafe-materials"
  | "terracotta-arch"
  | "botanical-sun"
  | "mediterranean-cutout"
  | "mineral-monochrome"
  | "coastal-basalt"
  | "master-swatch";

type SwissJpLayoutId =
  | "fullbleed-hero"
  | "swiss-rhythm"
  | "stillness-vertical"
  | "light-whitespace"
  | "architectural-form"
  | "ma-negative-space"
  | "monochrome-ink"
  | "memory-vertical-seq"
  | "enso-coastal"
  | "index-colophon";

type CafeReceiptLayoutId =
  | "receipt-hero"
  | "sunday-triptych"
  | "espresso-menu"
  | "kissaten-tasting"
  | "bakery-kraft"
  | "phin-saigon"
  | "ephemera-desk"
  | "napkin-rainy"
  | "roastery-label"
  | "master-summary";

type GpsMapLayoutId =
  | "atlas-overview"
  | "topo-elevation"
  | "folded-lake"
  | "city-blocks"
  | "railway-strip"
  | "switchbacks-pass"
  | "river-oldtown"
  | "nautical-coast"
  | "transit-logbook"
  | "master-atlas";

type Film35mmLayoutId =
  | "cover-archive"
  | "contact-sheet"
  | "film-canister"
  | "darkroom-hang"
  | "slr-lightbox"
  | "lab-folder"
  | "developing-trays"
  | "film-box-grid"
  | "slide-mounts"
  | "camera-field-log"
  | "negative-sleeves"
  | "xpan-archive";

type FilmStockId = "portra" | "gold" | "ektar" | "fuji" | "hp5" | "trix";

type EditorialLayoutId =
  | "cover"
  | "asymmetric"
  | "diptych"
  | "architecture"
  | "quote"
  | "triptych"
  | "fullbleed";

type PolaroidLayoutId =
  | "collage-hero"
  | "collage-duet"
  | "collage-trio"
  | "collage-strip";

type AirmailLayoutId =
  | "airmail-postcard"
  | "kraft-envelope"
  | "stamp-sheet"
  | "telegram-passport";

type PaperGrainId = "none" | "cotton" | "film" | "kraft" | "dots" | "grid" | "lined";
type WashiStyleId = "terra" | "sage" | "butter" | "cobalt" | "none";
type PolaroidFrameStyleId = "polaroid" | "instax" | "film" | "deckle";
type AirmailBorderId = "classic" | "med" | "pine" | "none";

const EDITORIAL_LAYOUTS: { id: EditorialLayoutId; name: string; desc: string }[] = [
  { id: "cover", name: "Bìa ấn phẩm", desc: "Tiêu đề giữa + ảnh ngang lớn" },
  { id: "asymmetric", name: "Bất đối xứng", desc: "Chữ trái + ảnh dọc sắc nét" },
  { id: "diptych", name: "Cặp ảnh lệch", desc: "2 ảnh dọc so le tinh tế" },
  { id: "architecture", name: "Toàn cảnh", desc: "Ảnh rộng 16:9 + 2 cột chữ" },
  { id: "quote", name: "Trích dẫn", desc: "Câu trích dẫn giữa + ảnh nhỏ" },
  { id: "triptych", name: "Lưới 3 ảnh", desc: "3 khung hình dọc cân đối" },
  { id: "fullbleed", name: "Ảnh tràn gáy", desc: "1 ảnh trải dài xuyên 2 trang" },
];

const POLAROID_LAYOUTS: { id: PolaroidLayoutId; name: string; desc: string }[] = [
  { id: "collage-hero", name: "Bìa Polaroid & Tem", desc: "1 ảnh lớn + ảnh tròn + giấy xé kraft" },
  { id: "collage-duet", name: "Cặp Polaroid Lệch", desc: "2 Polaroid nghiêng + vé hành trình" },
  { id: "collage-trio", name: "Bộ 3 Kỷ Niệm", desc: "3 Polaroid xếp quạt + ghi chú tay" },
  { id: "collage-strip", name: "Dải Ảnh Chụp Nhanh", desc: "Ảnh chính + 2 khung Instax dọc" },
];

const AIRMAIL_LAYOUTS: { id: AirmailLayoutId; name: string; desc: string }[] = [
  { id: "airmail-postcard", name: "Bưu thiếp & Vé bay", desc: "Cuống vé Boarding Pass + bưu thiếp 2 cột kèm tem" },
  { id: "kraft-envelope", name: "Phong bì & Dấu sáp", desc: "Nắp phong bì mở, sáp niêm phong & ảnh tràn miệng thư" },
  { id: "stamp-sheet", name: "Bộ tem & Thư kẻ dòng", desc: "Lưới 4 tem răng cưa sưu tầm + thư gấp nếp" },
  { id: "telegram-passport", name: "Điện tín & Hộ chiếu", desc: "Băng điện tín STOP. + bộ dấu mộc hộ chiếu" },
];

const FILM35MM_LAYOUTS: { id: Film35mmLayoutId; name: string; desc: string }[] = [
  { id: "cover-archive", name: "01 · Bìa Hồ sơ 35mm", desc: "Bìa vải tối, khung tem cuộn & đầu phim leader" },
  { id: "contact-sheet", name: "02 · Contact Sheet", desc: "Lưới 4 khung 35mm, âm bản cam & khoanh bút sáp đỏ" },
  { id: "film-canister", name: "03 · Cuộn phim kéo dài", desc: "Vỏ cuộn 35mm kéo dải âm bản dọc + ảnh 4×6 góc đen" },
  { id: "darkroom-hang", name: "04 · Phòng tối dây phơi", desc: "Đèn đỏ Safelight, máy rọi, dây kẹp ảnh & 3 chai thuốc" },
  { id: "slr-lightbox", name: "05 · Bàn sáng & Kính lúp", desc: "Nền Lightbox, máy cơ SLR, đo sáng EV & kính lúp 8×" },
  { id: "lab-folder", name: "06 · Hồ sơ Lab C-41", desc: "Phiếu tráng kẹp bướm, ảnh chồng lớp & mặt sau ghi tay" },
  { id: "developing-trays", name: "07 · Khay thuốc & Lõi thép", desc: "2 khay tráng ảnh, kẹp gắp & lõi cuộn thép không gỉ" },
  { id: "film-box-grid", name: "08 · Hộp Film & So màu", desc: "3 vỏ hộp film stock + 3 bản in đối chiếu sắc độ" },
  { id: "slide-mounts", name: "09 · Khung Slide 35mm", desc: "3 khung slide bìa cứng dập ngày & phiếu ghi chú" },
  { id: "camera-field-log", name: "10 · Nhật ký Thực địa", desc: "Giấy ô ly, vòng khẩu độ ống kính 50mm & bảng phơi sáng" },
  { id: "negative-sleeves", name: "11 · Túi lưu Âm bản", desc: "Bìa còng 3 lỗ, túi mờ đựng 3 dải phim âm bản & dương bản" },
  { id: "xpan-archive", name: "12 · Toàn cảnh XPan", desc: "Dải phim 24×65mm ngang & bảng tổng kết cuối cuộn 36/36" },
];

const FILM_STOCKS: { id: FilmStockId; name: string; desc: string; code: string; filter: string }[] = [
  { id: "portra", name: "Kodak Portra 400", desc: "Ấm dịu, ánh sáng tự nhiên", code: "KODAK PORTRA 400", filter: "sepia(0.14) saturate(1.08) contrast(0.96) brightness(1.03)" },
  { id: "gold", name: "Kodak Gold 200", desc: "Vàng nắng hoài niệm", code: "KODAK GOLD 200", filter: "sepia(0.24) saturate(1.22) contrast(1.02) hue-rotate(-6deg)" },
  { id: "ektar", name: "Kodak Ektar 100", desc: "Màu sâu, tương phản rực rỡ", code: "KODAK EKTAR 100", filter: "contrast(1.12) saturate(1.32) brightness(0.98)" },
  { id: "fuji", name: "Fujifilm 400", desc: "Xanh lá tự nhiên, cân bằng", code: "FUJIFILM SUPERIA 400", filter: "saturate(1.06) contrast(1.03) hue-rotate(6deg) brightness(1.01)" },
  { id: "hp5", name: "Ilford HP5 Plus", desc: "Đen trắng hạt mịn cổ điển", code: "ILFORD HP5 PLUS 400", filter: "grayscale(1) contrast(1.14) brightness(0.97)" },
  { id: "trix", name: "Kodak Tri-X 400", desc: "Đen trắng tư liệu tương phản", code: "KODAK 400TX", filter: "grayscale(1) contrast(1.32) brightness(0.94)" },
];

const GPSMAP_LAYOUTS: { id: GpsMapLayoutId; name: string; desc: string }[] = [
  { id: "atlas-overview", name: "01 · Bản đồ Tổng quan", desc: "Tuyến GPS uốn lượn, 4 thẻ ảnh ghim tọa độ & la bàn" },
  { id: "topo-elevation", name: "02 · Địa hình & Độ cao", desc: "Đường đồng mức xanh rêu & biểu đồ độ cao" },
  { id: "folded-lake", name: "03 · Bản đồ Gấp 3 nếp", desc: "Nếp gấp dọc cổ điển, vòng đi bộ quanh hồ & Chú giải" },
  { id: "city-blocks", name: "04 · Ô phố & Khách sạn", desc: "Lưới ô phố đô thị, lộ trình cà phê & Hotel Key Card" },
  { id: "railway-strip", name: "05 · Đường sắt Răng cưa", desc: "Tuyến ray chéo KM 0–7, ảnh các ga & Vé tàu cổ" },
  { id: "switchbacks-pass", name: "06 · Đèo 12 Khúc cua", desc: "Cung đèo chữ S uốn lượn + Thẻ hành lý Luggage Tag" },
  { id: "river-oldtown", name: "07 · Phố cổ ven Sông", desc: "Dòng sông xanh chảy ngang & Dấu mộc tọa độ tròn" },
  { id: "nautical-coast", name: "08 · Hải đồ Bờ biển", desc: "Đường bờ biển, độ sâu hải đồ & tỷ lệ 1:50.000" },
  { id: "transit-logbook", name: "09 · Nhật ký 6 Chặng", desc: "Bản đồ mini + bảng GPS Track Log 6 mốc tọa độ" },
  { id: "master-atlas", name: "10 · Master Atlas Navy", desc: "Nền xanh hải quân sang trọng & tuyến tổng kết" },
];

const GPS_ROUTE_COLORS: { id: string; name: string; hex: string }[] = [
  { id: "terracotta", name: "Đất nung", hex: "#B44B32" },
  { id: "navy", name: "Xanh hải quân", hex: "#2A4D87" },
  { id: "olive", name: "Xanh rêu", hex: "#4C6A44" },
  { id: "ochre", name: "Vàng đất", hex: "#B97D29" },
];

const CAFE_RECEIPT_LAYOUTS: { id: CafeReceiptLayoutId; name: string; desc: string }[] = [
  { id: "receipt-hero", name: "01 · Hóa đơn nhiệt POS", desc: "Hóa đơn răng cưa bên trái, ảnh cửa sổ & menu viết tay" },
  { id: "sunday-triptych", name: "02 · Sunday Coffee 3 cột", desc: "Hóa đơn trung tâm, Latte Art, Tasting Notes & thẻ tích điểm" },
  { id: "espresso-menu", name: "03 · Thực đơn Espresso", desc: "Menu viết tay khổ lớn, ảnh tròn & phiếu gọi món #07" },
  { id: "kissaten-tasting", name: "04 · Kissaten V60 Lab", desc: "Nền gỗ tối cổ điển, vòng hương vị SVG & điểm thử nếm" },
  { id: "bakery-kraft", name: "05 · Túi bánh Kraft", desc: "Túi giấy bánh mì sáng, giấy nến & lưới 4 ảnh bánh bơ" },
  { id: "phin-saigon", name: "06 · Cà phê Phin 1975", desc: "Dải 3 ảnh trên, hóa đơn phin & bảng menu đen cổ điển" },
  { id: "ephemera-desk", name: "07 · Thẻ quán & Coupon", desc: "Danh thiếp quán, thẻ tích điểm 5/6 & phiếu ưu đãi" },
  { id: "napkin-rainy", name: "08 · Khăn giấy chiều mưa", desc: "Lưới 4 ảnh ngày mưa, khăn giấy xé mép & bookmark" },
  { id: "roastery-label", name: "09 · Nhãn gói hạt 250g", desc: "Nhãn hạt Ethiopia Guji, công thức Cold Brew 18h" },
  { id: "master-summary", name: "10 · Tổng kết 10 Hóa đơn", desc: "Hóa đơn tổng 10 quán, Top 3 món thích & nhóm bạn" },
];

const CAFE_PALETTES: { id: string; name: string; desc: string; bg: string; ink: string; accent: string }[] = [
  { id: "coffee", name: "Vintage Coffee House", desc: "Be sữa · Kraft · Caramel", bg: "#FAF6EE", ink: "#27221E", accent: "#9D3D26" },
  { id: "espresso", name: "Italian Espresso Bar", desc: "Kem · Olive · Terracotta", bg: "#FBF9F4", ink: "#221D1A", accent: "#A54328" },
  { id: "kissaten", name: "Japanese Kissaten", desc: "Gỗ tối · Trầm · Tĩnh lặng", bg: "#1F1C19", ink: "#EFE8DD", accent: "#D68462" },
];

const SWISS_JP_LAYOUTS: { id: SwissJpLayoutId; name: string; desc: string }[] = [
  { id: "fullbleed-hero", name: "01 · Full-Bleed Dark Plate", desc: "Ảnh tràn lề toàn trang, chú thích tối giản & dấu Hanko" },
  { id: "swiss-rhythm", name: "02 · Lưới 12 cột Swiss", desc: "Bố cục bất đối xứng 7:5, đường kẻ mảnh & trích dẫn" },
  { id: "stillness-vertical", name: "03 · 静けさ Stillness", desc: "Chữ dọc Nhật Bản, dấu đỏ Hanko & ảnh chủ đạo lớn" },
  { id: "light-whitespace", name: "04 · 光 Light & Ma", desc: "55% khoảng trắng chủ đích, số chương lớn & ảnh đứng" },
  { id: "architectural-form", name: "05 · 構造 Form & Study", desc: "Lưới kiến trúc 12 cột, thông số ống kính & cặp ảnh" },
  { id: "ma-negative-space", name: "06 · 余白 Negative Space", desc: "60% khoảng thở Washi bao quanh khung hình ngang" },
  { id: "monochrome-ink", name: "07 · 日常 Dark Ink Plate", desc: "Trang mực than sâu tương phản mạnh với trang kem ngà" },
  { id: "memory-vertical-seq", name: "08 · 記憶 Vertical Seq", desc: "Trục chữ dọc bên trái & chuỗi 2 ảnh tĩnh vật biên tập" },
  { id: "enso-coastal", name: "09 · 美 Enso Circle", desc: "Vòng tròn Enso tối giản & 2 khung hình đối xứng" },
  { id: "index-colophon", name: "10 · Visual Index & Colophon", desc: "Mục lục 8 bản in PL.01–08 & thông tin xuất bản Art Book" },
];

const SWISS_JP_PAPERS: { id: string; name: string; desc: string; bg: string; ink: string; accent: string }[] = [
  { id: "washi", name: "Warm Washi Ivory", desc: "Giấy Washi kem ngà 140gsm", bg: "#FAF8F4", ink: "#1B1C1A", accent: "#B53B27" },
  { id: "gallery", name: "Gallery Pure White", desc: "Trắng triển lãm tối giản", bg: "#FFFFFF", ink: "#141413", accent: "#A83220" },
  { id: "charcoal", name: "Charcoal Monograph", desc: "Mực than sâu · Sách ảnh", bg: "#1C1B1A", ink: "#EDEAE4", accent: "#D96952" },
];

const PANTONE_LAYOUTS: { id: PantoneLayoutId; name: string; desc: string }[] = [
  { id: "pantone-hero", name: "01 · Bảng Màu Khai Mở", desc: "5 swatch chủ đạo, ảnh kiến trúc & ghi chú cảm hứng" },
  { id: "highland-tonal", name: "02 · Đồi Chè & Eyedropper", desc: "Điểm trích màu nối thẳng từ ảnh & dải 4 sắc độ" },
  { id: "circular-mist", name: "03 · Vòng Màu Sương Sớm", desc: "4 chấm tròn trích sắc, khung ảnh ngang & ghi chú" },
  { id: "cafe-materials", name: "04 · Cà Phê & Chất Liệu", desc: "Mẫu vải lanh, giấy kraft & 2 khung ảnh tĩnh vật" },
  { id: "terracotta-arch", name: "05 · Gạch Ngói & Kiến Trúc", desc: "Cột swatch Pantone bên trái & ảnh di sản đối chiếu" },
  { id: "botanical-sun", name: "06 · Dải Sắc Thực Vật", desc: "Cặp ảnh thiên nhiên, thẻ sắc độ xanh & mẫu đá" },
  { id: "mediterranean-cutout", name: "07 · Gốm Sứ & Ánh Nắng", desc: "Moodboard cắt dán, thẻ màu gốm & giấy can mờ" },
  { id: "mineral-monochrome", name: "08 · Khoáng Thạch Đơn Sắc", desc: "Thang sắc độ đơn sắc đá trầm & tỷ lệ % bảng màu" },
  { id: "coastal-basalt", name: "09 · Bazan & Mặt Nước", desc: "Nền tối tương phản cao với 4 thẻ Pantone nổi bật" },
  { id: "master-swatch", name: "10 · Tổng Hợp Swatch Archive", desc: "Thư viện 12 mã màu Pantone chuyến đi & kết sổ" },
];

const PANTONE_THEMES: {
  id: string;
  name: string;
  desc: string;
  bg: string;
  ink: string;
  accent: string;
  swatches: { name: string; code: string; hex: string; lightText?: boolean }[];
}[] = [
  {
    id: "dalat",
    name: "Đà Lạt Terracotta",
    desc: "Đỏ đất · Xanh thông · Kem",
    bg: "#FAF8F5",
    ink: "#22201E",
    accent: "#9D3D26",
    swatches: [
      { name: "Terracotta Roof", code: "17-1545", hex: "#9D3D26", lightText: true },
      { name: "Pine Sage", code: "18-6018", hex: "#4C6544", lightText: true },
      { name: "Mist Cobalt", code: "18-4039", hex: "#32589C", lightText: true },
      { name: "Linen Kraft", code: "13-1011", hex: "#EADBC8", lightText: false },
      { name: "Morning Butter", code: "11-0616", hex: "#FFF6D6", lightText: false },
    ],
  },
  {
    id: "mediterranean",
    name: "Mediterranean Sun",
    desc: "Xanh Cobalt · Cam gốm · Cát",
    bg: "#FCFBF8",
    ink: "#1E2226",
    accent: "#2B5B9E",
    swatches: [
      { name: "Aegean Cobalt", code: "19-4052", hex: "#2B5B9E", lightText: true },
      { name: "Clay Ochre", code: "16-1346", hex: "#D97B48", lightText: true },
      { name: "Sunlit Lemon", code: "13-0850", hex: "#E6B85C", lightText: false },
      { name: "Limestone Sand", code: "12-0806", hex: "#F2E6D8", lightText: false },
      { name: "Olive Cypress", code: "17-5633", hex: "#4A7C6F", lightText: true },
    ],
  },
  {
    id: "mineral",
    name: "Mineral & Slate",
    desc: "Đá phiến · Xám khoáng · Than",
    bg: "#F4F3F0",
    ink: "#1C1B1A",
    accent: "#4E4B47",
    swatches: [
      { name: "Basalt Ink", code: "19-0303", hex: "#2A2725", lightText: true },
      { name: "Warm Slate", code: "18-0510", hex: "#5A5854", lightText: true },
      { name: "River Pebble", code: "16-0000", hex: "#8D8A84", lightText: true },
      { name: "Raw Plaster", code: "13-4105", hex: "#C8C4BC", lightText: false },
      { name: "Chalk Paper", code: "11-0602", hex: "#E8E5DF", lightText: false },
    ],
  },
];

const HOBONICHI_LAYOUTS: { id: HobonichiLayoutId; name: string; desc: string }[] = [
  { id: "morning-timeline", name: "01 · Dòng thời gian buổi sáng", desc: "Lịch trình theo giờ bên trái & 3 ảnh dán washi" },
  { id: "sunrise-grid", name: "02 · Săn mây đồi chè", desc: "Chia 2 cột tự nhiên, doodle mặt trời & 3 ảnh mini" },
  { id: "afternoon-doodle", name: "03 · Chiều nắng & cuống vé", desc: "2 ảnh góc nghiêng, ghi chú viết tay & vé gửi xe" },
  { id: "cafe-photobooth", name: "04 · Photobooth tiệm cà phê", desc: "Dải 3 ảnh photobooth, bút mực xanh & hóa đơn quán" },
  { id: "train-ephemera", name: "05 · Vé tàu & dấu ga cổ", desc: "Vé tàu hỏa dán góc, dấu tròn nhà ga & 2 ảnh cửa sổ" },
  { id: "checklist-packing", name: "06 · Checklist & 4 ảnh vuông", desc: "Hàng 4 ảnh vuông nhỏ, danh sách tick & lời tạm biệt" },
  { id: "lantern-evening", name: "07 · Đêm đèn lồng phố cổ", desc: "Dòng thời gian tối, nhãn trà thảo mộc & ảnh đêm" },
  { id: "mountain-pass", name: "08 · Ảnh toàn cảnh đèo núi", desc: "Ảnh ngang dán băng keo bơ, nét núi vẽ tay & tem" },
  { id: "coastal-journal", name: "09 · Chiều gió biển & Cold Brew", desc: "Cột ảnh biển bên trái, lịch trình chiều & sóng vẽ tay" },
  { id: "trip-review", name: "10 · Tổng kết 10 ngày sổ tay", desc: "2 thẻ ghi chú màu pastel, 6 ảnh mini & sổ chi tiêu" },
];

const HOBONICHI_PAPERS: { id: string; name: string; desc: string; bg: string; dot: string }[] = [
  { id: "cream", name: "Cream White", desc: "Tomoe River kem ấm", bg: "#FFFDF5", dot: "#C77B72" },
  { id: "ivory", name: "Ivory Paper", desc: "Giấy ngà cổ điển", bg: "#F8F6EF", dot: "#849477" },
  { id: "sage", name: "Soft Sage", desc: "Xanh xô thơm dịu", bg: "#F5F7F3", dot: "#526F91" },
  { id: "blush", name: "Blush Paper", desc: "Hồng phấn nhẹ nhàng", bg: "#FDF3EE", dot: "#A18BA8" },
];

const WIDESCREEN_LAYOUTS: { id: WidescreenLayoutId; name: string; desc: string }[] = [
  { id: "horizon-cinema", name: "01 · Horizon Cover (2.39:1)", desc: "Ảnh toàn cảnh tràn lề, HUD telemetry & 3 khung scene" },
  { id: "golden-target", name: "02 · Golden Target Lock", desc: "Tâm ngắm tròn nối dây tọa độ & bảng thống kê chuyến đi" },
  { id: "arctic-horizon", name: "03 · Arctic Horizon Level", desc: "Đường chân trời chuẩn, tâm hình thoi & thông số ống kính" },
  { id: "altitude-scale", name: "04 · Vertical Altitude Scale", desc: "Thước độ cao bên phải, thẻ Waypoint & tầm nhìn" },
  { id: "anamorphic-rail", name: "05 · Heritage Rail Telemetry", desc: "Khóa mục tiêu vuông, dải tuyến đường & 2 thẻ kính mờ" },
  { id: "compass-pass", name: "06 · Compass Arc & Grade", desc: "La bàn ngang trên đỉnh, độ dốc đèo & bảng thông số" },
  { id: "blue-night", name: "07 · Blue Night Exposure", desc: "Khung cảnh đêm, thông số phơi sáng F/1.4 & nhiệt độ" },
  { id: "summit-wind", name: "08 · Summit Wind & Loop", desc: "Tốc độ gió đỉnh đèo, vòng ngắm đỉnh núi & quãng đường" },
  { id: "coastal-wide", name: "09 · Oceanic Wide Lens", desc: "Góc rộng 24mm, tọa độ bờ biển & thẻ kính sương lạnh" },
  { id: "end-credits", name: "10 · Expedition End Credits", desc: "Bảng tổng kết điện ảnh 3 KPI, 4 cảnh phim & đoàn hành trình" },
];

const WIDESCREEN_GRADES: {
  id: string;
  name: string;
  desc: string;
  bg: string;
  accent: string;
  topVignette: string;
  botVignette: string;
  glassBg: string;
}[] = [
  {
    id: "deep",
    name: "Deep Cinematic",
    desc: "Xanh hải quân · Khói bạc",
    bg: "#101C27",
    accent: "#E5B98A",
    topVignette: "rgba(16, 28, 39, 0.62)",
    botVignette: "rgba(16, 28, 39, 0.88)",
    glassBg: "rgba(16, 28, 39, 0.46)",
  },
  {
    id: "golden",
    name: "Golden Hour",
    desc: "Than ấm · Hổ phách vàng",
    bg: "#1A1410",
    accent: "#F0B67F",
    topVignette: "rgba(28, 20, 14, 0.56)",
    botVignette: "rgba(26, 18, 12, 0.88)",
    glassBg: "rgba(34, 24, 18, 0.48)",
  },
  {
    id: "arctic",
    name: "Arctic Glass",
    desc: "Biển sâu · Sương xanh băng",
    bg: "#0E1C2A",
    accent: "#8ED4E8",
    topVignette: "rgba(12, 28, 42, 0.58)",
    botVignette: "rgba(10, 22, 34, 0.88)",
    glassBg: "rgba(16, 36, 52, 0.44)",
  },
];

const AIRMAIL_GRAINS: { id: PaperGrainId; name: string }[] = [
  { id: "cotton", name: "Giấy bông" },
  { id: "kraft", name: "Kraft cổ" },
  { id: "lined", name: "Kẻ dòng thư" },
  { id: "none", name: "Trơn mịn" },
];

const AIRMAIL_BORDERS: { id: AirmailBorderId; name: string }[] = [
  { id: "classic", name: "Đỏ - Xanh cổ điển" },
  { id: "med", name: "Lam - Vàng nắng" },
  { id: "pine", name: "Rêu - Đất nung" },
  { id: "none", name: "Không viền kẻ" },
];

const WAX_COLORS: { id: string; name: string; hex: string }[] = [
  { id: "crimson", name: "Đỏ niêm phong", hex: "#9D3D26" },
  { id: "royal", name: "Xanh hoàng gia", hex: "#355B9F" },
  { id: "gold", name: "Vàng đồng", hex: "#B58938" },
  { id: "pine", name: "Xanh thông", hex: "#4C6544" },
];

const TEMPLATE_CATALOG: {
  id: BookTemplateId;
  num: string;
  shortName: string;
  name: string;
  vibe: string;
  badge: string;
  accent: string;
  paper: string;
}[] = [
  {
    id: "editorial",
    num: "01",
    shortName: "Mẫu 01 · Tạp chí",
    name: "Tạp chí Tối giản",
    vibe: "Kinfolk / Cereal · Khoảng thở rộng & khung phim 35mm",
    badge: "7 bố cục",
    accent: "#9D3D26",
    paper: "#FFFFFF",
  },
  {
    id: "polaroid",
    num: "02",
    shortName: "Mẫu 02 · Polaroid",
    name: "Vintage Polaroid Collage",
    vibe: "Ảnh Polaroid dán keo Washi, chấm bi & ghi chú viết tay",
    badge: "4 bố cục",
    accent: "#B34D34",
    paper: "#FFF9FA",
  },
  {
    id: "airmail",
    num: "03",
    shortName: "Mẫu 03 · Airmail",
    name: "Vintage Airmail Postcard",
    vibe: "Viền bưu thiếp hàng không, vé bay, phong bì sáp & hộ chiếu",
    badge: "4 bố cục",
    accent: "#355B9F",
    paper: "#FFF6D6",
  },
  {
    id: "film35mm",
    num: "04",
    shortName: "Mẫu 04 · Phòng tối 35mm",
    name: "Classic 35mm Film Archive",
    vibe: "Contact sheet, âm bản 35mm, đèn đỏ phòng tối, máy SLR & XPan",
    badge: "12 bố cục",
    accent: "#D79647",
    paper: "#171614",
  },
  {
    id: "gpsmap",
    num: "05",
    shortName: "Mẫu 05 · Bản đồ GPS",
    name: "GPS Travel Route & Map",
    vibe: "Bản đồ hành trình, đường đồng mức, hải đồ, vé tàu & tọa độ ảnh",
    badge: "10 bố cục",
    accent: "#4C6544",
    paper: "#EEF3EA",
  },
  {
    id: "cafereceipt",
    num: "06",
    shortName: "Mẫu 06 · Café Receipt",
    name: "Café Receipt & Food",
    vibe: "Hóa đơn giấy nhiệt POS, menu viết tay, vòng hương vị & thẻ quán",
    badge: "10 bố cục",
    accent: "#9D3D26",
    paper: "#FAF6EE",
  },
  {
    id: "swissjp",
    num: "07",
    shortName: "Mẫu 07 · Swiss-JP Spread",
    name: "Swiss-Japanese Editorial",
    vibe: "Sách ảnh Art Book, lưới 12 cột Thụy Sĩ, chữ dọc Nhật & khoảng trắng Ma",
    badge: "10 bố cục",
    accent: "#B53B27",
    paper: "#FAF8F4",
  },
  {
    id: "pantone",
    num: "08",
    shortName: "Mẫu 08 · Pantone Moodboard",
    name: "Pantone Color & Moodboard",
    vibe: "Bảng màu Pantone du lịch, mã HEX bấm sao chép, đường trích màu & chất liệu",
    badge: "10 bố cục",
    accent: "#9D3D26",
    paper: "#FAF8F5",
  },
  {
    id: "hobonichi",
    num: "09",
    shortName: "Mẫu 09 · Hobonichi Grid",
    name: "Hobonichi Grid Diary",
    vibe: "Sổ tay kẻ ô 5mm kiểu Nhật, dòng thời gian viết tay, ảnh dán washi & doodle",
    badge: "10 bố cục",
    accent: "#C77B72",
    paper: "#FFFDF5",
  },
  {
    id: "widescreen",
    num: "10",
    shortName: "Mẫu 10 · Cinematic HUD",
    name: "Cinematic Panorama HUD",
    vibe: "Khung hình điện ảnh toàn cảnh, kính mờ Frosted HUD, tâm ngắm & tọa độ GPS",
    badge: "10 bố cục",
    accent: "#E5B98A",
    paper: "#101C27",
  },
];

const PAPER_THEMES = [
  { id: "white", name: "Trắng tinh", paper: "#FFFFFF", desk: "#EFECE7" },
  { id: "blush", name: "Hồng phấn", paper: "#FFF9FA", desk: "#F2E5E7" },
  { id: "cream", name: "Kem ấm", paper: "#FAF8F5", desk: "#EAE6DF" },
  { id: "stone", name: "Giấy đá", paper: "#F3F0EA", desk: "#E4E0D8" },
  { id: "kraft", name: "Kraft nhạt", paper: "#F2E8DA", desk: "#E3D6C4" },
  { id: "sage", name: "Xanh trà", paper: "#F2F6F1", desk: "#E2EAE0" },
  { id: "sky", name: "Xanh mây", paper: "#F1F5FA", desk: "#E1E9F2" },
  { id: "dark", name: "Charcoal", paper: "#1C1B1A", desk: "#121110" },
];

const ACCENT_INKS = [
  { id: "terracotta", name: "Đất nung", hex: "#9D3D26" },
  { id: "sage", name: "Xanh thông", hex: "#4C6544" },
  { id: "cobalt", name: "Chàm cổ", hex: "#32589C" },
  { id: "plum", name: "Mận trầm", hex: "#7D4E6D" },
  { id: "amber", name: "Hổ phách", hex: "#A66321" },
  { id: "charcoal", name: "Đen mực", hex: "#2A2725" },
];

const EDITORIAL_GRAINS: { id: PaperGrainId; name: string }[] = [
  { id: "none", name: "Trơn mịn" },
  { id: "cotton", name: "Giấy bông" },
  { id: "film", name: "Hạt phim" },
  { id: "kraft", name: "Kraft sần" },
];

const POLAROID_GRAINS: { id: PaperGrainId; name: string }[] = [
  { id: "dots", name: "Chấm bi" },
  { id: "grid", name: "Ô ly" },
  { id: "cotton", name: "Giấy bông" },
  { id: "kraft", name: "Kraft sần" },
];

const WASHI_STYLES: { id: WashiStyleId; name: string }[] = [
  { id: "terra", name: "Đất nung" },
  { id: "sage", name: "Xanh caro" },
  { id: "butter", name: "Kem bi" },
  { id: "cobalt", name: "Chàm sọc" },
  { id: "none", name: "Tắt keo" },
];

const POLAROID_FRAMES: { id: PolaroidFrameStyleId; name: string }[] = [
  { id: "polaroid", name: "Polaroid" },
  { id: "instax", name: "Instax" },
  { id: "film", name: "Phim 35mm" },
  { id: "deckle", name: "Giấy xé" },
];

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

function isHexDark(hex: string): boolean {
  const clean = String(hex || "").replace("#", "");
  if (clean.length !== 6) return false;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return 0.299 * r + 0.587 * g + 0.114 * b < 128;
}

function rgbToHex(r: number, g: number, b: number): string {
  const clamp = (v: number) => Math.max(0, Math.min(255, Math.round(v)));
  return (
    "#" +
    [clamp(r), clamp(g), clamp(b)]
      .map((x) => x.toString(16).padStart(2, "0"))
      .join("")
      .toUpperCase()
  );
}

function mixRgb(
  c1: [number, number, number],
  c2: [number, number, number],
  t: number
): [number, number, number] {
  return [
    c1[0] + (c2[0] - c1[0]) * t,
    c1[1] + (c2[1] - c1[1]) * t,
    c1[2] + (c2[2] - c1[2]) * t,
  ];
}

function computeDeskForPaper(paperHex: string): string {
  const preset = PAPER_THEMES.find(
    (t) => t.paper.toLowerCase() === String(paperHex).toLowerCase()
  );
  if (preset) return preset.desk;
  return isHexDark(paperHex) ? "#121110" : "#ECE8E2";
}

function getPageTemplate(pg: WrapbookPage | undefined): BookTemplateId {
  if (!pg) return "editorial";
  if (pg.extras?.templateId === "widescreen") return "widescreen";
  if (pg.extras?.templateId === "hobonichi") return "hobonichi";
  if (pg.extras?.templateId === "pantone") return "pantone";
  if (pg.extras?.templateId === "swissjp") return "swissjp";
  if (pg.extras?.templateId === "cafereceipt") return "cafereceipt";
  if (pg.extras?.templateId === "gpsmap") return "gpsmap";
  if (pg.extras?.templateId === "film35mm") return "film35mm";
  if (pg.extras?.templateId === "airmail") return "airmail";
  if (pg.extras?.templateId === "polaroid") return "polaroid";
  if (pg.extras?.templateId === "editorial") return "editorial";
  if (pg.style === "widescreen") return "widescreen";
  if (pg.style === "hobonichi") return "hobonichi";
  if (pg.style === "pantone") return "pantone";
  if (pg.style === "photobook") return "swissjp";
  if (pg.style === "cafe-receipt") return "cafereceipt";
  if (pg.style === "gps-map") return "gpsmap";
  if (pg.style === "darkroom") return "film35mm";
  if (pg.style === "airmail") return "airmail";
  return pg.style === "cosmos" ? "polaroid" : "editorial";
}

function getFilm35mmLayout(pg: WrapbookPage, index: number): Film35mmLayoutId {
  const raw = pg.extras?.film35mmLayout as Film35mmLayoutId | undefined;
  if (raw && FILM35MM_LAYOUTS.some((l) => l.id === raw)) return raw;
  return FILM35MM_LAYOUTS[index % FILM35MM_LAYOUTS.length].id;
}

function getFilmStock(pg: WrapbookPage | undefined, index = 0): FilmStockId {
  const raw = pg?.extras?.filmStock as FilmStockId | undefined;
  if (raw && FILM_STOCKS.some((s) => s.id === raw)) return raw;
  return FILM_STOCKS[index % FILM_STOCKS.length].id;
}

function getGpsMapLayout(pg: WrapbookPage, index: number): GpsMapLayoutId {
  const raw = pg.extras?.gpsMapLayout as GpsMapLayoutId | undefined;
  if (raw && GPSMAP_LAYOUTS.some((l) => l.id === raw)) return raw;
  return GPSMAP_LAYOUTS[index % GPSMAP_LAYOUTS.length].id;
}

function getCafeReceiptLayout(pg: WrapbookPage, index: number): CafeReceiptLayoutId {
  const raw = pg.extras?.cafeReceiptLayout as CafeReceiptLayoutId | undefined;
  if (raw && CAFE_RECEIPT_LAYOUTS.some((l) => l.id === raw)) return raw;
  return CAFE_RECEIPT_LAYOUTS[index % CAFE_RECEIPT_LAYOUTS.length].id;
}

function getSwissJpLayout(pg: WrapbookPage, index: number): SwissJpLayoutId {
  const raw = pg.extras?.swissJpLayout as SwissJpLayoutId | undefined;
  if (raw && SWISS_JP_LAYOUTS.some((l) => l.id === raw)) return raw;
  return SWISS_JP_LAYOUTS[index % SWISS_JP_LAYOUTS.length].id;
}

function getPantoneLayout(pg: WrapbookPage, index: number): PantoneLayoutId {
  const raw = pg.extras?.pantoneLayout as PantoneLayoutId | undefined;
  if (raw && PANTONE_LAYOUTS.some((l) => l.id === raw)) return raw;
  return PANTONE_LAYOUTS[index % PANTONE_LAYOUTS.length].id;
}

function getHobonichiLayout(pg: WrapbookPage, index: number): HobonichiLayoutId {
  const raw = pg.extras?.hoboLayout as HobonichiLayoutId | undefined;
  if (raw && HOBONICHI_LAYOUTS.some((l) => l.id === raw)) return raw;
  return HOBONICHI_LAYOUTS[index % HOBONICHI_LAYOUTS.length].id;
}

function getWidescreenLayout(pg: WrapbookPage, index: number): WidescreenLayoutId {
  const raw = pg.extras?.wideLayout as WidescreenLayoutId | undefined;
  if (raw && WIDESCREEN_LAYOUTS.some((l) => l.id === raw)) return raw;
  return WIDESCREEN_LAYOUTS[index % WIDESCREEN_LAYOUTS.length].id;
}

function getAirmailLayout(pg: WrapbookPage, index: number): AirmailLayoutId {
  const raw = pg.extras?.airmailLayout as AirmailLayoutId | undefined;
  if (raw && AIRMAIL_LAYOUTS.some((l) => l.id === raw)) return raw;
  const fallback: AirmailLayoutId[] = [
    "airmail-postcard",
    "kraft-envelope",
    "stamp-sheet",
    "telegram-passport",
  ];
  return fallback[index % fallback.length];
}

function getAirmailBorder(pg: WrapbookPage | undefined): AirmailBorderId {
  const b = pg?.extras?.airmailBorder as AirmailBorderId | undefined;
  if (b && ["classic", "med", "pine", "none"].includes(b)) return b;
  return "classic";
}

function getTemplateMeta(tpl: BookTemplateId) {
  return TEMPLATE_CATALOG.find((t) => t.id === tpl) || TEMPLATE_CATALOG[0];
}

function getEditorialLayout(pg: WrapbookPage, index: number): EditorialLayoutId {
  const raw = pg.extras?.editorialLayout as EditorialLayoutId | undefined;
  if (raw && EDITORIAL_LAYOUTS.some((l) => l.id === raw)) return raw;
  const fallback: EditorialLayoutId[] = [
    "cover",
    "asymmetric",
    "diptych",
    "architecture",
    "quote",
    "triptych",
  ];
  return index === 0 ? "cover" : fallback[index % fallback.length];
}

function getPolaroidLayout(pg: WrapbookPage, index: number): PolaroidLayoutId {
  const raw = pg.extras?.polaroidLayout as PolaroidLayoutId | undefined;
  if (raw && POLAROID_LAYOUTS.some((l) => l.id === raw)) return raw;
  const fallback: PolaroidLayoutId[] = [
    "collage-hero",
    "collage-duet",
    "collage-trio",
    "collage-strip",
  ];
  return fallback[index % fallback.length];
}

function getPagePaper(pg: WrapbookPage | undefined): string {
  if (!pg) return "#FFFFFF";
  if (pg.paperBg && pg.paperBg.startsWith("#")) return pg.paperBg;
  const tpl = getPageTemplate(pg);
  if (tpl === "widescreen") return "#101C27";
  if (tpl === "hobonichi") return "#FFFDF5";
  if (tpl === "pantone") return "#FAF8F5";
  if (tpl === "swissjp") return "#FAF8F4";
  if (tpl === "cafereceipt") return "#FAF6EE";
  if (tpl === "gpsmap") return "#F7F4EC";
  if (tpl === "film35mm") return "#171614";
  if (tpl === "airmail") return "#FFF6D6";
  if (tpl === "polaroid") return "#FFF9FA";
  return pg.style === "darkroom" ? "#1C1B1A" : "#FFFFFF";
}

function getPageAccent(pg: WrapbookPage | undefined): string {
  if (pg?.extras?.accentHex) return pg.extras.accentHex;
  const tpl = getPageTemplate(pg);
  if (tpl === "widescreen") return "#E5B98A";
  if (tpl === "hobonichi") return "#C77B72";
  if (tpl === "pantone") return "#9D3D26";
  if (tpl === "swissjp") return "#B53B27";
  if (tpl === "cafereceipt") return "#9D3D26";
  if (tpl === "gpsmap") return "#B44B32";
  if (tpl === "film35mm") return "#D79647";
  if (tpl === "airmail") return "#9D3D26";
  return tpl === "polaroid" ? "#B34D34" : "#9D3D26";
}

function getPageGrain(pg: WrapbookPage | undefined): PaperGrainId {
  const g = pg?.extras?.paperGrain as PaperGrainId | undefined;
  if (g && ["none", "cotton", "film", "kraft", "dots", "grid", "lined"].includes(g)) return g;
  const tpl = getPageTemplate(pg);
  if (tpl === "polaroid") return "dots";
  return "cotton";
}

function getSunlightEnabled(pg: WrapbookPage | undefined): boolean {
  if (!pg?.extras || pg.extras.sunlightMode === undefined) return true;
  return pg.extras.sunlightMode === "true";
}

function getWashiStyle(pg: WrapbookPage | undefined): WashiStyleId {
  const w = pg?.extras?.washiStyle as WashiStyleId | undefined;
  if (w && ["terra", "sage", "butter", "cobalt", "none"].includes(w)) return w;
  return "terra";
}

function getPolaroidFrame(pg: WrapbookPage | undefined): PolaroidFrameStyleId {
  const f = pg?.extras?.polaroidFrame as PolaroidFrameStyleId | undefined;
  if (f && ["polaroid", "instax", "film", "deckle"].includes(f)) return f;
  return "polaroid";
}

function extractPaletteFromUrl(
  src: string,
  callback: (pairs: { label: string; paper: string; accent: string }[] | null) => void
) {
  const img = new Image();
  img.crossOrigin = "anonymous";
  img.onload = () => {
    try {
      const canvas = document.createElement("canvas");
      const size = 48;
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        callback(null);
        return;
      }
      ctx.drawImage(img, 0, 0, size, size);
      const data = ctx.getImageData(0, 0, size, size).data;

      const buckets: Record<
        string,
        { r: number; g: number; b: number; score: number; n: number }
      > = {};
      let sumR = 0;
      let sumG = 0;
      let sumB = 0;
      let count = 0;

      for (let i = 0; i < data.length; i += 4) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];
        const a = data[i + 3];
        if (a < 180) continue;
        sumR += r;
        sumG += g;
        sumB += b;
        count++;
        const max = Math.max(r, g, b);
        const min = Math.min(r, g, b);
        const sat = max === 0 ? 0 : (max - min) / max;
        const lum = 0.299 * r + 0.587 * g + 0.114 * b;
        if (lum < 25 || lum > 235) continue;
        const key = `${Math.floor(r / 28)},${Math.floor(g / 28)},${Math.floor(b / 28)}`;
        if (!buckets[key]) buckets[key] = { r: 0, g: 0, b: 0, score: 0, n: 0 };
        buckets[key].r += r;
        buckets[key].g += g;
        buckets[key].b += b;
        buckets[key].n += 1;
        buckets[key].score += 1 + sat * 2.4;
      }

      const sorted = Object.values(buckets).sort((a, b) => b.score - a.score);
      const avg: [number, number, number] = count
        ? [sumR / count, sumG / count, sumB / count]
        : [130, 110, 95];
      const primary: [number, number, number] = sorted[0]
        ? [sorted[0].r / sorted[0].n, sorted[0].g / sorted[0].n, sorted[0].b / sorted[0].n]
        : avg;
      const secondary: [number, number, number] = sorted[2]
        ? [sorted[2].r / sorted[2].n, sorted[2].g / sorted[2].n, sorted[2].b / sorted[2].n]
        : primary;

      const deepAccent = mixRgb(primary, [28, 22, 18], 0.28);
      const warmAccent = mixRgb(secondary, [62, 34, 22], 0.24);
      const softHighlight = mixRgb(primary, [252, 240, 222], 0.58);

      const paperLight = mixRgb([252, 251, 249], primary, 0.065);
      const paperWarm = mixRgb([246, 241, 232], avg, 0.12);
      const paperDark = mixRgb([24, 23, 22], primary, 0.14);

      callback([
        {
          label: "Sáng tinh tế",
          paper: rgbToHex(...paperLight),
          accent: rgbToHex(...deepAccent),
        },
        {
          label: "Ấm cổ điển",
          paper: rgbToHex(...paperWarm),
          accent: rgbToHex(...warmAccent),
        },
        {
          label: "Đêm phim 35mm",
          paper: rgbToHex(...paperDark),
          accent: rgbToHex(...softHighlight),
        },
      ]);
    } catch {
      callback(null);
    }
  };
  img.onerror = () => callback(null);
  img.src = src;
}

function InlineText({
  value,
  placeholder,
  canEdit,
  onCommit,
  className = "",
  as = "span",
  style,
}: {
  value: string;
  placeholder?: string;
  canEdit: boolean;
  onCommit: (next: string) => void;
  className?: string;
  as?: "span" | "p" | "h1" | "h2" | "div" | "blockquote" | "figcaption";
  style?: React.CSSProperties;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const focusedRef = useRef(false);

  useEffect(() => {
    if (ref.current && !focusedRef.current) {
      const display = value || placeholder || "";
      if (ref.current.textContent !== display) {
        ref.current.textContent = display;
      }
    }
  }, [value, placeholder]);

  const Tag = as as "div";

  return (
    <Tag
      style={style}
      ref={(node: HTMLElement | null) => {
        ref.current = node;
      }}
      contentEditable={canEdit}
      suppressContentEditableWarning
      onFocus={() => {
        focusedRef.current = true;
      }}
      onBlur={(e: React.FocusEvent<HTMLElement>) => {
        focusedRef.current = false;
        const text = (e.currentTarget.textContent || "").trim();
        if (text !== value) {
          onCommit(text);
        }
      }}
      className={`${canEdit ? "wb-editable cursor-text" : ""} ${className}`}
    >
      {value || placeholder || ""}
    </Tag>
  );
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
  const [readingMode, setReadingMode] = useState<"spread" | "single" | "scroll">("spread");
  const [openPopover, setOpenPopover] = useState<
    "templates" | "layout" | "paper" | "editorial" | "photo" | "more" | null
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

  const switchBookTemplate = (tpl: BookTemplateId, scope: "book" | "page" = templateScope) => {
    const isPol = tpl === "polaroid";
    const isAir = tpl === "airmail";
    const isFilm = tpl === "film35mm";
    const isGps = tpl === "gpsmap";
    const isCafe = tpl === "cafereceipt";
    const isSwiss = tpl === "swissjp";
    const isPantone = tpl === "pantone";
    const isHobo = tpl === "hobonichi";
    const isWide = tpl === "widescreen";
    const defaultPaper = isWide ? "#101C27" : isHobo ? "#FFFDF5" : isPantone ? "#FAF8F5" : isSwiss ? "#FAF8F4" : isCafe ? "#FAF6EE" : isGps ? "#F7F4EC" : isFilm ? "#171614" : isAir ? "#FFF6D6" : isPol ? "#FFF9FA" : "#FFFFFF";
    const defaultAccent = isWide ? "#E5B98A" : isHobo ? "#C77B72" : isPantone ? "#9D3D26" : isSwiss ? "#B53B27" : isCafe ? "#9D3D26" : isGps ? "#B44B32" : isFilm ? "#D79647" : isAir ? "#9D3D26" : isPol ? "#B34D34" : "#9D3D26";
    const defaultGrain: PaperGrainId = isWide ? "film" : isHobo ? "grid" : isPantone ? "cotton" : isSwiss ? "cotton" : isCafe ? "cotton" : isGps ? "grid" : isFilm ? "film" : isPol ? "dots" : "cotton";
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
          className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.02]"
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
              className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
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

  const renderPolaroidPageInner = (
    pg: WrapbookPage,
    pageIndex: number,
    isSpreadHalf: boolean
  ) => {
    const layout = getPolaroidLayout(pg, pageIndex);
    const numStr = String(pageIndex + 1).padStart(2, "0");
    const totalStr = String(pages.length).padStart(2, "0");
    const pad = isSpreadHalf ? "p-6 sm:p-8" : "p-8 sm:p-12";
    const showStamp = pg.extras?.showStamp !== "false";
    const showRoute = pg.extras?.showRoute !== "false";
    const showNote = pg.extras?.showNote !== "false";

    const kraftNote = showNote ? (
      <div
        className="relative bg-[#EADBC8] text-[#2A2421] wb-torn-paper px-5 py-4 wb-polaroid-shadow"
        style={{ transform: "rotate(1.4deg)" }}
      >
        <InlineText
          value={pg.extras?.noteLabel || ""}
          placeholder="GHI CHÚ VIẾT TAY"
          canEdit={canEdit}
          onCommit={(v) => updatePageExtra(pageIndex, "noteLabel", v)}
          className="block font-mono-meta text-[9px] font-semibold uppercase tracking-[0.16em] mb-1"
        />
        <InlineText
          as="p"
          value={pg.extras?.quote || pg.story}
          placeholder="“Không cần thẳng hàng — chỉ cần dán đúng nơi tim mình thấy vui nhất.”"
          canEdit={canEdit}
          onCommit={(v) => updatePageExtra(pageIndex, "quote", v)}
          className="font-editorial italic text-[14.5px] leading-snug"
        />
      </div>
    ) : null;

    const ticketCard = (
      <div
        className="rounded-sm border bg-[#FFF6D6] text-[#2A2421] p-3.5 wb-polaroid-shadow"
        style={{ borderColor: "rgba(42,36,33,0.16)", transform: "rotate(-2deg)" }}
      >
        <div className="flex items-center justify-between border-b border-dashed border-black/15 pb-1 mb-1.5">
          <InlineText
            value={pg.extras?.ticketTitle || ""}
            placeholder={`NHẬT KÝ NGÀY ${numStr}`}
            canEdit={canEdit}
            onCommit={(v) => updatePageExtra(pageIndex, "ticketTitle", v)}
            className="font-mono-meta text-[9px] font-semibold uppercase"
          />
          <Ticket className="h-3 w-3 shrink-0" style={{ color: "var(--wb-accent)" }} />
        </div>
        <InlineText
          as="p"
          value={pg.extras?.ticketBody || ""}
          placeholder="Tâm trạng: Rất bình yên · 18°C"
          canEdit={canEdit}
          onCommit={(v) => updatePageExtra(pageIndex, "ticketBody", v)}
          className="font-editorial italic text-[13.5px] leading-snug"
        />
      </div>
    );

    let bodyNode: React.ReactNode = null;

    if (layout === "collage-duet") {
      bodyNode = (
        <div className="relative z-10 my-auto py-5 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 items-start">
            <div className="pt-1">
              {renderPolaroidCard(pg, pageIndex, 0, { aspect: "aspect-square", tilt: "-2.5deg" })}
            </div>
            <div className="sm:mt-9">
              {renderPolaroidCard(pg, pageIndex, 1, { aspect: "aspect-square", tilt: "2.5deg" })}
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center pt-1">
            <div className="sm:col-span-7">{kraftNote}</div>
            <div className="sm:col-span-5">{ticketCard}</div>
          </div>
        </div>
      );
    } else if (layout === "collage-trio") {
      bodyNode = (
        <div className="relative z-10 my-auto py-5 space-y-5">
          <div className="grid grid-cols-3 gap-3 items-start pt-2">
            <div>
              {renderPolaroidCard(pg, pageIndex, 0, {
                aspect: "aspect-[3/4]",
                tilt: "-3deg",
                compact: true,
              })}
            </div>
            <div className="mt-4">
              {renderPolaroidCard(pg, pageIndex, 1, {
                aspect: "aspect-[3/4]",
                tilt: "1.5deg",
                compact: true,
              })}
            </div>
            <div>
              {renderPolaroidCard(pg, pageIndex, 2, {
                aspect: "aspect-[3/4]",
                tilt: "3deg",
                compact: true,
              })}
            </div>
          </div>
          {kraftNote && <div className="max-w-md mx-auto pt-2">{kraftNote}</div>}
        </div>
      );
    } else if (layout === "collage-strip") {
      bodyNode = (
        <div className="relative z-10 my-auto py-5 grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
          <div className="sm:col-span-7 space-y-4">
            {renderPolaroidCard(pg, pageIndex, 0, { aspect: "aspect-[4/3]", tilt: "-2deg" })}
            {kraftNote}
          </div>
          <div className="sm:col-span-5 space-y-4">
            {renderPolaroidCard(pg, pageIndex, 1, {
              aspect: "aspect-[4/3]",
              tilt: "2.5deg",
              compact: true,
            })}
            {renderPolaroidCard(pg, pageIndex, 2, {
              aspect: "aspect-[4/3]",
              tilt: "-2deg",
              compact: true,
            })}
          </div>
        </div>
      );
    } else {
      // Collage Hero (Large Polaroid + Circular Cameo + Kraft Note + Ticket)
      const cameoId = pg.photoIds?.[1];
      const cameoPhoto = cameoId ? photoMap.get(cameoId) : undefined;
      bodyNode = (
        <div className="relative z-10 my-auto py-5 space-y-5">
          <div className="relative mx-auto max-w-[440px]">
            {renderPolaroidCard(pg, pageIndex, 0, { aspect: "aspect-[16/11]", tilt: "-2deg" })}
            <div
              onClick={(e) => {
                e.stopPropagation();
                if (!canEdit) return;
                onSelectPage(pg.id);
                setPhotoTarget({ pageIndex, slotIndex: 1 });
                setOpenPopover("photo");
              }}
              className="group absolute -bottom-7 -right-3 sm:-right-6 z-20 h-28 w-28 sm:h-32 sm:w-32 overflow-hidden rounded-full border-4 border-white wb-polaroid-shadow cursor-pointer bg-[#F3ECE6]"
              style={{ transform: "rotate(5deg)" }}
            >
              {cameoPhoto ? (
                <img
                  src={cameoPhoto.imageUrl}
                  alt={cameoPhoto.caption || "Ảnh tròn"}
                  crossOrigin="anonymous"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-[#6A5851]">
                  <ImagePlus className="h-5 w-5" />
                </div>
              )}
            </div>
          </div>
          <div className="pt-4 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
            <div className="sm:col-span-7">{kraftNote}</div>
            <div className="sm:col-span-5">{ticketCard}</div>
          </div>
        </div>
      );
    }

    return (
      <>
        {showRoute && (
          <svg
            className="pointer-events-none absolute inset-0 h-full w-full z-[3]"
            viewBox="0 0 600 760"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M 80 140 C 260 170, 480 210, 490 360 C 500 500, 140 470, 130 620 C 125 690, 340 710, 480 680"
              stroke="var(--wb-accent)"
              strokeOpacity="0.28"
              strokeWidth="2"
              strokeDasharray="6 7"
              strokeLinecap="round"
            />
          </svg>
        )}
        <div className={`relative z-10 ${pad} flex flex-1 flex-col justify-between`}>
          <header className="relative z-10 flex items-start justify-between gap-3">
            <div className="space-y-1.5 min-w-0">
              <span
                className="inline-flex items-center gap-1.5 rounded-full border bg-[#FFF6D6]/90 px-2.5 py-0.5 font-mono-meta text-[9.5px] uppercase tracking-[0.14em] text-[#2A2421]"
                style={{ borderColor: "var(--wb-hairline)" }}
              >
                <Scissors className="h-3 w-3 shrink-0" style={{ color: "var(--wb-accent)" }} />
                <InlineText
                  value={pg.extras?.polaroidTag || ""}
                  placeholder={`COLLAGE · TRANG ${numStr}`}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "polaroidTag", v)}
                />
              </span>
              <InlineText
                as="h2"
                value={pg.title}
                placeholder={`Mảnh ký ức trang ${numStr}`}
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
                className={`font-editorial italic font-semibold leading-tight ${
                  isSpreadHalf ? "text-[26px] sm:text-[30px]" : "text-[32px] sm:text-[36px]"
                }`}
              />
            </div>

            {showStamp && (
              <div
                className="inline-flex h-[74px] w-[74px] shrink-0 flex-col items-center justify-center rounded-full border-2 border-dashed bg-[#FFF6D6]/90 text-center text-[#2A2421] shadow-sm"
                style={{ borderColor: "var(--wb-accent)", transform: "rotate(-9deg)" }}
              >
                <InlineText
                  value={pg.extras?.stampTop || ""}
                  placeholder="WANDERLOG"
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "stampTop", v)}
                  className="font-mono-meta text-[8px] font-semibold uppercase tracking-widest"
                />
                <InlineText
                  value={pg.extras?.stampMid || ""}
                  placeholder={`${numStr} · 26`}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "stampMid", v)}
                  className="font-editorial text-[13px] font-semibold italic leading-tight"
                />
                <InlineText
                  value={pg.extras?.stampBot || ""}
                  placeholder="VIỆT NAM"
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "stampBot", v)}
                  className="font-mono-meta text-[7.5px] uppercase opacity-70"
                />
              </div>
            )}
          </header>

          {bodyNode}

          <footer
            className="relative z-10 mt-5 flex items-center justify-between border-t pt-3 font-mono-meta text-[9.5px] uppercase tracking-[0.15em] opacity-70"
            style={{ borderColor: "var(--wb-hairline)" }}
          >
            <InlineText
              value={pg.location}
              placeholder={authorName || "Việt Nam"}
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, location: v }))}
              className="truncate"
            />
            <span className="shrink-0">
              TRANG {numStr} / {totalStr}
            </span>
          </footer>
        </div>
      </>
    );
  };

  /* ========================================================= */
  /* SHARED PAGE DISPATCHER (MẪU 01 vs MẪU 02)                 */
  /* ========================================================= */
  const renderEditorialPageInner = (
    pg: WrapbookPage,
    pageIndex: number,
    isSpreadHalf: boolean
  ) => {
    const layout = getEditorialLayout(pg, pageIndex);
    const total = pages.length;
    const numStr = String(pageIndex + 1).padStart(2, "0");
    const totalStr = String(total).padStart(2, "0");
    const pad = isSpreadHalf ? "p-7 sm:p-9" : "p-8 sm:p-14";
    const dropCls = pg.extras?.dropCap === "true" ? "wb-dropcap" : "";

    if (layout === "fullbleed") {
      const pid = pg.photoIds?.[0];
      const photo = pid ? photoMap.get(pid) : undefined;
      return (
        <div className="relative flex flex-1 flex-col justify-between overflow-hidden min-h-[760px]">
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
              className="absolute inset-0 h-full w-full object-cover cursor-pointer"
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
              className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[#2A2725] text-white/75 cursor-pointer"
            >
              <ImagePlus className="h-6 w-6" />
              <span className="font-mono-meta text-[10px] uppercase tracking-widest">
                Chọn ảnh tràn lề
              </span>
            </button>
          )}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/78 via-black/15 to-black/38" />
          <header className="relative z-10 flex items-center justify-between px-8 pt-7 font-mono-meta text-[10px] uppercase tracking-[0.2em] text-white/85">
            <InlineText
              value={pg.extras?.chapter || ""}
              placeholder={`CHƯƠNG ${pageIndex + 1} · HÀNH TRÌNH`}
              canEdit={canEdit}
              onCommit={(v) => updatePageExtra(pageIndex, "chapter", v)}
              className="truncate"
            />
            <span className="shrink-0">
              TRANG {numStr} / {totalStr}
            </span>
          </header>
          <div className="relative z-10 px-8 pb-8 pt-20 text-white space-y-2.5">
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
              placeholder="Tiêu đề trang ảnh tràn lề"
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
              className="font-editorial text-[32px] sm:text-[38px] font-semibold italic leading-tight max-w-xl"
            />
            <InlineText
              as="p"
              value={pg.story}
              placeholder="Viết ghi chú cho bức ảnh toàn cảnh..."
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
              className="text-[13px] leading-relaxed text-white/85 max-w-lg"
            />
            <div className="pt-2 flex items-center justify-between border-t border-white/20 font-mono-meta text-[9.5px] uppercase tracking-[0.16em] text-white/75">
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
      );
    }

    const topFolio = (
      <header
        className="flex items-center justify-between border-b pb-3.5 font-mono-meta text-[10px] uppercase tracking-[0.2em] opacity-70"
        style={{ borderColor: "var(--wb-hairline)" }}
      >
        <InlineText
          value={pg.extras?.chapter || ""}
          placeholder={`WANDERLOG · CHƯƠNG ${numStr}`}
          canEdit={canEdit}
          onCommit={(v) => updatePageExtra(pageIndex, "chapter", v)}
          className="truncate"
        />
        <span className="shrink-0">
          TRANG {numStr} / {totalStr}
        </span>
      </header>
    );

    const bottomFolio = (
      <div>
        {renderEditorialMetaStrip(pg, pageIndex)}
        <footer
          className="mt-4 flex items-center justify-between border-t pt-3.5 font-mono-meta text-[10px] uppercase tracking-[0.16em] opacity-65"
          style={{ borderColor: "var(--wb-hairline)" }}
        >
          <InlineText
            value={pg.location}
            placeholder={authorName || "Việt Nam"}
            canEdit={canEdit}
            onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, location: v }))}
            className="truncate"
          />
          <InlineText
            value={pg.date}
            placeholder="12/12/2026"
            canEdit={canEdit}
            onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, date: v }))}
            className="shrink-0"
          />
        </footer>
      </div>
    );

    let bodyNode: React.ReactNode = null;

    if (layout === "cover") {
      bodyNode = (
        <div className="my-auto py-6 space-y-6">
          <div className="text-center space-y-2.5">
            <InlineText
              as="div"
              value={pg.extras?.eyebrow || ""}
              placeholder="ẤN PHẨM DU KÝ TỐI GIẢN"
              canEdit={canEdit}
              onCommit={(v) => updatePageExtra(pageIndex, "eyebrow", v)}
              className="font-mono-meta text-[10px] uppercase tracking-[0.26em]"
            />
            <InlineText
              as="h1"
              value={pg.title}
              placeholder={tripTitle}
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
              className={`font-editorial ${
                isSpreadHalf ? "text-[30px] sm:text-[34px]" : "text-[36px] sm:text-[44px]"
              } font-semibold italic leading-[1.12] tracking-tight`}
            />
            <InlineText
              as="p"
              value={pg.story}
              placeholder="Viết lời mở đầu cho cuốn sổ hành trình..."
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
              className="mx-auto max-w-md text-[13px] leading-relaxed opacity-75"
            />
          </div>

          {renderPhotoSlot(pg, pageIndex, 0, "aspect-[16/10]", true, tripTitle)}

          <div
            className="grid grid-cols-3 gap-4 border-t pt-4 font-mono-meta text-[10px]"
            style={{ borderColor: "var(--wb-hairline)" }}
          >
            <div>
              <span className="block opacity-55">01 · TÁC GIẢ</span>
              <InlineText
                value={pg.extras?.meta1 || authorName || "WanderLog"}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "meta1", v)}
                className="mt-0.5 block"
              />
            </div>
            <div>
              <span className="block opacity-55">02 · HÀNH TRÌNH</span>
              <InlineText
                value={
                  pg.extras?.meta2 ||
                  (totalDistanceKm > 0 ? `${Math.round(totalDistanceKm)} km` : pg.location)
                }
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "meta2", v)}
                className="mt-0.5 block"
              />
            </div>
            <div className="text-right">
              <span className="block opacity-55">03 · BỘ ẢNH</span>
              <InlineText
                value={pg.extras?.meta3 || `${photos.length} ảnh`}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "meta3", v)}
                className="mt-0.5 block"
              />
            </div>
          </div>
        </div>
      );
    } else if (layout === "diptych") {
      bodyNode = (
        <div className="my-auto py-6 space-y-6">
          <div className="max-w-lg space-y-1.5">
            <InlineText
              as="div"
              value={pg.extras?.eyebrow || ""}
              placeholder={pg.date}
              canEdit={canEdit}
              onCommit={(v) => updatePageExtra(pageIndex, "eyebrow", v)}
              className="font-mono-meta text-[10px] uppercase tracking-[0.2em]"
            />
            <InlineText
              as="h2"
              value={pg.title}
              placeholder={`Trang ${numStr}`}
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
              className={`font-editorial ${
                isSpreadHalf ? "text-[26px]" : "text-[32px]"
              } font-semibold italic leading-snug`}
            />
            <InlineText
              as="p"
              value={pg.story}
              placeholder="Bấm để viết nhật ký cho cặp ảnh này..."
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
              className={`text-[13px] leading-relaxed opacity-75 ${dropCls}`}
            />
          </div>
          <div className="grid grid-cols-2 gap-5 items-start">
            <div>{renderPhotoSlot(pg, pageIndex, 0, "aspect-[4/5]", true, `FIG ${numStr}.A`)}</div>
            <div className="mt-8">
              {renderPhotoSlot(pg, pageIndex, 1, "aspect-[4/5]", true, `FIG ${numStr}.B`)}
            </div>
          </div>
        </div>
      );
    } else if (layout === "architecture") {
      bodyNode = (
        <div className="my-auto py-6 space-y-6">
          {renderPhotoSlot(pg, pageIndex, 0, "aspect-[16/10]", false)}
          <div
            className={`grid grid-cols-1 gap-5 border-t pt-5 ${
              isSpreadHalf ? "" : "sm:grid-cols-12"
            }`}
            style={{ borderColor: "var(--wb-hairline)" }}
          >
            <div className={`${isSpreadHalf ? "" : "sm:col-span-5"} space-y-1.5`}>
              <InlineText
                as="h2"
                value={pg.title}
                placeholder={`Trang ${numStr}`}
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
                className={`font-editorial ${
                  isSpreadHalf ? "text-[25px]" : "text-[28px]"
                } font-semibold italic leading-snug`}
              />
              <InlineText
                as="div"
                value={pg.extras?.eyebrow || ""}
                placeholder={pg.location}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "eyebrow", v)}
                className="font-mono-meta text-[10px] uppercase tracking-[0.16em]"
              />
            </div>
            <div className={isSpreadHalf ? "" : "sm:col-span-7"}>
              <InlineText
                as="p"
                value={pg.story}
                placeholder="Bấm để viết câu chuyện của khung hình toàn cảnh này..."
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
                className={`text-[13.5px] leading-[1.8] opacity-80 ${dropCls}`}
              />
            </div>
          </div>
        </div>
      );
    } else if (layout === "quote") {
      bodyNode = (
        <div className="my-auto py-8 flex flex-col items-center text-center space-y-6">
          <InlineText
            as="blockquote"
            value={pg.extras?.quote || pg.story}
            placeholder="“Những khúc cua đầy nắng vàng làm ta quên mất thời gian đang trôi.”"
            canEdit={canEdit}
            onCommit={(v) => updatePageExtra(pageIndex, "quote", v)}
            className={`font-editorial italic ${
              isSpreadHalf ? "text-[22px]" : "text-[28px]"
            } max-w-md leading-snug`}
          />
          <div className="h-[1px] w-12" style={{ backgroundColor: "var(--wb-accent)" }} />
          <div className="w-full max-w-[360px]">
            {renderPhotoSlot(pg, pageIndex, 0, "aspect-[4/3]", true, pg.location)}
          </div>
        </div>
      );
    } else if (layout === "triptych") {
      bodyNode = (
        <div className="my-auto py-6 space-y-6">
          <div className="space-y-1">
            <InlineText
              as="h2"
              value={pg.title}
              placeholder={`Trang ${numStr}`}
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
              className={`font-editorial ${
                isSpreadHalf ? "text-[25px]" : "text-[28px]"
              } font-semibold italic leading-snug`}
            />
            <InlineText
              as="p"
              value={pg.story}
              placeholder="Ghi chú ngắn kết nối 3 khoảnh khắc..."
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
              className={`text-[13px] leading-relaxed opacity-75 ${dropCls}`}
            />
          </div>
          <div className="grid grid-cols-3 gap-3.5">
            {renderPhotoSlot(pg, pageIndex, 0, "aspect-[3/4]", true, "01 · KHOẢNH KHẮC")}
            {renderPhotoSlot(pg, pageIndex, 1, "aspect-[3/4]", true, "02 · GÓC NHÌN")}
            {renderPhotoSlot(pg, pageIndex, 2, "aspect-[3/4]", true, "03 · DƯ ÂM")}
          </div>
        </div>
      );
    } else {
      bodyNode = (
        <div className="my-auto py-6 grid grid-cols-1 gap-7 sm:grid-cols-12 items-center">
          <div className="sm:col-span-5 space-y-4">
            <InlineText
              as="div"
              value={pg.extras?.eyebrow || ""}
              placeholder={pg.date}
              canEdit={canEdit}
              onCommit={(v) => updatePageExtra(pageIndex, "eyebrow", v)}
              className="font-mono-meta text-[10px] uppercase tracking-[0.18em]"
            />
            <InlineText
              as="h2"
              value={pg.title}
              placeholder={`Trang ${numStr}`}
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
              className={`font-editorial ${
                isSpreadHalf ? "text-[24px]" : "text-[28px]"
              } font-semibold italic leading-snug`}
            />
            <InlineText
              as="p"
              value={pg.story}
              placeholder="Bấm để viết nhật ký của bạn..."
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
              className={`text-[13px] leading-[1.8] opacity-80 ${dropCls}`}
            />
            <div className="border-t pt-3.5" style={{ borderColor: "var(--wb-hairline)" }}>
              <InlineText
                as="p"
                value={pg.extras?.quote || ""}
                placeholder="“Buổi sáng luôn bắt đầu bằng sự tĩnh lặng.”"
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "quote", v)}
                className="font-editorial text-[14px] italic leading-relaxed"
              />
            </div>
          </div>
          <div className="sm:col-span-7">
            {renderPhotoSlot(pg, pageIndex, 0, "aspect-[3/4]", false)}
          </div>
        </div>
      );
    }

    return (
      <div className={`relative z-10 ${pad} flex flex-1 flex-col justify-between`}>
        {topFolio}
        {bodyNode}
        {bottomFolio}
      </div>
    );
  };

  const renderAirmailPageInner = (
    pg: WrapbookPage,
    pageIndex: number,
    isSpreadHalf: boolean
  ) => {
    const layout = getAirmailLayout(pg, pageIndex);
    const borderId = getAirmailBorder(pg);
    const accent = getPageAccent(pg);
    const paper = getPagePaper(pg);
    const dark = isHexDark(paper);
    const num = String(pageIndex + 1).padStart(2, "0");
    const total = String(pages.length).padStart(2, "0");
    const pad = isSpreadHalf ? "p-4 sm:p-5" : "p-5 sm:p-7";
    const showTicket = pg.extras?.showTicket !== "false";
    const showPostmark = pg.extras?.showPostmark !== "false";
    const showWaxSeal = pg.extras?.showWaxSeal === "true";
    const waxHex = pg.extras?.waxHex || "#9D3D26";
    const borderCls =
      borderId === "classic"
        ? "wb-airmail-classic p-2.5"
        : borderId === "med"
        ? "wb-airmail-med p-2.5"
        : borderId === "pine"
        ? "wb-airmail-pine p-2.5"
        : "";

    const renderAirmailPhoto = (
      slotIndex: number,
      heightCls: string,
      rotateDeg: number,
      isStamp = false
    ) => {
      const pid = pg.photoIds?.[slotIndex];
      const photo = pid ? photoMap.get(pid) : undefined;
      if (isStamp) {
        return (
          <div
            className="bg-white p-1.5 rounded-[2px] wb-polaroid-shadow transition-transform duration-200 hover:scale-[1.015]"
            style={{
              border: `2px dashed ${accent}`,
              transform: `rotate(${rotateDeg}deg)`,
            }}
          >
            <div
              onClick={(e) => {
                e.stopPropagation();
                if (!canEdit) return;
                setPhotoTarget({ pageIndex, slotIndex });
                setOpenPopover("photo");
              }}
              className={`group relative overflow-hidden ${heightCls} bg-[#F3EFE9] ${
                canEdit ? "cursor-pointer" : ""
              }`}
            >
              {photo ? (
                <img
                  src={photo.imageUrl}
                  alt={photo.caption || `Tem ${slotIndex + 1}`}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-1 text-[#8A726C]">
                  <ImagePlus className="h-4 w-4 opacity-70" />
                  <span className="font-mono-meta text-[9px] uppercase">Chọn ảnh tem</span>
                </div>
              )}
            </div>
            <div
              className="mt-1 flex items-center justify-between gap-1 font-mono-meta text-[9px] uppercase"
              style={{ color: accent }}
            >
              <InlineText
                value={photo?.caption || `0${slotIndex + 1}. KỶ NIỆM`}
                canEdit={canEdit && !!photo}
                onCommit={(v) => photo && onUpdatePhotoCaption(photo.photoId, v)}
                className="truncate"
              />
              <InlineText
                value={pg.extras?.[`stampPrice${slotIndex}`] || `${4 + slotIndex}000Đ`}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, `stampPrice${slotIndex}`, v)}
                className="font-semibold shrink-0"
              />
            </div>
          </div>
        );
      }
      return (
        <div
          className="relative bg-white p-2 pb-2.5 rounded-[2px] wb-polaroid-shadow transition-transform duration-200 hover:scale-[1.015]"
          style={{ transform: `rotate(${rotateDeg}deg)` }}
        >
          <div
            className="mx-auto -mt-3.5 mb-1.5 h-2.5 w-12 rounded-[1px] opacity-80 shadow-sm"
            style={{ backgroundColor: `${accent}88` }}
          />
          <div
            onClick={(e) => {
              e.stopPropagation();
              if (!canEdit) return;
              setPhotoTarget({ pageIndex, slotIndex });
              setOpenPopover("photo");
            }}
            className={`group relative overflow-hidden rounded-[2px] ${heightCls} bg-[#F3EFE9] ${
              canEdit ? "cursor-pointer" : ""
            }`}
          >
            {photo ? (
              <img
                src={photo.imageUrl}
                alt={photo.caption || `Ảnh ${slotIndex + 1}`}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center gap-1 text-[#8A726C]">
                <ImagePlus className="h-4 w-4 opacity-70" />
                <span className="font-mono-meta text-[9px] uppercase">Thêm ảnh</span>
              </div>
            )}
          </div>
          <div className="mt-1.5 text-center font-handwriting text-[13.5px] leading-snug text-[#3A3532]">
            <InlineText
              value={photo?.caption || `0${slotIndex + 1}. Khoảnh khắc`}
              canEdit={canEdit && !!photo}
              onCommit={(v) => photo && onUpdatePhotoCaption(photo.photoId, v)}
            />
          </div>
        </div>
      );
    };

    const metaFooter = renderEditorialMetaStrip(pg, pageIndex);

    let bodyNode: React.ReactNode = null;

    if (layout === "airmail-postcard") {
      const stampPhoto = pg.photoIds?.[2] ? photoMap.get(pg.photoIds[2]) : pg.photoIds?.[0] ? photoMap.get(pg.photoIds[0]) : undefined;
      bodyNode = (
        <div className="flex flex-1 flex-col gap-4">
          {showTicket && (
            <div className="flex flex-col sm:flex-row overflow-hidden rounded-md border border-[#D8C7B6] bg-[#FAF8F5] text-[#2A2725] shadow-sm">
              <div className="flex-1 p-3 space-y-1.5">
                <div className="flex items-center justify-between font-mono-meta text-[9.5px]">
                  <span className="inline-flex items-center gap-1 font-semibold uppercase tracking-wider" style={{ color: accent }}>
                    <Plane className="h-3 w-3" /> BOARDING PASS · {num}/{total}
                  </span>
                  <InlineText
                    value={pg.extras?.flightCode || "VN 1384"}
                    canEdit={canEdit}
                    onCommit={(v) => updatePageExtra(pageIndex, "flightCode", v)}
                    className="rounded bg-[#EEF5FA] px-2 py-0.5 font-semibold text-[#355B9F]"
                  />
                </div>
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <InlineText
                      value={pg.extras?.fromCode || "SGN"}
                      canEdit={canEdit}
                      onCommit={(v) => updatePageExtra(pageIndex, "fromCode", v)}
                      className="block font-mono-meta text-[9.5px] text-[#7A6A5F]"
                    />
                    <InlineText
                      value={pg.extras?.fromCity || "Sài Gòn"}
                      canEdit={canEdit}
                      onCommit={(v) => updatePageExtra(pageIndex, "fromCity", v)}
                      className="font-editorial text-base font-bold text-[#1B1C1A]"
                    />
                  </div>
                  <div className="mx-2 flex flex-1 justify-center border-b border-dashed border-[#B5A394] pb-1">
                    <Plane className="h-3.5 w-3.5" style={{ color: accent }} />
                  </div>
                  <div className="text-right">
                    <InlineText
                      value={pg.extras?.toCode || "DLI"}
                      canEdit={canEdit}
                      onCommit={(v) => updatePageExtra(pageIndex, "toCode", v)}
                      className="block font-mono-meta text-[9.5px] text-[#7A6A5F]"
                    />
                    <InlineText
                      value={pg.extras?.toCity || pg.location || "Đà Lạt"}
                      canEdit={canEdit}
                      onCommit={(v) => updatePageExtra(pageIndex, "toCity", v)}
                      className="font-editorial text-base font-bold text-[#1B1C1A]"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-2 border-t border-[#E5D7C8] pt-1.5 font-mono-meta text-[9px] text-[#5A4E44]">
                  <div>
                    <span className="block text-[#8A726C]">NGÀY</span>
                    <InlineText
                      value={pg.date}
                      canEdit={canEdit}
                      onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, date: v }))}
                    />
                  </div>
                  <div>
                    <span className="block text-[#8A726C]">CỬA / GHẾ</span>
                    <InlineText
                      value={pg.extras?.seatInfo || "GATE 04 · 12A"}
                      canEdit={canEdit}
                      onCommit={(v) => updatePageExtra(pageIndex, "seatInfo", v)}
                    />
                  </div>
                  <div>
                    <span className="block text-[#8A726C]">HÀNH KHÁCH</span>
                    <span className="truncate block uppercase">{authorName || "WANDERLOG"}</span>
                  </div>
                </div>
              </div>
              <div className="flex flex-col justify-between border-t sm:border-t-0 sm:border-l border-dashed border-[#A5B6CC] bg-[#EEF5FA] p-2.5 sm:w-28 text-center sm:text-left">
                <div>
                  <span className="block font-mono-meta text-[8.5px] text-[#355B9F]">CUỐNG VÉ</span>
                  <span className="mt-0.5 block font-editorial text-xs italic font-semibold text-[#1B1C1A]">
                    {pg.extras?.fromCode || "SGN"} → {pg.extras?.toCode || "DLI"}
                  </span>
                </div>
                <div className="pt-2 font-mono-meta text-[9px] tracking-widest text-[#6B7A8C]">|||| || |||</div>
              </div>
            </div>
          )}

          <div className="grid flex-1 grid-cols-1 sm:grid-cols-12 gap-4 items-stretch">
            <div className="sm:col-span-7 flex flex-col justify-between gap-3 sm:border-r border-black/15 sm:pr-4">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between font-mono-meta text-[9.5px] uppercase tracking-wider">
                  <span className="font-semibold" style={{ color: accent }}>
                    BƯU THIẾP HÀNG KHÔNG · AIR MAIL
                  </span>
                  <span className="opacity-70">{pg.date}</span>
                </div>
                <InlineText
                  as="h2"
                  value={pg.title}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
                  className="font-editorial text-lg sm:text-xl italic font-semibold leading-snug"
                />
                <InlineText
                  as="p"
                  value={pg.story}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
                  className="font-handwriting text-[15.5px] leading-relaxed opacity-90"
                />
              </div>
              <div className="grid grid-cols-2 gap-3 pt-1">
                {renderAirmailPhoto(0, "h-32", -2)}
                {renderAirmailPhoto(1, "h-32", 2)}
              </div>
            </div>

            <div className="sm:col-span-5 flex flex-col justify-between gap-4">
              {showPostmark ? (
                <div className="flex items-start justify-end gap-2">
                  <div
                    className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-full border-2 border-dashed p-1 text-center"
                    style={{ borderColor: "#355B9F", transform: "rotate(-12deg)" }}
                  >
                    <InlineText
                      value={pg.extras?.stampTop || "ĐÀ LẠT"}
                      canEdit={canEdit}
                      onCommit={(v) => updatePageExtra(pageIndex, "stampTop", v)}
                      className="font-mono-meta text-[8.5px] font-semibold text-[#355B9F] leading-tight"
                    />
                    <InlineText
                      value={pg.extras?.stampMid || pg.date}
                      canEdit={canEdit}
                      onCommit={(v) => updatePageExtra(pageIndex, "stampMid", v)}
                      className="font-mono-meta text-[8px] text-[#355B9F]"
                    />
                  </div>
                  <div
                    onClick={(e) => {
                      e.stopPropagation();
                      if (!canEdit) return;
                      setPhotoTarget({ pageIndex, slotIndex: 2 });
                      setOpenPopover("photo");
                    }}
                    className={`flex w-16 shrink-0 flex-col justify-between border-2 border-dashed bg-[#FDF2F4] p-1 ${
                      canEdit ? "cursor-pointer" : ""
                    }`}
                    style={{ borderColor: accent, transform: "rotate(3deg)" }}
                  >
                    {stampPhoto ? (
                      <img src={stampPhoto.imageUrl} alt="Tem thư" className="h-12 w-full object-cover" />
                    ) : (
                      <div className="flex h-12 w-full items-center justify-center bg-white/70 text-[#8A726C]">
                        <Mail className="h-4 w-4" />
                      </div>
                    )}
                    <InlineText
                      value={pg.extras?.stampPrice || "4000Đ"}
                      canEdit={canEdit}
                      onCommit={(v) => updatePageExtra(pageIndex, "stampPrice", v)}
                      className="mt-0.5 block text-center font-mono-meta text-[8.5px] font-semibold"
                    />
                  </div>
                </div>
              ) : (
                <div />
              )}

              <div className="space-y-2.5 pt-2">
                <div className="border-b border-current/25 pb-1">
                  <span className="block font-mono-meta text-[8.5px] opacity-60">NGƯỜI NHẬN:</span>
                  <InlineText
                    value={pg.extras?.recipient || "Hội bạn thân Sài Gòn"}
                    canEdit={canEdit}
                    onCommit={(v) => updatePageExtra(pageIndex, "recipient", v)}
                    className="block font-handwriting text-[15px]"
                  />
                </div>
                <div className="border-b border-current/25 pb-1">
                  <span className="block font-mono-meta text-[8.5px] opacity-60">ĐỊA CHỈ:</span>
                  <InlineText
                    value={pg.extras?.address || "Quận 3, TP. Hồ Chí Minh"}
                    canEdit={canEdit}
                    onCommit={(v) => updatePageExtra(pageIndex, "address", v)}
                    className="block font-handwriting text-[15px]"
                  />
                </div>
                <div className="border-b border-current/25 pb-1">
                  <span className="block font-mono-meta text-[8.5px] opacity-60">DẤU MỘC:</span>
                  <InlineText
                    value={pg.extras?.postalCode || "AIR MAIL · VIỆT NAM"}
                    canEdit={canEdit}
                    onCommit={(v) => updatePageExtra(pageIndex, "postalCode", v)}
                    className="block font-mono-meta text-[10px] font-semibold"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    } else if (layout === "kraft-envelope") {
      bodyNode = (
        <div className="flex flex-1 flex-col gap-3">
          <div className="relative">
            <div
              className="rounded-t-sm border border-black/10 bg-white/85 px-4 pb-7 pt-2.5 text-center text-[#2A2725]"
              style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)" }}
            >
              <span className="font-mono-meta text-[9.5px] font-semibold uppercase tracking-widest" style={{ color: accent }}>
                PHONG BÌ MỞ NẮP · TRANG {num} / {total}
              </span>
            </div>
            {showWaxSeal && (
              <div className="relative z-10 -mt-5 flex justify-center">
                <div
                  className="flex h-11 w-11 flex-col items-center justify-center rounded-full border-[3px] border-[#FAF8F5] text-white wb-polaroid-shadow"
                  style={{ backgroundColor: waxHex, transform: "rotate(-7deg)" }}
                >
                  <Feather className="h-3 w-3" />
                  <InlineText
                    value={pg.extras?.waxText || "1.650M"}
                    canEdit={canEdit}
                    onCommit={(v) => updatePageExtra(pageIndex, "waxText", v)}
                    className="mt-0.5 font-mono-meta text-[8px] font-semibold leading-none"
                  />
                </div>
              </div>
            )}
          </div>

          <div className="grid flex-1 grid-cols-1 sm:grid-cols-12 gap-4 items-center">
            <div className="sm:col-span-7 grid grid-cols-2 gap-3">
              {renderAirmailPhoto(0, "h-28", -2.5)}
              <div className="mt-3">{renderAirmailPhoto(1, "h-28", 2.5)}</div>
              {renderAirmailPhoto(2, "h-28", 1.5)}
              <div className="mt-2">{renderAirmailPhoto(3, "h-28", -2)}</div>
            </div>

            <div className="sm:col-span-5 flex h-full flex-col justify-between gap-3">
              {showPostmark && (
                <div className="flex items-center justify-end gap-2">
                  <div
                    className="flex h-14 w-14 flex-col items-center justify-center rounded-full border-2 border-dashed bg-white/60 p-1 text-center"
                    style={{ borderColor: accent, transform: "rotate(9deg)" }}
                  >
                    <InlineText
                      value={pg.extras?.stampTop || "BƯU ĐIỆN"}
                      canEdit={canEdit}
                      onCommit={(v) => updatePageExtra(pageIndex, "stampTop", v)}
                      className="font-mono-meta text-[8px] font-semibold"
                    />
                    <InlineText
                      value={pg.extras?.stampMid || pg.date}
                      canEdit={canEdit}
                      onCommit={(v) => updatePageExtra(pageIndex, "stampMid", v)}
                      className="font-mono-meta text-[7.5px] opacity-75"
                    />
                  </div>
                </div>
              )}

              <div className="wb-torn-paper flex flex-1 flex-col justify-center space-y-2 bg-[#FFF6D6] p-4 text-[#2A2725] wb-polaroid-shadow">
                <span className="font-mono-meta text-[9px] font-semibold uppercase tracking-wider" style={{ color: accent }}>
                  THƯ TRONG PHONG BÌ · {pg.date}
                </span>
                <InlineText
                  as="h2"
                  value={pg.title}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
                  className="font-editorial text-base sm:text-lg italic font-semibold leading-snug"
                />
                <InlineText
                  as="p"
                  value={pg.story}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
                  className="font-handwriting text-[15px] leading-relaxed text-[#463F3A]"
                />
              </div>

              <div className="flex items-center justify-between border-t border-dashed border-current/25 pt-1.5 font-mono-meta text-[9px] opacity-75">
                <InlineText
                  value={pg.extras?.postalCode || "PAR AVION"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "postalCode", v)}
                />
                <span>{pg.photoIds?.length || 0} ẢNH</span>
              </div>
            </div>
          </div>
        </div>
      );
    } else if (layout === "stamp-sheet") {
      bodyNode = (
        <div className="flex flex-1 flex-col gap-3.5">
          <div className="flex items-center justify-between gap-2 border-b border-dashed border-current/25 pb-2">
            <div className="min-w-0">
              <span className="block font-mono-meta text-[9.5px] font-semibold uppercase tracking-widest" style={{ color: accent }}>
                BỘ TEM SƯU TẦM · TRANG {num} / {total}
              </span>
              <InlineText
                as="h2"
                value={pg.title}
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
                className="font-editorial text-lg italic font-semibold leading-snug"
              />
            </div>
            <span
              className="shrink-0 rounded-[2px] px-2.5 py-1 font-mono-meta text-[9.5px] font-semibold text-white"
              style={{ backgroundColor: accent, transform: "rotate(-2deg)" }}
            >
              PAR AVION
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {renderAirmailPhoto(0, "h-28", -1, true)}
            {renderAirmailPhoto(1, "h-28", 1.2, true)}
            {renderAirmailPhoto(2, "h-28", 0.8, true)}
            {renderAirmailPhoto(3, "h-28", -1.2, true)}
          </div>

          <div className="flex items-center gap-2 py-0.5">
            <div className="flex-1 border-t border-dashed border-current/30" />
            <span className="font-mono-meta text-[8.5px] uppercase tracking-widest opacity-60">
              NẾP GẤP THƯ · FOLD LINE
            </span>
            <div className="flex-1 border-t border-dashed border-current/30" />
          </div>

          <div className="wb-pat-lined flex items-center justify-between gap-3 rounded-sm border border-black/10 bg-white/85 p-3.5 text-[#2A2725]">
            <div className="flex-1 space-y-1">
              <span className="block font-mono-meta text-[9px] text-[#355B9F]">{pg.date}</span>
              <InlineText
                as="p"
                value={pg.story}
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
                className="font-handwriting text-[15px] leading-relaxed text-[#3A3532]"
              />
            </div>
            {showPostmark && (
              <div
                className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-full border-2 border-dashed p-1 text-center"
                style={{ borderColor: accent, transform: "rotate(-10deg)" }}
              >
                <InlineText
                  value={pg.extras?.stampTop || "ĐÀ LẠT"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "stampTop", v)}
                  className="font-mono-meta text-[7.5px] font-semibold"
                />
                <InlineText
                  value={pg.extras?.stampMid || pg.date}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageExtra(pageIndex, "stampMid", v)}
                  className="font-mono-meta text-[7.5px] opacity-75"
                />
              </div>
            )}
          </div>
        </div>
      );
    } else {
      bodyNode = (
        <div className="flex flex-1 flex-col gap-3.5">
          <div
            className="flex items-center justify-between gap-2 rounded-[2px] border-2 bg-[#FFF6D6] px-3 py-2 text-[#2A2725]"
            style={{ borderColor: accent }}
          >
            <div className="flex items-center gap-2 min-w-0">
              <span
                className="shrink-0 px-2 py-0.5 font-mono-meta text-[9px] font-semibold text-white"
                style={{ backgroundColor: accent }}
              >
                TELEGRAM
              </span>
              <InlineText
                value={pg.title}
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
                className="truncate font-editorial text-sm italic font-semibold"
              />
            </div>
            <span className="shrink-0 font-mono-meta text-[9px] font-semibold" style={{ color: accent }}>
              {num}/{total}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5 items-center">
            <div className="sm:col-span-6 grid grid-cols-2 gap-3">
              {renderAirmailPhoto(0, "h-32", -2)}
              <div className="mt-3">{renderAirmailPhoto(1, "h-32", 2)}</div>
            </div>
            <div className="sm:col-span-6 space-y-2">
              <span className="block font-mono-meta text-[9px] uppercase opacity-65">
                BĂNG ĐIỆN TÍN · STOP LINES
              </span>
              {(["telegram1", "telegram2", "telegram3"] as const).map((k, ki) => (
                <div
                  key={k}
                  className="border-l-4 bg-white/90 px-2.5 py-1.5 font-mono-meta text-[10px] leading-snug text-[#2A2725] shadow-sm"
                  style={{ borderColor: accent }}
                >
                  <InlineText
                    value={
                      pg.extras?.[k] ||
                      (ki === 0
                        ? "STOP. ĐÃ ĐẾN ĐIỂM DỪNG AN TOÀN."
                        : ki === 1
                        ? "STOP. THỜI TIẾT TUYỆT ĐẸP."
                        : "STOP. ĐÃ GỬI BƯU THIẾP VỀ NHÀ.")
                    }
                    canEdit={canEdit}
                    onCommit={(v) => updatePageExtra(pageIndex, k, v)}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2.5 rounded-sm border border-dashed border-current/25 bg-white/75 p-3 text-[#2A2725]">
            <div className="flex items-center justify-between font-mono-meta text-[9px] opacity-75">
              <span className="font-semibold uppercase tracking-wider">HỘ CHIẾU DẤU MỘC · PASSPORT</span>
              <InlineText
                value={pg.extras?.postalCode || "AIR MAIL · 2026"}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "postalCode", v)}
                className="font-semibold"
              />
            </div>
            <div className="grid grid-cols-3 gap-2 py-1">
              {(
                [
                  { tk: "visa1Top", bk: "visa1Bot", defT: "ĐÀ LẠT", defB: "14.02", col: "#9D3D26", rot: -8, round: true },
                  { tk: "visa2Top", bk: "visa2Bot", defT: "CẦU ĐẤT", defB: "1.650M", col: "#4C6544", rot: 6, round: false },
                  { tk: "visa3Top", bk: "visa3Bot", defT: "VIỆT NAM", defB: "2026", col: "#355B9F", rot: -5, round: true },
                ] as const
              ).map((v) => (
                <div
                  key={v.tk}
                  className={`mx-auto flex h-18 w-18 flex-col items-center justify-center border-2 border-dashed bg-white/80 p-1 text-center ${
                    v.round ? "rounded-full" : "rounded-sm"
                  }`}
                  style={{ borderColor: v.col, transform: `rotate(${v.rot}deg)` }}
                >
                  <InlineText
                    value={pg.extras?.[v.tk] || v.defT}
                    canEdit={canEdit}
                    onCommit={(val) => updatePageExtra(pageIndex, v.tk, val)}
                    className="font-mono-meta text-[8.5px] font-semibold leading-tight"
                  />
                  <InlineText
                    value={pg.extras?.[v.bk] || v.defB}
                    canEdit={canEdit}
                    onCommit={(val) => updatePageExtra(pageIndex, v.bk, val)}
                    className="mt-0.5 font-mono-meta text-[8px] opacity-75"
                  />
                </div>
              ))}
            </div>
            <InlineText
              as="p"
              value={pg.story}
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
              className="text-center font-handwriting text-[14.5px] text-[#463F3A]"
            />
          </div>
        </div>
      );
    }

    return (
      <div className={`relative z-10 flex flex-1 flex-col ${borderCls}`}>
        <div
          className={`flex flex-1 flex-col justify-between rounded-[3px] ${pad}`}
          style={borderId !== "none" ? { backgroundColor: paper } : undefined}
        >
          {bodyNode}
          {metaFooter}
        </div>
      </div>
    );
  };

  const renderFilm35mmPageInner = (
    pg: WrapbookPage,
    pageIndex: number,
    isSpreadHalf: boolean
  ) => {
    const layout = getFilm35mmLayout(pg, pageIndex);
    const stockId = getFilmStock(pg, pageIndex);
    const stockMeta = FILM_STOCKS.find((s) => s.id === stockId) || FILM_STOCKS[0];
    const accent = getPageAccent(pg);
    const showDust = pg.extras?.filmDust !== "false";
    const showSafelight = pg.extras?.filmSafelight === "true";
    const showLightLeak = pg.extras?.filmLightLeak === "true";
    const rollNo = pg.extras?.rollNo || `ROLL NO. 00${Math.floor(pageIndex / 2) + 4}`;
    const cameraTxt = pg.extras?.cameraSpec || "Nikon FM2 · 50mm f/1.8";
    const expTxt = pg.extras?.exposureSpec || "ISO 400 · f/2.8 · 1/250s";
    const stampTxt = pg.extras?.filmStamp || "EXPOSED · 36 EXP";
    const dateTxt = pg.date || "13/12/2026";
    const locTxt = pg.location || "ĐÀ LẠT, VIỆT NAM";

    const sprocketsH = (count: number, holeBg: string) => (
      <div className="flex h-[15px] items-center justify-between gap-1 bg-[#0D0C0B] px-2">
        {Array.from({ length: count }).map((_, i) => (
          <span
            key={i}
            className="h-[7px] w-[10px] shrink-0 rounded-[2px] shadow-inner"
            style={{ backgroundColor: holeBg }}
          />
        ))}
      </div>
    );

    const sprocketsV = (count: number) => (
      <div className="flex w-[14px] shrink-0 flex-col items-center justify-between gap-1 bg-[#140F0B] py-1.5">
        {Array.from({ length: count }).map((_, i) => (
          <span
            key={i}
            className="h-[10px] w-[7px] rounded-[2px] bg-[#F2ECE0] shadow-inner"
          />
        ))}
      </div>
    );

    const renderFilmPhoto = (
      slotIdx: number,
      aspectCls = "aspect-[4/3]",
      mode: "normal" | "negative" | "under" | "green-neg" = "normal",
      overrideFilter?: string
    ) => {
      const pid = pg.photoIds?.[slotIdx];
      const photo = pid ? photoMap.get(pid) : undefined;
      let imgFilter = overrideFilter || stockMeta.filter;
      if (mode === "negative") {
        imgFilter = "invert(0.9) sepia(0.85) hue-rotate(-22deg) saturate(2.4) contrast(0.92)";
      } else if (mode === "under") {
        imgFilter = "brightness(0.56) contrast(0.86) sepia(0.22)";
      } else if (mode === "green-neg") {
        imgFilter = "invert(0.88) sepia(0.6) hue-rotate(52deg) saturate(1.7) contrast(0.94)";
      }
      return (
        <div
          onClick={(e) => {
            e.stopPropagation();
            if (!canEdit) return;
            onSelectPage(pg.id);
            setPhotoTarget({ pageIndex, slotIndex: slotIdx });
            setOpenPopover("photo");
          }}
          className={`group relative w-full overflow-hidden bg-[#181614] ${aspectCls} ${
            canEdit ? "cursor-pointer" : ""
          }`}
        >
          {photo ? (
            <img
              src={photo.imageUrl}
              alt={photo.caption || `Khung phim ${slotIdx + 1}`}
              crossOrigin="anonymous"
              className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]"
              style={{ filter: imgFilter }}
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-1 text-[#9E9388]">
              <ImagePlus className="h-4 w-4 opacity-75" />
              <span className="font-mono-meta text-[8.5px] uppercase tracking-wider">
                Chọn ảnh 35mm
              </span>
            </div>
          )}
          {canEdit && (
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/35 font-mono-meta text-[9px] uppercase tracking-wider text-[#FFF7EB] opacity-0 transition group-hover:opacity-100">
              Đổi ảnh
            </div>
          )}
        </div>
      );
    };

    const photoCorners = (
      <>
        <span className="pointer-events-none absolute -left-0.5 -top-0.5 z-10 h-3 w-3 bg-[linear-gradient(135deg,#211D1A_50%,transparent_50%)]" />
        <span className="pointer-events-none absolute -right-0.5 -top-0.5 z-10 h-3 w-3 bg-[linear-gradient(225deg,#211D1A_50%,transparent_50%)]" />
        <span className="pointer-events-none absolute -bottom-0.5 -left-0.5 z-10 h-3 w-3 bg-[linear-gradient(45deg,#211D1A_50%,transparent_50%)]" />
        <span className="pointer-events-none absolute -bottom-0.5 -right-0.5 z-10 h-3 w-3 bg-[linear-gradient(315deg,#211D1A_50%,transparent_50%)]" />
      </>
    );

    const padCls = isSpreadHalf ? "p-5" : "p-6 sm:p-7";
    let surfaceStyle: React.CSSProperties = { backgroundColor: "#141311", color: "#EFE8DC" };
    let bodyContent: React.ReactNode = null;

    if (layout === "cover-archive") {
      surfaceStyle = {
        background: "radial-gradient(circle at 80% 15%, #2B241E 0%, #191613 60%, #12100E 100%)",
        color: "#F3EAD9",
      };
      bodyContent = (
        <div className="flex flex-1 flex-col gap-3.5">
          <div className="flex items-center justify-between">
            <span className="font-mono-meta text-[9px] uppercase tracking-[0.16em]" style={{ color: accent }}>
              ANALOG FILM ARCHIVE · VOL. 04
            </span>
            <span className="rounded-[2px] border-[1.5px] px-2 py-0.5 font-mono-meta text-[8.5px] font-bold uppercase tracking-[0.12em]" style={{ borderColor: accent, color: accent }}>
              <InlineText value={stampTxt} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "filmStamp", v)} />
            </span>
          </div>

          <div className="border-[1.5px] bg-[#FFF6E8]/[0.03] p-3.5" style={{ borderColor: "rgba(227,155,75,0.45)" }}>
            <InlineText
              value={pg.extras?.subtitle || "36 FRAMES OF MEMORY"}
              canEdit={canEdit}
              onCommit={(v) => updatePageExtra(pageIndex, "subtitle", v)}
              className="block font-mono-meta text-[8.5px] uppercase tracking-[0.14em] text-[#B6ABA0]"
            />
            <InlineText
              value={pg.title || "THE ANALOG ARCHIVE"}
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
              className="mt-1.5 block font-editorial text-[28px] font-bold leading-tight text-[#FAF2E4]"
            />
            <div className="mt-3 flex items-center justify-between border-t border-[#E39B4B]/30 pt-2 font-mono-meta text-[9px]" style={{ color: accent }}>
              <InlineText value={rollNo} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "rollNo", v)} />
              <span>{stockMeta.code}</span>
              <InlineText value={dateTxt} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, date: v }))} />
            </div>
          </div>

          <div className="grid flex-1 grid-cols-12 items-center gap-3.5">
            <div className="col-span-8 relative -rotate-1 bg-[#F4EFE4] p-2 pb-4 text-[#211C17] shadow-xl">
              {photoCorners}
              {renderFilmPhoto(0, "aspect-[4/3]")}
              <div className="mt-1.5 flex justify-between font-mono-meta text-[8px] text-[#6D6256]">
                <span>COVER PROOF · 35MM</span>
                <span>FRAME 01A</span>
              </div>
            </div>
            <div className="col-span-4 flex flex-col gap-2.5">
              <div className="rounded border border-white/15 p-2 font-mono-meta text-[8px] text-[#C8BEB2]">
                <div className="mb-1 font-bold" style={{ color: accent }}>DX 400 / 36</div>
                <div className="mb-1.5 grid h-4 grid-cols-4 gap-0.5">
                  <span className="bg-[#E5DFD3]" /><span className="bg-[#2A2622]" /><span className="bg-[#E5DFD3]" /><span className="bg-[#E5DFD3]" />
                </div>
                <InlineText value={cameraTxt} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "cameraSpec", v)} />
              </div>
              <InlineText
                value={pg.story || "Cuốn nhật ký lưu trữ trọn bộ cuộn phim 35mm từ sáng sớm tới buổi tối trong phòng tối."}
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
                className="font-handwriting text-[15px] leading-snug text-[#F2E4D0]"
              />
            </div>
          </div>

          <div className="overflow-hidden rounded bg-[#0B0A09]">
            {sprocketsH(15, "#24201C")}
            <div className="flex justify-between px-2.5 py-1 font-mono-meta text-[8px]" style={{ color: accent }}>
              <span>▶ FILM LEADER · 00</span>
              <InlineText value={expTxt} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "exposureSpec", v)} />
              <InlineText value={locTxt} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, location: v }))} />
            </div>
          </div>
        </div>
      );
    } else if (layout === "contact-sheet") {
      surfaceStyle = { backgroundColor: "#141311", color: "#EFE8DC" };
      bodyContent = (
        <div className="flex flex-1 flex-col gap-3">
          <div className="flex items-end justify-between border-b border-[#EFE8DC]/20 pb-2">
            <div>
              <div className="font-mono-meta text-[8.5px] uppercase tracking-[0.12em]" style={{ color: accent }}>
                <InlineText value={rollNo} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "rollNo", v)} /> · {stockMeta.code} · 36 EXP
              </div>
              <InlineText
                value={pg.title || "CONTACT SHEET #04"}
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
                className="mt-0.5 block font-editorial text-[21px] font-semibold"
              />
            </div>
            <span className="-rotate-2 rounded-[2px] border-[1.5px] border-[#E35345] px-2 py-0.5 font-mono-meta text-[8.5px] font-bold uppercase tracking-[0.12em] text-[#E35345]">
              <InlineText value={stampTxt} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "filmStamp", v)} />
            </span>
          </div>

          <div className="overflow-hidden rounded border border-white/10 bg-[#0B0A09]">
            {sprocketsH(15, "#262320")}
            <div className="flex justify-between px-2.5 py-0.5 font-mono-meta text-[8px] text-[#D79647]">
              <span>▶ 14A · {stockMeta.code}</span><span>SAFETY FILM 5063</span><span>15A ▶</span>
            </div>
            <div className="grid grid-cols-2 gap-2.5 bg-[#0D0C0B] p-2.5">
              <div>
                <div className="border border-white/15">{renderFilmPhoto(0, "aspect-[3/2]")}</div>
                <div className="mt-1 flex justify-between font-mono-meta text-[8px] text-[#B6ABA0]">
                  <span>FRAME 14A · f/2.8</span><span className="text-[#D79647]">1/250s</span>
                </div>
              </div>
              <div>
                <div className="relative border border-white/15">
                  {renderFilmPhoto(1, "aspect-[3/2]")}
                  <svg className="pointer-events-none absolute -inset-2 z-10 h-[calc(100%+16px)] w-[calc(100%+16px)]" viewBox="0 0 220 155" fill="none">
                    <path d="M18 32 C 55 4, 175 6, 206 38 C 224 72, 202 136, 152 146 C 85 154, 14 134, 12 82 C 10 48, 34 22, 62 18" stroke="#E34B3E" strokeWidth="3.2" strokeLinecap="round" />
                  </svg>
                </div>
                <div className="mt-1 flex justify-between font-mono-meta text-[8px] text-[#B6ABA0]">
                  <span>FRAME 15A · KEEP</span><span className="font-handwriting text-[13px] text-[#E35345]">★ PRINT!</span>
                </div>
              </div>
            </div>
            {sprocketsH(15, "#262320")}
          </div>

          <div className="overflow-hidden rounded border border-white/10 bg-[#0B0A09]">
            {sprocketsH(15, "#262320")}
            <div className="flex justify-between px-2.5 py-0.5 font-mono-meta text-[8px] text-[#D79647]">
              <span>▶ 16A · AMBER NEGATIVE</span><span>UNDEREXPOSED -1 EV</span><span>17A ▶</span>
            </div>
            <div className="grid grid-cols-2 gap-2.5 bg-[#0D0C0B] p-2.5">
              <div>
                <div className="border border-white/15">{renderFilmPhoto(2, "aspect-[3/2]", "negative")}</div>
                <div className="mt-1 flex justify-between font-mono-meta text-[8px] text-[#B6ABA0]">
                  <span>FRAME 16A · NEG</span><span className="text-[#D79647]">AMBER</span>
                </div>
              </div>
              <div>
                <div className="border border-white/15">{renderFilmPhoto(3, "aspect-[3/2]", "under")}</div>
                <div className="mt-1 flex justify-between font-mono-meta text-[8px] text-[#B6ABA0]">
                  <span>FRAME 17A · -1 EV</span><span>FADED</span>
                </div>
              </div>
            </div>
            {sprocketsH(15, "#262320")}
          </div>

          <div className="mt-auto grid grid-cols-12 gap-3 border-t border-[#EFE8DC]/15 pt-2">
            <div className="col-span-7">
              <InlineText
                value={pg.story || "Khung 15A ánh sáng rõ nhất — khoanh bút sáp đỏ để rọi bản 8×10 giấy lụa mờ."}
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
                className="font-handwriting text-[15px] leading-snug text-[#F3E5CF]"
              />
            </div>
            <div className="col-span-5 text-right font-mono-meta text-[8px] leading-relaxed text-[#B6ABA0]">
              <InlineText value={cameraTxt} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "cameraSpec", v)} className="block" />
              <InlineText value={expTxt} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "exposureSpec", v)} className="block" />
              <InlineText value={locTxt} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, location: v }))} className="block text-[#D79647]" />
            </div>
          </div>
        </div>
      );
    } else if (layout === "film-canister") {
      surfaceStyle = { backgroundColor: "#F2ECE0", color: "#241F1A" };
      bodyContent = (
        <div className="flex flex-1 flex-col gap-3">
          <div className="flex items-start justify-between border-b border-[#241F1A]/15 pb-2">
            <div>
              <span className="font-mono-meta text-[8.5px] uppercase tracking-[0.12em] text-[#9A5220]">
                SHOT ON FILM · {stockMeta.name}
              </span>
              <InlineText
                value={pg.title || "Nắng sớm tiệm cà phê gỗ"}
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
                className="mt-0.5 block font-editorial text-[21px] font-bold text-[#211C17]"
              />
            </div>
            <span className="rotate-2 rounded-[2px] border-[1.5px] border-[#8F3B24] px-2 py-0.5 font-mono-meta text-[8.5px] font-bold uppercase text-[#8F3B24]">
              <InlineText value={stampTxt} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "filmStamp", v)} />
            </span>
          </div>

          <div className="grid flex-1 grid-cols-12 gap-4">
            <div className="col-span-3 flex flex-col items-center">
              <svg viewBox="0 0 120 124" className="z-10 h-[106px] w-[102px] drop-shadow-md">
                <rect x="38" y="4" width="44" height="11" rx="2" fill="#2A2623" stroke="#14110F" strokeWidth="1.5" />
                <rect x="20" y="13" width="80" height="10" rx="3" fill="#1C1917" />
                <rect x="24" y="23" width="72" height="84" rx="3" fill="#D99B38" />
                <rect x="24" y="23" width="72" height="24" fill="#1E1B18" />
                <rect x="24" y="86" width="72" height="21" fill="#1E1B18" />
                <text x="60" y="39" textAnchor="middle" fill="#F2C76E" fontSize="8" fontWeight="700">35MM · 36 EXP</text>
                <text x="60" y="62" textAnchor="middle" fill="#1B1713" fontSize="8" fontWeight="700">{stockMeta.code.slice(0, 11)}</text>
                <rect x="33" y="68" width="54" height="14" rx="1.5" fill="#FAF4E6" stroke="#241E18" strokeWidth="0.8" />
                <text x="60" y="78" textAnchor="middle" fill="#241E18" fontSize="9">{rollNo.slice(0, 12)}</text>
                <rect x="20" y="106" width="80" height="10" rx="3" fill="#1C1917" />
                <rect x="14" y="27" width="10" height="76" rx="2" fill="#14110F" />
              </svg>
              <div className="-mt-1.5 flex w-[98px] flex-1 overflow-hidden rounded-[2px] bg-gradient-to-b from-[#522D12] via-[#6B3915] to-[#48260E] shadow-lg">
                {sprocketsV(12)}
                <div className="flex flex-1 flex-col gap-1.5 bg-[#763C12]/70 p-1">
                  <div className="flex-1 border border-[#FFC682]/35">{renderFilmPhoto(2, "h-full min-h-[70px]", "negative")}</div>
                  <div className="flex-1 border border-[#FFC682]/35">{renderFilmPhoto(3, "h-full min-h-[70px]", "negative")}</div>
                  <div className="flex-1 border border-[#FFC682]/35">{renderFilmPhoto(0, "h-full min-h-[70px]", "negative")}</div>
                </div>
                {sprocketsV(12)}
              </div>
              <div className="h-5 w-16 bg-[#5A3114]" style={{ clipPath: "polygon(0 0, 100% 0, 74% 100%, 0 100%)" }} />
            </div>

            <div className="col-span-9 flex flex-col justify-between gap-3">
              <div className="relative -rotate-1 bg-[#FBF9F4] p-2 pb-4 shadow-lg">
                {photoCorners}
                {renderFilmPhoto(0, "aspect-[4/3]")}
                <div className="mt-1.5 flex items-center justify-between">
                  <span className="font-handwriting text-[13.5px] text-[#3B3127]">Bản in 4×6 · {locTxt}</span>
                  <span className="font-mono-meta text-[8px] text-[#8A7A68]">{stockMeta.name}</span>
                </div>
              </div>

              <div className="grid grid-cols-12 items-center gap-3">
                <div className="col-span-7 rotate-1 bg-[#FBF9F4] p-1.5 pb-3 shadow-md">
                  {renderFilmPhoto(1, "aspect-[4/3]")}
                  <div className="mt-1 font-mono-meta text-[7.5px] text-[#7A6C5E]">FRAME 12A · 35MM</div>
                </div>
                <div className="col-span-5 rounded border border-[#241F1A]/15 bg-[#FAF5E9] p-2.5 font-mono-meta text-[8.5px] leading-relaxed text-[#3A3229]">
                  <div className="mb-1 font-bold text-[#9A5220]">THÔNG SỐ CHỤP</div>
                  <InlineText value={cameraTxt} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "cameraSpec", v)} className="block" />
                  <InlineText value={expTxt} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "exposureSpec", v)} className="block" />
                  <InlineText value={dateTxt} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, date: v }))} className="block" />
                </div>
              </div>

              <div className="border-l-2 border-[#B6602A] pl-2.5">
                <InlineText
                  value={pg.story || "Ánh nắng qua khung cửa gỗ lên tông mật ong rất dịu trên cuộn phim 35mm."}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
                  className="font-handwriting text-[15px] leading-snug text-[#2E261E]"
                />
              </div>
            </div>
          </div>
        </div>
      );
    } else if (layout === "darkroom-hang") {
      surfaceStyle = {
        background: "linear-gradient(165deg, #211212 0%, #141010 55%, #1A1111 100%)",
        color: "#F2E4DF",
      };
      bodyContent = (
        <div className="flex flex-1 flex-col gap-3">
          <div className="flex items-center justify-between border-b border-[#EB8272]/25 pb-2">
            <div className="flex items-center gap-2.5">
              <svg viewBox="0 0 64 64" className="h-10 w-10 shrink-0" fill="none">
                <rect x="10" y="54" width="44" height="5" rx="1.5" fill="#D97B6C" />
                <rect x="44" y="10" width="4" height="44" fill="#9A5349" />
                <path d="M18 14h22v12l-5 6H23l-5-6V14z" fill="#E69282" stroke="#361816" strokeWidth="1.5" />
                <rect x="24" y="32" width="10" height="6" rx="1" fill="#A84B40" />
                <path d="M29 38 L14 54 L44 54 Z" fill="rgba(235, 86, 62, 0.24)" />
              </svg>
              <div>
                <div className="font-mono-meta text-[8px] uppercase tracking-[0.14em] text-[#E37464]">SAFELIGHT ROOM · {stockMeta.code}</div>
                <InlineText
                  value={pg.title || "DEVELOPED IN THE DARKROOM"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
                  className="block font-editorial text-[19px] font-semibold text-[#FAF0EC]"
                />
              </div>
            </div>
            <span className="rounded-[2px] border-[1.5px] border-[#E86F5E] px-2 py-0.5 font-mono-meta text-[8.5px] font-bold uppercase text-[#E86F5E]">
              <InlineText value={stampTxt} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "filmStamp", v)} />
            </span>
          </div>

          <div className="relative pt-4">
            <div className="absolute -left-6 -right-6 top-2.5 h-[2px] bg-gradient-to-r from-[#DC7864]/25 via-[#F0B4A5]/65 to-[#DC7864]/25" />
            <div className="grid grid-cols-12 items-start gap-4">
              <div className="col-span-7 relative -rotate-2 bg-[#F4EFE7] p-2 pb-5 text-[#211D1B] shadow-2xl">
                <span className="absolute -top-3.5 left-1/2 h-6 w-3 -translate-x-1/2 rounded-[2px] border border-[#3D2816] bg-gradient-to-b from-[#B58657] to-[#8C6139] shadow" />
                {renderFilmPhoto(0, "aspect-[4/5]")}
                <div className="mt-1.5 flex justify-between font-mono-meta text-[8px] text-[#554A44]">
                  <span>PRINT 01 · B&amp;W</span><span>20°C / 7m30s</span>
                </div>
              </div>
              <div className="col-span-5 flex flex-col gap-3">
                <div className="relative rotate-2 bg-[#F4EFE7] p-1.5 pb-4 text-[#211D1B] shadow-2xl">
                  <span className="absolute -top-3.5 left-1/2 h-6 w-3 -translate-x-1/2 rounded-[2px] border border-[#3D2816] bg-gradient-to-b from-[#B58657] to-[#8C6139] shadow" />
                  {renderFilmPhoto(1, "aspect-[4/3]")}
                  <div className="mt-1 font-handwriting text-[12.5px] text-[#3B302C]">Bản test tương phản #2</div>
                </div>
                <div className="rounded border border-[#EB8272]/25 bg-[#FFE8E0]/5 p-2.5">
                  <div className="mb-1 font-mono-meta text-[8px] tracking-wider text-[#E37464]">DARKROOM LOG</div>
                  <InlineText
                    value={pg.story || "Ngâm thuốc hiện 7 phút 30 giây, lắc nhẹ mỗi 60s. Hạt phim giữ chi tiết cực kỳ mềm."}
                    canEdit={canEdit}
                    onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
                    className="font-handwriting text-[14.5px] leading-snug text-[#F2DFDA]"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-auto grid grid-cols-3 gap-2">
            {[
              { name: "DEVELOPER", sub: "D-76 · 7m30s", bg: "#8B3228", bd: "#E37464", tc: "#F5C2B8" },
              { name: "STOP BATH", sub: "Acetic · 30s", bg: "#6E4726", bd: "#D99B58", tc: "#F3D5B2" },
              { name: "FIXER", sub: "Rapid · 5m00s", bg: "#3A4248", bd: "#96A7B2", tc: "#D4E1EA" },
            ].map((b) => (
              <div key={b.name} className="flex items-center gap-2 rounded border border-[#E66E5C]/30 bg-[#FFE8E0]/5 p-2">
                <div className="h-6 w-4 shrink-0 rounded-[2px] border" style={{ backgroundColor: b.bg, borderColor: b.bd }} />
                <div>
                  <div className="font-mono-meta text-[8.5px] font-bold" style={{ color: b.tc }}>{b.name}</div>
                  <div className="font-mono-meta text-[7.5px] text-[#BDA29C]">{b.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    } else if (layout === "slr-lightbox") {
      surfaceStyle = {
        background: "radial-gradient(ellipse at 50% 42%, #FFFFFF 0%, #F7F3EA 58%, #E9E2D4 100%)",
        color: "#1F1C18",
      };
      bodyContent = (
        <div className="flex flex-1 flex-col gap-3">
          <div className="flex items-baseline justify-between">
            <div>
              <div className="font-mono-meta text-[8.5px] uppercase tracking-[0.12em] text-[#8C6C44]">LIGHTBOX TABLE · {rollNo}</div>
              <InlineText
                value={pg.title || "LIGHT, TIME & MEMORY"}
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
                className="block font-editorial text-[21px] font-semibold text-[#1C1916]"
              />
            </div>
            <InlineText value={dateTxt} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, date: v }))} className="font-mono-meta text-[9px] text-[#5F574E]" />
          </div>

          <div className="grid grid-cols-12 gap-2.5">
            <div className="col-span-8 flex items-center gap-2.5 rounded border border-[#241E18]/15 bg-[#FBF9F4] p-2.5">
              <svg viewBox="0 0 112 74" className="h-14 w-20 shrink-0" fill="none">
                <rect x="8" y="20" width="96" height="48" rx="6" fill="#23201D" stroke="#0F0D0B" strokeWidth="2" />
                <rect x="8" y="20" width="96" height="14" rx="4" fill="#D7D0C4" />
                <path d="M36 20 L44 8 H68 L76 20 Z" fill="#D7D0C4" stroke="#23201D" strokeWidth="1.5" />
                <circle cx="56" cy="44" r="19" fill="#151311" stroke="#C5BEB2" strokeWidth="3" />
                <circle cx="56" cy="44" r="12" fill="#2A2724" stroke="#8C8378" strokeWidth="1.5" />
                <circle cx="56" cy="44" r="6" fill="#121A24" />
                <circle cx="88" cy="27" r="3" fill="#B83A2D" />
              </svg>
              <div className="font-mono-meta text-[8.5px] leading-relaxed text-[#332D26]">
                <InlineText value={cameraTxt} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "cameraSpec", v)} className="block font-bold" />
                <div>LENS: 50mm · f/1.4–f/16</div>
                <div className="text-[#9A5220]">{stockMeta.name}</div>
              </div>
            </div>
            <div className="col-span-4 flex flex-col justify-between rounded bg-[#23201D] p-2.5 font-mono-meta text-[#F3EAD9]">
              <span className="text-[7.5px] tracking-wider text-[#D79647]">LIGHT METER</span>
              <span className="text-[17px] font-bold">EV 12.4</span>
              <InlineText value={expTxt} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "exposureSpec", v)} className="text-[7.5px] text-[#C9BFB2]" />
            </div>
          </div>

          <div className="relative rounded bg-[#141210] shadow-lg">
            {sprocketsH(15, "#F6F2E8")}
            <div className="grid grid-cols-3 gap-2 bg-[#100E0C] p-2">
              {renderFilmPhoto(1, "aspect-[3/2]")}
              {renderFilmPhoto(2, "aspect-[3/2]")}
              {renderFilmPhoto(3, "aspect-[3/2]")}
            </div>
            {sprocketsH(15, "#F6F2E8")}
            <div className="pointer-events-none absolute right-5 top-1/2 z-10 flex h-24 w-24 -translate-y-1/2 items-end justify-center rounded-full border-[7px] border-[#1C1A18] bg-[radial-gradient(circle_at_32%_28%,rgba(255,255,255,0.28),rgba(255,255,255,0.04)_60%,rgba(0,0,0,0.18))] pb-1.5 shadow-2xl ring-2 ring-[#5C554C]">
              <span className="rounded bg-[#12100E]/85 px-1.5 py-0.5 font-mono-meta text-[7px] text-[#E8C589]">LOUPE 8×</span>
            </div>
          </div>

          <div className="grid flex-1 grid-cols-12 gap-3">
            <div className="col-span-7 relative flex flex-col bg-[#FBF9F4] p-2 pb-3 shadow-md">
              {photoCorners}
              <div className="flex-1">{renderFilmPhoto(0, "h-full min-h-[165px]")}</div>
              <div className="mt-1.5 flex justify-between font-mono-meta text-[7.5px] text-[#6D6358]">
                <span>MATTE ARCHIVAL PRINT</span><span>FRAME 22A</span>
              </div>
            </div>
            <div className="col-span-5 flex flex-col justify-between rounded border border-[#241E18]/12 bg-white/75 p-2.5">
              <div>
                <div className="mb-1 font-mono-meta text-[8px] tracking-wider text-[#8C6C44]">GHI CHÚ BÀN SÁNG</div>
                <InlineText
                  value={pg.story || "Kiểm tra độ nét từng khung hình trên bàn đèn trước khi đem đi rọi."}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
                  className="font-handwriting text-[15px] leading-snug text-[#262019]"
                />
              </div>
              <div className="border-t border-dashed border-[#241E18]/20 pt-2">
                <span className="rounded-[2px] border-[1.5px] border-[#436345] px-2 py-0.5 font-mono-meta text-[8px] font-bold uppercase text-[#436345]">
                  <InlineText value={stampTxt} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "filmStamp", v)} />
                </span>
              </div>
            </div>
          </div>
        </div>
      );
    } else if (layout === "lab-folder") {
      surfaceStyle = { backgroundColor: "#E7DEC9", color: "#25201A" };
      bodyContent = (
        <div className="flex flex-1 flex-col gap-3">
          <div className="relative flex items-center justify-between border border-dashed border-[#8F7C64] bg-[#FAF6EC] px-3.5 py-2.5 shadow-sm">
            <span className="absolute -top-2.5 left-6 h-3.5 w-6 rounded-t-[2px] bg-[#23201E]" />
            <div>
              <div className="font-mono-meta text-[8px] font-bold uppercase tracking-[0.12em] text-[#9E3E26]">PHOTO LAB PROCESSING TICKET · C-41</div>
              <InlineText
                value={pg.title || "Hồ sơ tráng C-41 & Bản in 4×6"}
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
                className="mt-0.5 block font-editorial text-[19px] font-bold text-[#211B16]"
              />
            </div>
            <div className="text-right font-mono-meta text-[8px] text-[#5C4F42]">
              <div className="font-bold">{rollNo}</div>
              <div>{stockMeta.name}</div>
              <div>{dateTxt}</div>
            </div>
          </div>

          <div className="grid grid-cols-12 items-start gap-3">
            <div className="col-span-7 relative -rotate-1 bg-[#FBF9F4] p-2 pb-4 shadow-md">
              {photoCorners}
              {renderFilmPhoto(0, "aspect-[4/3]")}
              <div className="mt-1.5 flex justify-between font-mono-meta text-[7.5px] text-[#776858]">
                <span>GLOSSY 4×6</span><span>35MM COLOR</span>
              </div>
            </div>
            <div className="col-span-5 flex flex-col gap-2.5">
              <div className="rotate-2 bg-[#FBF9F4] p-1.5 pb-3 shadow-md">
                {renderFilmPhoto(1, "aspect-square")}
                <div className="mt-1 font-mono-meta text-[7.5px] text-[#6D6052]">CROPPED PROOF</div>
              </div>
              <div className="rounded bg-[#D96E2B] p-2 font-mono-meta text-[8px] text-[#FFF7EB]">
                <div className="font-bold">{stockMeta.code}</div>
                <div className="opacity-90">36 EXP · FINE GRAIN</div>
              </div>
            </div>
          </div>

          <div className="mt-auto border border-[#382C1E]/15 bg-[#F6F1E4] p-3">
            <div className="mb-1.5 flex items-center justify-between border-b border-dotted border-[#382C1E]/25 pb-1">
              <span className="font-mono-meta text-[8px] text-[#7A6A58]">MẶT SAU BẢN IN · ARCHIVAL PAPER BACK</span>
              <span className="rounded-[2px] border border-[#9E3E26] px-1.5 py-0.5 font-mono-meta text-[7.5px] font-bold text-[#9E3E26]">{stampTxt}</span>
            </div>
            <InlineText
              value={pg.story || "Ghi nhanh mặt sau bản in: Chiều muộn nắng đỏ gắt trên ngọn thông, màu lên rực như tranh."}
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
              className="font-handwriting text-[15.5px] leading-snug text-[#2C241C]"
            />
          </div>
        </div>
      );
    } else if (layout === "developing-trays") {
      surfaceStyle = {
        background: "linear-gradient(170deg, #1E231D 0%, #151814 100%)",
        color: "#EAECE6",
      };
      bodyContent = (
        <div className="flex flex-1 flex-col gap-3">
          <div className="flex items-center justify-between border-b border-[#EAECE6]/15 pb-2">
            <div>
              <div className="font-mono-meta text-[8px] uppercase tracking-[0.12em] text-[#A3B89E]">WET DARKROOM BENCH · {rollNo}</div>
              <InlineText
                value={pg.title || "Khay thuốc hiện & Lõi thép"}
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
                className="block font-editorial text-[20px] font-semibold text-[#F2F4EE]"
              />
            </div>
            <span className="rounded-[2px] border-[1.5px] border-[#A3B89E] px-2 py-0.5 font-mono-meta text-[8px] font-bold uppercase text-[#A3B89E]">
              {stampTxt}
            </span>
          </div>

          <div className="rounded-md border-[5px] border-[#2C312B] bg-[#10130F] p-2.5 shadow-inner">
            <div className="mb-1.5 flex justify-between font-mono-meta text-[8px] text-[#9AB095]">
              <span>TRAY 01 · DEVELOPER BATH (D-76 1:1)</span><span>20.0°C · 02:45</span>
            </div>
            <div className="-rotate-1 bg-[#EAE5DA] p-1.5 shadow-lg">
              {renderFilmPhoto(0, "aspect-[16/9]")}
            </div>
          </div>

          <div className="grid flex-1 grid-cols-12 gap-3">
            <div className="col-span-7 flex flex-col justify-between rounded-md border-[5px] border-[#2C312B] bg-[#10130F] p-2.5">
              <div className="font-mono-meta text-[8px] text-[#C4A882]">TRAY 02 · FIXER &amp; WASH</div>
              <div className="rotate-1 bg-[#EAE5DA] p-1.5">{renderFilmPhoto(1, "aspect-[4/3]")}</div>
              <div className="font-mono-meta text-[7.5px] text-[#9CA399]">TONGS · AGITATE 10s / MIN</div>
            </div>
            <div className="col-span-5 flex flex-col items-center justify-between rounded border border-[#B6C0B4]/20 bg-white/[0.04] p-2.5 text-center">
              <svg viewBox="0 0 80 80" className="h-14 w-14" fill="none">
                <circle cx="40" cy="40" r="35" stroke="#B6C0B4" strokeWidth="2.5" />
                <circle cx="40" cy="40" r="26" stroke="#9AA598" strokeWidth="1.6" strokeDasharray="6 3" />
                <circle cx="40" cy="40" r="17" stroke="#B6C0B4" strokeWidth="1.6" />
                <circle cx="40" cy="40" r="8" stroke="#D2DCD0" strokeWidth="2" />
                <line x1="40" y1="5" x2="40" y2="75" stroke="#889386" strokeWidth="1.5" />
                <line x1="5" y1="40" x2="75" y2="40" stroke="#889386" strokeWidth="1.5" />
              </svg>
              <div className="font-mono-meta text-[8px] leading-relaxed text-[#B6C0B4]">
                <div className="font-bold text-[#F2F4EE]">STAINLESS REEL 35MM</div>
                <div>300ML TANK · 20°C</div>
              </div>
              <InlineText
                value={pg.story || "Khoảnh khắc hình ảnh từ từ hiện lên trong khay thuốc dưới ánh đèn đỏ."}
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
                className="text-left font-handwriting text-[14px] leading-snug text-[#E4EAE1]"
              />
            </div>
          </div>
        </div>
      );
    } else if (layout === "film-box-grid") {
      surfaceStyle = { backgroundColor: "#F5F1E6", color: "#211D18" };
      bodyContent = (
        <div className="flex flex-1 flex-col gap-3">
          <div className="flex items-end justify-between border-b-[1.5px] border-[#211D18] pb-2">
            <div>
              <div className="font-mono-meta text-[8px] uppercase tracking-[0.12em] text-[#9E4722]">PORTRA 400 · GOLD 200 · FUJI 400</div>
              <InlineText
                value={pg.title || "Đối chiếu 3 dòng Film Stock"}
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
                className="block font-editorial text-[21px] font-bold"
              />
            </div>
            <span className="rounded-[2px] border-[1.5px] border-[#9E4722] px-2 py-0.5 font-mono-meta text-[8px] font-bold uppercase text-[#9E4722]">
              COLOR STUDY
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div className="rounded border-t-[5px] border-[#1C1917] bg-[#E6A93B] p-2 text-[#1B1713]">
              <div className="font-mono-meta text-[8.5px] font-bold">PORTRA 400</div>
              <div className="font-mono-meta text-[7px] opacity-80">WARM SKIN</div>
            </div>
            <div className="rounded border-t-[5px] border-[#1C1917] bg-[#D96E2B] p-2 text-[#FFF7EB]">
              <div className="font-mono-meta text-[8.5px] font-bold">GOLD 200</div>
              <div className="font-mono-meta text-[7px] opacity-90">GOLDEN SUN</div>
            </div>
            <div className="rounded border-t-[5px] border-[#1C1917] bg-[#2E6E49] p-2 text-[#F2FAF4]">
              <div className="font-mono-meta text-[8.5px] font-bold">FUJIFILM 400</div>
              <div className="font-mono-meta text-[7px] opacity-90">COOL GREEN</div>
            </div>
          </div>

          <div className="grid flex-1 grid-cols-3 gap-2">
            {[
              { idx: 0, label: "Mềm dịu, ấm áp", filter: FILM_STOCKS[0].filter },
              { idx: 1, label: "Vàng nắng cổ điển", filter: FILM_STOCKS[1].filter },
              { idx: 2, label: "Xanh thông trong trẻo", filter: FILM_STOCKS[3].filter },
            ].map((col) => (
              <div key={col.idx} className="flex flex-col bg-[#FBF9F4] p-1.5 pb-3 shadow-md">
                <div className="flex-1">{renderFilmPhoto(col.idx, "h-full min-h-[210px]", "normal", col.filter)}</div>
                <div className="mt-1.5 font-handwriting text-[12.5px] text-[#3A3127]">{col.label}</div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between gap-2 border-t border-dashed border-[#211D18]/25 pt-2">
            <InlineText
              value={pg.story || "Cùng một buổi sáng nhưng mỗi cuộn phim kể một sắc thái ánh sáng khác biệt."}
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
              className="font-handwriting text-[15px] text-[#2E261E]"
            />
            <span className="shrink-0 font-mono-meta text-[8px] text-[#6D6256]">{dateTxt}</span>
          </div>
        </div>
      );
    } else if (layout === "slide-mounts") {
      surfaceStyle = {
        background: "linear-gradient(160deg, #271E18 0%, #1B1410 100%)",
        color: "#F2E7D8",
      };
      bodyContent = (
        <div className="flex flex-1 flex-col gap-3">
          <div className="flex items-end justify-between">
            <div>
              <div className="font-mono-meta text-[8px] uppercase tracking-[0.14em]" style={{ color: accent }}>35MM TRANSPARENCY MOUNTS · {rollNo}</div>
              <InlineText
                value={pg.title || "Khung Slide Dương bản 35mm"}
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
                className="block font-editorial text-[21px] font-semibold"
              />
            </div>
            <span className="rounded-[2px] border-[1.5px] px-2 py-0.5 font-mono-meta text-[8px] font-bold uppercase" style={{ borderColor: accent, color: accent }}>
              {stampTxt}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3.5">
            <div className="-rotate-2 rounded-[5px] border-2 border-[#D8CEBC] bg-[#F4EFE4] p-2.5 text-[#3A3229] shadow-xl">
              <div className="mb-1 flex justify-between font-mono-meta text-[7.5px] text-[#7A6E62]"><span>KODACHROME</span><span>#18 · DEC 26</span></div>
              <div className="border-2 border-[#2A2520]">{renderFilmPhoto(0, "aspect-[3/2]")}</div>
              <div className="mt-1 font-handwriting text-[12.5px]">Khung dương bản #18</div>
            </div>
            <div className="rotate-2 rounded-[5px] border-2 border-[#D8CEBC] bg-[#F4EFE4] p-2.5 text-[#3A3229] shadow-xl">
              <div className="mb-1 flex justify-between font-mono-meta text-[7.5px] text-[#7A6E62]"><span>E-6 REVERSAL</span><span>#19 · DEC 26</span></div>
              <div className="border-2 border-[#2A2520]">{renderFilmPhoto(1, "aspect-[3/2]")}</div>
              <div className="mt-1 font-handwriting text-[12.5px]">Khung dương bản #19</div>
            </div>
          </div>

          <div className="grid flex-1 grid-cols-12 items-center gap-3.5">
            <div className="col-span-6 -rotate-1 rounded-[5px] border-2 border-[#D8CEBC] bg-[#F4EFE4] p-2.5 text-[#3A3229] shadow-xl">
              <div className="mb-1 flex justify-between font-mono-meta text-[7.5px] text-[#7A6E62]"><span>MOUNTED POSITIVE</span><span>#20</span></div>
              <div className="border-2 border-[#2A2520]">{renderFilmPhoto(2, "aspect-[3/2]")}</div>
              <div className="mt-1 font-mono-meta text-[7.5px] text-[#9E4722]">PROJECTOR READY · 2×2 IN</div>
            </div>
            <div className="col-span-6 rounded border-t-4 border-[#C4682E] bg-[#F5EFE2] p-3 text-[#262019] shadow-xl">
              <div className="mb-1 font-mono-meta text-[8px] font-bold tracking-wider text-[#9E4722]">SLIDE TRAY NOTES</div>
              <InlineText
                value={pg.story || "Giơ từng khung slide giấy bìa cứng lên trước cửa sổ sáng — sắc độ trong vắt và sâu."}
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
                className="font-handwriting text-[15px] leading-snug"
              />
              <div className="mt-2 border-t border-dotted border-[#BBAFA0] pt-1.5 font-mono-meta text-[7.5px] text-[#6D6256]">
                <div>{cameraTxt}</div>
                <div>{expTxt}</div>
              </div>
            </div>
          </div>
        </div>
      );
    } else if (layout === "camera-field-log") {
      surfaceStyle = {
        backgroundColor: "#EFE9DB",
        backgroundImage:
          "linear-gradient(rgba(62,54,44,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(62,54,44,0.06) 1px, transparent 1px)",
        backgroundSize: "18px 18px",
        color: "#24201B",
      };
      bodyContent = (
        <div className="flex flex-1 flex-col gap-3">
          <div className="flex items-center justify-between border-b-[1.5px] border-[#24201B] pb-2">
            <div>
              <div className="font-mono-meta text-[8px] uppercase tracking-[0.12em] text-[#8A5628]">FIELD EXPOSURE LOG · {rollNo}</div>
              <InlineText
                value={pg.title || "Nhật ký Phơi sáng Thực địa"}
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
                className="block font-editorial text-[20px] font-bold"
              />
            </div>
            <svg viewBox="0 0 92 92" className="h-16 w-16 shrink-0" fill="none">
              <circle cx="46" cy="46" r="42" fill="#23201C" stroke="#5A5248" strokeWidth="2" />
              <circle cx="46" cy="46" r="30" fill="#151311" stroke="#D79647" strokeWidth="1.2" strokeDasharray="3 3" />
              <circle cx="46" cy="46" r="18" fill="#1C2229" stroke="#9A9185" strokeWidth="1.5" />
              <text x="46" y="13" textAnchor="middle" fill="#F2EAD9" fontSize="6.5">f/1.8</text>
              <text x="46" y="84" textAnchor="middle" fill="#D79647" fontSize="6.5">50MM</text>
            </svg>
          </div>

          <div className="rounded border border-[#24201B]/20 bg-[#FFFDF8]/85 p-2.5 font-mono-meta text-[8px]">
            <div className="mb-1 grid grid-cols-12 border-b border-[#24201B]/20 pb-1 font-bold text-[#8A5628]">
              <span className="col-span-2">FRAME</span><span className="col-span-2">SHUTTER</span><span className="col-span-2">APERTURE</span><span className="col-span-6">SCENE / NOTE</span>
            </div>
            <div className="grid grid-cols-12 border-b border-dotted border-[#24201B]/15 py-1">
              <span className="col-span-2">#01A</span><span className="col-span-2">1/500s</span><span className="col-span-2">f/5.6</span><span className="col-span-6">Nắng sớm ngược sáng</span>
            </div>
            <div className="grid grid-cols-12 border-b border-dotted border-[#24201B]/15 py-1">
              <span className="col-span-2">#02A</span><span className="col-span-2">1/60s</span><span className="col-span-2">f/1.8</span><span className="col-span-6">Trong nhà · ánh sáng cửa sổ</span>
            </div>
            <div className="grid grid-cols-12 py-1">
              <span className="col-span-2">#03A</span><span className="col-span-2">1/125s</span><span className="col-span-2">f/2.8</span><span className="col-span-6">Sương mờ +1 EV</span>
            </div>
          </div>

          <div className="grid flex-1 grid-cols-12 items-center gap-3">
            <div className="col-span-7 relative -rotate-1 bg-[#FBF9F4] p-2 pb-3.5 shadow-md">
              {photoCorners}
              {renderFilmPhoto(0, "aspect-[4/3]")}
              <div className="mt-1 font-mono-meta text-[7.5px] text-[#6D6256]">FRAME #02A · 1/60s · f/1.8</div>
            </div>
            <div className="col-span-5 rotate-2 bg-[#FBF9F4] p-1.5 pb-3 shadow-md">
              {renderFilmPhoto(1, "aspect-[4/3]")}
              <div className="mt-1 font-mono-meta text-[7.5px] text-[#6D6256]">FRAME #03A · f/2.8</div>
            </div>
          </div>

          <div className="flex items-end justify-between gap-2">
            <InlineText
              value={pg.story || "Ghi tay khẩu độ & tốc độ sau mỗi lần bấm cò cơ để đối chiếu khi nhận ảnh tráng về."}
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
              className="font-handwriting text-[15px] text-[#2A241E]"
            />
            <span className="shrink-0 rounded-[2px] border-[1.5px] border-[#8A5628] px-2 py-0.5 font-mono-meta text-[8px] font-bold text-[#8A5628]">
              {stampTxt}
            </span>
          </div>
        </div>
      );
    } else if (layout === "negative-sleeves") {
      surfaceStyle = { backgroundColor: "#E3DFD6", color: "#23201C" };
      bodyContent = (
        <div className="relative flex flex-1 flex-col gap-2.5 pl-6">
          <div className="pointer-events-none absolute -bottom-5 -left-5 -top-5 flex w-7 flex-col items-center justify-around border-r border-[#241E18]/15 bg-[#241E18]/5 py-12">
            <span className="h-3 w-3 rounded-full bg-[#C8C1B4] shadow-inner" />
            <span className="h-3 w-3 rounded-full bg-[#C8C1B4] shadow-inner" />
            <span className="h-3 w-3 rounded-full bg-[#C8C1B4] shadow-inner" />
          </div>

          <div className="flex items-end justify-between border-b border-[#23201C]/20 pb-1.5">
            <div>
              <div className="font-mono-meta text-[8px] uppercase tracking-[0.12em] text-[#6D6256]">ARCHIVAL NEGATIVE SLEEVE · {rollNo}</div>
              <InlineText
                value={pg.title || "Túi lưu trữ Âm bản 35mm"}
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
                className="block font-editorial text-[19px] font-bold"
              />
            </div>
            <span className="rounded-[2px] border-[1.5px] border-[#3B5941] px-2 py-0.5 font-mono-meta text-[8px] font-bold text-[#3B5941]">
              ARCHIVED
            </span>
          </div>

          {[
            { modes: ["negative", "negative", "negative"] as const, slots: [0, 1, 2], bg: "#14100C" },
            { modes: ["green-neg", "normal", "green-neg"] as const, slots: [3, 0, 1], bg: "#0F1410" },
            { modes: ["normal", "normal", "negative"] as const, slots: [2, 3, 0], bg: "#141210" },
          ].map((row, rIdx) => (
            <div key={rIdx} className="rounded border border-white/80 bg-white/45 p-1.5 shadow-inner">
              {sprocketsH(13, "#D5D0C6")}
              <div className="grid grid-cols-3 gap-1.5 p-1.5" style={{ backgroundColor: row.bg }}>
                {row.slots.map((sIdx, cIdx) => (
                  <div key={cIdx}>{renderFilmPhoto(sIdx, "aspect-[3/2]", row.modes[cIdx])}</div>
                ))}
              </div>
              {sprocketsH(13, "#D5D0C6")}
            </div>
          ))}

          <div className="mt-auto flex items-center justify-between gap-2">
            <InlineText
              value={pg.story || "Cắt từng dải âm bản cho vào túi chống axit để lưu giữ nguyên vẹn nhiều năm sau."}
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
              className="font-handwriting text-[14.5px] text-[#2C261F]"
            />
            <span className="shrink-0 font-mono-meta text-[8px] text-[#6D6256]">{dateTxt}</span>
          </div>
        </div>
      );
    } else {
      // xpan-archive
      surfaceStyle = { backgroundColor: "#161412", color: "#F2EBE0" };
      bodyContent = (
        <div className="flex flex-1 flex-col gap-3.5">
          <div className="flex items-end justify-between">
            <div>
              <div className="font-mono-meta text-[8px] uppercase tracking-[0.14em]" style={{ color: accent }}>ARCHIVE / 35MM PANORAMIC · {rollNo}</div>
              <InlineText
                value={pg.title || "FRAME BY FRAME"}
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
                className="block font-editorial text-[23px] font-semibold"
              />
            </div>
            <span className="rounded-[2px] border-[1.5px] px-2 py-0.5 font-mono-meta text-[8px] font-bold uppercase" style={{ borderColor: accent, color: accent }}>
              {stampTxt}
            </span>
          </div>

          <div className="overflow-hidden rounded border border-[#FFE0B2]/15 bg-[#090807]">
            {sprocketsH(16, "#26221F")}
            <div className="flex justify-between px-2.5 py-0.5 font-mono-meta text-[8px]" style={{ color: accent }}>
              <span>▶ 35A · {stockMeta.code}</span><span>XPAN 24×65MM PANORAMA</span><span>36A · END ▶</span>
            </div>
            <div className="bg-[#090807] p-2">
              <div className="border border-[#FFE0B2]/20">{renderFilmPhoto(0, "aspect-[21/9]")}</div>
            </div>
            {sprocketsH(16, "#26221F")}
          </div>

          <div className="grid flex-1 grid-cols-12 gap-3">
            <div className="col-span-6 flex flex-col justify-between rounded border border-[#F2EBE0]/15 bg-[#FFF8EC]/[0.04] p-3 font-mono-meta text-[8.5px]">
              <div className="font-bold tracking-wider" style={{ color: accent }}>ROLL SUMMARY CARD</div>
              <div className="space-y-1.5">
                <div className="flex justify-between border-b border-dotted border-white/15 pb-1"><span className="text-[#9F958A]">FILM</span><span>{stockMeta.name}</span></div>
                <div className="flex justify-between border-b border-dotted border-white/15 pb-1"><span className="text-[#9F958A]">CAMERA</span><InlineText value={cameraTxt} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "cameraSpec", v)} /></div>
                <div className="flex justify-between border-b border-dotted border-white/15 pb-1"><span className="text-[#9F958A]">EXPOSURE</span><InlineText value={expTxt} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "exposureSpec", v)} /></div>
                <div className="flex justify-between border-b border-dotted border-white/15 pb-1"><span className="text-[#9F958A]">LOCATION</span><InlineText value={locTxt} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, location: v }))} /></div>
              </div>
              <div className="flex justify-between text-[8px] text-[#A89F94]">
                <span>36 / 36 EXPOSED</span><span style={{ color: accent }}>● ARCHIVED</span>
              </div>
            </div>
            <div className="col-span-6 flex flex-col gap-2.5">
              <div className="bg-[#F2ECE2] p-1.5 pb-3 text-[#211C17] shadow-lg">
                {renderFilmPhoto(1, "aspect-[16/10]")}
                <div className="mt-1 font-mono-meta text-[7.5px] text-[#6D6256]">PROOF PRINT · 36A</div>
              </div>
              <InlineText
                value={pg.story || "Cuộn phim khép lại bằng một khung toàn cảnh lúc hoàng hôn tắt dần sau sương."}
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
                className="font-handwriting text-[15px] leading-snug text-[#F2E4D0]"
              />
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className={`relative z-10 flex h-full flex-1 flex-col ${padCls}`} style={surfaceStyle}>
        {bodyContent}
        {showDust && (
          <div
            className="pointer-events-none absolute inset-0 z-20 opacity-30"
            style={{
              backgroundImage:
                "radial-gradient(circle at 14% 22%, rgba(255,255,255,0.55) 0.7px, transparent 1.2px), radial-gradient(circle at 78% 15%, rgba(255,240,210,0.5) 0.8px, transparent 1.5px), radial-gradient(circle at 62% 76%, rgba(255,255,255,0.45) 0.6px, transparent 1.2px)",
            }}
          />
        )}
        {showSafelight && (
          <div
            className="pointer-events-none absolute inset-0 z-20 mix-blend-screen"
            style={{
              background:
                "radial-gradient(circle at 12% 8%, rgba(205,42,28,0.34), rgba(168,24,18,0.14) 36%, transparent 72%)",
            }}
          />
        )}
        {showLightLeak && (
          <div
            className="pointer-events-none absolute inset-0 z-20 mix-blend-screen"
            style={{
              background:
                "linear-gradient(96deg, rgba(235,110,32,0.28) 0%, rgba(245,152,54,0.1) 12%, transparent 26%)",
            }}
          />
        )}
      </div>
    );
  };

  const renderGpsMapPageInner = (
    pg: WrapbookPage,
    pageIndex: number,
    isSpreadHalf: boolean
  ) => {
    const layout = getGpsMapLayout(pg, pageIndex);
    const rc = pg.extras?.gpsRouteHex || getPageAccent(pg) || "#B44B32";
    const showGrid = pg.extras?.gpsShowGrid !== "false";
    const showCompass = pg.extras?.gpsShowCompass !== "false";
    const showLegend = pg.extras?.gpsShowLegend !== "false";
    const routeNo = pg.extras?.routeNo || `ROUTE NO. 00${pageIndex + 1}`;
    const distTxt = pg.extras?.gpsDist || "24.6 KM";
    const durTxt = pg.extras?.gpsDur || "06H 25M";
    const coordsTxt = pg.extras?.gpsCoords || "11.94°N · 108.44°E";
    const altTxt = pg.extras?.gpsAlt || "1.500M";
    const locTxt = pg.location || "Đà Lạt";
    const dateTxt = pg.date || "13/12/2026";
    const padCls = isSpreadHalf ? "p-4 sm:p-5" : "p-6";

    const renderMapPhoto = (slotIdx: number, cls = "h-24 w-full") => {
      const pid = pg.photoIds?.[slotIdx];
      const photo = pid ? photoMap.get(pid) : undefined;
      return (
        <div
          onClick={(e) => {
            e.stopPropagation();
            if (!canEdit) return;
            onSelectPage(pg.id);
            setPhotoTarget({ pageIndex, slotIndex: slotIdx });
            setOpenPopover("photo");
          }}
          className={`group relative overflow-hidden rounded-[3px] bg-[#E5E0D6] ${cls} ${
            canEdit ? "cursor-pointer" : ""
          }`}
        >
          {photo ? (
            <img
              src={photo.imageUrl}
              alt={photo.caption || `Điểm dừng ${slotIdx + 1}`}
              crossOrigin="anonymous"
              className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-0.5 text-[#7A7268]">
              <ImagePlus className="h-3.5 w-3.5 opacity-75" />
              <span className="font-mono-meta text-[8px] uppercase">Chọn ảnh</span>
            </div>
          )}
        </div>
      );
    };

    const compassOverlay = showCompass ? (
      <div className="pointer-events-none absolute right-2.5 top-2.5 z-10 opacity-85">
        <svg viewBox="0 0 64 64" className="h-10 w-10" fill="none">
          <circle cx="32" cy="32" r="28" stroke={layout === "master-atlas" ? "#E3C794" : "#35443A"} strokeWidth="1.2" strokeDasharray="3 2" opacity="0.65" />
          <circle cx="32" cy="32" r="21" stroke={layout === "master-atlas" ? "#E3C794" : "#35443A"} strokeWidth="1" />
          <path d="M32 6 L36 28 L32 32 L28 28 Z" fill="#B44B32" />
          <path d="M32 58 L36 36 L32 32 L28 36 Z" fill={layout === "master-atlas" ? "#E3C794" : "#35443A"} opacity="0.7" />
          <text x="32" y="13" textAnchor="middle" fill="#B44B32" fontSize="7" fontWeight="700">N</text>
        </svg>
      </div>
    ) : null;

    let surfaceStyle: React.CSSProperties = { backgroundColor: "#F7F4EC", color: "#1E221F" };
    let bodyContent: React.ReactNode = null;

    if (layout === "topo-elevation") {
      surfaceStyle = { backgroundColor: "#EEF3EA", color: "#1E241E" };
      bodyContent = (
        <div className="flex flex-1 flex-col gap-3">
          <div className="flex items-end justify-between border-b border-[#4C6544]/25 pb-2">
            <div>
              <InlineText value={routeNo} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "routeNo", v)} className="block font-mono-meta text-[8.5px] uppercase tracking-[0.12em] text-[#4C6544]" />
              <InlineText value={pg.title || "Đường đồng mức & Độ cao"} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))} className="block font-editorial text-[20px] italic font-bold" />
            </div>
            <span className="rounded border border-[#4C6544] px-2 py-0.5 font-mono-meta text-[8.5px] font-bold text-[#4C6544]">MAX {altTxt}</span>
          </div>

          <div className="relative flex-1 min-h-[370px] overflow-hidden rounded-lg border border-[#4C6544]/20 bg-[#F8FAF5]">
            {compassOverlay}
            <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 520 390" fill="none">
              <ellipse cx="260" cy="195" rx="215" ry="150" stroke="#7A9A65" strokeOpacity="0.24" strokeWidth="1.3" />
              <ellipse cx="260" cy="195" rx="155" ry="105" stroke="#7A9A65" strokeOpacity="0.35" strokeWidth="1.3" />
              <ellipse cx="260" cy="195" rx="95" ry="62" stroke="#4C6544" strokeOpacity="0.45" strokeWidth="1.4" />
              <path d="M 55 315 C 140 255, 210 245, 260 190 C 310 135, 380 115, 455 80" stroke={rc} strokeWidth="3.5" strokeDasharray="7 5" strokeLinecap="round" />
              <circle cx="55" cy="315" r="6" fill="#4C6544" /><circle cx="260" cy="190" r="7" fill={rc} /><circle cx="455" cy="80" r="7" fill="#355B9F" />
            </svg>
            <div className="relative z-10 grid h-full grid-cols-2 gap-3 p-3">
              <div className="self-start -rotate-1 rounded border border-black/15 bg-[#FFFDF8] p-1.5 shadow-md">
                <div className="mb-1 font-mono-meta text-[7.5px] font-bold" style={{ color: rc }}>01 · PEAK {altTxt}</div>
                {renderMapPhoto(0, "h-24 w-full")}
              </div>
              <div className="self-center rotate-1 rounded border border-black/15 bg-[#FFF8E2] p-1.5 shadow-md">
                <div className="mb-1 font-mono-meta text-[7.5px] font-bold text-[#4C6544]">02 · RIDGE STOP</div>
                {renderMapPhoto(1, "h-24 w-full")}
              </div>
              <div className="self-end rotate-1 rounded border border-black/15 bg-[#FFFDF8] p-1.5 shadow-md">
                <div className="mb-1 font-mono-meta text-[7.5px] font-bold text-[#355B9F]">03 · VALLEY</div>
                {renderMapPhoto(2, "h-24 w-full")}
              </div>
            </div>
          </div>

          <div className="rounded-md border border-[#4C6544]/20 bg-[#FFFDF7] p-2.5">
            <div className="mb-1 flex justify-between font-mono-meta text-[8px] font-bold text-[#4C6544]">
              <span>ELEVATION PROFILE · +420M</span><span>{distTxt} · {durTxt}</span>
            </div>
            <svg viewBox="0 0 480 48" className="h-11 w-full" fill="none">
              <path d="M 0 42 L 75 34 L 160 28 L 240 16 L 330 8 L 410 14 L 480 5 L 480 48 L 0 48 Z" fill="rgba(76,101,68,0.16)" />
              <path d="M 0 42 L 75 34 L 160 28 L 240 16 L 330 8 L 410 14 L 480 5" stroke={rc} strokeWidth="2.2" />
            </svg>
            <InlineText value={pg.story || "Đoạn leo dốc liên tục giữa rừng thông và sương sớm."} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))} className="mt-1 block font-handwriting text-[14.5px] text-[#2E3530]" />
          </div>
        </div>
      );
    } else if (layout === "folded-lake") {
      surfaceStyle = { backgroundColor: "#EDF3F7", color: "#1E252D" };
      bodyContent = (
        <div className="flex flex-1 flex-col gap-3">
          <div className="flex items-end justify-between border-b border-[#355B9F]/25 pb-2">
            <div>
              <span className="block font-mono-meta text-[8.5px] uppercase tracking-[0.12em] text-[#355B9F]">FOLDED PAPER MAP · LOOP</span>
              <InlineText value={pg.title || "Bản đồ gấp 3 nếp quanh hồ"} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))} className="block font-editorial text-[20px] italic font-bold" />
            </div>
            <span className="rounded border border-[#355B9F] px-2 py-0.5 font-mono-meta text-[8px] font-bold text-[#355B9F]">{distTxt}</span>
          </div>

          <div
            className="relative flex-1 min-h-[430px] overflow-hidden rounded-lg border border-black/15"
            style={{ background: "linear-gradient(90deg, #FAF8F2 0%, #F2EFE6 32.5%, #FCFBF7 33.5%, #F4F1E8 66.5%, #FAF8F2 67.5%, #F2EFE6 100%)" }}
          >
            {compassOverlay}
            <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 520 450" fill="none">
              <line x1="173" y1="0" x2="173" y2="450" stroke="#9B9082" strokeOpacity="0.4" strokeWidth="1.5" strokeDasharray="5 5" />
              <line x1="346" y1="0" x2="346" y2="450" stroke="#9B9082" strokeOpacity="0.4" strokeWidth="1.5" strokeDasharray="5 5" />
              <path d="M 110 225 C 165 125, 315 115, 390 200 C 445 260, 410 340, 290 345 C 180 350, 75 305, 110 225 Z" fill="#C4DCEE" fillOpacity="0.72" stroke="#355B9F" strokeWidth="2" />
              <path d="M 88 225 C 150 102, 330 92, 412 188 C 474 260, 430 365, 295 372 C 165 378, 52 320, 88 225 Z" stroke={rc} strokeWidth="3" strokeDasharray="8 5" />
            </svg>
            <div className="relative z-10 grid h-full grid-cols-2 gap-3 p-3">
              <div className="self-start rounded border border-black/15 bg-[#FFFDF8] p-1.5 shadow-md">
                <div className="mb-1 font-mono-meta text-[7.5px] font-bold" style={{ color: rc }}>01 · BẾN THUYỀN</div>
                {renderMapPhoto(0, "h-24 w-full")}
              </div>
              <div className="self-start rotate-1 rounded border border-black/15 bg-[#FFF8E2] p-1.5 shadow-md">
                <div className="mb-1 font-mono-meta text-[7.5px] font-bold text-[#4C6544]">02 · ĐỒI THÔNG</div>
                {renderMapPhoto(1, "h-24 w-full")}
              </div>
              {showLegend ? (
                <div className="self-end rounded border border-black/15 bg-white/95 p-2.5 shadow-md">
                  <div className="mb-1 font-mono-meta text-[7.5px] font-bold text-[#355B9F]">MAP LEGEND</div>
                  <div className="space-y-1 text-[10px]">
                    <div className="flex items-center gap-1.5"><span className="inline-block h-0.5 w-3" style={{ backgroundColor: rc }} />Tuyến đi bộ</div>
                    <div className="flex items-center gap-1.5"><span className="inline-block h-2 w-2 rounded-full border border-[#355B9F] bg-[#C4DCEE]" />Mặt hồ nước</div>
                  </div>
                </div>
              ) : <div />}
              <div className="self-end -rotate-1 rounded border border-black/15 bg-[#FFFDF8] p-1.5 shadow-md">
                <div className="mb-1 font-mono-meta text-[7.5px] font-bold text-[#355B9F]">03 · ĐIỂM DỪNG</div>
                {renderMapPhoto(2, "h-24 w-full")}
              </div>
            </div>
          </div>
          <InlineText value={pg.story || "Đi bộ trọn một vòng hồ lúc mặt nước phẳng như gương."} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))} className="font-handwriting text-[15px] text-[#27303A]" />
        </div>
      );
    } else if (layout === "city-blocks") {
      surfaceStyle = { backgroundColor: "#FAF1EE", color: "#241F1D" };
      bodyContent = (
        <div className="flex flex-1 flex-col gap-3">
          <div className="flex items-end justify-between border-b border-[#9D3D26]/20 pb-2">
            <div>
              <span className="block font-mono-meta text-[8.5px] uppercase tracking-[0.12em]" style={{ color: rc }}>CITY STREET BLOCKS · CAFE ROUTE</span>
              <InlineText value={pg.title || "Ô phố dốc & Lộ trình Quán cà phê"} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))} className="block font-editorial text-[20px] italic font-bold" />
            </div>
            <span className="rounded border px-2 py-0.5 font-mono-meta text-[8px] font-bold" style={{ borderColor: rc, color: rc }}>{distTxt}</span>
          </div>

          <div className="relative flex-1 min-h-[430px] overflow-hidden rounded-lg border border-black/15 bg-[#FCF9F4]">
            {compassOverlay}
            <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 520 450" fill="none">
              <rect x="36" y="36" width="130" height="86" rx="6" fill="#EADFD2" fillOpacity="0.6" />
              <rect x="200" y="32" width="140" height="92" rx="6" fill="#EADFD2" fillOpacity="0.6" />
              <rect x="372" y="44" width="112" height="82" rx="6" fill="#EADFD2" fillOpacity="0.6" />
              <rect x="44" y="285" width="144" height="106" rx="6" fill="#EADFD2" fillOpacity="0.6" />
              <rect x="290" y="295" width="180" height="102" rx="6" fill="#EADFD2" fillOpacity="0.6" />
              <path d="M 95 105 L 270 105 L 270 230 L 415 230 L 415 355 L 140 355" stroke={rc} strokeWidth="3.5" strokeDasharray="8 5" strokeLinecap="round" />
            </svg>
            <div className="relative z-10 grid h-full grid-cols-2 gap-3 p-3">
              <div className="self-start -rotate-1 rounded border border-black/15 bg-[#FFFDF8] p-1.5 shadow-md">
                <div className="mb-1 font-mono-meta text-[7.5px] font-bold" style={{ color: rc }}>01 · QUÁN GỖ</div>
                {renderMapPhoto(0, "h-24 w-full")}
              </div>
              <div className="self-start rotate-1 rounded border border-black/15 bg-[#FFFDF8] p-1.5 shadow-md">
                <div className="mb-1 font-mono-meta text-[7.5px] font-bold text-[#4C6544]">02 · TIỆM BÁNH</div>
                {renderMapPhoto(1, "h-24 w-full")}
              </div>
              <div className="col-span-2 mx-auto w-56 -rotate-1 rounded border border-[#9D8873] bg-[#EBDCC8] p-2.5 shadow-md">
                <span className="rounded px-1.5 py-0.5 font-mono-meta text-[7.5px] font-bold text-white" style={{ backgroundColor: rc }}>HOTEL KEY CARD</span>
                <div className="mt-1 font-editorial text-[13.5px] italic font-bold">Pine Hill Homestay #204</div>
                <div className="font-mono-meta text-[7.5px] text-[#5C4F42]">{coordsTxt}</div>
              </div>
              <div className="self-end rounded border border-black/15 bg-[#FFF8E2] p-1.5 shadow-md">
                <div className="mb-1 font-mono-meta text-[7.5px] font-bold text-[#355B9F]">03 · HIÊN NẮNG</div>
                {renderMapPhoto(2, "h-24 w-full")}
              </div>
            </div>
          </div>
          <InlineText value={pg.story || "Len lỏi qua các con dốc nhỏ từ quán gỗ đầu hẻm tới homestay đồi thông."} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))} className="font-handwriting text-[15px] text-[#332A26]" />
        </div>
      );
    } else if (layout === "railway-strip") {
      surfaceStyle = { backgroundColor: "#F8F0D8", color: "#241F18" };
      bodyContent = (
        <div className="flex flex-1 flex-col gap-3">
          <div className="flex items-end justify-between border-b border-[#9D3D26]/25 pb-2">
            <div>
              <span className="block font-mono-meta text-[8.5px] uppercase tracking-[0.12em]" style={{ color: rc }}>HISTORIC COG RAILWAY · 7.0 KM</span>
              <InlineText value={pg.title || "Tuyến đường sắt Ga Đà Lạt → Trại Mát"} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))} className="block font-editorial text-[19px] italic font-bold" />
            </div>
            <span className="rounded border border-[#355B9F] px-2 py-0.5 font-mono-meta text-[8px] font-bold text-[#355B9F]">18 KM/H</span>
          </div>

          <div className="relative flex-1 min-h-[430px] overflow-hidden rounded-lg border border-black/15 bg-[#FCF8EE]">
            {compassOverlay}
            <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 520 450" fill="none">
              <path d="M 45 395 C 160 375, 225 240, 300 195 C 380 145, 425 85, 480 65" stroke={rc} strokeWidth="5.5" />
              <path d="M 45 395 C 160 375, 225 240, 300 195 C 380 145, 425 85, 480 65" stroke="#FCF8EE" strokeWidth="11" strokeDasharray="2 14" />
            </svg>
            <div className="relative z-10 grid h-full grid-cols-2 gap-3 p-3">
              <div className="self-start rounded border border-black/15 bg-[#F1F6EE] p-1.5 shadow-md">
                <div className="mb-1 font-mono-meta text-[7.5px] font-bold text-[#4C6544]">KM 3.5 · RỪNG THÔNG</div>
                {renderMapPhoto(1, "h-24 w-full")}
              </div>
              <div className="self-start rotate-1 rounded border border-black/15 bg-[#EEF4F9] p-1.5 shadow-md">
                <div className="mb-1 font-mono-meta text-[7.5px] font-bold text-[#355B9F]">KM 7.0 · TRẠI MÁT</div>
                {renderMapPhoto(2, "h-24 w-full")}
              </div>
              <div className="self-end rounded border border-black/15 bg-[#FFFDF8] p-1.5 shadow-md">
                <div className="mb-1 font-mono-meta text-[7.5px] font-bold" style={{ color: rc }}>KM 0.0 · GA ĐÀ LẠT</div>
                {renderMapPhoto(0, "h-24 w-full")}
              </div>
              <div className="self-end rounded border-[1.5px] border-dashed border-[#355B9F] bg-[#EEF5FA] p-2.5 font-mono-meta text-[8px] shadow-md">
                <div className="font-bold text-[#355B9F]">VÉ TÀU CỔ · DL → TM</div>
                <div className="mt-1">TOA 02 · GHẾ 08 · 14:15</div>
                <div className="mt-1 text-[#5F6862]">|||| || ||| |||| · VERIFIED</div>
              </div>
            </div>
          </div>
          <InlineText value={pg.story || "Toa tàu gỗ lắc lư chậm rãi xuyên qua rừng thông và những thung lũng nhà kính."} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))} className="font-handwriting text-[15px] text-[#2E281F]" />
        </div>
      );
    } else if (layout === "switchbacks-pass") {
      surfaceStyle = { backgroundColor: "#F2EBDD", color: "#221E18" };
      bodyContent = (
        <div className="flex flex-1 flex-col gap-3">
          <div className="flex items-end justify-between border-b border-black/15 pb-2">
            <div>
              <span className="block font-mono-meta text-[8.5px] uppercase tracking-[0.12em] text-[#8F5C1E]">MOUNTAIN SWITCHBACKS · S-CURVE</span>
              <InlineText value={pg.title || "Cung đèo 12 khúc cua nắng chiều"} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))} className="block font-editorial text-[20px] italic font-bold" />
            </div>
            <span className="rounded border border-[#4C6544] px-2 py-0.5 font-mono-meta text-[8px] font-bold text-[#4C6544]">{altTxt}</span>
          </div>

          <div className="relative flex-1 min-h-[430px] overflow-hidden rounded-lg border border-black/15 bg-[#F8F4EA]">
            {compassOverlay}
            <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 520 450" fill="none">
              <path d="M 75 50 C 295 30, 345 135, 155 175 C 25 205, 75 315, 295 305 C 465 295, 480 395, 305 420" stroke={rc} strokeWidth="4" strokeDasharray="9 6" strokeLinecap="round" />
            </svg>
            <div className="relative z-10 grid h-full grid-cols-2 gap-3 p-3">
              <div className="self-start -rotate-1 rounded border border-black/15 bg-[#FFFDF8] p-1.5 shadow-md">
                <div className="mb-1 font-mono-meta text-[7.5px] font-bold" style={{ color: rc }}>PIN 01 · KHÚC CUA VÀNG</div>
                {renderMapPhoto(0, "h-24 w-full")}
              </div>
              <div className="self-start rotate-1 rounded border border-black/15 bg-[#FFFDF8] p-1.5 shadow-md">
                <div className="mb-1 font-mono-meta text-[7.5px] font-bold text-[#4C6544]">PIN 02 · ĐỈNH ĐÈO</div>
                {renderMapPhoto(1, "h-24 w-full")}
              </div>
              <div className="self-end rounded border border-black/15 bg-[#FFFDF8] p-1.5 shadow-md">
                <div className="mb-1 font-mono-meta text-[7.5px] font-bold text-[#355B9F]">PIN 03 · HOÀNG HÔN</div>
                {renderMapPhoto(2, "h-24 w-full")}
              </div>
              <div className="self-end rotate-1 rounded border-[1.5px] border-[#9A7D5B] bg-[#EADBC5] p-2.5 shadow-md">
                <div className="flex items-center justify-between font-mono-meta text-[7.5px] font-bold" style={{ color: rc }}>
                  <span>LUGGAGE TAG</span><span className="h-2.5 w-2.5 rounded-full border border-[#9A7D5B] bg-[#F8F4EA]" />
                </div>
                <div className="mt-1 font-editorial text-[13px] italic font-bold">12 khúc cua rừng thông</div>
                <div className="font-mono-meta text-[7.5px] text-[#5C4F42]">{coordsTxt}</div>
              </div>
            </div>
          </div>
          <InlineText value={pg.story || "12 khúc cua tay áo đổ dốc qua rừng thông già trong nắng chiều vàng rực."} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))} className="font-handwriting text-[15px] text-[#2E281F]" />
        </div>
      );
    } else if (layout === "river-oldtown") {
      surfaceStyle = { backgroundColor: "#F8F0E7", color: "#231E1A" };
      bodyContent = (
        <div className="flex flex-1 flex-col gap-3">
          <div className="flex items-end justify-between border-b border-[#9D3D26]/20 pb-2">
            <div>
              <span className="block font-mono-meta text-[8.5px] uppercase tracking-[0.12em]" style={{ color: rc }}>RIVERFRONT HERITAGE MAP</span>
              <InlineText value={pg.title || "Bản đồ Phố cổ bên dòng sông êm"} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))} className="block font-editorial text-[20px] italic font-bold" />
            </div>
            <span className="rounded border px-2 py-0.5 font-mono-meta text-[8px] font-bold" style={{ borderColor: rc, color: rc }}>{coordsTxt}</span>
          </div>

          <div className="relative flex-1 min-h-[430px] overflow-hidden rounded-lg border border-black/15 bg-[#FCF9F3]">
            {compassOverlay}
            <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 520 450" fill="none">
              <path d="M 0 250 C 145 180, 255 305, 395 215 C 455 175, 490 205, 520 200" stroke="#355B9F" strokeWidth="30" strokeOpacity="0.32" />
              <path d="M 65 115 L 225 115 L 270 235 L 430 120 L 435 350" stroke={rc} strokeWidth="3.2" strokeDasharray="7 5" />
            </svg>
            <div className="relative z-10 grid h-full grid-cols-2 gap-3 p-3">
              <div className="self-start rounded border border-black/15 bg-[#FFFDF8] p-1.5 shadow-md">
                <div className="mb-1 font-mono-meta text-[7.5px] font-bold" style={{ color: rc }}>01 · BỜ BẮC</div>
                {renderMapPhoto(0, "h-24 w-full")}
              </div>
              <div className="self-start rounded border border-black/15 bg-[#FFF8E2] p-1.5 shadow-md">
                <div className="mb-1 font-mono-meta text-[7.5px] font-bold text-[#4C6544]">02 · PHỐ CỔ</div>
                {renderMapPhoto(1, "h-24 w-full")}
              </div>
              <div className="self-end rounded border border-black/15 bg-[#FFFDF8] p-1.5 shadow-md">
                <div className="mb-1 font-mono-meta text-[7.5px] font-bold text-[#355B9F]">03 · BẾN THUYỀN</div>
                {renderMapPhoto(2, "h-24 w-full")}
              </div>
              <div className="self-end flex flex-col items-center justify-center rounded-full border-2 border-dashed bg-[#FDF2EE] p-3 text-center shadow-sm" style={{ borderColor: rc }}>
                <span className="font-mono-meta text-[7.5px] font-bold" style={{ color: rc }}>LOCATION VERIFIED</span>
                <span className="mt-0.5 font-mono-meta text-[8px]">{coordsTxt}</span>
              </div>
            </div>
          </div>
          <InlineText value={pg.story || "Hai bờ phố nối nhau bằng chiếc cầu cũ, ghé quán trà tường vàng lúc chạng vạng."} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))} className="font-handwriting text-[15px] text-[#2E2620]" />
        </div>
      );
    } else if (layout === "nautical-coast") {
      surfaceStyle = { backgroundColor: "#E8F0F6", color: "#1B242E" };
      bodyContent = (
        <div className="flex flex-1 flex-col gap-3">
          <div className="flex items-end justify-between border-b border-[#2A4D87]/25 pb-2">
            <div>
              <span className="block font-mono-meta text-[8.5px] uppercase tracking-[0.12em] text-[#2A4D87]">COASTAL NAUTICAL CHART</span>
              <InlineText value={pg.title || "Hải đồ Bờ biển & Mũi đá cực Đông"} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))} className="block font-editorial text-[20px] italic font-bold" />
            </div>
            <span className="rounded border border-[#2A4D87] px-2 py-0.5 font-mono-meta text-[8px] font-bold text-[#2A4D87]">1:50.000</span>
          </div>

          <div className="relative flex-1 min-h-[430px] overflow-hidden rounded-lg border border-[#2A4D87]/20 bg-[#FAF8F2]">
            {compassOverlay}
            <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 520 450" fill="none">
              <path d="M 290 0 C 315 110, 265 205, 320 320 C 350 385, 330 430, 360 450 L 520 450 L 520 0 Z" fill="#C4DCEE" fillOpacity="0.58" />
              <path d="M 85 90 C 175 95, 225 180, 285 215 C 315 290, 275 360, 175 390" stroke={rc} strokeWidth="3.5" strokeDasharray="8 5" />
            </svg>
            <div className="relative z-10 grid h-full grid-cols-2 gap-3 p-3">
              <div className="self-start rounded border border-black/15 bg-[#FFFDF8] p-1.5 shadow-md">
                <div className="mb-1 font-mono-meta text-[7.5px] font-bold text-[#2A4D87]">01 · MŨI ĐÁ BAZAN</div>
                {renderMapPhoto(0, "h-24 w-full")}
              </div>
              <div className="self-center rotate-1 rounded border border-black/15 bg-[#FFF8E2] p-1.5 shadow-md">
                <div className="mb-1 font-mono-meta text-[7.5px] font-bold" style={{ color: rc }}>02 · VỊNH BIỂN</div>
                {renderMapPhoto(1, "h-24 w-full")}
              </div>
              <div className="self-end rounded border border-black/15 bg-[#FFFDF8] p-1.5 shadow-md">
                <div className="mb-1 font-mono-meta text-[7.5px] font-bold text-[#4C6544]">03 · HẢI ĐĂNG</div>
                {renderMapPhoto(2, "h-24 w-full")}
              </div>
            </div>
          </div>
          <InlineText value={pg.story || "Con đường chạy sát mép sóng biển xanh thẫm, gió mặn suốt chặng ven vịnh."} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))} className="font-handwriting text-[15px] text-[#23303E]" />
        </div>
      );
    } else if (layout === "transit-logbook") {
      surfaceStyle = { backgroundColor: "#F7F4EC", color: "#1E221F" };
      bodyContent = (
        <div className="flex flex-1 flex-col gap-3">
          <div className="flex items-end justify-between border-b-[1.5px] border-[#1E221F] pb-2">
            <div>
              <span className="block font-mono-meta text-[8.5px] uppercase tracking-[0.12em] text-[#4C6544]">GPS TRACK LOG · 06 CHECKPOINTS</span>
              <InlineText value={pg.title || "Sổ Nhật ký Tọa độ 6 Chặng"} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))} className="block font-editorial text-[20px] italic font-bold" />
            </div>
            <span className="rounded border px-2 py-0.5 font-mono-meta text-[8px] font-bold" style={{ borderColor: rc, color: rc }}>VERIFIED</span>
          </div>

          <div className="grid grid-cols-12 gap-3">
            <div className="col-span-6 relative min-h-[190px] overflow-hidden rounded-lg border border-black/15 bg-[#FCFBF7]">
              <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 260 210" fill="none">
                <path d="M 28 175 C 68 140, 85 60, 140 72 C 195 82, 200 150, 234 42" stroke={rc} strokeWidth="3" strokeDasharray="6 4" />
                <circle cx="28" cy="175" r="6" fill={rc} /><circle cx="140" cy="72" r="5" fill="#355B9F" /><circle cx="234" cy="42" r="6" fill={rc} />
              </svg>
              <div className="absolute bottom-2 left-2 rounded border border-black/10 bg-white/90 px-2 py-0.5 font-mono-meta text-[7.5px]">{distTxt} · {durTxt}</div>
            </div>
            <div className="col-span-6 flex flex-col gap-2">
              <div className="rotate-1 rounded border border-black/15 bg-[#FFFDF8] p-1.5 pb-2.5 shadow-sm">
                {renderMapPhoto(0, "h-28 w-full")}
              </div>
              <InlineText value={pg.story || "Lưu trọn thời gian, cao độ và phương tiện từng điểm dừng."} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))} className="font-handwriting text-[14px] leading-snug text-[#2E3530]" />
            </div>
          </div>

          <div className="flex-1 rounded-md border border-black/15 bg-[#FFFDF8] p-2.5 font-mono-meta text-[8px]">
            <div className="mb-1 grid grid-cols-12 border-b border-black/15 pb-1 font-bold" style={{ color: rc }}>
              <span className="col-span-2">PIN</span><span className="col-span-2">TIME</span><span className="col-span-4">LOCATION</span><span className="col-span-2">ALT</span><span className="col-span-2">MODE</span>
            </div>
            {[
              ["01", "05:45", "Đồi chè Cầu Đất", "1.650m", "WALK"],
              ["02", "07:15", "Hồ Xuân Hương", "1.478m", "WALK"],
              ["03", "08:40", "Quán cà phê gỗ", "1.510m", "BIKE"],
              ["04", "14:15", "Ga Đà Lạt cổ", "1.500m", "TRAIN"],
              ["05", "16:30", "Đèo Tà Nung", "1.280m", "DRIVE"],
              ["06", "17:45", "Đồi thông chiều", "1.490m", "END"],
            ].map((r) => (
              <div key={r[0]} className="grid grid-cols-12 border-b border-dotted border-black/15 py-1">
                <span className="col-span-2 font-bold">#{r[0]}</span>
                <span className="col-span-2">{r[1]}</span>
                <span className="col-span-4 truncate">{r[2]}</span>
                <span className="col-span-2">{r[3]}</span>
                <span className="col-span-2 text-[#4C6544]">{r[4]}</span>
              </div>
            ))}
          </div>
        </div>
      );
    } else if (layout === "master-atlas") {
      surfaceStyle = { background: "linear-gradient(165deg, #1B2430 0%, #131A23 100%)", color: "#F2EDE2" };
      bodyContent = (
        <div className="flex flex-1 flex-col gap-3">
          <div className="flex items-end justify-between border-b border-white/15 pb-2">
            <div>
              <span className="block font-mono-meta text-[8.5px] uppercase tracking-[0.14em] text-[#E39B4B]">THE TRAVEL ATLAS · MASTER ROUTE</span>
              <InlineText value={pg.title || "Hành trình Tổng hợp"} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))} className="block font-editorial text-[21px] italic font-bold" />
            </div>
            <span className="rounded border border-[#E39B4B] px-2 py-0.5 font-mono-meta text-[8px] font-bold text-[#E39B4B]">100% DONE</span>
          </div>

          <div className="relative flex-1 min-h-[430px] overflow-hidden rounded-lg border border-white/15 bg-[radial-gradient(circle_at_50%_45%,#233041_0%,#161E28_100%)]">
            {compassOverlay}
            <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 520 450" fill="none">
              <path d="M 95 90 C 215 105, 295 170, 390 210 C 435 260, 420 345, 295 385 C 190 410, 120 355, 95 315" stroke={rc} strokeWidth="3.8" strokeDasharray="9 6" strokeLinecap="round" />
            </svg>
            <div className="relative z-10 grid h-full grid-cols-2 gap-3 p-3">
              <div className="self-start rounded bg-[#FAF6EC] p-1.5 text-[#1E221F] shadow-lg">
                <div className="mb-1 font-mono-meta text-[7.5px] font-bold text-[#4C6544]">01 · CHẶNG ĐẦU</div>
                {renderMapPhoto(0, "h-22 w-full")}
              </div>
              <div className="self-start rounded bg-[#FAF6EC] p-1.5 text-[#1E221F] shadow-lg">
                <div className="mb-1 font-mono-meta text-[7.5px] font-bold text-[#B44B32]">02 · CHẶNG GIỮA</div>
                {renderMapPhoto(1, "h-22 w-full")}
              </div>
              <div className="col-span-2 mx-auto w-48 rounded border border-[#E39B4B]/50 bg-[#141B24]/90 p-2.5 text-center shadow-lg">
                <div className="font-mono-meta text-[7.5px] tracking-wider text-[#E39B4B]">TOTAL JOURNEY</div>
                <InlineText value={distTxt} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "gpsDist", v)} className="block font-editorial text-[20px] font-bold" />
                <div className="font-mono-meta text-[7.5px] text-[#B7C2CE]">{coordsTxt}</div>
              </div>
              <div className="self-end rounded bg-[#FAF6EC] p-1.5 text-[#1E221F] shadow-lg">
                <div className="mb-1 font-mono-meta text-[7.5px] font-bold text-[#2A4D87]">03 · CHẶNG 3</div>
                {renderMapPhoto(2, "h-22 w-full")}
              </div>
              <div className="self-end rounded bg-[#FAF6EC] p-1.5 text-[#1E221F] shadow-lg">
                <div className="mb-1 font-mono-meta text-[7.5px] font-bold text-[#B97D29]">04 · ĐÍCH ĐẾN</div>
                {renderMapPhoto(3, "h-22 w-full")}
              </div>
            </div>
          </div>
          <InlineText value={pg.story || "Khép lại cuốn tập bản đồ cá nhân với hàng loạt dấu ghim tọa độ đáng nhớ."} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))} className="font-handwriting text-[15px] text-[#E8DFCE]" />
        </div>
      );
    } else {
      // atlas-overview
      surfaceStyle = { backgroundColor: "#F7F4EC", color: "#1E221F" };
      bodyContent = (
        <div className="flex flex-1 flex-col gap-3">
          <div className="flex items-end justify-between border-b border-black/15 pb-2">
            <div>
              <InlineText value={routeNo} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "routeNo", v)} className="block font-mono-meta text-[8.5px] uppercase tracking-[0.12em] text-[#4C6544]" />
              <InlineText value={pg.title || "Bản đồ hành trình & Tọa độ ảnh"} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))} className="block font-editorial text-[21px] italic font-bold" />
            </div>
            <div className="flex items-center gap-1.5 font-mono-meta text-[8px]">
              <span className="rounded-full border border-black/15 bg-white px-2 py-0.5">{distTxt}</span>
              <span className="rounded-full px-2 py-0.5 text-white" style={{ backgroundColor: rc }}>{durTxt}</span>
            </div>
          </div>

          <div className="relative flex-1 min-h-[430px] overflow-hidden rounded-lg border border-black/15 bg-[#FCFBF7]">
            {compassOverlay}
            <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 520 450" fill="none">
              <ellipse cx="140" cy="135" rx="115" ry="70" stroke="#C5DFC0" strokeWidth="1.3" />
              <ellipse cx="390" cy="325" rx="125" ry="78" stroke="#C5DFC0" strokeWidth="1.3" />
              <path d="M 85 90 C 195 50, 245 165, 355 145 C 445 130, 455 255, 385 320 C 315 385, 195 385, 115 345" stroke={rc} strokeWidth="3.2" strokeDasharray="8 6" strokeLinecap="round" />
            </svg>
            <div className="relative z-10 grid h-full grid-cols-2 gap-3 p-3">
              <div className="self-start -rotate-1 rounded border border-black/15 bg-[#FFFDF8] p-1.5 shadow-md">
                <div className="mb-1 font-mono-meta text-[7.5px] font-bold" style={{ color: rc }}>01 · START · 06:10</div>
                {renderMapPhoto(0, "h-24 w-full")}
              </div>
              <div className="self-start rotate-1 rounded-lg border border-black/15 bg-[#FFF9E6] p-2 text-center shadow-md">
                <div className="mb-1 font-mono-meta text-[7.5px] font-bold text-[#4C6544]">02 · CHECKPOINT</div>
                <div className="mx-auto h-20 w-20 overflow-hidden rounded-full border-2 border-[#4C6544]">{renderMapPhoto(1, "h-full w-full")}</div>
              </div>
              <div className="self-end rotate-1 rounded border border-black/15 bg-[#F3F7F1] p-1.5 shadow-md">
                <div className="mb-1 font-mono-meta text-[7.5px] font-bold text-[#355B9F]">03 · STOP · {locTxt}</div>
                {renderMapPhoto(2, "h-24 w-full")}
              </div>
              <div className="self-end -rotate-1 rounded border border-black/15 bg-[#FFFDF8] p-1.5 shadow-md">
                <div className="mb-1 font-mono-meta text-[7.5px] font-bold" style={{ color: rc }}>04 · FINISH · 17:00</div>
                {renderMapPhoto(3, "h-24 w-full")}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between gap-2">
            <InlineText value={pg.story || "Những điểm dừng đáng nhớ nối liền nhau trên tuyến hành trình."} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))} className="font-handwriting text-[15px] text-[#2E3530]" />
            <span className="shrink-0 font-mono-meta text-[8px] text-[#5F6862]">{coordsTxt} · {dateTxt}</span>
          </div>
        </div>
      );
    }

    return (
      <div className={`relative z-10 flex h-full flex-1 flex-col ${padCls}`} style={surfaceStyle}>
        {showGrid && (
          <div
            className="pointer-events-none absolute inset-0 z-0 opacity-70"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(53,91,159,0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(53,91,159,0.07) 1px, transparent 1px)",
              backgroundSize: "26px 26px",
            }}
          />
        )}
        <div className="relative z-10 flex flex-1 flex-col">{bodyContent}</div>
      </div>
    );
  };

  const renderCafeReceiptPageInner = (
    pg: WrapbookPage,
    pageIndex: number,
    isSpreadHalf: boolean
  ) => {
    const layout = getCafeReceiptLayout(pg, pageIndex);
    const palId = pg.extras?.cafePalette || "coffee";
    const pal = CAFE_PALETTES.find((p) => p.id === palId) || CAFE_PALETTES[0];
    const isKissaten = layout === "kissaten-tasting" || palId === "kissaten";
    const showStain = pg.extras?.cafeShowStain !== "false";
    const showJagged = pg.extras?.cafeShowJagged !== "false";
    const showWashi = pg.extras?.cafeShowWashi !== "false";
    const padCls = isSpreadHalf ? "p-4 sm:p-5" : "p-6";
    const numStr = String(pageIndex + 1).padStart(2, "0");
    const totalStr = String(pages.length).padStart(2, "0");

    const shopName = pg.extras?.cafeShop || (layout === "sunday-triptych" ? "SUNDAY COFFEE" : layout === "phin-saigon" ? "TIỆM CÀ PHÊ VỢT 1975" : layout === "espresso-menu" ? "BAR ROMA · ESPRESSO" : layout === "bakery-kraft" ? "La Petite Boulangerie" : layout === "ephemera-desk" ? "Faifo Roastery & Rooftop" : layout === "roastery-label" ? "TUY HÒA ROASTERY · 250G" : layout === "master-summary" ? "WANDERLOG CAFÉ ARCHIVE" : "TIỆM CÀ PHÊ TÚI MƠ TO");
    const shopSub = pg.extras?.cafeSub || (pg.location ? `${pg.location.toUpperCase()} · EST. 2018` : "HẺM 31 SÀO NAM · ĐÀ LẠT");
    const orderMeta = pg.extras?.cafeMeta || `ORDER #0${pageIndex + 1}48 · ${pg.date || "13/12/2026"}`;
    const item1 = pg.extras?.cafeItem1 || "1x BẠC XỈU NÓNG · 48.000đ";
    const item2 = pg.extras?.cafeItem2 || "1x LATTE KEM MUỐI · 55.000đ";
    const item3 = pg.extras?.cafeItem3 || "1x CROISSANT BƠ · 45.000đ";
    const item4 = pg.extras?.cafeItem4 || "1x TIRAMISU CỔ ĐIỂN · 55.000đ";
    const totalVal = pg.extras?.cafeTotal || (layout === "master-summary" ? "1.804.000đ" : "203.000đ");
    const scoreVal = pg.extras?.cafeScore || "9.2 / 10";
    const quoteVal = pg.extras?.cafeQuote || "“Ngồi bên cửa sổ nhìn thông reo cả buổi sáng không chán.”";

    const jaggedStyle: React.CSSProperties = showJagged
      ? {
          clipPath:
            "polygon(0% 1.2%, 4% 0%, 8% 1.4%, 12% 0%, 16% 1.4%, 20% 0%, 24% 1.4%, 28% 0%, 32% 1.4%, 36% 0%, 40% 1.4%, 44% 0%, 48% 1.4%, 52% 0%, 56% 1.4%, 60% 0%, 64% 1.4%, 68% 0%, 72% 1.4%, 76% 0%, 80% 1.4%, 84% 0%, 88% 1.4%, 92% 0%, 96% 1.4%, 100% 0%, 100% 98.8%, 96% 100%, 92% 98.6%, 88% 100%, 84% 98.6%, 80% 100%, 76% 98.6%, 72% 100%, 68% 98.6%, 64% 100%, 60% 98.6%, 56% 100%, 52% 98.6%, 48% 100%, 44% 98.6%, 40% 100%, 36% 98.6%, 32% 100%, 28% 98.6%, 24% 100%, 20% 98.6%, 16% 100%, 12% 98.6%, 8% 100%, 4% 98.6%, 0% 100%)",
        }
      : {};

    const tornStyle: React.CSSProperties = {
      clipPath:
        "polygon(0% 0%, 100% 0%, 100% 96.5%, 94% 99.2%, 87% 95.8%, 80% 99.4%, 72% 96%, 64% 99.5%, 56% 96.2%, 48% 99%, 40% 95.8%, 32% 99.2%, 24% 96%, 16% 99.4%, 8% 96%, 0% 98.5%)",
    };

    const coffeeStain = showStain ? (
      <div
        className="pointer-events-none absolute -right-3 -top-3 h-14 w-14 rounded-full"
        style={{
          border: "3px solid rgba(139, 71, 38, 0.16)",
          boxShadow: "inset 0 0 8px rgba(139, 71, 38, 0.08)",
        }}
      />
    ) : null;

    const washiStrip = (sage = false) =>
      showWashi ? (
        <div
          className="mx-auto -mt-3.5 mb-1.5 h-3.5 w-14 shadow-xs"
          style={{
            background: sage ? "rgba(203, 228, 191, 0.8)" : "rgba(255, 241, 198, 0.84)",
            borderLeft: "1.5px dashed rgba(130, 102, 74, 0.35)",
            borderRight: "1.5px dashed rgba(130, 102, 74, 0.35)",
            transform: "rotate(-2.5deg)",
          }}
        />
      ) : null;

    const barcodeEl = (
      <svg viewBox="0 0 180 24" className="mx-auto h-6 w-32 opacity-80" fill="currentColor" aria-hidden="true">
        <rect x="2" y="1" width="3" height="22" /><rect x="8" y="1" width="1" height="22" />
        <rect x="12" y="1" width="4" height="22" /><rect x="19" y="1" width="2" height="22" />
        <rect x="25" y="1" width="5" height="22" /><rect x="33" y="1" width="2" height="22" />
        <rect x="39" y="1" width="3" height="22" /><rect x="46" y="1" width="1" height="22" />
        <rect x="51" y="1" width="4" height="22" /><rect x="59" y="1" width="2" height="22" />
        <rect x="65" y="1" width="3" height="22" /><rect x="72" y="1" width="1" height="22" />
        <rect x="77" y="1" width="5" height="22" /><rect x="86" y="1" width="2" height="22" />
        <rect x="92" y="1" width="3" height="22" /><rect x="99" y="1" width="2" height="22" />
        <rect x="105" y="1" width="4" height="22" /><rect x="113" y="1" width="1" height="22" />
        <rect x="118" y="1" width="3" height="22" /><rect x="125" y="1" width="2" height="22" />
        <rect x="131" y="1" width="4" height="22" /><rect x="139" y="1" width="1" height="22" />
        <rect x="144" y="1" width="3" height="22" /><rect x="151" y="1" width="2" height="22" />
        <rect x="157" y="1" width="4" height="22" /><rect x="165" y="1" width="2" height="22" />
        <rect x="171" y="1" width="3" height="22" />
      </svg>
    );

    const renderCafePhoto = (slotIdx: number, cls = "h-28 w-full", round = false) => {
      const pid = pg.photoIds?.[slotIdx];
      const photo = pid ? photoMap.get(pid) : undefined;
      return (
        <div
          onClick={(e) => {
            e.stopPropagation();
            if (!canEdit) return;
            onSelectPage(pg.id);
            setPhotoTarget({ pageIndex, slotIndex: slotIdx });
            setOpenPopover("photo");
          }}
          className={`group relative overflow-hidden bg-[#EAE2D6] ${round ? "rounded-full" : "rounded-[3px]"} ${cls} ${
            canEdit ? "cursor-pointer" : ""
          }`}
        >
          {photo ? (
            <img
              src={photo.imageUrl}
              alt={photo.caption || `Ảnh quán ${slotIdx + 1}`}
              crossOrigin="anonymous"
              className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-0.5 text-[#7A7065]">
              <ImagePlus className="h-3.5 w-3.5 opacity-75" />
              <span className="font-mono-meta text-[8px] uppercase">Chọn ảnh</span>
            </div>
          )}
        </div>
      );
    };

    const receiptCard = (compact = false) => (
      <div
        className="relative bg-gradient-to-b from-[#FCFBF7] via-[#F6F2E8] to-[#F1EBDD] p-4 font-mono-meta text-[10px] text-[#23201D] shadow-md"
        style={{ ...jaggedStyle, transform: compact ? undefined : "rotate(-1deg)" }}
      >
        {coffeeStain}
        <div className="space-y-0.5 border-b border-dashed border-[#8E7B6B] pb-2.5 text-center">
          <InlineText
            value={shopName}
            canEdit={canEdit}
            onCommit={(v) => updatePageExtra(pageIndex, "cafeShop", v)}
            className="block text-[11.5px] font-bold tracking-wider text-[#23201D]"
          />
          <InlineText
            value={shopSub}
            canEdit={canEdit}
            onCommit={(v) => updatePageExtra(pageIndex, "cafeSub", v)}
            className="block text-[9px] text-[#6C5E53]"
          />
          <InlineText
            value={orderMeta}
            canEdit={canEdit}
            onCommit={(v) => updatePageExtra(pageIndex, "cafeMeta", v)}
            className="block text-[9px] text-[#9D3D26]"
          />
        </div>
        <div className="space-y-1.5 border-b border-dashed border-[#8E7B6B] py-2.5">
          <InlineText value={item1} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "cafeItem1", v)} className="block" />
          <InlineText value={item2} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "cafeItem2", v)} className="block" />
          <InlineText value={item3} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "cafeItem3", v)} className="block opacity-75" />
          {!compact && (
            <InlineText value={item4} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "cafeItem4", v)} className="block opacity-65" />
          )}
        </div>
        <div className="flex items-center justify-between border-b border-dashed border-[#8E7B6B] py-2 text-[11.5px] font-bold text-[#9D3D26]">
          <span>TỔNG CỘNG</span>
          <InlineText value={totalVal} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "cafeTotal", v)} />
        </div>
        <div className="space-y-1 pt-2 text-center">
          {barcodeEl}
          <div className="text-[8.5px] tracking-widest text-[#6C5E53]">THANK YOU · GOOD COFFEE</div>
        </div>
      </div>
    );

    const footerBar = (label: string) => (
      <div
        className={`mt-auto flex items-center justify-between border-t border-dashed pt-2 font-mono-meta text-[9px] ${
          isKissaten ? "border-[#3D352E] text-[#A39688]" : "border-[#CBBCA9] text-[#7A6C5E]"
        }`}
      >
        <span>{label}</span>
        <span>TRANG {numStr} / {totalStr}</span>
      </div>
    );

    const surfaceBg = isKissaten ? "#1F1C19" : pal.bg;
    const surfaceInk = isKissaten ? "#EFE8DD" : pal.ink;

    return (
      <div
        className={`relative flex h-full w-full flex-col justify-between gap-3.5 ${padCls}`}
        style={{ backgroundColor: surfaceBg, color: surfaceInk }}
      >
        {layout === "receipt-hero" && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-12 items-start">
            <div className="sm:col-span-5">{receiptCard(false)}</div>
            <div className="space-y-3.5 sm:col-span-7">
              <div className="rounded-lg border border-[#E5D7C6] bg-white p-3.5 text-[#27221E] shadow-xs">
                <span className="font-mono-meta text-[9px] uppercase tracking-widest text-[#9D3D26]">
                  CAFÉ &amp; FOOD JOURNAL · TRANG {numStr}
                </span>
                <InlineText
                  value={pg.title || "Một buổi sáng thơm mùi cà phê"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
                  className="mt-0.5 block font-editorial text-lg font-semibold italic"
                />
                <InlineText
                  value={pg.story || "Lưu lại hương vị, hóa đơn giấy nhiệt và góc cửa sổ gỗ nhìn ra rừng thông."}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
                  className="mt-1 block text-[11.5px] text-[#6C5E53]"
                />
              </div>
              <div className="grid grid-cols-2 gap-3 items-center">
                <div className="rounded-xs bg-white p-2 pb-2.5 text-[#27221E] shadow-sm" style={{ transform: "rotate(1.4deg)" }}>
                  {washiStrip(false)}
                  {renderCafePhoto(0, "h-32 w-full")}
                  <InlineText
                    value={pg.extras?.cafeCap0 || "Góc cửa sổ gỗ · 08:45"}
                    canEdit={canEdit}
                    onCommit={(v) => updatePageExtra(pageIndex, "cafeCap0", v)}
                    className="mt-1.5 block font-handwriting text-[13px]"
                  />
                </div>
                <div className="rounded-md border border-[#E4D4A7] bg-[#FFF6D6] p-3 text-[#27221E] shadow-xs" style={{ transform: "rotate(-1.6deg)" }}>
                  <div className="border-b border-dashed border-[#CBB68A] pb-1 font-mono-meta text-[9px] font-bold text-[#9D3D26]">
                    MENU VIẾT TAY
                  </div>
                  <InlineText
                    value={quoteVal}
                    canEdit={canEdit}
                    onCommit={(v) => updatePageExtra(pageIndex, "cafeQuote", v)}
                    className="mt-1.5 block font-handwriting text-[14px] leading-snug"
                  />
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-xs bg-white p-2 text-[#27221E] shadow-xs">
                {renderCafePhoto(1, "h-20 w-24 shrink-0")}
                <div className="min-w-0">
                  <span className="font-mono-meta text-[8.5px] text-[#4C6544]">CHẶNG TRƯỚC · 06:30</span>
                  <InlineText
                    value={pg.extras?.cafeCap1 || "Từ đồi chè về tiệm cà phê"}
                    canEdit={canEdit}
                    onCommit={(v) => updatePageExtra(pageIndex, "cafeCap1", v)}
                    className="block font-editorial text-xs font-semibold italic"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {layout === "sunday-triptych" && (
          <div className="space-y-3.5">
            <div className="flex items-center justify-between border-b border-dashed border-[#CBBCA9] pb-2">
              <InlineText
                value={pg.title || "Sunday Coffee & Buổi sáng chậm"}
                canEdit={canEdit}
                onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
                className="font-editorial text-lg font-semibold italic"
              />
              <span className="rounded-full border border-[#E4D4A7] bg-[#FFF6D6] px-2.5 py-0.5 font-mono-meta text-[9.5px] text-[#27221E]">
                BÀN #06
              </span>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-12 items-start">
              <div className="space-y-2.5 sm:col-span-4">
                <div className="rounded-xs bg-white p-2 text-[#27221E] shadow-sm" style={{ transform: "rotate(-1.5deg)" }}>
                  {washiStrip(false)}
                  {renderCafePhoto(0, "h-32 w-full")}
                  <InlineText
                    value={pg.extras?.cafeCap0 || "1. Morning Latte Art"}
                    canEdit={canEdit}
                    onCommit={(v) => updatePageExtra(pageIndex, "cafeCap0", v)}
                    className="mt-1 block font-handwriting text-[13px]"
                  />
                </div>
                <div className="rounded-md border border-[#E4D4A7] bg-[#FFF6D6] p-2.5 text-[#27221E]">
                  <div className="font-mono-meta text-[8.5px] font-bold text-[#9D3D26]">★ MÓN YÊU THÍCH</div>
                  <InlineText value={item1} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "cafeItem1", v)} className="mt-1 block font-handwriting text-[13.5px]" />
                  <InlineText value={item3} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "cafeItem3", v)} className="block font-handwriting text-[13.5px]" />
                </div>
              </div>
              <div className="sm:col-span-4">{receiptCard(true)}</div>
              <div className="space-y-2.5 sm:col-span-4">
                <div className="grid grid-cols-2 gap-2">
                  <div className="rounded-xs bg-white p-1.5 text-[#27221E] shadow-xs">{renderCafePhoto(1, "h-20 w-full")}</div>
                  <div className="rounded-xs bg-white p-1.5 text-[#27221E] shadow-xs">{renderCafePhoto(2, "h-20 w-full")}</div>
                </div>
                <div className="rounded-md border border-[#E5D7C6] bg-white p-2.5 text-[#27221E]">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-meta text-[8.5px] font-bold text-[#9D3D26]">TASTING NOTES</span>
                    <InlineText value={scoreVal} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "cafeScore", v)} className="rounded-full bg-[#9D3D26] px-1.5 py-0.5 font-mono-meta text-[8.5px] text-white" />
                  </div>
                  <InlineText value={pg.story || "Mượt, béo nhẹ vị caramel và socola."} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))} className="mt-1 block font-editorial text-[11px] italic text-[#6C5E53]" />
                </div>
                <div className="flex items-center justify-between rounded-md border border-[#C9D9C1] bg-[#EDF3E9] px-2.5 py-2 text-[#243020]">
                  <span className="font-mono-meta text-[9px] font-bold">LOYALTY 4/6</span>
                  <span className="text-xs">☕☕☕☕</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {layout === "espresso-menu" && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-12 items-start">
            <div className="space-y-3 sm:col-span-7">
              <div className="relative rounded-lg border border-[#C9D9C1] bg-[#EDF3E9] p-3.5 text-[#243020]">
                {washiStrip(true)}
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="font-mono-meta text-[9px] uppercase tracking-widest text-[#4C6544]">ITALIAN ESPRESSO BAR</span>
                    <InlineText value={pg.title || "Góc Espresso bên hồ sương"} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))} className="mt-0.5 block font-editorial text-lg font-semibold italic" />
                  </div>
                  <span className="rounded bg-[#9D3D26] px-2 py-1 font-mono-meta text-[10px] font-bold text-white">BÀN 07</span>
                </div>
              </div>
              <div className="grid grid-cols-12 gap-3 items-center">
                <div className="col-span-5 rounded-full bg-white p-2 text-center text-[#27221E] shadow-sm">
                  {renderCafePhoto(0, "mx-auto h-24 w-24", true)}
                  <InlineText value={pg.extras?.cafeCap0 || "Cappuccino"} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "cafeCap0", v)} className="mt-1 block font-handwriting text-[12px]" />
                </div>
                <div className="col-span-7 bg-white p-2 pb-4 text-[#27221E] shadow-sm" style={tornStyle}>
                  {renderCafePhoto(1, "h-28 w-full")}
                  <InlineText value={pg.extras?.cafeCap1 || "View hồ sớm 07:15"} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "cafeCap1", v)} className="mt-1 block font-handwriting text-[12.5px]" />
                </div>
              </div>
            </div>
            <div className="relative space-y-3 rounded-sm border-2 border-[#D4C3AE] bg-white p-4 text-[#27221E] shadow-sm sm:col-span-5" style={{ transform: "rotate(1deg)" }}>
              {coffeeStain}
              <div className="border-b-2 border-[#9B8A79] pb-2 text-center">
                <InlineText value={shopName} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "cafeShop", v)} className="block font-mono-meta text-[9.5px] tracking-widest text-[#4C6544]" />
                <div className="font-editorial text-base font-semibold italic">Thực đơn Quán Sáng</div>
              </div>
              <div className="space-y-1.5 font-handwriting text-[14.5px]">
                <InlineText value={item1} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "cafeItem1", v)} className="block border-b border-dashed border-[#DFD2C1] pb-1" />
                <InlineText value={item2} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "cafeItem2", v)} className="block border-b border-dashed border-[#DFD2C1] pb-1 font-semibold text-[#9D3D26]" />
                <InlineText value={item3} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "cafeItem3", v)} className="block border-b border-dashed border-[#DFD2C1] pb-1" />
                <InlineText value={item4} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "cafeItem4", v)} className="block" />
              </div>
              <div className="rounded-xs border border-dashed border-[#CBB68A] bg-[#FFF6D6] p-2.5 text-center font-editorial text-[11px] italic">
                <InlineText value={quoteVal} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "cafeQuote", v)} />
              </div>
            </div>
          </div>
        )}

        {layout === "kissaten-tasting" && (
          <div className="space-y-3.5">
            <div className="flex items-end justify-between border-b border-[#3D352E] pb-2">
              <div>
                <span className="font-mono-meta text-[9px] uppercase tracking-widest text-[#E08A68]">JAPANESE KISSATEN · V60</span>
                <InlineText value={pg.title || "Tĩnh lặng bên phễu V60"} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))} className="block font-editorial text-lg font-semibold italic text-[#FAF5EC]" />
              </div>
              <span className="rounded-full border border-[#4A4139] bg-[#2E2924] px-2.5 py-0.5 font-mono-meta text-[9px] text-[#E08A68]">1.650M</span>
            </div>
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-12 items-start">
              <div className="space-y-2.5 sm:col-span-5">
                <div className="rounded-xs bg-white p-2 text-[#27221E] shadow-md" style={{ transform: "rotate(-1.2deg)" }}>
                  {renderCafePhoto(0, "h-36 w-full")}
                  <InlineText value={pg.extras?.cafeCap0 || "Chiết xuất 92°C · 2p45s"} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "cafeCap0", v)} className="mt-1.5 block font-handwriting text-[13px]" />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="rounded-xs bg-white p-1.5">{renderCafePhoto(1, "h-20 w-full")}</div>
                  <div className="rounded-xs bg-white p-1.5">{renderCafePhoto(2, "h-20 w-full")}</div>
                </div>
              </div>
              <div className="space-y-3 rounded-sm bg-white p-4 text-[#27221E] shadow-md sm:col-span-7">
                <div className="flex items-center justify-between border-b border-dashed border-[#B7A695] pb-2">
                  <div>
                    <div className="font-mono-meta text-[9px] font-bold text-[#9D3D26]">COFFEE TASTING JOURNAL</div>
                    <InlineText value={shopName} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "cafeShop", v)} className="font-editorial text-sm font-semibold italic" />
                  </div>
                  <InlineText value={scoreVal} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "cafeScore", v)} className="rounded-full bg-[#9D3D26] px-2 py-0.5 font-mono-meta text-[10px] font-bold text-white" />
                </div>
                <div className="flex items-center gap-3 rounded bg-[#FFF6D6]/80 p-2.5 border border-[#E5D5AA]">
                  <svg viewBox="0 0 100 100" className="h-14 w-14 shrink-0" aria-hidden="true">
                    <circle cx="50" cy="50" r="44" fill="#FAF8F5" stroke="#9D3D26" strokeWidth="2" />
                    <path d="M50 50 L50 6 A44 44 0 0 1 94 50 Z" fill="#C2593F" fillOpacity="0.28" />
                    <path d="M50 50 L94 50 A44 44 0 0 1 50 94 Z" fill="#4C6544" fillOpacity="0.28" />
                    <path d="M50 50 L50 94 A44 44 0 0 1 6 50 Z" fill="#EADBC8" fillOpacity="0.72" />
                    <circle cx="50" cy="50" r="14" fill="#FAF8F5" stroke="#8A726C" strokeWidth="1.5" />
                    <text x="50" y="53" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fill="#1B1C1A">V60</text>
                  </svg>
                  <div className="font-mono-meta text-[9.5px]">
                    <div className="font-bold text-[#9D3D26]">FLAVOR WHEEL</div>
                    <div className="text-[#5E5247]">Floral · Jasmine · Citrus · Honey</div>
                  </div>
                </div>
                <InlineText value={pg.story || "Nghe đĩa than jazz nhẹ trong quán gỗ tối, từng giọt V60 rơi chậm thật êm."} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))} className="block font-editorial text-[11.5px] italic text-[#5E5247]" />
              </div>
            </div>
          </div>
        )}

        {layout === "bakery-kraft" && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-12 items-start">
            <div className="space-y-3 rounded-sm border border-dashed border-[#B99E7E] bg-[#EFE2CE] p-4 text-[#2A221B] shadow-sm sm:col-span-5" style={{ transform: "rotate(-1deg)" }}>
              {washiStrip(true)}
              <div className="border-b-2 border-dashed border-[#B29779] pb-2 text-center">
                <InlineText value={shopName} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "cafeShop", v)} className="block font-editorial text-base font-semibold italic" />
                <span className="font-mono-meta text-[9px] text-[#6C5E53]">FRESHLY BAKED · 06:00 AM</span>
              </div>
              <div className="rounded-xs border border-[#E4D4A7] bg-[#FFF6D6] p-2.5">
                <div className="font-mono-meta text-[9px] font-bold text-[#9D3D26]">TRONG TÚI GIẤY HÔM NAY</div>
                <InlineText value={item1} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "cafeItem1", v)} className="mt-1 block font-handwriting text-[13.5px]" />
                <InlineText value={item2} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "cafeItem2", v)} className="block font-handwriting text-[13.5px]" />
                <InlineText value={item3} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "cafeItem3", v)} className="block font-handwriting text-[13.5px]" />
              </div>
              <InlineText value={pg.story || "Bánh còn ấm tay, vỏ giòn tan ngay khi cắn."} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))} className="block rounded-xs bg-[#FAF6EE]/85 p-2 text-[11px] text-[#5E5247]" />
            </div>
            <div className="space-y-3 sm:col-span-7">
              <div className="grid grid-cols-2 gap-2.5">
                {[0, 1, 2, 3].map((i) => (
                  <div key={i} className="rounded-xs bg-white p-1.5 text-[#27221E] shadow-xs" style={{ transform: `rotate(${i % 2 === 0 ? 1.2 : -1.2}deg)` }}>
                    {renderCafePhoto(i, "h-28 w-full")}
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-between rounded-md border border-[#E4D4A7] bg-[#FFF6D6] px-3 py-2 text-[#27221E]">
                <InlineText value={quoteVal} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "cafeQuote", v)} className="font-editorial text-[11.5px] italic" />
                <InlineText value={scoreVal} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "cafeScore", v)} className="ml-2 shrink-0 rounded-full bg-[#9D3D26] px-2 py-0.5 font-mono-meta text-[9.5px] text-white" />
              </div>
            </div>
          </div>
        )}

        {layout === "phin-saigon" && (
          <div className="space-y-3.5">
            <div className="grid grid-cols-3 gap-2.5">
              {[0, 1, 2].map((i) => (
                <div key={i} className="rounded-xs bg-white p-1.5 text-[#27221E] shadow-xs" style={{ transform: `rotate(${i === 1 ? 1 : -1}deg)` }}>
                  {renderCafePhoto(i, "h-24 w-full")}
                </div>
              ))}
            </div>
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-12 items-start">
              <div className="sm:col-span-5">{receiptCard(true)}</div>
              <div className="space-y-3 sm:col-span-7">
                <div className="rounded-md bg-[#221E1B] p-3.5 text-[#EFE9DF] shadow-sm">
                  <div className="border-b border-[#3F3832] pb-1.5 font-mono-meta text-[9.5px] text-[#E08A68]">BẢNG MENU PHIN CỔ ĐIỂN</div>
                  <div className="mt-2 grid grid-cols-2 gap-1.5 font-handwriting text-[14px]">
                    <span>• Phin đen đá · 30k</span>
                    <span>• Phin sữa đá · 35k</span>
                    <span>• Cà phê trứng · 50k</span>
                    <span>• Cacao nóng · 40k</span>
                  </div>
                </div>
                <div className="flex items-center justify-between gap-2 rounded-md border border-[#E4D4A7] bg-[#FFF6D6] p-3 text-[#27221E]">
                  <InlineText value={pg.story || "Đậm vị socola đắng, hậu ngọt sữa đặc đầu hẻm sớm."} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))} className="text-[11px]" />
                  <span className="shrink-0 rounded border border-[#C5B29A] bg-[#FAF6EE] px-2 py-1 text-center font-mono-meta text-[9px] font-bold text-[#9D3D26]">6/6 DẤU</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {layout === "ephemera-desk" && (
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-12 items-start">
            <div className="space-y-3 sm:col-span-4">
              <div className="rounded-md border border-[#E4D4A7] bg-[#FFF6D6] p-3 text-[#27221E]">
                <span className="font-mono-meta text-[9px] font-bold text-[#9D3D26]">PHỐ CỔ HỘI AN</span>
                <InlineText value={pg.title || "Bộ sưu tập thẻ quán"} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))} className="mt-0.5 block font-editorial text-base font-semibold italic" />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="rounded-full bg-white p-1.5 shadow-xs">{renderCafePhoto(0, "mx-auto h-16 w-16", true)}</div>
                <div className="rounded-full bg-white p-1.5 shadow-xs">{renderCafePhoto(1, "mx-auto h-16 w-16", true)}</div>
              </div>
            </div>
            <div className="space-y-2.5 sm:col-span-4">
              <div className="relative rounded-sm border-2 border-[#A6927E] bg-white p-3 text-[#27221E] shadow-xs" style={{ transform: "rotate(-1.2deg)" }}>
                {coffeeStain}
                <div className="font-mono-meta text-[8.5px] text-[#9D3D26]">DANH THIẾP QUÁN</div>
                <InlineText value={shopName} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "cafeShop", v)} className="mt-0.5 block font-editorial text-sm font-semibold italic" />
                <InlineText value={shopSub} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "cafeSub", v)} className="block font-mono-meta text-[9px] text-[#6C5E53]" />
              </div>
              <div className="rounded-md border border-[#C9D9C1] bg-[#EDF3E9] p-2.5 text-[#243020]">
                <div className="font-mono-meta text-[9px] font-bold">THẺ TÍCH ĐIỂM · 5/6</div>
                <div className="mt-1.5 grid grid-cols-3 gap-1 text-center font-mono-meta text-[8.5px]">
                  <span className="rounded bg-white py-1 text-[#9D3D26]">★</span>
                  <span className="rounded bg-white py-1 text-[#9D3D26]">★</span>
                  <span className="rounded bg-white py-1 text-[#9D3D26]">★</span>
                  <span className="rounded bg-white py-1 text-[#9D3D26]">★</span>
                  <span className="rounded bg-white py-1 text-[#9D3D26]">★</span>
                  <span className="rounded border border-dashed border-[#9D3D26] bg-[#FFF6D6] py-1 font-bold">FREE</span>
                </div>
              </div>
              <div className="rounded border-2 border-dashed border-[#9D3D26] bg-[#FCECE9] p-2.5 text-[#27221E]">
                <div className="font-mono-meta text-[8.5px] font-bold text-[#9D3D26]">COUPON ƯU ĐÃI</div>
                <InlineText value={quoteVal} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "cafeQuote", v)} className="block font-handwriting text-[13.5px]" />
              </div>
            </div>
            <div className="space-y-2.5 sm:col-span-4">
              <div className="rounded-xs bg-white p-2 text-[#27221E] shadow-sm" style={{ transform: "rotate(1.4deg)" }}>
                {renderCafePhoto(2, "h-36 w-full")}
              </div>
              <div className="rounded-md border border-[#E4D4A7] bg-[#FFF6D6] p-2.5 text-[#27221E]">
                <InlineText value={pg.story || "Mát lạnh vị chanh sả và hoa cúc."} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))} className="font-editorial text-[11px] italic" />
              </div>
            </div>
          </div>
        )}

        {layout === "napkin-rainy" && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-12 items-start">
            <div className="space-y-2.5 sm:col-span-7">
              <InlineText value={pg.title || "Chiều mưa & Khăn giấy ghi chú"} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))} className="block font-editorial text-lg font-semibold italic" />
              <div className="grid grid-cols-2 gap-2.5">
                {[0, 1, 2, 3].map((i) => (
                  <div key={i} className="rounded-xs bg-white p-1.5 text-[#27221E] shadow-xs" style={{ transform: `rotate(${i % 2 === 0 ? -1.2 : 1.2}deg)` }}>
                    {renderCafePhoto(i, "h-28 w-full")}
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-3 sm:col-span-5">
              <div className="relative bg-white p-4 pb-6 text-[#27221E] shadow-sm" style={{ ...tornStyle, transform: "rotate(1.2deg)" }}>
                {coffeeStain}
                <div className="border-b border-dashed border-[#B7A695] pb-1.5 font-mono-meta text-[9px] font-bold text-[#9D3D26]">
                  KHĂN GIẤY GHI CHÚ · BÀN #09
                </div>
                <InlineText value={pg.story || "Mưa kéo dài từ 2 giờ chiều. Quán bật nhạc cổ điển rất khẽ, viết vội vài dòng lên khăn giấy."} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))} className="mt-2 block font-handwriting text-[15px] leading-relaxed" />
              </div>
              <div className="rounded-md border border-[#E4D4A7] bg-[#FFF6D6] p-3 text-[#27221E]">
                <div className="font-mono-meta text-[8.5px] font-bold text-[#9D3D26]">BOOKMARK KẸP SÁCH</div>
                <InlineText value={quoteVal} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "cafeQuote", v)} className="mt-0.5 block font-editorial text-[11.5px] italic" />
              </div>
            </div>
          </div>
        )}

        {layout === "roastery-label" && (
          <div className="space-y-3">
            <div className="flex items-center justify-between rounded-lg border border-[#C8D9E8] bg-[#EDF4FA] px-3.5 py-2.5 text-[#1E2B3A]">
              <InlineText value={pg.title || "Xưởng rang & Nhãn gói hạt 250g"} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))} className="font-editorial text-base font-semibold italic" />
              <span className="font-mono-meta text-[9px] text-[#32589C]">COLD BREW 18H</span>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-12 items-start">
              <div className="grid grid-cols-2 gap-2 sm:col-span-5">
                {[0, 1, 2, 3].map((i) => (
                  <div key={i} className="rounded-xs bg-white p-1.5 shadow-xs">{renderCafePhoto(i, "h-24 w-full")}</div>
                ))}
              </div>
              <div className="space-y-2.5 rounded-sm border-2 border-[#32589C] bg-white p-3.5 text-[#27221E] shadow-xs sm:col-span-7">
                <div className="border-b-2 border-[#32589C] pb-2 text-center">
                  <InlineText value={shopName} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "cafeShop", v)} className="block font-mono-meta text-[9px] tracking-widest text-[#32589C]" />
                  <div className="font-editorial text-base font-semibold italic">Ethiopia Guji Natural</div>
                </div>
                <div className="space-y-1 font-mono-meta text-[9.5px]">
                  <div className="flex justify-between border-b border-dashed border-[#D6DCE2] pb-0.5"><span>PROCESS</span><span className="font-bold">NATURAL</span></div>
                  <div className="flex justify-between border-b border-dashed border-[#D6DCE2] pb-0.5"><span>ROAST</span><span className="font-bold">LIGHT-MED</span></div>
                  <div className="flex justify-between"><span>COLD BREW</span><span className="font-bold">1:15 · 18H</span></div>
                </div>
                <InlineText value={pg.story || "Dâu rừng chín, hoa cam trắng và hậu vị siro ngọt thanh."} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))} className="block rounded-xs bg-[#FFF6D6] p-2 font-editorial text-[11px] italic" />
              </div>
            </div>
          </div>
        )}

        {layout === "master-summary" && (
          <div className="space-y-3">
            <div className="rounded-lg border border-[#E5D7C6] bg-white p-3 text-center text-[#27221E]">
              <span className="font-mono-meta text-[9px] uppercase tracking-widest text-[#9D3D26]">TỔNG KẾT HÀNH TRÌNH CÀ PHÊ</span>
              <InlineText value={pg.title || "10 Hóa đơn · 10 Hương vị đáng nhớ"} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))} className="block font-editorial text-lg font-semibold italic" />
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-12 items-start">
              <div className="grid grid-cols-2 gap-2 sm:col-span-4">
                {[0, 1, 2, 3].map((i) => (
                  <div key={i} className="rounded-xs bg-white p-1.5 shadow-xs">{renderCafePhoto(i, "h-20 w-full")}</div>
                ))}
              </div>
              <div className="sm:col-span-4">{receiptCard(false)}</div>
              <div className="space-y-2.5 sm:col-span-4">
                <div className="rounded-md border border-[#E4D4A7] bg-[#FFF6D6] p-3 text-[#27221E]">
                  <div className="font-mono-meta text-[9px] font-bold text-[#9D3D26]">TOP 3 MÓN YÊU THÍCH</div>
                  <div className="mt-1 space-y-0.5 font-handwriting text-[13.5px]">
                    <div>1. V60 Cầu Đất (9.4/10)</div>
                    <div>2. Cappuccino Roma (9.2/10)</div>
                    <div>3. Butter Croissant (9.1/10)</div>
                  </div>
                </div>
                <div className="rounded-md border border-[#C9D9C1] bg-[#EDF3E9] p-2.5 text-[#243020]">
                  <div className="font-mono-meta text-[9px] font-bold text-[#4C6544]">LOYALTY 10/10 HOÀN TẤT</div>
                  <InlineText value={pg.story || "Đã lưu trọn 10 quán cà phê đáng nhớ."} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))} className="mt-0.5 block text-[10.5px]" />
                </div>
              </div>
            </div>
          </div>
        )}

        {footerBar(`CAFÉ RECEIPT · ${CAFE_RECEIPT_LAYOUTS.find((l) => l.id === layout)?.name.toUpperCase() || "ARCHIVE"}`)}
      </div>
    );
  };

  const renderSwissJpPageInner = (
    pg: WrapbookPage,
    pageIndex: number,
    isSpreadHalf: boolean
  ) => {
    const layout = getSwissJpLayout(pg, pageIndex);
    const paperId = pg.extras?.swissJpPaper || "washi";
    const paperMeta = SWISS_JP_PAPERS.find((p) => p.id === paperId) || SWISS_JP_PAPERS[0];
    const isDarkPlate = layout === "monochrome-ink" || paperId === "charcoal";
    const showGrid = pg.extras?.swissShowGrid === "true";
    const showHanko = pg.extras?.swissShowHanko !== "false";
    const showJp = pg.extras?.swissShowJp !== "false";
    const padCls = isSpreadHalf ? "p-5 sm:p-7" : "p-7 sm:p-10";
    const numStr = String(pageIndex + 1).padStart(2, "0");

    const bgHex = isDarkPlate ? "#1C1B1A" : paperMeta.bg;
    const inkHex = isDarkPlate ? "#EDEAE4" : paperMeta.ink;
    const mutedHex = isDarkPlate ? "#9E9A93" : "#66635E";
    const vermilion = isDarkPlate ? "#D96952" : paperMeta.accent;
    const ruleCls = isDarkPlate ? "border-white/15" : "border-black/14";

    const chapterTxt =
      pg.extras?.swissChapter ||
      (layout === "stillness-vertical"
        ? "CHƯƠNG 01 · 静けさ / STILLNESS"
        : layout === "light-whitespace"
        ? "CHƯƠNG 02 · 光 / LIGHT"
        : layout === "architectural-form"
        ? "CHƯƠNG 03 · 構造 / FORM"
        : layout === "ma-negative-space"
        ? "CHƯƠNG 04 · 余白 / NEGATIVE SPACE"
        : layout === "monochrome-ink"
        ? "CHƯƠNG 05 · 日常 / EVERYDAY LIFE"
        : layout === "memory-vertical-seq"
        ? "CHƯƠNG 06 · 記憶 / MEMORY"
        : layout === "enso-coastal"
        ? "CHƯƠNG 08 · 美 / BEAUTY"
        : layout === "index-colophon"
        ? "INDEX & COLOPHON · ART BOOK"
        : `PHOTOBOOK · TRANG ${numStr}`);

    const jpWord =
      pg.extras?.swissJpWord ||
      (layout === "light-whitespace"
        ? "光と影"
        : layout === "ma-negative-space"
        ? "余白の美学"
        : layout === "memory-vertical-seq"
        ? "記憶"
        : layout === "enso-coastal"
        ? "美"
        : "静けさ");

    const hankoChar =
      pg.extras?.swissHanko ||
      (layout === "light-whitespace"
        ? "光"
        : layout === "architectural-form"
        ? "建"
        : layout === "ma-negative-space"
        ? "余"
        : layout === "monochrome-ink"
        ? "水"
        : layout === "memory-vertical-seq"
        ? "記"
        : layout === "enso-coastal"
        ? "美"
        : layout === "index-colophon"
        ? "完"
        : "静");

    const renderSwissPhoto = (slotIdx: number, cls = "h-44 w-full") => {
      const pid = pg.photoIds?.[slotIdx];
      const photo = pid ? photoMap.get(pid) : undefined;
      return (
        <div
          onClick={(e) => {
            e.stopPropagation();
            if (!canEdit) return;
            onSelectPage(pg.id);
            setPhotoTarget({ pageIndex, slotIndex: slotIdx });
            setOpenPopover("photo");
          }}
          className={`group relative overflow-hidden bg-[#E6E3DC] ${cls} ${canEdit ? "cursor-pointer" : ""}`}
        >
          {photo ? (
            <img
              src={photo.imageUrl}
              alt={photo.caption || `Plate ${slotIdx + 1}`}
              crossOrigin="anonymous"
              className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.025]"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-0.5 text-[#7A7772]">
              <ImagePlus className="h-3.5 w-3.5 opacity-75" />
              <span className="font-mono-meta text-[8px] uppercase">Chọn ảnh</span>
            </div>
          )}
        </div>
      );
    };

    const gridOverlay = showGrid ? (
      <div className="pointer-events-none absolute inset-0 z-10 grid grid-cols-12 gap-2 px-6">
        {Array.from({ length: 12 }).map((_, i) => (
          <span
            key={i}
            className="border-x border-dashed"
            style={{ backgroundColor: "rgba(181, 59, 39, 0.045)", borderColor: "rgba(181, 59, 39, 0.14)" }}
          />
        ))}
      </div>
    ) : null;

    const hankoBox = (light = false) =>
      showHanko ? (
        <span
          className="inline-flex h-7 w-7 shrink-0 items-center justify-center border font-editorial text-xs leading-none"
          style={{
            borderColor: light ? "rgba(255,255,255,0.8)" : vermilion,
            color: light ? "#FFFFFF" : vermilion,
          }}
        >
          {hankoChar}
        </span>
      ) : null;

    const headerBar = (
      <div className={`flex items-center justify-between border-b pb-2.5 font-mono-meta text-[9.5px] ${ruleCls}`} style={{ color: mutedHex }}>
        <InlineText value={chapterTxt} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "swissChapter", v)} />
        <span style={{ color: vermilion }}>{numStr}</span>
      </div>
    );

    if (layout === "fullbleed-hero") {
      return (
        <div className="relative flex h-full w-full flex-col justify-between bg-[#1C1B1A] text-[#FAF8F4]">
          {gridOverlay}
          {renderSwissPhoto(0, "absolute inset-0 h-full w-full")}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/72 via-black/15 to-black/38" />
          <div className={`relative z-10 flex h-full flex-col justify-between ${padCls}`}>
            <div className="flex items-center justify-between font-mono-meta text-[9.5px] uppercase tracking-[0.18em] opacity-85">
              <InlineText value={chapterTxt} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "swissChapter", v)} />
              <span>{numStr}</span>
            </div>
            <div className="flex items-end justify-between gap-4">
              <div className="max-w-xs space-y-1">
                <span className="block font-mono-meta text-[9px] tracking-[0.15em] opacity-80">
                  {pg.location ? pg.location.toUpperCase() : "ĐÀ LẠT · 06:15 AM"}
                </span>
                <InlineText
                  value={pg.title || "Khoảng lặng trên mặt hồ lúc 06:15"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
                  className="block font-editorial text-xl font-medium italic leading-snug"
                />
                <InlineText
                  value={pg.story || "Ánh bình minh đầu tiên chạm lên mặt nước tĩnh lặng."}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))}
                  className="block text-[11px] opacity-80"
                />
              </div>
              {hankoBox(true)}
            </div>
          </div>
        </div>
      );
    }

    return (
      <div
        className={`relative flex h-full w-full flex-col justify-between gap-4 ${padCls}`}
        style={{ backgroundColor: bgHex, color: inkHex }}
      >
        {gridOverlay}
        {headerBar}

        {layout === "swiss-rhythm" && (
          <>
            <div className="grid grid-cols-12 gap-3">
              <div className="col-span-4 font-mono-meta text-[9px]" style={{ color: mutedHex }}>
                <div style={{ color: vermilion }}>TRANG ĐÔI {numStr}</div>
                <div>{pg.date || "2026"}</div>
              </div>
              <div className="col-span-8">
                <InlineText
                  value={pg.title || "Nhịp Điệu Của Không Gian Trống"}
                  canEdit={canEdit}
                  onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
                  className="block font-editorial text-xl font-medium leading-tight"
                />
              </div>
            </div>
            <div className="grid grid-cols-12 items-end gap-4">
              <div className="col-span-7 space-y-1.5">
                {renderSwissPhoto(0, "h-44 w-full")}
                <InlineText value={pg.extras?.swissCap0 || "FIG 02 · KIẾN TRÚC CAO NGUYÊN"} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "swissCap0", v)} className="block font-mono-meta text-[9px]" />
              </div>
              <div className="col-span-5 space-y-3">
                <InlineText value={pg.story || "Mỗi bức ảnh đều có khoảng thở rõ ràng theo lưới 12 cột Thụy Sĩ."} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))} className="block text-[11px] leading-relaxed" />
                {renderSwissPhoto(1, "h-28 w-full")}
              </div>
            </div>
            <div className={`grid grid-cols-12 items-center gap-4 border-t pt-3.5 ${ruleCls}`}>
              <div className="col-span-5">{renderSwissPhoto(2, "h-20 w-full")}</div>
              <div className="col-span-7 space-y-1">
                <div className="font-mono-meta text-[9px]" style={{ color: vermilion }}>CHÚ THÍCH BIÊN TẬP</div>
                <InlineText value={pg.extras?.swissQuote || "“Sự cân bằng đến từ tỷ lệ giữa hình ảnh và khoảng trắng.”"} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "swissQuote", v)} className="block font-editorial text-xs italic" />
              </div>
            </div>
          </>
        )}

        {layout === "stillness-vertical" && (
          <>
            <div className="grid grid-cols-12 items-start gap-3">
              <div className="col-span-2 flex flex-col items-center gap-5 pt-1">
                {showJp && (
                  <span style={{ writingMode: "vertical-rl", textOrientation: "upright" }} className="font-editorial text-base tracking-[0.25em]">
                    {jpWord}
                  </span>
                )}
                {hankoBox(false)}
              </div>
              <div className="col-span-10 space-y-1.5">
                {renderSwissPhoto(0, "h-72 w-full")}
                <div className="flex justify-between font-mono-meta text-[9px]" style={{ color: mutedHex }}>
                  <InlineText value={pg.extras?.swissCap0 || "FIG 04 · ĐỒI CHÈ CẦU ĐẤT, 1650M"} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "swissCap0", v)} />
                  <span>06:10 AM</span>
                </div>
              </div>
            </div>
            <div className={`grid grid-cols-12 items-end gap-3 border-t pt-3 ${ruleCls}`}>
              <div className="col-span-5">
                <InlineText value={pg.title || "Biển mây dưới chân đồi"} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))} className="block font-editorial text-base italic" />
              </div>
              <div className="col-span-7">
                <InlineText value={pg.story || "Sương sớm phủ kín những luống chè xanh thẫm trước bình minh."} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))} className="block text-[11px] leading-relaxed" />
              </div>
            </div>
          </>
        )}

        {layout === "light-whitespace" && (
          <>
            <div className="my-auto grid grid-cols-12 items-center gap-4 py-4">
              <div className="col-span-5 space-y-3">
                <div className="font-mono-meta text-3xl font-light" style={{ color: vermilion }}>{numStr}</div>
                <InlineText value={pg.title || "Ánh Sáng Qua Ô Cửa Kính"} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))} className="block font-editorial text-xl leading-tight" />
                <InlineText value={pg.story || "Khoảng trống xung quanh giúp ánh mắt tập trung vào đường cắt của nắng mai."} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))} className="block text-[11px] leading-relaxed" />
              </div>
              <div className="col-span-7 space-y-1.5">
                {renderSwissPhoto(0, "h-72 w-full")}
                <InlineText value={pg.extras?.swissCap0 || "FIG 08 · Ô CỬA GỖ · 08:45 AM"} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "swissCap0", v)} className="block font-mono-meta text-[9px]" />
              </div>
            </div>
            <div className={`flex items-center justify-between border-t pt-2.5 font-mono-meta text-[9px] ${ruleCls}`} style={{ color: mutedHex }}>
              <span>{jpWord} · ÁNH SÁNG VÀ BÓNG ĐỔ</span>
              {hankoBox(false)}
            </div>
          </>
        )}

        {layout === "architectural-form" && (
          <>
            <div className="grid grid-cols-12 gap-4">
              <div className="col-span-5">
                <InlineText value={pg.title || "Nhịp Điệu Hình Khối"} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))} className="block font-editorial text-xl leading-snug" />
              </div>
              <div className="col-span-7 space-y-1.5">
                <InlineText value={pg.story || "Cấu trúc hình học sắc nét giữa ánh nắng xiên buổi sớm trên cao nguyên."} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))} className="block text-[11px] leading-relaxed" />
                <div className="font-mono-meta text-[9px]" style={{ color: vermilion }}>50MM · F/5.6 · ISO 200</div>
              </div>
            </div>
            <div className={`grid grid-cols-12 gap-4 border-t pt-4 ${ruleCls}`}>
              <div className="col-span-6 space-y-1.5">
                {renderSwissPhoto(0, "h-44 w-full")}
                <InlineText value={pg.extras?.swissCap0 || "FIG 12 · TUYẾN ĐƯỜNG CỔ"} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "swissCap0", v)} className="block font-mono-meta text-[9px]" />
              </div>
              <div className="col-span-6 space-y-1.5">
                {renderSwissPhoto(1, "h-44 w-full")}
                <InlineText value={pg.extras?.swissCap1 || "FIG 13 · ĐƯỜNG CHÂN TRỜI"} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "swissCap1", v)} className="block font-mono-meta text-[9px]" />
              </div>
            </div>
          </>
        )}

        {layout === "ma-negative-space" && (
          <>
            <div className="my-auto grid grid-cols-12 items-center gap-3 py-8">
              <div className="col-span-2 flex justify-center">
                {showJp && (
                  <span style={{ writingMode: "vertical-rl", textOrientation: "upright", color: mutedHex }} className="font-editorial text-sm tracking-[0.25em]">
                    {jpWord}
                  </span>
                )}
              </div>
              <div className="col-span-10 space-y-1.5">
                {renderSwissPhoto(0, "h-52 w-full")}
                <div className="flex justify-between font-mono-meta text-[9px]" style={{ color: mutedHex }}>
                  <InlineText value={pg.extras?.swissCap0 || "FIG 14 · CON ĐƯỜNG XUYÊN RỪNG THÔNG"} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "swissCap0", v)} />
                  <span>11.89°N</span>
                </div>
              </div>
            </div>
            <div className={`flex items-center justify-between border-t pt-3 ${ruleCls}`}>
              <InlineText value={pg.title || "Khoảng thở giữa trưa và chiều muộn"} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))} className="font-editorial text-base italic" />
              {hankoBox(false)}
            </div>
          </>
        )}

        {layout === "monochrome-ink" && (
          <>
            <div className="my-2 space-y-2">
              {renderSwissPhoto(0, "h-72 w-full")}
              <div className="flex justify-between font-mono-meta text-[9px]" style={{ color: mutedHex }}>
                <InlineText value={pg.extras?.swissCap0 || "FIG 17 · MẶT NƯỚC TĨNH LẶNG"} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "swissCap0", v)} />
                <span>06:30 AM</span>
              </div>
            </div>
            <div className={`flex items-end justify-between gap-3 border-t pt-3 ${ruleCls}`}>
              <div>
                <InlineText value={pg.title || "Sự tĩnh lặng của buổi sớm"} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))} className="block font-editorial text-lg italic" />
                <InlineText value={pg.story || "Trang mực than sâu tạo nhịp nghỉ thị giác đối lập."} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))} className="mt-0.5 block text-[11px] opacity-75" />
              </div>
              {hankoBox(false)}
            </div>
          </>
        )}

        {layout === "memory-vertical-seq" && (
          <>
            <div className="grid grid-cols-12 items-center gap-3">
              <div className="col-span-2 flex flex-col items-center gap-4">
                {showJp && (
                  <span style={{ writingMode: "vertical-rl", textOrientation: "upright" }} className="font-editorial text-base tracking-[0.24em]">
                    {jpWord}
                  </span>
                )}
                {hankoBox(false)}
              </div>
              <div className="col-span-10 space-y-3.5">
                <div className="space-y-1">
                  {renderSwissPhoto(0, "h-36 w-full")}
                  <InlineText value={pg.extras?.swissCap0 || "FIG 20 · TĨNH VẬT BUỔI SÁNG"} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "swissCap0", v)} className="block font-mono-meta text-[9px]" />
                </div>
                <div className="space-y-1">
                  {renderSwissPhoto(1, "h-36 w-full")}
                  <InlineText value={pg.extras?.swissCap1 || "FIG 21 · ÁNH NẮNG BÊN THỀM"} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "swissCap1", v)} className="block font-mono-meta text-[9px]" />
                </div>
              </div>
            </div>
            <div className={`flex justify-between border-t pt-2.5 font-mono-meta text-[9px] ${ruleCls}`} style={{ color: mutedHex }}>
              <span>15.88°N · 108.33°E</span>
              <span style={{ color: vermilion }}>PLATE VI</span>
            </div>
          </>
        )}

        {layout === "enso-coastal" && (
          <>
            <div className="my-2 flex items-center gap-4">
              <svg viewBox="0 0 100 100" className="h-20 w-20 shrink-0" fill="none" aria-hidden="true">
                <circle cx="50" cy="50" r="38" stroke="currentColor" strokeWidth="3.5" strokeDasharray="212 26" strokeLinecap="round" />
                <text x="50" y="56" textAnchor="middle" fontSize="20" fontFamily="serif" fill="currentColor">{hankoChar}</text>
              </svg>
              <div className="space-y-1">
                <InlineText value={pg.title || "Vòng Tròn Của Sự Vừa Đủ"} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))} className="block font-editorial text-lg italic" />
                <InlineText value={pg.story || "Vòng tròn Enso tối giản tượng trưng cho vẻ đẹp tự nhiên trọn vẹn."} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))} className="block text-[11px] leading-relaxed" />
              </div>
            </div>
            <div className={`grid grid-cols-12 gap-4 border-t pt-4 ${ruleCls}`}>
              <div className="col-span-6 space-y-1">
                {renderSwissPhoto(0, "h-40 w-full")}
                <InlineText value={pg.extras?.swissCap0 || "FIG 26 · CHIẾT XUẤT CHẬM"} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "swissCap0", v)} className="block font-mono-meta text-[9px]" />
              </div>
              <div className="col-span-6 space-y-1">
                {renderSwissPhoto(1, "h-40 w-full")}
                <InlineText value={pg.extras?.swissCap1 || "FIG 27 · CHÂN TRỜI SỚM"} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "swissCap1", v)} className="block font-mono-meta text-[9px]" />
              </div>
            </div>
          </>
        )}

        {layout === "index-colophon" && (
          <>
            <div className="grid grid-cols-4 gap-2.5">
              {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
                <div key={i} className="space-y-1">
                  {renderSwissPhoto(i % 4, "h-20 w-full")}
                  <div className="font-mono-meta text-[8.5px]" style={{ color: mutedHex }}>PL.0{i + 1}</div>
                </div>
              ))}
            </div>
            <div className={`space-y-3 border-t pt-4 ${ruleCls}`}>
              <div className="flex items-center justify-between">
                <InlineText value={pg.title || "WanderLog Monograph 2026"} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))} className="font-editorial text-xl italic" />
                {hankoBox(false)}
              </div>
              <div className={`space-y-1 border-y py-2 font-mono-meta text-[9px] ${ruleCls}`} style={{ color: mutedHex }}>
                <div className="flex justify-between"><span>GIẤY IN ĐỀ XUẤT</span><span style={{ color: inkHex }}>UNCOATED COTTON 140GSM</span></div>
                <div className="flex justify-between"><span>SỐ BẢN IN</span><span style={{ color: inkHex }}>EDITION 01 / 250</span></div>
              </div>
              <InlineText value={pg.story || "“Ghi lại ánh sáng và khoảng lặng trên từng chặng đường.”"} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))} className="block font-editorial text-xs italic" />
            </div>
          </>
        )}
      </div>
    );
  };

  const renderPantonePageInner = (
    pg: WrapbookPage,
    pageIndex: number,
    isSpreadHalf: boolean
  ) => {
    const layout = getPantoneLayout(pg, pageIndex);
    const themeId = pg.extras?.pantoneTheme || "dalat";
    const theme = PANTONE_THEMES.find((t) => t.id === themeId) || PANTONE_THEMES[0];
    const sw = theme.swatches;
    const isDarkPage = layout === "coastal-basalt";
    const showEyedropper = pg.extras?.pantoneShowEyedropper !== "false";
    const showCropMarks = pg.extras?.pantoneShowCropMarks !== "false";
    const showTracing = pg.extras?.pantoneShowTracing !== "false";
    const showMaterials = pg.extras?.pantoneShowMaterials !== "false";
    const padCls = isSpreadHalf ? "p-5 sm:p-6" : "p-6 sm:p-8";
    const numStr = String(pageIndex + 1).padStart(2, "0");

    const bgHex = isDarkPage ? "#1C1B1A" : theme.bg;
    const inkHex = isDarkPage ? "#FAF8F5" : theme.ink;
    const mutedHex = isDarkPage ? "#A6A199" : "#6F6A63";
    const borderCls = isDarkPage ? "border-white/14" : "border-black/10";
    const cardBg = isDarkPage ? "#262422" : "#FFFFFF";

    const copyHex = (hex: string, name: string, e: React.MouseEvent) => {
      e.stopPropagation();
      if (typeof navigator !== "undefined" && navigator.clipboard) {
        navigator.clipboard.writeText(hex).catch(() => {});
      }
      showToast(`Đã sao chép ${name} (${hex})`);
    };

    const renderPantonePhoto = (slotIdx: number, cls = "h-40 w-full") => {
      const pid = pg.photoIds?.[slotIdx];
      const photo = pid ? photoMap.get(pid) : undefined;
      return (
        <div
          onClick={(e) => {
            e.stopPropagation();
            if (!canEdit) return;
            onSelectPage(pg.id);
            setPhotoTarget({ pageIndex, slotIndex: slotIdx });
            setOpenPopover("photo");
          }}
          className={`group relative overflow-hidden bg-[#EAE6DF] ${cls} ${canEdit ? "cursor-pointer" : ""}`}
        >
          {photo ? (
            <img
              src={photo.imageUrl}
              alt={photo.caption || `Color plate ${slotIdx + 1}`}
              crossOrigin="anonymous"
              className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-0.5 text-[#7A756E]">
              <ImagePlus className="h-3.5 w-3.5 opacity-75" />
              <span className="font-mono-meta text-[8px] uppercase">Chọn ảnh</span>
            </div>
          )}
        </div>
      );
    };

    const renderHexChip = (hex: string, name: string, extraCls = "") => (
      <button
        type="button"
        onClick={(e) => copyHex(hex, name, e)}
        title={`Sao chép ${hex}`}
        className={`inline-flex items-center gap-1 rounded px-1.5 py-0.5 font-mono-meta text-[8.5px] transition hover:opacity-80 cursor-pointer ${extraCls}`}
      >
        {hex}
      </button>
    );

    const cropMarks = showCropMarks ? (
      <>
        <span className="pointer-events-none absolute left-2 top-2 font-mono-meta text-[10px] opacity-30">+</span>
        <span className="pointer-events-none absolute right-2 top-2 font-mono-meta text-[10px] opacity-30">+</span>
        <span className="pointer-events-none absolute bottom-2 left-2 font-mono-meta text-[10px] opacity-30">+</span>
        <span className="pointer-events-none absolute bottom-2 right-2 font-mono-meta text-[10px] opacity-30">+</span>
      </>
    ) : null;

    const headerStrip = (sub: string, rightLabel: string) => (
      <div className={`flex items-end justify-between border-b pb-2 ${borderCls}`}>
        <div className="min-w-0">
          <div className="font-mono-meta text-[8.5px] uppercase tracking-[0.16em]" style={{ color: theme.accent }}>
            {sub}
          </div>
          <InlineText
            value={pg.title || "Bảng Màu Cảm Hứng Chuyến Đi"}
            canEdit={canEdit}
            onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
            className="mt-0.5 block font-editorial text-lg font-medium italic leading-tight"
          />
        </div>
        <div className="shrink-0 font-mono-meta text-[8.5px] uppercase tracking-[0.12em]" style={{ color: mutedHex }}>
          {rightLabel}
        </div>
      </div>
    );

    const footerStrip = (
      <div className={`flex items-center justify-between border-t pt-2 font-mono-meta text-[8.5px] uppercase tracking-[0.14em] ${borderCls}`} style={{ color: mutedHex }}>
        <span>TRAVEL COLOR ARCHIVE · CLICK HEX ĐỂ SAO CHÉP</span>
        <span>TRANG {numStr}</span>
      </div>
    );

    return (
      <div
        className={`relative flex h-full w-full flex-col justify-between gap-3.5 ${padCls}`}
        style={{ backgroundColor: bgHex, color: inkHex }}
      >
        {cropMarks}

        {layout === "pantone-hero" && (
          <>
            {headerStrip(`PANTONE TRAVEL PALETTE · ${numStr}`, "5 SẮC ĐỘ CHỦ ĐẠO")}
            <div className="grid flex-1 grid-cols-12 gap-3">
              <div className="col-span-5 flex flex-col justify-between rounded-sm border p-2 shadow-sm" style={{ backgroundColor: cardBg, borderColor: "rgba(0,0,0,0.08)" }}>
                {renderPantonePhoto(0, "h-44 w-full")}
                <div className="mt-2 rounded-sm p-2.5" style={{ backgroundColor: sw[0].hex, color: sw[0].lightText ? "#FFF" : "#1C1B1A" }}>
                  <div className="font-mono-meta text-[8px] opacity-80">INSPIRED · {sw[0].code}</div>
                  <div className="mt-0.5 flex items-center justify-between">
                    <span className="text-xs font-semibold">{sw[0].name}</span>
                    {renderHexChip(sw[0].hex, sw[0].name, "bg-black/15 text-current")}
                  </div>
                </div>
              </div>

              <div className="col-span-4 flex flex-col gap-2.5">
                <div className="rounded-sm border p-2 shadow-sm" style={{ backgroundColor: cardBg, borderColor: "rgba(0,0,0,0.08)" }}>
                  <div className="h-24 w-full rounded-[2px] p-2 flex flex-col justify-end" style={{ backgroundColor: sw[1].hex, color: sw[1].lightText ? "#FFF" : "#1C1B1A" }}>
                    <span className="font-mono-meta text-[7.5px] opacity-80">{sw[1].code}</span>
                    <span className="text-[11px] font-semibold leading-tight">{sw[1].name}</span>
                    {renderHexChip(sw[1].hex, sw[1].name, "mt-0.5 px-0 text-current opacity-85")}
                  </div>
                  <div className="mt-2">{renderPantonePhoto(1, "h-24 w-full")}</div>
                </div>
              </div>

              <div className="col-span-3 flex flex-col gap-2.5">
                <div className="rounded-sm border p-1.5 shadow-sm" style={{ backgroundColor: cardBg, borderColor: "rgba(0,0,0,0.08)" }}>
                  <div className="h-14 w-full rounded-[2px]" style={{ backgroundColor: sw[2].hex }} />
                  <div className="mt-1.5 flex flex-col">
                    <span className="text-[10px] font-semibold truncate">{sw[2].name}</span>
                    {renderHexChip(sw[2].hex, sw[2].name, "px-0 text-[#6F6A63]")}
                  </div>
                </div>
                {showMaterials && (
                  <div className="flex-1 rounded-sm p-2.5 flex flex-col justify-between" style={{ backgroundColor: sw[3].hex, color: "#2A2725" }}>
                    <span className="font-mono-meta text-[7.5px] uppercase tracking-wider opacity-75">MATERIAL · LINEN</span>
                    <InlineText value={pg.extras?.pantoneMat || "Vải lanh thô & giấy kraft tự nhiên."} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "pantoneMat", v)} className="text-[10.5px] leading-snug" />
                    {renderHexChip(sw[3].hex, sw[3].name, "px-0 opacity-75")}
                  </div>
                )}
              </div>
            </div>

            <div className="grid grid-cols-12 gap-3">
              <div className="col-span-6 rounded-sm border p-2 shadow-sm" style={{ backgroundColor: cardBg, borderColor: "rgba(0,0,0,0.08)" }}>
                {renderPantonePhoto(2, "h-24 w-full")}
                <div className="mt-1.5 flex items-center justify-between rounded-sm px-2 py-1" style={{ backgroundColor: sw[4].hex, color: "#2A2725" }}>
                  <span className="text-[10px] font-semibold">{sw[4].name}</span>
                  {renderHexChip(sw[4].hex, sw[4].name, "px-0")}
                </div>
              </div>
              <div className="col-span-6 flex flex-col justify-between rounded-sm bg-[#1C1B1A] p-3 text-[#FAF8F5]">
                <span className="font-mono-meta text-[8px] uppercase tracking-widest text-[#D79647]">FIELD OBSERVATION</span>
                <InlineText value={pg.story || "“Mỗi chuyến đi đều có một bảng màu riêng lưu giữ cảm xúc ánh sáng.”"} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))} className="font-editorial text-xs italic leading-relaxed" />
                <span className="font-mono-meta text-[8px] opacity-60">CHARCOAL · #1C1B1A</span>
              </div>
            </div>
            {footerStrip}
          </>
        )}

        {layout === "highland-tonal" && (
          <>
            {headerStrip(`TRAVEL COLOR STUDY / ${numStr}`, pg.location ? pg.location.toUpperCase() : "SAMPLED · 06:10 AM")}
            <div className="grid flex-1 grid-cols-12 gap-3">
              <div className="col-span-7 flex flex-col gap-3">
                <div className="relative rounded-sm border p-2 shadow-sm" style={{ backgroundColor: cardBg, borderColor: "rgba(0,0,0,0.08)" }}>
                  <div className="relative">
                    {renderPantonePhoto(0, "h-52 w-full")}
                    {showEyedropper && (
                      <svg viewBox="0 0 260 160" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
                        <line x1="78" y1="96" x2="188" y2="122" stroke="#FFFFFF" strokeWidth="1.4" strokeDasharray="3 3" />
                        <circle cx="78" cy="96" r="5" fill={sw[1].hex} stroke="#FFFFFF" strokeWidth="2" />
                        <line x1="172" y1="48" x2="245" y2="48" stroke="#FFFFFF" strokeWidth="1.4" strokeDasharray="3 3" />
                        <circle cx="172" cy="48" r="5" fill={sw[4].hex} stroke="#1C1B1A" strokeWidth="1.8" />
                      </svg>
                    )}
                  </div>
                  <div className="mt-1.5 flex justify-between font-mono-meta text-[8px]" style={{ color: mutedHex }}>
                    <span>FIG 01 · SAMPLED POINTS</span>
                    <span>2 EXTRACTS</span>
                  </div>
                </div>
                <div className="rounded-sm border p-2.5 shadow-sm" style={{ backgroundColor: cardBg, borderColor: "rgba(0,0,0,0.08)" }}>
                  <div className="mb-1.5 flex justify-between font-mono-meta text-[8px]" style={{ color: mutedHex }}>
                    <span>TONAL GRADATION</span>
                    <span>4 SHADES</span>
                  </div>
                  <div className="grid h-12 grid-cols-4 overflow-hidden rounded-[2px]">
                    {[sw[1], sw[0], sw[3], sw[4]].map((c, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={(e) => copyHex(c.hex, c.name, e)}
                        className="flex items-end p-1 font-mono-meta text-[7.5px] cursor-pointer"
                        style={{ backgroundColor: c.hex, color: c.lightText ? "#FFF" : "#1C1B1A" }}
                      >
                        {c.hex}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="col-span-5 flex flex-col gap-2.5">
                <div className="grid grid-cols-2 gap-2">
                  {[sw[1], sw[4]].map((c, i) => (
                    <div key={i} className="rounded-sm border p-1.5 shadow-sm" style={{ backgroundColor: cardBg, borderColor: "rgba(0,0,0,0.08)" }}>
                      <div className="h-16 w-full rounded-[2px]" style={{ backgroundColor: c.hex }} />
                      <div className="mt-1 truncate text-[9.5px] font-semibold">{c.name}</div>
                      {renderHexChip(c.hex, c.name, "px-0 text-[#6F6A63]")}
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {showMaterials && (
                    <div className="flex flex-col justify-between rounded-sm p-2" style={{ backgroundColor: sw[3].hex, color: "#2A2725" }}>
                      <span className="font-mono-meta text-[7.5px] opacity-70">MAT.01</span>
                      <span className="font-editorial text-xs italic">Vải lanh thô</span>
                    </div>
                  )}
                  <div className={`${showMaterials ? "" : "col-span-2"} rounded-sm border p-1 shadow-sm`} style={{ backgroundColor: cardBg, borderColor: "rgba(0,0,0,0.08)" }}>
                    {renderPantonePhoto(1, "h-24 w-full")}
                  </div>
                </div>
                <div className={`flex-1 rounded-sm p-2.5 ${showTracing ? "border border-dashed bg-white/75 backdrop-blur-xs" : "border"}`} style={{ borderColor: "rgba(0,0,0,0.18)" }}>
                  <div className="font-mono-meta text-[7.5px] uppercase tracking-wider" style={{ color: mutedHex }}>FIELD NOTE · GIẤY CAN MỜ</div>
                  <InlineText value={pg.story || "“Sắc xanh trầm cân bằng hoàn hảo với lớp sương trắng và vải lanh thô.”"} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))} className="mt-1 block text-[11px] leading-relaxed" />
                </div>
              </div>
            </div>
            {footerStrip}
          </>
        )}

        {layout === "circular-mist" && (
          <>
            {headerStrip(`CIRCULAR COLOR EXTRACT · ${numStr}`, "MORNING MIST")}
            <div className="flex flex-1 flex-col justify-between gap-3">
              <div className="rounded-sm border p-2.5 shadow-sm" style={{ backgroundColor: cardBg, borderColor: "rgba(0,0,0,0.08)" }}>
                {renderPantonePhoto(0, "h-52 w-full")}
              </div>
              <div className="grid grid-cols-4 gap-2.5">
                {sw.slice(0, 4).map((c, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={(e) => copyHex(c.hex, c.name, e)}
                    className="flex flex-col items-center gap-1.5 rounded-sm border p-2.5 transition hover:scale-[1.02] cursor-pointer"
                    style={{ backgroundColor: cardBg, borderColor: "rgba(0,0,0,0.08)" }}
                  >
                    <span className="h-12 w-12 rounded-full border border-black/10 shadow-inner" style={{ backgroundColor: c.hex }} />
                    <span className="text-[10px] font-semibold truncate max-w-full">{c.name}</span>
                    <span className="font-mono-meta text-[8px]" style={{ color: mutedHex }}>{c.hex}</span>
                  </button>
                ))}
              </div>
              <div className={`rounded-sm p-3 ${showTracing ? "border border-dashed bg-white/75" : "border"}`} style={{ borderColor: "rgba(0,0,0,0.15)" }}>
                <InlineText value={pg.story || "Bốn sắc độ sương sớm nhẹ nhàng nối tiếp từ mặt hồ đến rừng thông phía xa."} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))} className="font-editorial text-xs italic leading-relaxed" />
              </div>
            </div>
            {footerStrip}
          </>
        )}

        {layout === "cafe-materials" && (
          <>
            {headerStrip(`MATERIAL & ROAST PALETTE · ${numStr}`, "TACTILE STUDY")}
            <div className="grid flex-1 grid-cols-12 gap-3">
              <div className="col-span-6 flex flex-col gap-2.5">
                <div className="rounded-sm border p-2 shadow-sm" style={{ backgroundColor: cardBg, borderColor: "rgba(0,0,0,0.08)" }}>
                  {renderPantonePhoto(0, "h-44 w-full")}
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {[sw[0], sw[3]].map((c, idx) => (
                    <div key={idx} className="rounded-sm p-2.5 cursor-pointer" onClick={(e) => copyHex(c.hex, c.name, e)} style={{ backgroundColor: c.hex, color: c.lightText ? "#FFF" : "#1C1B1A" }}>
                      <div className="font-mono-meta text-[7.5px] opacity-80">{c.code}</div>
                      <div className="mt-1 text-[10.5px] font-semibold">{c.name}</div>
                      <div className="font-mono-meta text-[8px] opacity-85">{c.hex}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="col-span-6 flex flex-col gap-2.5">
                {showMaterials && (
                  <div className="grid grid-cols-2 gap-2">
                    <div className="rounded-sm border p-2.5" style={{ backgroundColor: "#EADBC8", borderColor: "rgba(0,0,0,0.08)", color: "#2A2725" }}>
                      <div className="font-mono-meta text-[7.5px] opacity-70">SWATCH A</div>
                      <div className="mt-2 font-editorial text-xs italic">Giấy Kraft 180gsm</div>
                    </div>
                    <div className="rounded-sm border p-2.5" style={{ backgroundColor: "#DFD7CC", borderColor: "rgba(0,0,0,0.08)", color: "#2A2725" }}>
                      <div className="font-mono-meta text-[7.5px] opacity-70">SWATCH B</div>
                      <div className="mt-2 font-editorial text-xs italic">Vải lanh mộc</div>
                    </div>
                  </div>
                )}
                <div className="rounded-sm border p-2 shadow-sm" style={{ backgroundColor: cardBg, borderColor: "rgba(0,0,0,0.08)" }}>
                  {renderPantonePhoto(1, "h-36 w-full")}
                </div>
                <InlineText value={pg.story || "Hương cà phê rang đậm hòa cùng tông gỗ ấm và bề mặt giấy thủ công."} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))} className="text-[11px] leading-relaxed" />
              </div>
            </div>
            {footerStrip}
          </>
        )}

        {layout === "terracotta-arch" && (
          <>
            {headerStrip(`ARCHITECTURAL PIGMENT · ${numStr}`, "HERITAGE STUDY")}
            <div className="grid flex-1 grid-cols-12 gap-3">
              <div className="col-span-4 flex flex-col gap-2">
                {sw.slice(0, 4).map((c, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={(e) => copyHex(c.hex, c.name, e)}
                    className="flex flex-1 flex-col justify-between rounded-sm border p-2 text-left shadow-xs cursor-pointer"
                    style={{ backgroundColor: cardBg, borderColor: "rgba(0,0,0,0.08)" }}
                  >
                    <div className="h-8 w-full rounded-[2px]" style={{ backgroundColor: c.hex }} />
                    <div className="mt-1 flex items-center justify-between">
                      <span className="text-[9.5px] font-semibold truncate">{c.name}</span>
                      <span className="font-mono-meta text-[8px]" style={{ color: mutedHex }}>{c.hex}</span>
                    </div>
                  </button>
                ))}
              </div>
              <div className="col-span-8 flex flex-col gap-2.5">
                <div className="rounded-sm border p-2 shadow-sm" style={{ backgroundColor: cardBg, borderColor: "rgba(0,0,0,0.08)" }}>
                  {renderPantonePhoto(0, "h-56 w-full")}
                </div>
                <div className="flex-1 rounded-sm border p-3" style={{ backgroundColor: cardBg, borderColor: "rgba(0,0,0,0.08)" }}>
                  <div className="font-mono-meta text-[8px] uppercase tracking-wider" style={{ color: theme.accent }}>PIGMENT NOTES</div>
                  <InlineText value={pg.story || "Mái ngói nung và tường vàng nắng tạo nên bảng màu di sản đặc trưng của phố núi."} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))} className="mt-1 block text-[11px] leading-relaxed" />
                </div>
              </div>
            </div>
            {footerStrip}
          </>
        )}

        {layout === "botanical-sun" && (
          <>
            {headerStrip(`BOTANICAL SPECTRUM · ${numStr}`, "NATURAL LIGHT")}
            <div className="grid flex-1 grid-cols-12 gap-3">
              <div className="col-span-6 space-y-2">
                <div className="rounded-sm border p-2 shadow-sm" style={{ backgroundColor: cardBg, borderColor: "rgba(0,0,0,0.08)" }}>
                  {renderPantonePhoto(0, "h-44 w-full")}
                </div>
                <div className="flex h-16 overflow-hidden rounded-sm">
                  {sw.map((c, i) => (
                    <button key={i} type="button" onClick={(e) => copyHex(c.hex, c.name, e)} className="flex-1 cursor-pointer" style={{ backgroundColor: c.hex }} title={`${c.name} ${c.hex}`} />
                  ))}
                </div>
              </div>
              <div className="col-span-6 flex flex-col justify-between gap-2">
                <div className="rounded-sm border p-2 shadow-sm" style={{ backgroundColor: cardBg, borderColor: "rgba(0,0,0,0.08)" }}>
                  {renderPantonePhoto(1, "h-44 w-full")}
                </div>
                <div className="rounded-sm border p-2.5" style={{ backgroundColor: cardBg, borderColor: "rgba(0,0,0,0.08)" }}>
                  <InlineText value={pg.story || "Sắc lá non và nắng xiên buổi sớm mang lại cảm giác tươi mới cho cả trang sổ."} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))} className="text-[11px] leading-relaxed" />
                </div>
              </div>
            </div>
            {footerStrip}
          </>
        )}

        {layout === "mediterranean-cutout" && (
          <>
            {headerStrip(`COLLAGE MOODBOARD · ${numStr}`, "CERAMIC & SUN")}
            <div className="grid flex-1 grid-cols-12 gap-3">
              <div className="col-span-7 flex flex-col gap-2.5">
                <div className="rounded-sm border p-2 shadow-sm" style={{ backgroundColor: cardBg, borderColor: "rgba(0,0,0,0.08)" }}>
                  {renderPantonePhoto(0, "h-48 w-full")}
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {sw.slice(0, 3).map((c, idx) => (
                    <button key={idx} type="button" onClick={(e) => copyHex(c.hex, c.name, e)} className="rounded-sm p-2 text-left cursor-pointer" style={{ backgroundColor: c.hex, color: c.lightText ? "#FFF" : "#1C1B1A" }}>
                      <div className="text-[9.5px] font-semibold truncate">{c.name}</div>
                      <div className="font-mono-meta text-[7.5px] opacity-85">{c.hex}</div>
                    </button>
                  ))}
                </div>
              </div>
              <div className="col-span-5 flex flex-col gap-2.5">
                <div className={`rounded-sm p-3 ${showTracing ? "border border-dashed bg-white/80" : "border"}`} style={{ borderColor: "rgba(0,0,0,0.16)" }}>
                  <div className="font-mono-meta text-[8px]" style={{ color: theme.accent }}>MOOD NOTE</div>
                  <InlineText value={pg.story || "Sự kết hợp giữa sắc gốm nung ấm áp và bầu trời xanh trong vắt."} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))} className="mt-1 block font-editorial text-xs italic leading-relaxed" />
                </div>
                <div className="flex-1 rounded-sm border p-2 shadow-sm" style={{ backgroundColor: cardBg, borderColor: "rgba(0,0,0,0.08)" }}>
                  {renderPantonePhoto(1, "h-full min-h-[120px] w-full")}
                </div>
              </div>
            </div>
            {footerStrip}
          </>
        )}

        {layout === "mineral-monochrome" && (
          <>
            {headerStrip(`MONOCHROME RATIO · ${numStr}`, "MINERAL STUDY")}
            <div className="flex flex-1 flex-col justify-between gap-3">
              <div className="grid grid-cols-12 gap-3">
                <div className="col-span-7 rounded-sm border p-2 shadow-sm" style={{ backgroundColor: cardBg, borderColor: "rgba(0,0,0,0.08)" }}>
                  {renderPantonePhoto(0, "h-48 w-full")}
                </div>
                <div className="col-span-5 flex flex-col justify-between rounded-sm border p-3" style={{ backgroundColor: cardBg, borderColor: "rgba(0,0,0,0.08)" }}>
                  <div className="font-mono-meta text-[8px] uppercase tracking-wider" style={{ color: mutedHex }}>COLOR PROPORTION</div>
                  <div className="space-y-2">
                    {[
                      { c: sw[0], pct: "42%" },
                      { c: sw[1], pct: "28%" },
                      { c: sw[2], pct: "18%" },
                      { c: sw[3], pct: "12%" },
                    ].map((row, idx) => (
                      <button key={idx} type="button" onClick={(e) => copyHex(row.c.hex, row.c.name, e)} className="w-full text-left cursor-pointer">
                        <div className="flex justify-between font-mono-meta text-[8.5px]">
                          <span>{row.c.name}</span>
                          <span>{row.pct}</span>
                        </div>
                        <div className="mt-0.5 h-2.5 w-full overflow-hidden rounded-full bg-black/8">
                          <div className="h-full rounded-full" style={{ width: row.pct, backgroundColor: row.c.hex }} />
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <InlineText value={pg.story || "Phân bổ tỷ lệ sắc độ giúp giữ sự cân bằng thị giác cho toàn bộ chương ảnh."} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))} className="font-editorial text-xs italic" />
            </div>
            {footerStrip}
          </>
        )}

        {layout === "coastal-basalt" && (
          <>
            {headerStrip(`DARK CONTRAST BOARD · ${numStr}`, "BASALT & WATER")}
            <div className="grid flex-1 grid-cols-12 gap-3">
              <div className="col-span-7 rounded-sm border border-white/15 bg-[#262422] p-2">
                {renderPantonePhoto(0, "h-60 w-full")}
              </div>
              <div className="col-span-5 grid grid-cols-2 gap-2">
                {sw.slice(0, 4).map((c, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={(e) => copyHex(c.hex, c.name, e)}
                    className="flex flex-col justify-between rounded-sm bg-white p-1.5 text-left text-[#1C1B1A] cursor-pointer"
                  >
                    <div className="h-20 w-full rounded-[2px]" style={{ backgroundColor: c.hex }} />
                    <div className="mt-1.5">
                      <div className="truncate text-[9.5px] font-semibold">{c.name}</div>
                      <div className="font-mono-meta text-[8px] text-[#6F6A63]">{c.hex}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
            <InlineText value={pg.story || "Nền tối đá bazan làm nổi bật từng thẻ Pantone trắng tinh khiết."} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))} className="font-editorial text-xs italic opacity-85" />
            {footerStrip}
          </>
        )}

        {layout === "master-swatch" && (
          <>
            {headerStrip(`MASTER COLOR ARCHIVE · ${numStr}`, "COMPLETE EDITION")}
            <div className="grid flex-1 grid-cols-4 gap-2">
              {[...sw, ...PANTONE_THEMES[1].swatches.slice(0, 3)].map((c, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={(e) => copyHex(c.hex, c.name, e)}
                  className="flex flex-col justify-between rounded-sm border p-1.5 text-left shadow-xs transition hover:-translate-y-0.5 cursor-pointer"
                  style={{ backgroundColor: cardBg, borderColor: "rgba(0,0,0,0.08)" }}
                >
                  <div className="h-14 w-full rounded-[2px]" style={{ backgroundColor: c.hex }} />
                  <div className="mt-1.5">
                    <div className="font-mono-meta text-[7px] opacity-65">PANTONE {c.code}</div>
                    <div className="truncate text-[9.5px] font-semibold">{c.name}</div>
                    <div className="font-mono-meta text-[8px]" style={{ color: mutedHex }}>{c.hex}</div>
                  </div>
                </button>
              ))}
            </div>
            <div className="flex items-center justify-between rounded-sm border p-2.5" style={{ backgroundColor: cardBg, borderColor: "rgba(0,0,0,0.08)" }}>
              <InlineText value={pg.story || "Tổng hợp trọn bộ sắc độ đã lưu giữ trong suốt hành trình."} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))} className="font-editorial text-xs italic" />
              <span className="shrink-0 font-mono-meta text-[8.5px]" style={{ color: theme.accent }}>8 SWATCHES</span>
            </div>
            {footerStrip}
          </>
        )}
      </div>
    );
  };

  const renderHobonichiPageInner = (
    pg: WrapbookPage,
    pageIndex: number,
    isSpreadHalf: boolean
  ) => {
    const layout = getHobonichiLayout(pg, pageIndex);
    const paperId = pg.extras?.hoboPaper || "cream";
    const paperMeta = HOBONICHI_PAPERS.find((p) => p.id === paperId) || HOBONICHI_PAPERS[0];
    const showGrid = pg.extras?.hoboShowGrid !== "false";
    const showWashi = pg.extras?.hoboShowWashi !== "false";
    const showDoodles = pg.extras?.hoboShowDoodles !== "false";
    const showStickers = pg.extras?.hoboShowStickers !== "false";
    const padCls = isSpreadHalf ? "p-5 sm:p-6" : "p-6 sm:p-8";
    const numStr = String(pageIndex + 1).padStart(2, "0");

    const dayNum = pg.extras?.hoboDay || String(15 + pageIndex);
    const monthTxt = pg.extras?.hoboMonth || "THG 02";
    const weatherTxt = pg.extras?.hoboWeather || "16°C · Sương mù";
    const costTxt = pg.extras?.hoboCost || "185.000đ";

    const gridStyle: React.CSSProperties = showGrid
      ? {
          backgroundColor: paperMeta.bg,
          backgroundImage:
            "linear-gradient(to right, rgba(132,148,160,0.28) 1px, transparent 1px), linear-gradient(to bottom, rgba(132,148,160,0.28) 1px, transparent 1px), linear-gradient(to right, rgba(132,148,160,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(132,148,160,0.14) 1px, transparent 1px)",
          backgroundSize: "90px 90px, 90px 90px, 18px 18px, 18px 18px",
        }
      : { backgroundColor: paperMeta.bg };

    const renderHoboPhoto = (
      slotIdx: number,
      hCls = "h-28",
      tilt = 0,
      washiBg = "rgba(132,148,119,0.62)",
      captionKey?: string,
      defaultCap?: string
    ) => {
      const pid = pg.photoIds?.[slotIdx];
      const photo = pid ? photoMap.get(pid) : undefined;
      return (
        <div
          className="relative rounded-[2px] border border-black/10 bg-white p-1.5 shadow-md"
          style={{ transform: `rotate(${tilt}deg)` }}
        >
          {showWashi && (
            <span
              className="pointer-events-none absolute -top-2 left-1/2 h-3 w-11 -translate-x-1/2 -rotate-2 rounded-[1px] opacity-80 shadow-xs"
              style={{ backgroundColor: washiBg }}
            />
          )}
          <div
            onClick={(e) => {
              e.stopPropagation();
              if (!canEdit) return;
              onSelectPage(pg.id);
              setPhotoTarget({ pageIndex, slotIndex: slotIdx });
              setOpenPopover("photo");
            }}
            className={`group relative overflow-hidden rounded-[2px] bg-[#E8E3D9] ${hCls} w-full ${canEdit ? "cursor-pointer" : ""}`}
          >
            {photo ? (
              <img
                src={photo.imageUrl}
                alt={photo.caption || `Ảnh nhật ký ${slotIdx + 1}`}
                crossOrigin="anonymous"
                className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center gap-0.5 text-[#7A756E]">
                <ImagePlus className="h-3.5 w-3.5 opacity-75" />
                <span className="font-mono-meta text-[8px] uppercase">Chọn ảnh</span>
              </div>
            )}
          </div>
          {captionKey && (
            <InlineText
              value={pg.extras?.[captionKey] || defaultCap || ""}
              canEdit={canEdit}
              onCommit={(v) => updatePageExtra(pageIndex, captionKey, v)}
              className="mt-1 block truncate font-mono-meta text-[8.5px] text-[#6F6A63]"
            />
          )}
        </div>
      );
    };

    const headerStrip = (accentHex: string) => (
      <div className="flex items-start justify-between gap-3 border-b border-black/15 pb-2.5">
        <div className="flex min-w-0 items-center gap-2.5">
          <div
            className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-md border px-1.5"
            style={{ borderColor: `${accentHex}66`, backgroundColor: `${accentHex}14`, color: accentHex }}
          >
            <InlineText
              value={dayNum}
              canEdit={canEdit}
              onCommit={(v) => updatePageExtra(pageIndex, "hoboDay", v)}
              className="font-editorial text-lg font-bold leading-none"
            />
            <InlineText
              value={monthTxt}
              canEdit={canEdit}
              onCommit={(v) => updatePageExtra(pageIndex, "hoboMonth", v)}
              className="font-mono-meta text-[8px] uppercase"
            />
          </div>
          <div className="min-w-0">
            <div className="font-mono-meta text-[8.5px] uppercase tracking-[0.14em]" style={{ color: accentHex }}>
              HOBONICHI TECHO · {pg.location ? pg.location.toUpperCase() : "ĐÀ LẠT"}
            </div>
            <InlineText
              value={pg.title || "Nhật ký một ngày trên phố núi"}
              canEdit={canEdit}
              onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))}
              className="block truncate font-editorial text-base font-semibold italic leading-snug text-[#2A2725]"
            />
          </div>
        </div>
        <div className="flex shrink-0 flex-col items-end gap-0.5">
          <InlineText
            value={weatherTxt}
            canEdit={canEdit}
            onCommit={(v) => updatePageExtra(pageIndex, "hoboWeather", v)}
            className="rounded-full border border-black/10 bg-[#FFF6D6] px-2 py-0.5 font-mono-meta text-[8.5px] text-[#343B42]"
          />
          <span className="font-mono-meta text-[8px] text-[#726C66]">TRANG {numStr}</span>
        </div>
      </div>
    );

    const footerStrip = (
      <div className="mt-1 flex items-center justify-between gap-2 border-t border-dashed border-black/20 pt-2">
        <InlineText
          value={pg.extras?.hoboFooter || "Điều nhớ nhất hôm nay: mùi thông non sau cơn mưa nhẹ."}
          canEdit={canEdit}
          onCommit={(v) => updatePageExtra(pageIndex, "hoboFooter", v)}
          className="font-hand text-sm text-[#343B42]"
        />
        <span className="shrink-0 rounded bg-[#FFF6D6]/90 px-2 py-0.5 font-mono-meta text-[8.5px] text-[#8E5B4C]">
          CHI: <InlineText value={costTxt} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "hoboCost", v)} />
        </span>
      </div>
    );

    const doodleSun = showDoodles ? (
      <svg className="h-6 w-6 shrink-0 text-[#D6AD58]" viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
        <circle cx="18" cy="18" r="6" />
        <path d="M18 5v4M18 27v4M5 18h4M27 18h4M8.8 8.8l2.8 2.8M24.4 24.4l2.8 2.8M27.2 8.8l-2.8 2.8M11.6 24.4l-2.8 2.8" />
      </svg>
    ) : null;

    const doodleCup = showDoodles ? (
      <svg className="h-6 w-6 shrink-0 text-[#C77B72]" viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
        <path d="M8 15h15v9a6 6 0 0 1-6 6h-3a6 6 0 0 1-6-6v-9Z" />
        <path d="M23 17h3a3 3 0 0 1 0 6h-3" />
        <path d="M12 11c0-2 2-2 2-4M17 11c0-2 2-2 2-4" />
      </svg>
    ) : null;

    const doodleMtn = showDoodles ? (
      <svg className="h-6 w-11 shrink-0 text-[#849477]" viewBox="0 0 56 32" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 27 18 9l10 12 8-9 16 15H4Z" />
      </svg>
    ) : null;

    const doodleWave = showDoodles ? (
      <svg className="h-5 w-11 shrink-0 text-[#526F91]" viewBox="0 0 56 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
        <path d="M3 10c4-4 8-4 12 0s8 4 12 0 8-4 12 0 8 4 12 0" />
        <path d="M7 18c4-3 8-3 12 0s8 3 12 0 8-3 12 0" />
      </svg>
    ) : null;

    const accentForLayout =
      layout === "sunrise-grid" || layout === "train-ephemera"
        ? "#849477"
        : layout === "afternoon-doodle"
        ? "#D6AD58"
        : layout === "lantern-evening"
        ? "#A18BA8"
        : layout === "checklist-packing" || layout === "mountain-pass" || layout === "coastal-journal"
        ? "#526F91"
        : "#C77B72";

    return (
      <div className={`relative flex h-full w-full flex-col justify-between gap-3 text-[#343B42] ${padCls}`} style={gridStyle}>
        {headerStrip(accentForLayout)}

        {layout === "morning-timeline" && (
          <div className="my-auto flex flex-col gap-3.5 border-l-2 border-[#C77B72]/35 pl-4 ml-1.5">
            <div className="relative grid grid-cols-12 items-start gap-3">
              <span className="absolute -left-[22px] top-1.5 h-2.5 w-2.5 rounded-full bg-[#C77B72]" />
              <div className="col-span-7 space-y-1">
                <InlineText value={pg.extras?.hoboT1 || "06:15 · Hồ Xuân Hương"} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "hoboT1", v)} className="block font-mono-meta text-[9.5px] font-bold text-[#C77B72]" />
                <InlineText value={pg.story || "Dậy từ 5 rưỡi ra bờ hồ đón sương. Lạnh buốt tay nhưng mặt nước phẳng như gương."} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))} className="block bg-[#FFF0AD]/70 px-1 font-hand text-[15px] leading-snug" />
              </div>
              <div className="col-span-5">{renderHoboPhoto(0, "h-24", 1.8, "rgba(132,148,119,0.62)", "hoboCap0", "06:15 · SƯƠNG SỚM")}</div>
            </div>
            <div className="relative grid grid-cols-12 items-start gap-3">
              <span className="absolute -left-[22px] top-1.5 h-2.5 w-2.5 rounded-full bg-[#849477]" />
              <div className="col-span-5">{renderHoboPhoto(1, "h-24", -1.6, "rgba(199,123,114,0.58)", "hoboCap1", "08:45 · BẠC XỈU")}</div>
              <div className="col-span-7 space-y-1">
                <div className="flex items-center justify-between">
                  <InlineText value={pg.extras?.hoboT2 || "08:45 · Cà phê cửa sổ gỗ"} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "hoboT2", v)} className="font-mono-meta text-[9.5px] font-bold text-[#849477]" />
                  {doodleCup}
                </div>
                <InlineText value={pg.extras?.hoboN2 || "Gọi ly bạc xỉu nóng, ngồi đọc vài trang sách rồi dán cuống vé vào góc sổ."} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "hoboN2", v)} className="block font-hand text-[15px] leading-snug text-[#526F91]" />
                {showStickers && <span className="inline-block rounded-full border border-[#D6AD58]/50 bg-[#FFF6D6] px-2 py-0.5 font-mono-meta text-[8px] text-[#7A5E24]">★ Rất thư giãn</span>}
              </div>
            </div>
            <div className="relative grid grid-cols-12 items-start gap-3">
              <span className="absolute -left-[22px] top-1.5 h-2.5 w-2.5 rounded-full bg-[#526F91]" />
              <div className="col-span-7 space-y-1">
                <InlineText value={pg.extras?.hoboT3 || "14:15 · Ga Đà Lạt"} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "hoboT3", v)} className="block font-mono-meta text-[9.5px] font-bold text-[#526F91]" />
                <InlineText value={pg.extras?.hoboN3 || "Nắng chiều xuyên qua mái vòm vàng cổ kính, chụp vội mấy tấm ảnh nhỏ."} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "hoboN3", v)} className="block font-hand text-[15px] leading-snug" />
              </div>
              <div className="col-span-5">{renderHoboPhoto(2, "h-24", 1.4, "rgba(214,173,88,0.62)", "hoboCap2", "14:15 · GA CỔ")}</div>
            </div>
          </div>
        )}

        {layout === "sunrise-grid" && (
          <div className="my-auto grid grid-cols-12 items-start gap-4">
            <div className="col-span-6 space-y-3.5 border-l-2 border-[#849477]/40 pl-3.5 ml-1">
              <div>
                <InlineText value={pg.extras?.hoboT1 || "05:30 · Khởi hành"} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "hoboT1", v)} className="block font-mono-meta text-[9px] font-bold text-[#849477]" />
                <InlineText value={pg.story || "Trời còn tối om và sương dày, mặc hai lớp áo len chạy xe lên đèo."} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))} className="block font-hand text-[14.5px] leading-snug" />
              </div>
              <div>
                <div className="flex items-center justify-between">
                  <InlineText value={pg.extras?.hoboT2 || "06:10 · Bình minh"} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "hoboT2", v)} className="font-mono-meta text-[9px] font-bold text-[#B58932]" />
                  {doodleSun}
                </div>
                <InlineText value={pg.extras?.hoboN2 || "Mặt trời nhô lên khỏi biển mây trắng xóa dưới thung lũng."} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "hoboN2", v)} className="block bg-[#DCEBD4]/75 px-1 font-hand text-[14.5px] leading-snug" />
              </div>
              <div>
                <InlineText value={pg.extras?.hoboT3 || "08:00 · Trà nóng"} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "hoboT3", v)} className="block font-mono-meta text-[9px] font-bold text-[#526F91]" />
                <InlineText value={pg.extras?.hoboN3 || "Ghé chòi gỗ uống ấm trà ô long mới hái, hai tay ấm hẳn lên."} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "hoboN3", v)} className="block font-hand text-[14.5px] leading-snug text-[#526F91]" />
              </div>
              {showStickers && (
                <div className="inline-block -rotate-6 rounded-full border border-dashed border-[#C77B72] px-2.5 py-0.5 font-mono-meta text-[8px] text-[#B45A4F]">
                  CẦU ĐẤT · 16.02.2026
                </div>
              )}
            </div>
            <div className="col-span-6 space-y-2.5">
              {renderHoboPhoto(0, "h-32", 1.2, "rgba(132,148,119,0.65)", "hoboCap0", "06:10 · ĐỒI CHÈ 1650M")}
              <div className="grid grid-cols-2 gap-2">
                {renderHoboPhoto(1, "h-20", -2, "rgba(214,173,88,0.58)", "hoboCap1", "TRÀ NÓNG")}
                {renderHoboPhoto(2, "h-20", 1.8, "rgba(161,139,168,0.58)", "hoboCap2", "ĐƯỜNG VỀ")}
              </div>
            </div>
          </div>
        )}

        {layout === "afternoon-doodle" && (
          <div className="my-auto grid grid-cols-12 items-start gap-3.5">
            <div className="col-span-7 space-y-3">
              <div className="grid grid-cols-2 gap-2.5">
                {renderHoboPhoto(0, "h-28", -1.8, "rgba(214,173,88,0.65)", "hoboCap0", "16:30 · DỐC THÔNG")}
                {renderHoboPhoto(1, "h-28", 1.8, "rgba(199,123,114,0.58)", "hoboCap1", "17:45 · HOÀNG HÔN")}
              </div>
              <div className="space-y-1 rounded border border-dashed border-black/20 bg-white/75 p-2.5">
                <div className="flex items-center justify-between">
                  <span className="font-mono-meta text-[8.5px] font-bold text-[#C77B72]">NHẬT KÝ BUỔI CHIỀU</span>
                  {doodleSun}
                </div>
                <InlineText value={pg.story || "Chạy xe chậm không mở bản đồ, cứ đi theo ánh nắng cuối ngày."} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))} className="block bg-[#FFF0AD]/70 px-1 font-hand text-[15px] leading-relaxed" />
              </div>
            </div>
            <div className="col-span-5 space-y-2.5 border-l-2 border-[#D6AD58]/45 pl-3">
              <div><InlineText value={pg.extras?.hoboT1 || "15:30 · Lên đèo"} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "hoboT1", v)} className="block font-mono-meta text-[9px] font-bold text-[#C77B72]" /><InlineText value={pg.extras?.hoboN1 || "Dừng xe bên khúc cua hoa dã quỳ."} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "hoboN1", v)} className="font-hand text-sm" /></div>
              <div><InlineText value={pg.extras?.hoboT2 || "17:30 · Cacao nóng"} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "hoboT2", v)} className="block font-mono-meta text-[9px] font-bold text-[#849477]" /><InlineText value={pg.extras?.hoboN2 || "Ngắm thung lũng lên đèn."} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "hoboN2", v)} className="font-hand text-sm" /></div>
              <div className="-rotate-1 rounded border border-dashed border-[#C77B72]/70 bg-[#FFF8E3] p-2 font-mono-meta text-[8.5px]">
                <div className="font-bold text-[#B45A4F]">VÉ GỬI XE #108</div>
                <div className="text-[#524C46]">ĐÈO TÀ NUNG · 10.000đ</div>
              </div>
            </div>
          </div>
        )}

        {layout === "cafe-photobooth" && (
          <div className="my-auto space-y-3.5">
            <div className="relative -rotate-1 rounded-[2px] border border-black/10 bg-white p-2 shadow-md">
              {showWashi && <span className="pointer-events-none absolute -top-2 left-1/2 h-3 w-16 -translate-x-1/2 rounded-[1px] bg-[#C77B72]/60" />}
              <div className="grid grid-cols-3 gap-1.5">
                {[0, 1, 2].map((si) => {
                  const pid = pg.photoIds?.[si];
                  const photo = pid ? photoMap.get(pid) : undefined;
                  return (
                    <div key={si} onClick={(e) => { e.stopPropagation(); if (!canEdit) return; onSelectPage(pg.id); setPhotoTarget({ pageIndex, slotIndex: si }); setOpenPopover("photo"); }} className={`h-26 overflow-hidden rounded-[2px] bg-[#E8E3D9] ${canEdit ? "cursor-pointer" : ""}`}>
                      {photo ? <img src={photo.imageUrl} alt="Strip" crossOrigin="anonymous" className="h-full w-full object-cover" /> : <div className="flex h-full items-center justify-center font-mono-meta text-[8px] text-[#7A756E]">Ảnh {si + 1}</div>}
                    </div>
                  );
                })}
              </div>
              <div className="mt-1 flex justify-between font-mono-meta text-[8px] text-[#726C66]">
                <span>PHOTOBOOTH STRIP · 09:00 AM</span>
                <span>SUNDAY COFFEE · BÀN #06</span>
              </div>
            </div>
            <div className="grid grid-cols-12 items-start gap-3">
              <div className="col-span-7 space-y-1.5">
                <div className="flex items-center justify-between"><span className="font-mono-meta text-[8.5px] font-bold text-[#526F91]">GHI CHÚ BÚT MỰC XANH</span>{doodleCup}</div>
                <InlineText value={pg.story || "Ngoài trời lất phất mưa nên cả nhóm ngồi gọi thêm croissant bơ nóng giòn và viết bưu thiếp."} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))} className="block font-hand text-[15px] leading-relaxed text-[#526F91]" />
                {showStickers && <div className="flex gap-1.5"><span className="rounded-full bg-[#FFF6D6] px-2 py-0.5 font-mono-meta text-[8px]">★ Latte 9/10</span><span className="rounded-full bg-[#E6EFE2] px-2 py-0.5 font-mono-meta text-[8px]">Nhạc Acoustic</span></div>}
              </div>
              <div className="col-span-5 rotate-1 rounded border border-dashed border-[#C77B72]/70 bg-[#FFF8E3] p-2.5 font-mono-meta text-[8.5px] space-y-1">
                <div className="font-bold text-[#B45A4F]">CUỐNG BILL DÁN SỔ</div>
                <div className="flex justify-between"><span>Iced Latte</span><span>65k</span></div>
                <div className="flex justify-between"><span>Croissant</span><span>45k</span></div>
                <div className="flex justify-between border-t border-dashed border-black/25 pt-1 font-bold"><span>TOTAL</span><span>110.000đ</span></div>
              </div>
            </div>
          </div>
        )}

        {layout === "train-ephemera" && (
          <div className="my-auto grid grid-cols-12 items-start gap-3.5">
            <div className="col-span-5 space-y-2.5">
              <div className="-rotate-1 rounded border border-dashed border-[#C77B72] bg-[#FFF8E3] p-2.5 font-mono-meta text-[8.5px] space-y-0.5">
                <div className="font-bold text-[#B45A4F]">VÉ TÀU HỎA · DL → TM</div>
                <div>CHUYẾN DL3 · GHẾ 14A</div>
                <div className="text-[#726C66]">GIÁ VÉ: 135.000đ</div>
              </div>
              {renderHoboPhoto(0, "h-28", 1.4, "rgba(132,148,119,0.62)", "hoboCap0", "SÂN GA 1938")}
              {showStickers && <div className="inline-block -rotate-6 rounded-full border border-dashed border-[#C77B72] px-2.5 py-0.5 font-mono-meta text-[8px] text-[#B45A4F]">GA ĐÀ LẠT · STAMP</div>}
            </div>
            <div className="col-span-7 space-y-2.5 border-l-2 border-[#849477]/40 pl-3.5">
              <div><InlineText value={pg.extras?.hoboT1 || "14:00 · Mua vé"} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "hoboT1", v)} className="block font-mono-meta text-[9px] font-bold text-[#849477]" /><InlineText value={pg.story || "Xin đóng dấu kỷ niệm nhà ga lên góc trang sổ tay."} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))} className="font-hand text-[14.5px]" /></div>
              <div><InlineText value={pg.extras?.hoboT2 || "14:15 · Tàu lăn bánh"} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "hoboT2", v)} className="block font-mono-meta text-[9px] font-bold text-[#C77B72]" /><InlineText value={pg.extras?.hoboN2 || "Tiếng còi tàu vang lên, hai bên đường toàn vườn hoa."} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "hoboN2", v)} className="bg-[#F4CEC8]/70 px-1 font-hand text-[14.5px]" /></div>
              <div className="grid grid-cols-2 gap-2 pt-1">
                {renderHoboPhoto(1, "h-20", -1.4, "rgba(214,173,88,0.60)", "hoboCap1", "CẢNH CỬA SỔ")}
                {renderHoboPhoto(2, "h-20", 1.5, "rgba(199,123,114,0.55)", "hoboCap2", "BÁNH CHIỀU")}
              </div>
            </div>
          </div>
        )}

        {layout === "checklist-packing" && (
          <div className="my-auto space-y-3.5">
            <div className="grid grid-cols-4 gap-2">
              {renderHoboPhoto(0, "h-22", -1.5, "rgba(132,148,119,0.60)", "hoboCap0", "07:00 HỒ")}
              {renderHoboPhoto(1, "h-22", 1.4, "rgba(214,173,88,0.60)", "hoboCap1", "08:15 LATTE")}
              {renderHoboPhoto(2, "h-22", -1.1, "rgba(199,123,114,0.55)", "hoboCap2", "QUÁN QUEN")}
              {renderHoboPhoto(3, "h-22", 1.6, "rgba(82,111,145,0.55)", "hoboCap3", "10:30 GA")}
            </div>
            <div className="grid grid-cols-12 items-start gap-3">
              <div className="col-span-7 space-y-1.5 rounded border border-black/10 bg-[#FFF6D6]/85 p-3">
                <div className="font-mono-meta text-[8.5px] font-bold text-[#B45A4F]">CHECKLIST TRƯỚC KHI ĐI</div>
                {[
                  { k: "hoboChk1", label: "Gói 2 hộp trà ô long làm quà", def: "true" },
                  { k: "hoboChk2", label: "Đóng dấu bưu điện lên bưu thiếp", def: "true" },
                  { k: "hoboChk3", label: "Cất kỹ cuộn phim 35mm chống ẩm", def: "true" },
                  { k: "hoboChk4", label: "Uống thêm ly cold brew trước giờ ra xe", def: "false" },
                ].map((c) => {
                  const done = c.def === "true" ? pg.extras?.[c.k] !== "false" : pg.extras?.[c.k] === "true";
                  return (
                    <button
                      key={c.k}
                      type="button"
                      onClick={(e) => { e.stopPropagation(); if (canEdit) updatePageExtra(pageIndex, c.k, done ? "false" : "true"); }}
                      className={`flex w-full items-center gap-2 text-left font-hand text-sm cursor-pointer ${done ? "line-through opacity-60" : ""}`}
                    >
                      <span className={`inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded border border-[#C77B72] text-[9px] ${done ? "bg-[#C77B72] text-white" : "bg-white"}`}>{done ? "✓" : ""}</span>
                      <span>{c.label}</span>
                    </button>
                  );
                })}
              </div>
              <div className="col-span-5 space-y-2 border-l-2 border-[#526F91]/40 pl-3">
                <div className="font-mono-meta text-[8.5px] font-bold text-[#526F91]">LỜI NHẮN CUỐI NGÀY</div>
                <InlineText value={pg.story || "Tạm biệt thành phố sương mù, hẹn gặp lại vào mùa dã quỳ năm sau."} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))} className="block font-hand text-[14.5px] leading-relaxed" />
              </div>
            </div>
          </div>
        )}

        {layout === "lantern-evening" && (
          <div className="my-auto grid grid-cols-12 items-start gap-3.5">
            <div className="col-span-6 space-y-3 border-l-2 border-[#A18BA8]/45 pl-3.5 ml-1">
              <div><InlineText value={pg.extras?.hoboT1 || "15:00 · Dạo hẻm nhỏ"} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "hoboT1", v)} className="block font-mono-meta text-[9px] font-bold text-[#A18BA8]" /><InlineText value={pg.story || "Ghé tiệm sách cũ trong con hẻm tường vàng nắng."} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))} className="font-hand text-[14.5px]" /></div>
              <div><InlineText value={pg.extras?.hoboT2 || "17:30 · Trà thảo mộc"} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "hoboT2", v)} className="block font-mono-meta text-[9px] font-bold text-[#849477]" /><InlineText value={pg.extras?.hoboN2 || "Ly trà mát lạnh kèm cánh sen hồng thơm dịu."} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "hoboN2", v)} className="bg-[#F4CEC8]/70 px-1 font-hand text-[14.5px]" /></div>
              <div className="rounded border border-dashed border-[#A18BA8] bg-[#FFF8E3] p-2 font-mono-meta text-[8px]">
                <div className="font-bold text-[#7D4E6D]">NHÃN TRÀ THẢO MỘC</div>
                <div>Sả · Chanh · Cánh sen · 18.000đ</div>
              </div>
            </div>
            <div className="col-span-6 space-y-2.5">
              {renderHoboPhoto(0, "h-32", 1.3, "rgba(161,139,168,0.62)", "hoboCap0", "19:30 · PHỐ LÊN ĐÈN")}
              <div className="grid grid-cols-2 gap-2">
                {renderHoboPhoto(1, "h-20", -1.5, "rgba(214,173,88,0.58)", "hoboCap1", "GÁC MÁI")}
                {renderHoboPhoto(2, "h-20", 1.5, "rgba(199,123,114,0.58)", "hoboCap2", "BÁNH NGỌT")}
              </div>
            </div>
          </div>
        )}

        {layout === "mountain-pass" && (
          <div className="my-auto space-y-3.5">
            {renderHoboPhoto(0, "h-40", -0.7, "rgba(214,173,88,0.68)", "hoboCap0", "17:45 · PANORAMA ĐỈNH ĐÈO · 1650M")}
            <div className="grid grid-cols-12 items-center gap-3.5">
              <div className="col-span-7 space-y-1 border-l-2 border-[#526F91]/40 pl-3">
                <div className="flex items-center justify-between"><span className="font-mono-meta text-[8.5px] font-bold text-[#526F91]">GHI CHÚ ĐỊA HÌNH</span>{doodleMtn}</div>
                <InlineText value={pg.story || "Con đèo uốn lượn giữa những triền núi xanh thẫm, đứng lặng nghe gió thổi qua tai."} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))} className="block font-hand text-[15px] leading-relaxed" />
              </div>
              <div className="col-span-5 rotate-1 rounded border border-dashed border-[#C77B72]/70 bg-[#FFF8E3] p-2.5 text-center">
                <div className="font-mono-meta text-[8px] font-bold text-[#B45A4F]">TEM CHỨNG NHẬN</div>
                <div className="mt-0.5 font-editorial text-xs italic">Đỉnh đèo cao · 1650m</div>
              </div>
            </div>
          </div>
        )}

        {layout === "coastal-journal" && (
          <div className="my-auto grid grid-cols-12 items-start gap-3.5">
            <div className="col-span-6 space-y-2.5">
              {renderHoboPhoto(0, "h-32", -1.4, "rgba(82,111,145,0.60)", "hoboCap0", "15:10 · GHỀNH ĐÁ")}
              <div className="grid grid-cols-2 gap-2">
                {renderHoboPhoto(1, "h-20", 1.5, "rgba(214,173,88,0.58)", "hoboCap1", "COLD BREW")}
                {renderHoboPhoto(2, "h-20", -1.5, "rgba(132,148,119,0.58)", "hoboCap2", "BÁNH BIỂN")}
              </div>
            </div>
            <div className="col-span-6 space-y-2.5 border-l-2 border-[#526F91]/35 pl-3.5">
              <div className="flex items-center justify-between"><span className="font-mono-meta text-[8.5px] font-bold text-[#526F91]">LỊCH TRÌNH BIỂN</span>{doodleWave}</div>
              <div><InlineText value={pg.extras?.hoboT1 || "10:00 · Cold Brew Lab"} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "hoboT1", v)} className="block font-mono-meta text-[9px] font-bold text-[#526F91]" /><InlineText value={pg.story || "Thử cà phê ủ lạnh 18 giờ vị cam sành cực kỳ mát."} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))} className="font-hand text-[14.5px]" /></div>
              <div><InlineText value={pg.extras?.hoboT2 || "15:10 · Ghềnh đá"} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "hoboT2", v)} className="block font-mono-meta text-[9px] font-bold text-[#C77B72]" /><InlineText value={pg.extras?.hoboN2 || "Sóng vỗ trắng xóa vào những khối đá bazan."} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "hoboN2", v)} className="bg-[#FFF0AD]/70 px-1 font-hand text-[14.5px]" /></div>
            </div>
          </div>
        )}

        {layout === "trip-review" && (
          <div className="my-auto space-y-3.5">
            <div className="grid grid-cols-2 gap-2.5">
              <div className="space-y-1 rounded border border-black/10 bg-[#FFF6D6]/85 p-2.5">
                <div className="font-mono-meta text-[8px] font-bold text-[#B45A4F]">★ KHOẢNH KHẮC ĐẸP NHẤT</div>
                <InlineText value={pg.extras?.hoboBest1 || "Đón bình minh 06:10 trên đồi chè Cầu Đất giữa biển mây."} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "hoboBest1", v)} className="block font-hand text-sm leading-snug" />
              </div>
              <div className="space-y-1 rounded border border-black/10 bg-[#EBF2E7]/85 p-2.5">
                <div className="font-mono-meta text-[8px] font-bold text-[#5B7553]">★ MÓN NGON NHỚ MÃI</div>
                <InlineText value={pg.extras?.hoboBest2 || "Bạc xỉu nóng quán cửa sổ gỗ & Croissant bơ Pháp giòn rụm."} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "hoboBest2", v)} className="block font-hand text-sm leading-snug" />
              </div>
            </div>
            <div className="grid grid-cols-6 gap-1.5">
              {[0, 1, 2, 3, 4, 5].map((si) => {
                const pid = pg.photoIds?.[si % Math.max(1, pg.photoIds?.length || 1)];
                const photo = pid ? photoMap.get(pid) : undefined;
                return (
                  <div key={si} onClick={(e) => { e.stopPropagation(); if (!canEdit) return; onSelectPage(pg.id); setPhotoTarget({ pageIndex, slotIndex: si }); setOpenPopover("photo"); }} className={`h-14 overflow-hidden rounded-[2px] border-2 border-white bg-[#E8E3D9] shadow-xs ${canEdit ? "cursor-pointer" : ""}`}>
                    {photo ? <img src={photo.imageUrl} alt="Thumb" crossOrigin="anonymous" className="h-full w-full object-cover" /> : null}
                  </div>
                );
              })}
            </div>
            <div className="rounded border border-dashed border-black/20 bg-white/75 p-2.5">
              <InlineText value={pg.story || "Mỗi trang sổ đầy chữ viết tay, cuống vé và ảnh nhỏ là một mảnh ký ức không thể thay thế."} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))} className="block font-hand text-[15px] leading-relaxed" />
            </div>
          </div>
        )}

        {footerStrip}
      </div>
    );
  };

  const renderWidescreenPageInner = (
    pg: WrapbookPage,
    pageIndex: number,
    isSpreadHalf: boolean
  ) => {
    const layout = getWidescreenLayout(pg, pageIndex);
    const gradeId = pg.extras?.wideGrade || "deep";
    const grade = WIDESCREEN_GRADES.find((g) => g.id === gradeId) || WIDESCREEN_GRADES[0];
    const showReticle = pg.extras?.wideShowReticle !== "false";
    const showBrackets = pg.extras?.wideShowBrackets !== "false";
    const showLetterbox = pg.extras?.wideShowLetterbox === "true";
    const showGrain = pg.extras?.wideShowGrain !== "false";
    const padCls = isSpreadHalf ? "p-5 sm:p-6" : "p-6 sm:p-8";
    const numStr = String(pageIndex + 1).padStart(2, "0");

    const bgPid = pg.photoIds?.[0];
    const bgPhoto = bgPid ? photoMap.get(bgPid) : undefined;

    const glassStyle: React.CSSProperties = {
      backgroundColor: grade.glassBg,
      backdropFilter: "blur(18px)",
      WebkitBackdropFilter: "blur(18px)",
      border: "1px solid rgba(255,255,255,0.20)",
    };

    const gpsTxt = pg.extras?.wideGps || "11.8812° N · 108.5624° E";
    const elevTxt = pg.extras?.wideElev || "1,650 M";
    const weatherTxt = pg.extras?.wideWeather || "16°C · GOLDEN HOUR";
    const timeTxt = pg.extras?.wideTime || "06:10 AM";
    const tagTxt = pg.extras?.wideTag || "CINEMATIC PANORAMA · 2.39:1";
    const targetTxt = pg.extras?.wideTarget || "TARGET · 1,650M";

    const openSlot = (slotIdx: number, e: React.MouseEvent) => {
      e.stopPropagation();
      if (!canEdit) return;
      onSelectPage(pg.id);
      setPhotoTarget({ pageIndex, slotIndex: slotIdx });
      setOpenPopover("photo");
    };

    return (
      <div
        className="relative flex h-full w-full flex-col justify-between overflow-hidden text-[#F4F2EC]"
        style={{ backgroundColor: grade.bg }}
      >
        {/* Full-bleed background photo */}
        <div
          onClick={(e) => openSlot(0, e)}
          className={`absolute inset-0 h-full w-full ${canEdit ? "cursor-pointer" : ""}`}
        >
          {bgPhoto ? (
            <img
              src={bgPhoto.imageUrl}
              alt={bgPhoto.caption || "Cinematic Panorama"}
              crossOrigin="anonymous"
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-1 text-white/50">
              <ImagePlus className="h-5 w-5" />
              <span className="font-mono-meta text-[9px] uppercase">Chọn ảnh toàn cảnh Panorama</span>
            </div>
          )}
        </div>

        {/* Vignette & optional grain */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              layout === "end-credits"
                ? "rgba(13, 19, 26, 0.78)"
                : `linear-gradient(180deg, ${grade.topVignette} 0%, rgba(0,0,0,0.08) 38%, rgba(0,0,0,0.18) 60%, ${grade.botVignette} 100%)`,
          }}
        />
        {showGrain && (
          <div
            className="pointer-events-none absolute inset-0 opacity-10"
            style={{
              backgroundImage: "radial-gradient(rgba(255,255,255,0.65) 0.5px, transparent 0.5px)",
              backgroundSize: "3px 3px",
            }}
          />
        )}

        {/* Optional 2.39:1 Letterbox bars */}
        {showLetterbox && (
          <>
            <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-4 bg-black/90" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-4 bg-black/90" />
          </>
        )}

        {/* Corner Viewfinder Brackets */}
        {showBrackets && (
          <div className="pointer-events-none absolute inset-3.5 z-10">
            <span className="absolute left-0 top-0 h-3.5 w-3.5 border-l border-t border-white/35" />
            <span className="absolute right-0 top-0 h-3.5 w-3.5 border-r border-t border-white/35" />
            <span className="absolute bottom-0 left-0 h-3.5 w-3.5 border-b border-l border-white/35" />
            <span className="absolute bottom-0 right-0 h-3.5 w-3.5 border-b border-r border-white/35" />
          </div>
        )}

        {/* Center HUD Reticle variants */}
        {showReticle && layout !== "end-credits" && (
          <>
            {(layout === "horizon-cinema" || layout === "golden-target" || layout === "summit-wind") && (
              <div className="pointer-events-none absolute left-1/2 top-[43%] z-10 flex -translate-x-1/2 -translate-y-1/2 items-center gap-2">
                <div className="relative flex h-9 w-9 items-center justify-center rounded-full border border-white/55">
                  <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: grade.accent }} />
                  <span className="absolute -top-2 left-1/2 h-2 w-px -translate-x-1/2 bg-white/60" />
                  <span className="absolute -bottom-2 left-1/2 h-2 w-px -translate-x-1/2 bg-white/60" />
                </div>
                <span className="h-px w-6 bg-white/45" />
                <span className="rounded px-2 py-0.5 font-mono-meta text-[8px] text-white" style={glassStyle}>
                  {targetTxt}
                </span>
              </div>
            )}
            {layout === "arctic-horizon" && (
              <div className="pointer-events-none absolute inset-x-7 top-1/2 z-10 flex items-center">
                <span className="h-px flex-1 bg-white/25" />
                <span className="mx-2 flex h-6 w-6 rotate-45 items-center justify-center border border-white/60">
                  <span className="h-1.5 w-1.5 -rotate-45 rounded-full bg-white" />
                </span>
                <span className="h-px flex-1 bg-white/25" />
              </div>
            )}
            {layout === "altitude-scale" && (
              <div className="pointer-events-none absolute bottom-24 right-4 top-20 z-10 flex flex-col items-end justify-between font-mono-meta text-[8px] text-white/50">
                <span>1600M —</span>
                <span>1550M —</span>
                <span style={{ color: grade.accent }}>1510M ◀</span>
                <span>1450M —</span>
              </div>
            )}
            {layout === "anamorphic-rail" && (
              <div className="pointer-events-none absolute left-[54%] top-[45%] z-10 flex -translate-x-1/2 -translate-y-1/2 items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded border border-white/55">
                  <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: grade.accent }} />
                </div>
                <span className="rounded px-2 py-0.5 font-mono-meta text-[8px] text-white" style={glassStyle}>
                  LOCO #DL-05
                </span>
              </div>
            )}
            {layout === "compass-pass" && (
              <div className="pointer-events-none absolute left-1/2 top-14 z-10 -translate-x-1/2">
                <div className="rounded-full px-3.5 py-1 font-mono-meta text-[8px] tracking-[0.16em] text-white/90" style={glassStyle}>
                  W ··· 225° SW ··· S
                </div>
              </div>
            )}
          </>
        )}

        {/* Foreground Content */}
        <div className={`relative z-10 flex h-full flex-col justify-between gap-5 ${padCls}`}>
          {/* Top HUD Row */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2 rounded-full px-3 py-1 font-mono-meta text-[8.5px]" style={glassStyle}>
              <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: grade.accent }} />
              <span>ARCHIVE // WL-{numStr}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <InlineText
                value={elevTxt}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "wideElev", v)}
                className="rounded-full px-2.5 py-1 font-mono-meta text-[8.5px]"
                style={{ ...glassStyle, color: grade.accent }}
              />
              <InlineText
                value={weatherTxt}
                canEdit={canEdit}
                onCommit={(v) => updatePageExtra(pageIndex, "wideWeather", v)}
                className="rounded-full px-2.5 py-1 font-mono-meta text-[8.5px] text-white/90"
                style={glassStyle}
              />
            </div>
          </div>

          {layout === "end-credits" ? (
            <div className="my-auto space-y-4 rounded-xl p-5" style={glassStyle}>
              <div className="space-y-1">
                <InlineText value={tagTxt} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "wideTag", v)} className="block font-mono-meta text-[8.5px] uppercase tracking-[0.16em]" style={{ color: grade.accent }} />
                <InlineText value={pg.title || "Hành Trình Qua Ống Kính Điện Ảnh"} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))} className="block font-editorial text-xl font-semibold italic text-white" />
                <InlineText value={pg.story || "Toàn bộ khung hình toàn cảnh và thông số GPS đã được lưu trữ trọn vẹn."} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))} className="block text-[11px] text-white/80" />
              </div>
              <div className="grid grid-cols-3 gap-2 text-center font-mono-meta">
                <div className="rounded-lg border border-white/15 bg-white/8 p-2">
                  <div className="text-base font-semibold" style={{ color: grade.accent }}>486</div>
                  <div className="text-[8px] text-white/65">KM TOTAL</div>
                </div>
                <div className="rounded-lg border border-white/15 bg-white/8 p-2">
                  <div className="text-base font-semibold text-white">10</div>
                  <div className="text-[8px] text-white/65">FRAMES</div>
                </div>
                <div className="rounded-lg border border-white/15 bg-white/8 p-2">
                  <div className="text-base font-semibold text-white/90">{elevTxt}</div>
                  <div className="text-[8px] text-white/65">MAX ELEV</div>
                </div>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {[0, 1, 2, 3].map((si) => {
                  const pid = pg.photoIds?.[si % Math.max(1, pg.photoIds?.length || 1)];
                  const photo = pid ? photoMap.get(pid) : undefined;
                  return (
                    <div key={si} onClick={(e) => openSlot(si, e)} className={`overflow-hidden rounded border border-white/20 bg-black/40 ${canEdit ? "cursor-pointer" : ""}`}>
                      {photo ? <img src={photo.imageUrl} alt={`Scene ${si + 1}`} crossOrigin="anonymous" className="h-14 w-full object-cover" /> : <div className="h-14 w-full bg-white/5" />}
                      <div className="px-1.5 py-0.5 font-mono-meta text-[7.5px] text-white/75">SCENE 0{si + 1}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="mt-auto space-y-3">
              <div className="grid grid-cols-12 items-end gap-3.5">
                <div className="col-span-7 space-y-1">
                  <InlineText value={tagTxt} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "wideTag", v)} className="block font-mono-meta text-[8px] uppercase tracking-[0.16em]" style={{ color: grade.accent }} />
                  <InlineText value={pg.title || "Đường Chân Trời Cao Nguyên"} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, title: v }))} className="block font-editorial text-xl font-semibold italic leading-tight text-white drop-shadow-sm" />
                  <InlineText value={pg.story || "Khung hình rộng kết hợp lớp kính mờ hiển thị độ cao, tọa độ GPS và ánh sáng thực tế."} canEdit={canEdit} onCommit={(v) => updatePageAt(pageIndex, (p) => ({ ...p, story: v }))} className="block text-[11px] leading-relaxed text-white/80" />
                </div>
                <div className="col-span-5 rounded-xl p-3 font-mono-meta text-[8.5px] space-y-1.5" style={glassStyle}>
                  <div className="flex justify-between border-b border-white/15 pb-1 text-white/70">
                    <span>GPS TELEMETRY</span>
                    <InlineText value={timeTxt} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "wideTime", v)} style={{ color: grade.accent }} />
                  </div>
                  <InlineText value={gpsTxt} canEdit={canEdit} onCommit={(v) => updatePageExtra(pageIndex, "wideGps", v)} className="block text-white/95" />
                  <div className="flex justify-between border-t border-white/15 pt-1 text-white/70">
                    <span>{layout === "blue-night" ? "35MM F/1.4" : layout === "coastal-wide" ? "24MM WIDE" : "35MM ANAMORPHIC"}</span>
                    <span>{elevTxt}</span>
                  </div>
                </div>
              </div>

              {layout === "horizon-cinema" && (
                <div className="grid grid-cols-3 gap-2">
                  {[1, 2, 3].map((si) => {
                    const pid = pg.photoIds?.[si];
                    const photo = pid ? photoMap.get(pid) : undefined;
                    return (
                      <div key={si} onClick={(e) => openSlot(si, e)} className={`overflow-hidden rounded-lg ${canEdit ? "cursor-pointer" : ""}`} style={glassStyle}>
                        {photo ? <img src={photo.imageUrl} alt={`Scene ${si}`} crossOrigin="anonymous" className="h-14 w-full object-cover" /> : <div className="flex h-14 items-center justify-center font-mono-meta text-[8px] text-white/50">SCENE 0{si}</div>}
                        <div className="flex justify-between px-2 py-0.5 font-mono-meta text-[7.5px] text-white/80">
                          <span>SCENE 0{si}</span>
                          <span style={{ color: grade.accent }}>0{si + 5}:15</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    );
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
        {tpl === "widescreen"
          ? renderWidescreenPageInner(pg, pageIndex, isSpreadHalf)
          : tpl === "hobonichi"
          ? renderHobonichiPageInner(pg, pageIndex, isSpreadHalf)
          : tpl === "pantone"
          ? renderPantonePageInner(pg, pageIndex, isSpreadHalf)
          : tpl === "swissjp"
          ? renderSwissJpPageInner(pg, pageIndex, isSpreadHalf)
          : tpl === "cafereceipt"
          ? renderCafeReceiptPageInner(pg, pageIndex, isSpreadHalf)
          : tpl === "gpsmap"
          ? renderGpsMapPageInner(pg, pageIndex, isSpreadHalf)
          : tpl === "film35mm"
          ? renderFilm35mmPageInner(pg, pageIndex, isSpreadHalf)
          : tpl === "airmail"
          ? renderAirmailPageInner(pg, pageIndex, isSpreadHalf)
          : tpl === "polaroid"
          ? renderPolaroidPageInner(pg, pageIndex, isSpreadHalf)
          : renderEditorialPageInner(pg, pageIndex, isSpreadHalf)}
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
            className="absolute inset-0 h-full w-full object-cover cursor-pointer transition duration-700 hover:scale-[1.01]"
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
      {readingMode === "spread" ? (
        <div className="mx-auto max-w-[1220px]">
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
          {pages.map((pg, idx) => renderPageCard(pg, idx, "scroll", null))}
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
        <div className="mx-auto max-w-[820px]">
          {activePage && renderPageCard(activePage, activeIndex, "single", null)}
        </div>
      )}

      {/* SLEEK BOTTOM FLOATING DOCK + POPOVERS */}
      <div className="no-print fixed bottom-5 left-1/2 z-[620] -translate-x-1/2 max-w-[95vw]">
        {/* Popover: Visual Template Gallery (Mẫu sổ) */}
        {openPopover === "templates" && activePage && (
          <div className="mb-2.5 mx-auto w-[min(680px,95vw)] rounded-2xl border border-black/10 bg-white/98 p-4 shadow-2xl backdrop-blur-md">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div>
                <span
                  className="block font-mono-meta text-[10px] font-semibold uppercase tracking-[0.18em]"
                  style={{ color: bookAccentHex }}
                >
                  Thư viện mẫu sổ ({TEMPLATE_CATALOG.length} mẫu)
                </span>
                <span className="text-[11px] text-[#6D5D53]">
                  Chọn mẫu xem trước trực quan — giữ nguyên ảnh & chữ của bạn
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="inline-flex rounded-full bg-[#F3EFE9] p-0.5 text-[10.5px] font-medium">
                  <button
                    type="button"
                    onClick={() => setTemplateScope("book")}
                    className={`rounded-full px-2.5 py-1 transition cursor-pointer ${
                      templateScope === "book"
                        ? "bg-[#1B1C1A] text-white"
                        : "text-[#56423D] hover:text-[#1B1C1A]"
                    }`}
                  >
                    Cả cuốn sổ
                  </button>
                  <button
                    type="button"
                    onClick={() => setTemplateScope("page")}
                    className={`rounded-full px-2.5 py-1 transition cursor-pointer ${
                      templateScope === "page"
                        ? "bg-[#1B1C1A] text-white"
                        : "text-[#56423D] hover:text-[#1B1C1A]"
                    }`}
                  >
                    Chỉ trang này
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

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {TEMPLATE_CATALOG.map((item) => {
                const isAct = activeTemplate === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => switchBookTemplate(item.id, templateScope)}
                    className={`group flex flex-col overflow-hidden rounded-xl border text-left transition cursor-pointer ${
                      isAct
                        ? "border-[#1B1C1A] bg-[#FAF8F5] ring-2 ring-[#1B1C1A]/15"
                        : "border-black/10 bg-white hover:border-black/30 hover:shadow-md"
                    }`}
                  >
                    {/* Live Mini Thumbnail Preview */}
                    <div
                      className="relative h-24 w-full overflow-hidden border-b border-black/8 p-2.5 flex flex-col justify-between"
                      style={{ backgroundColor: item.paper }}
                    >
                      {item.id === "editorial" && (
                        <>
                          <div className="flex items-center justify-between text-[7px] font-mono-meta text-[#8A726C]">
                            <span>KINFOLK · 01</span>
                            <span className="h-1.5 w-4 rounded-full bg-[#9D3D26]/70" />
                          </div>
                          <div className="grid grid-cols-12 gap-1.5 items-center">
                            <div className="col-span-5 space-y-1">
                              <div className="h-2 w-full rounded-[1px] bg-[#1B1C1A]/80" />
                              <div className="h-1 w-4/5 rounded-[1px] bg-[#1B1C1A]/30" />
                              <div className="h-1 w-3/5 rounded-[1px] bg-[#1B1C1A]/20" />
                            </div>
                            <div className="col-span-7 h-12 rounded-[2px] bg-gradient-to-br from-[#D8C5B4] to-[#8C705B]" />
                          </div>
                        </>
                      )}
                      {item.id === "polaroid" && (
                        <div className="wb-pat-dots absolute inset-0 p-2.5 flex items-center justify-center gap-2">
                          <div className="h-14 w-12 -rotate-6 rounded-[1px] bg-white p-1 shadow-sm border border-black/5">
                            <div className="h-8 w-full bg-gradient-to-br from-[#D99B82] to-[#8C5B48]" />
                            <div className="mt-1 h-1 w-7 rounded bg-[#B34D34]/40 mx-auto" />
                          </div>
                          <div className="h-14 w-12 rotate-6 rounded-[1px] bg-white p-1 shadow-sm border border-black/5">
                            <div className="h-8 w-full bg-gradient-to-br from-[#9BB592] to-[#5B7553]" />
                            <div className="mt-1 h-1 w-6 rounded bg-[#4C6544]/40 mx-auto" />
                          </div>
                        </div>
                      )}
                      {item.id === "airmail" && (
                        <div className="wb-airmail-classic absolute inset-0 p-1.5">
                          <div className="h-full w-full rounded-[2px] bg-[#FFF6D6] p-1.5 flex flex-col justify-between">
                            <div className="flex items-center justify-between">
                              <span className="font-mono-meta text-[7px] font-bold text-[#9D3D26]">
                                SGN → DLI
                              </span>
                              <span className="h-4 w-4 rounded-full border border-dashed border-[#355B9F]" />
                            </div>
                            <div className="grid grid-cols-2 gap-1">
                              <div className="h-7 rounded-[1px] bg-gradient-to-br from-[#7FA686] to-[#4C6544] border border-white shadow-xs" />
                              <div className="space-y-1 pt-1">
                                <div className="h-[2px] w-full bg-[#8A726C]/40" />
                                <div className="h-[2px] w-4/5 bg-[#8A726C]/40" />
                                <div className="h-[2px] w-3/5 bg-[#9D3D26]/60" />
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                      {item.id === "film35mm" && (
                        <div className="absolute inset-0 bg-[#141311] p-2 flex flex-col justify-between">
                          <div className="flex items-center justify-between gap-1">
                            {Array.from({ length: 7 }).map((_, i) => (
                              <span key={i} className="h-1.5 w-2 rounded-[1px] bg-[#3B3630]" />
                            ))}
                          </div>
                          <div className="grid grid-cols-2 gap-1.5 px-0.5">
                            <div className="h-9 rounded-[1px] bg-gradient-to-br from-[#B57B42] to-[#523118] border border-white/15" />
                            <div className="h-9 rounded-[1px] bg-gradient-to-br from-[#5D6B59] to-[#262E24] border border-[#E35345] ring-1 ring-[#E35345]/60" />
                          </div>
                          <div className="flex items-center justify-between font-mono-meta text-[6.5px] text-[#D79647]">
                            <span>35MM · 12 LAYOUTS</span>
                            <span>PORTRA 400</span>
                          </div>
                        </div>
                      )}
                      {item.id === "gpsmap" && (
                        <div className="absolute inset-0 bg-[#EEF3EA] p-2 flex flex-col justify-between">
                          <svg viewBox="0 0 120 68" className="absolute inset-0 h-full w-full pointer-events-none" fill="none">
                            <path d="M 14 54 C 38 18, 72 52, 104 16" stroke="#B44B32" strokeWidth="2.5" strokeDasharray="5 4" />
                            <circle cx="14" cy="54" r="3.5" fill="#B44B32" />
                            <circle cx="60" cy="36" r="3.5" fill="#4C6544" />
                            <circle cx="104" cy="16" r="3.5" fill="#355B9F" />
                          </svg>
                          <div className="relative z-10 flex items-center justify-between font-mono-meta text-[6.5px] font-bold text-[#4C6544]">
                            <span>GPS ATLAS</span>
                            <span>10 MAPS</span>
                          </div>
                          <div className="relative z-10 flex items-center justify-between">
                            <span className="h-5 w-7 rounded-[2px] border border-white bg-[#9BB592] shadow-xs" />
                            <span className="h-5 w-7 rounded-[2px] border border-white bg-[#D99B82] shadow-xs" />
                          </div>
                        </div>
                      )}
                      {item.id === "cafereceipt" && (
                        <div className="absolute inset-0 bg-[#EADBC8] p-2 flex items-center justify-between gap-1.5">
                          <div className="h-full w-1/2 rounded-[2px] bg-[#FCFBF7] p-1 shadow-xs flex flex-col justify-between font-mono-meta text-[5.5px] text-[#27221E]">
                            <span className="font-bold text-[#9D3D26] text-center">POS #06</span>
                            <span className="border-t border-dashed border-[#8E7B6B] pt-0.5 text-center">165.000đ</span>
                          </div>
                          <div className="flex h-full w-1/2 flex-col justify-between">
                            <span className="h-6 w-full rounded-[2px] border border-white bg-[#B57B54] shadow-xs" />
                            <span className="h-4 w-full rounded-[2px] bg-[#FFF6D6] border border-[#E4D4A7]" />
                          </div>
                        </div>
                      )}
                      {item.id === "swissjp" && (
                        <div className="absolute inset-0 bg-[#FAF8F4] grid grid-cols-2">
                          <div className="bg-[#1C1B1A] p-1.5 flex flex-col justify-between text-white font-mono-meta text-[5.5px]">
                            <span>07</span>
                            <span className="border border-white/70 w-3 h-3 flex items-center justify-center text-[6px]">静</span>
                          </div>
                          <div className="p-1.5 flex flex-col justify-between">
                            <div className="h-1 w-8 bg-[#1B1C1A]/80" />
                            <div className="flex gap-1 items-end">
                              <span className="h-6 w-7 bg-[#D6D2C9]" />
                              <span className="h-4 w-4 border border-[#B53B27] text-[#B53B27] text-[6px] flex items-center justify-center">光</span>
                            </div>
                          </div>
                        </div>
                      )}
                      {item.id === "pantone" && (
                        <div className="absolute inset-0 bg-[#FAF8F5] p-1.5 grid grid-cols-3 gap-1">
                          <div className="bg-white border border-black/10 p-0.5 flex flex-col justify-between">
                            <span className="flex-1 bg-[#9D3D26]" />
                            <span className="mt-0.5 text-[4.5px] font-mono-meta text-[#2A2725]">#9D3D26</span>
                          </div>
                          <div className="bg-white border border-black/10 p-0.5 flex flex-col justify-between">
                            <span className="flex-1 bg-[#4C6544]" />
                            <span className="mt-0.5 text-[4.5px] font-mono-meta text-[#2A2725]">#4C6544</span>
                          </div>
                          <div className="bg-white border border-black/10 p-0.5 flex flex-col justify-between">
                            <span className="flex-1 bg-[#32589C]" />
                            <span className="mt-0.5 text-[4.5px] font-mono-meta text-[#2A2725]">#32589C</span>
                          </div>
                        </div>
                      )}
                      {item.id === "hobonichi" && (
                        <div
                          className="absolute inset-0 bg-[#FFFDF5] p-1.5 flex flex-col justify-between"
                          style={{
                            backgroundImage: "linear-gradient(to right, rgba(132,148,160,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(132,148,160,0.22) 1px, transparent 1px)",
                            backgroundSize: "7px 7px",
                          }}
                        >
                          <div className="flex items-center justify-between">
                            <span className="px-1 py-0.5 rounded-[2px] bg-[#C77B72]/20 text-[#C77B72] font-mono-meta text-[5px] font-bold">15 THG 02</span>
                            <span className="h-1.5 w-6 rounded-full bg-[#FFF6D6]" />
                          </div>
                          <div className="flex gap-1 items-center">
                            <div className="flex-1 border-l border-[#C77B72]/50 pl-1 space-y-0.5">
                              <span className="block h-1 w-8 bg-[#343B42]/50" />
                              <span className="block h-1 w-6 bg-[#526F91]/50" />
                            </div>
                            <span className="h-5 w-6 bg-white border border-black/10 rotate-2 shadow-2xs" />
                          </div>
                        </div>
                      )}
                      {item.id === "widescreen" && (
                        <div className="absolute inset-0 bg-gradient-to-b from-[#1A2D3D] via-[#243B4A] to-[#0D141C] p-1.5 flex flex-col justify-between text-white">
                          <div className="flex justify-between font-mono-meta text-[4.5px] opacity-80">
                            <span className="rounded-full bg-white/15 px-1">WL-10</span>
                            <span className="text-[#E5B98A]">1,650M</span>
                          </div>
                          <div className="mx-auto h-3.5 w-3.5 rounded-full border border-white/50 flex items-center justify-center">
                            <span className="h-1 w-1 rounded-full bg-[#E5B98A]" />
                          </div>
                          <div className="flex items-end justify-between gap-1">
                            <span className="h-1.5 w-10 bg-white/75 rounded-full" />
                            <span className="h-3 w-7 rounded-[2px] border border-white/25 bg-white/15" />
                          </div>
                        </div>
                      )}
                      <span className="relative z-10 ml-auto inline-flex items-center rounded-full bg-white/90 px-1.5 py-0.5 font-mono-meta text-[8.5px] font-semibold text-[#1B1C1A] shadow-xs">
                        {item.num}
                      </span>
                    </div>

                    {/* Card Info */}
                    <div className="p-2.5 flex-1 flex flex-col justify-between gap-1">
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-[12px] font-semibold text-[#1B1C1A] leading-tight">
                          {item.name}
                        </span>
                        {isAct && (
                          <Check className="h-3.5 w-3.5 shrink-0 text-[#4C6544]" />
                        )}
                      </div>
                      <p className="text-[10px] leading-snug text-[#6D5D53]">
                        {item.vibe}
                      </p>
                      <span className="mt-1 inline-block font-mono-meta text-[9px] text-[#8A726C]">
                        {item.badge}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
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
