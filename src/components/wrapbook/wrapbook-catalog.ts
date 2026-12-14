import type { PhotoFocalPos, WrapbookPage } from "@/lib/open-scrapbook-types";

export const WRAPBOOK_COVER_SWATCHES: { id: string; name: string; hex: string }[] = [
  { id: "navy", name: "Hải quân", hex: "#1E2A38" },
  { id: "terracotta", name: "Đất nung", hex: "#6B3022" },
  { id: "forest", name: "Rêu rừng", hex: "#2D4032" },
  { id: "linen", name: "Vải bố", hex: "#4A3F35" },
  { id: "charcoal", name: "Than chì", hex: "#262321" },
];

export const PHOTO_FOCAL_OPTIONS: { id: PhotoFocalPos; label: string }[] = [
  { id: "top", label: "Trên" },
  { id: "center", label: "Giữa" },
  { id: "bottom", label: "Dưới" },
];

export function getPhotoFocalClass(
  pg: WrapbookPage | undefined,
  photoId: string | undefined
): string {
  const pos = photoId ? pg?.photoFocals?.[photoId] : undefined;
  if (pos === "top") return "object-top";
  if (pos === "bottom") return "object-bottom";
  return "object-center";
}

export type BookTemplateId = "editorial" | "polaroid" | "airmail" | "film35mm" | "gpsmap" | "cafereceipt" | "swissjp" | "pantone" | "hobonichi" | "widescreen";

export type WidescreenLayoutId =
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

export type HobonichiLayoutId =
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

export type PantoneLayoutId =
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

export type SwissJpLayoutId =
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

export type CafeReceiptLayoutId =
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

export type GpsMapLayoutId =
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

export type Film35mmLayoutId =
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

export type FilmStockId = "portra" | "gold" | "ektar" | "fuji" | "hp5" | "trix";

export type EditorialLayoutId =
  | "cover"
  | "asymmetric"
  | "diptych"
  | "architecture"
  | "quote"
  | "triptych"
  | "fullbleed";

export type PolaroidLayoutId =
  | "collage-hero"
  | "collage-duet"
  | "collage-trio"
  | "collage-strip";

export type AirmailLayoutId =
  | "airmail-postcard"
  | "kraft-envelope"
  | "stamp-sheet"
  | "telegram-passport";

export type PaperGrainId = "none" | "cotton" | "film" | "kraft" | "dots" | "grid" | "lined";
export type WashiStyleId = "terra" | "sage" | "butter" | "cobalt" | "none";
export type PolaroidFrameStyleId = "polaroid" | "instax" | "film" | "deckle";
export type AirmailBorderId = "classic" | "med" | "pine" | "none";

export const EDITORIAL_LAYOUTS: { id: EditorialLayoutId; name: string; desc: string }[] = [
  { id: "cover", name: "Bìa ấn phẩm", desc: "Tiêu đề giữa + ảnh ngang lớn" },
  { id: "asymmetric", name: "Bất đối xứng", desc: "Chữ trái + ảnh dọc sắc nét" },
  { id: "diptych", name: "Cặp ảnh lệch", desc: "2 ảnh dọc so le tinh tế" },
  { id: "architecture", name: "Toàn cảnh", desc: "Ảnh rộng 16:9 + 2 cột chữ" },
  { id: "quote", name: "Trích dẫn", desc: "Câu trích dẫn giữa + ảnh nhỏ" },
  { id: "triptych", name: "Lưới 3 ảnh", desc: "3 khung hình dọc cân đối" },
  { id: "fullbleed", name: "Ảnh tràn gáy", desc: "1 ảnh trải dài xuyên 2 trang" },
];

export const POLAROID_LAYOUTS: { id: PolaroidLayoutId; name: string; desc: string }[] = [
  { id: "collage-hero", name: "Bìa Polaroid & Tem", desc: "1 ảnh lớn + ảnh tròn + giấy xé kraft" },
  { id: "collage-duet", name: "Cặp Polaroid Lệch", desc: "2 Polaroid nghiêng + vé hành trình" },
  { id: "collage-trio", name: "Bộ 3 Kỷ Niệm", desc: "3 Polaroid xếp quạt + ghi chú tay" },
  { id: "collage-strip", name: "Dải Ảnh Chụp Nhanh", desc: "Ảnh chính + 2 khung Instax dọc" },
];

export const AIRMAIL_LAYOUTS: { id: AirmailLayoutId; name: string; desc: string }[] = [
  { id: "airmail-postcard", name: "Bưu thiếp & Vé bay", desc: "Cuống vé Boarding Pass + bưu thiếp 2 cột kèm tem" },
  { id: "kraft-envelope", name: "Phong bì & Dấu sáp", desc: "Nắp phong bì mở, sáp niêm phong & ảnh tràn miệng thư" },
  { id: "stamp-sheet", name: "Bộ tem & Thư kẻ dòng", desc: "Lưới 4 tem răng cưa sưu tầm + thư gấp nếp" },
  { id: "telegram-passport", name: "Điện tín & Hộ chiếu", desc: "Băng điện tín STOP. + bộ dấu mộc hộ chiếu" },
];

export const FILM35MM_LAYOUTS: { id: Film35mmLayoutId; name: string; desc: string }[] = [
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

export const FILM_STOCKS: { id: FilmStockId; name: string; desc: string; code: string; filter: string }[] = [
  { id: "portra", name: "Kodak Portra 400", desc: "Ấm dịu, ánh sáng tự nhiên", code: "KODAK PORTRA 400", filter: "sepia(0.14) saturate(1.08) contrast(0.96) brightness(1.03)" },
  { id: "gold", name: "Kodak Gold 200", desc: "Vàng nắng hoài niệm", code: "KODAK GOLD 200", filter: "sepia(0.24) saturate(1.22) contrast(1.02) hue-rotate(-6deg)" },
  { id: "ektar", name: "Kodak Ektar 100", desc: "Màu sâu, tương phản rực rỡ", code: "KODAK EKTAR 100", filter: "contrast(1.12) saturate(1.32) brightness(0.98)" },
  { id: "fuji", name: "Fujifilm 400", desc: "Xanh lá tự nhiên, cân bằng", code: "FUJIFILM SUPERIA 400", filter: "saturate(1.06) contrast(1.03) hue-rotate(6deg) brightness(1.01)" },
  { id: "hp5", name: "Ilford HP5 Plus", desc: "Đen trắng hạt mịn cổ điển", code: "ILFORD HP5 PLUS 400", filter: "grayscale(1) contrast(1.14) brightness(0.97)" },
  { id: "trix", name: "Kodak Tri-X 400", desc: "Đen trắng tư liệu tương phản", code: "KODAK 400TX", filter: "grayscale(1) contrast(1.32) brightness(0.94)" },
];

export const GPSMAP_LAYOUTS: { id: GpsMapLayoutId; name: string; desc: string }[] = [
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

export const GPS_ROUTE_COLORS: { id: string; name: string; hex: string }[] = [
  { id: "terracotta", name: "Đất nung", hex: "#B44B32" },
  { id: "navy", name: "Xanh hải quân", hex: "#2A4D87" },
  { id: "olive", name: "Xanh rêu", hex: "#4C6A44" },
  { id: "ochre", name: "Vàng đất", hex: "#B97D29" },
];

export const CAFE_RECEIPT_LAYOUTS: { id: CafeReceiptLayoutId; name: string; desc: string }[] = [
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

export const CAFE_PALETTES: { id: string; name: string; desc: string; bg: string; ink: string; accent: string }[] = [
  { id: "coffee", name: "Vintage Coffee House", desc: "Be sữa · Kraft · Caramel", bg: "#FAF6EE", ink: "#27221E", accent: "#9D3D26" },
  { id: "espresso", name: "Italian Espresso Bar", desc: "Kem · Olive · Terracotta", bg: "#FBF9F4", ink: "#221D1A", accent: "#A54328" },
  { id: "kissaten", name: "Japanese Kissaten", desc: "Gỗ tối · Trầm · Tĩnh lặng", bg: "#1F1C19", ink: "#EFE8DD", accent: "#D68462" },
];

export const SWISS_JP_LAYOUTS: { id: SwissJpLayoutId; name: string; desc: string }[] = [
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

export const SWISS_JP_PAPERS: { id: string; name: string; desc: string; bg: string; ink: string; accent: string }[] = [
  { id: "washi", name: "Warm Washi Ivory", desc: "Giấy Washi kem ngà 140gsm", bg: "#FAF8F4", ink: "#1B1C1A", accent: "#B53B27" },
  { id: "gallery", name: "Gallery Pure White", desc: "Trắng triển lãm tối giản", bg: "#FFFFFF", ink: "#141413", accent: "#A83220" },
  { id: "charcoal", name: "Charcoal Monograph", desc: "Mực than sâu · Sách ảnh", bg: "#1C1B1A", ink: "#EDEAE4", accent: "#D96952" },
];

export const PANTONE_LAYOUTS: { id: PantoneLayoutId; name: string; desc: string }[] = [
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

export const PANTONE_THEMES: {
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

export const HOBONICHI_LAYOUTS: { id: HobonichiLayoutId; name: string; desc: string }[] = [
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

export const HOBONICHI_PAPERS: { id: string; name: string; desc: string; bg: string; dot: string }[] = [
  { id: "cream", name: "Cream White", desc: "Tomoe River kem ấm", bg: "#FFFDF5", dot: "#C77B72" },
  { id: "ivory", name: "Ivory Paper", desc: "Giấy ngà cổ điển", bg: "#F8F6EF", dot: "#849477" },
  { id: "sage", name: "Soft Sage", desc: "Xanh xô thơm dịu", bg: "#F5F7F3", dot: "#526F91" },
  { id: "blush", name: "Blush Paper", desc: "Hồng phấn nhẹ nhàng", bg: "#FDF3EE", dot: "#A18BA8" },
];

export const WIDESCREEN_LAYOUTS: { id: WidescreenLayoutId; name: string; desc: string }[] = [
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

export const WIDESCREEN_GRADES: {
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

export const AIRMAIL_GRAINS: { id: PaperGrainId; name: string }[] = [
  { id: "cotton", name: "Giấy bông" },
  { id: "kraft", name: "Kraft cổ" },
  { id: "lined", name: "Kẻ dòng thư" },
  { id: "none", name: "Trơn mịn" },
];

export const AIRMAIL_BORDERS: { id: AirmailBorderId; name: string }[] = [
  { id: "classic", name: "Đỏ - Xanh cổ điển" },
  { id: "med", name: "Lam - Vàng nắng" },
  { id: "pine", name: "Rêu - Đất nung" },
  { id: "none", name: "Không viền kẻ" },
];

export const WAX_COLORS: { id: string; name: string; hex: string }[] = [
  { id: "crimson", name: "Đỏ niêm phong", hex: "#9D3D26" },
  { id: "royal", name: "Xanh hoàng gia", hex: "#355B9F" },
  { id: "gold", name: "Vàng đồng", hex: "#B58938" },
  { id: "pine", name: "Xanh thông", hex: "#4C6544" },
];

export const TEMPLATE_CATALOG: {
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

export const PAPER_THEMES = [
  { id: "white", name: "Trắng tinh", paper: "#FFFFFF", desk: "#EFECE7" },
  { id: "blush", name: "Hồng phấn", paper: "#FFF9FA", desk: "#F2E5E7" },
  { id: "cream", name: "Kem ấm", paper: "#FAF8F5", desk: "#EAE6DF" },
  { id: "stone", name: "Giấy đá", paper: "#F3F0EA", desk: "#E4E0D8" },
  { id: "kraft", name: "Kraft nhạt", paper: "#F2E8DA", desk: "#E3D6C4" },
  { id: "sage", name: "Xanh trà", paper: "#F2F6F1", desk: "#E2EAE0" },
  { id: "sky", name: "Xanh mây", paper: "#F1F5FA", desk: "#E1E9F2" },
  { id: "dark", name: "Charcoal", paper: "#1C1B1A", desk: "#121110" },
];

export const ACCENT_INKS = [
  { id: "terracotta", name: "Đất nung", hex: "#9D3D26" },
  { id: "sage", name: "Xanh thông", hex: "#4C6544" },
  { id: "cobalt", name: "Chàm cổ", hex: "#32589C" },
  { id: "plum", name: "Mận trầm", hex: "#7D4E6D" },
  { id: "amber", name: "Hổ phách", hex: "#A66321" },
  { id: "charcoal", name: "Đen mực", hex: "#2A2725" },
];

export const EDITORIAL_GRAINS: { id: PaperGrainId; name: string }[] = [
  { id: "none", name: "Trơn mịn" },
  { id: "cotton", name: "Giấy bông" },
  { id: "film", name: "Hạt phim" },
  { id: "kraft", name: "Kraft sần" },
];

export const POLAROID_GRAINS: { id: PaperGrainId; name: string }[] = [
  { id: "dots", name: "Chấm bi" },
  { id: "grid", name: "Ô ly" },
  { id: "cotton", name: "Giấy bông" },
  { id: "kraft", name: "Kraft sần" },
];

export const WASHI_STYLES: { id: WashiStyleId; name: string }[] = [
  { id: "terra", name: "Đất nung" },
  { id: "sage", name: "Xanh caro" },
  { id: "butter", name: "Kem bi" },
  { id: "cobalt", name: "Chàm sọc" },
  { id: "none", name: "Tắt keo" },
];

export const POLAROID_FRAMES: { id: PolaroidFrameStyleId; name: string }[] = [
  { id: "polaroid", name: "Polaroid" },
  { id: "instax", name: "Instax" },
  { id: "film", name: "Phim 35mm" },
  { id: "deckle", name: "Giấy xé" },
];


export function isHexDark(hex: string): boolean {
  const clean = String(hex || "").replace("#", "");
  if (clean.length !== 6) return false;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return 0.299 * r + 0.587 * g + 0.114 * b < 128;
}

export function rgbToHex(r: number, g: number, b: number): string {
  const clamp = (v: number) => Math.max(0, Math.min(255, Math.round(v)));
  return (
    "#" +
    [clamp(r), clamp(g), clamp(b)]
      .map((x) => x.toString(16).padStart(2, "0"))
      .join("")
      .toUpperCase()
  );
}

export function mixRgb(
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

export function computeDeskForPaper(paperHex: string): string {
  const preset = PAPER_THEMES.find(
    (t) => t.paper.toLowerCase() === String(paperHex).toLowerCase()
  );
  if (preset) return preset.desk;
  return isHexDark(paperHex) ? "#121110" : "#ECE8E2";
}

export function getPageTemplate(pg: WrapbookPage | undefined): BookTemplateId {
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

export function getFilm35mmLayout(pg: WrapbookPage, index: number): Film35mmLayoutId {
  const raw = pg.extras?.film35mmLayout as Film35mmLayoutId | undefined;
  if (raw && FILM35MM_LAYOUTS.some((l) => l.id === raw)) return raw;
  return FILM35MM_LAYOUTS[index % FILM35MM_LAYOUTS.length].id;
}

export function getFilmStock(pg: WrapbookPage | undefined, index = 0): FilmStockId {
  const raw = pg?.extras?.filmStock as FilmStockId | undefined;
  if (raw && FILM_STOCKS.some((s) => s.id === raw)) return raw;
  return FILM_STOCKS[index % FILM_STOCKS.length].id;
}

export function getGpsMapLayout(pg: WrapbookPage, index: number): GpsMapLayoutId {
  const raw = pg.extras?.gpsMapLayout as GpsMapLayoutId | undefined;
  if (raw && GPSMAP_LAYOUTS.some((l) => l.id === raw)) return raw;
  return GPSMAP_LAYOUTS[index % GPSMAP_LAYOUTS.length].id;
}

export function getCafeReceiptLayout(pg: WrapbookPage, index: number): CafeReceiptLayoutId {
  const raw = pg.extras?.cafeReceiptLayout as CafeReceiptLayoutId | undefined;
  if (raw && CAFE_RECEIPT_LAYOUTS.some((l) => l.id === raw)) return raw;
  return CAFE_RECEIPT_LAYOUTS[index % CAFE_RECEIPT_LAYOUTS.length].id;
}

export function getSwissJpLayout(pg: WrapbookPage, index: number): SwissJpLayoutId {
  const raw = pg.extras?.swissJpLayout as SwissJpLayoutId | undefined;
  if (raw && SWISS_JP_LAYOUTS.some((l) => l.id === raw)) return raw;
  return SWISS_JP_LAYOUTS[index % SWISS_JP_LAYOUTS.length].id;
}

export function getPantoneLayout(pg: WrapbookPage, index: number): PantoneLayoutId {
  const raw = pg.extras?.pantoneLayout as PantoneLayoutId | undefined;
  if (raw && PANTONE_LAYOUTS.some((l) => l.id === raw)) return raw;
  return PANTONE_LAYOUTS[index % PANTONE_LAYOUTS.length].id;
}

export function getHobonichiLayout(pg: WrapbookPage, index: number): HobonichiLayoutId {
  const raw = pg.extras?.hoboLayout as HobonichiLayoutId | undefined;
  if (raw && HOBONICHI_LAYOUTS.some((l) => l.id === raw)) return raw;
  return HOBONICHI_LAYOUTS[index % HOBONICHI_LAYOUTS.length].id;
}

export function getWidescreenLayout(pg: WrapbookPage, index: number): WidescreenLayoutId {
  const raw = pg.extras?.wideLayout as WidescreenLayoutId | undefined;
  if (raw && WIDESCREEN_LAYOUTS.some((l) => l.id === raw)) return raw;
  return WIDESCREEN_LAYOUTS[index % WIDESCREEN_LAYOUTS.length].id;
}

export function getAirmailLayout(pg: WrapbookPage, index: number): AirmailLayoutId {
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

export function getAirmailBorder(pg: WrapbookPage | undefined): AirmailBorderId {
  const b = pg?.extras?.airmailBorder as AirmailBorderId | undefined;
  if (b && ["classic", "med", "pine", "none"].includes(b)) return b;
  return "classic";
}

export function getTemplateMeta(tpl: BookTemplateId) {
  return TEMPLATE_CATALOG.find((t) => t.id === tpl) || TEMPLATE_CATALOG[0];
}

export function getEditorialLayout(pg: WrapbookPage, index: number): EditorialLayoutId {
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

export function getPolaroidLayout(pg: WrapbookPage, index: number): PolaroidLayoutId {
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

export function getPagePaper(pg: WrapbookPage | undefined): string {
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

export function getPageAccent(pg: WrapbookPage | undefined): string {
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

export function getPageGrain(pg: WrapbookPage | undefined): PaperGrainId {
  const g = pg?.extras?.paperGrain as PaperGrainId | undefined;
  if (g && ["none", "cotton", "film", "kraft", "dots", "grid", "lined"].includes(g)) return g;
  const tpl = getPageTemplate(pg);
  if (tpl === "polaroid") return "dots";
  return "cotton";
}

export function getSunlightEnabled(pg: WrapbookPage | undefined): boolean {
  if (!pg?.extras || pg.extras.sunlightMode === undefined) return true;
  return pg.extras.sunlightMode === "true";
}

export function getWashiStyle(pg: WrapbookPage | undefined): WashiStyleId {
  const w = pg?.extras?.washiStyle as WashiStyleId | undefined;
  if (w && ["terra", "sage", "butter", "cobalt", "none"].includes(w)) return w;
  return "terra";
}

export function getPolaroidFrame(pg: WrapbookPage | undefined): PolaroidFrameStyleId {
  const f = pg?.extras?.polaroidFrame as PolaroidFrameStyleId | undefined;
  if (f && ["polaroid", "instax", "film", "deckle"].includes(f)) return f;
  return "polaroid";
}

export function extractPaletteFromUrl(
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
