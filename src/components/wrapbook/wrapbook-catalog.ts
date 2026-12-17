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
  const fitClass = pg?.extras?.photoFit === "contain" ? "!object-contain" : "";
  const pos = photoId ? pg?.photoFocals?.[photoId] : undefined;
  const posClass =
    pos === "top" ? "object-top" : pos === "bottom" ? "object-bottom" : "object-center";
  return fitClass ? `${fitClass} ${posClass}` : posClass;
}

export type TravelTemplateId = "editorial" | "polaroid" | "airmail" | "film35mm" | "gpsmap" | "cafereceipt" | "swissjp" | "pantone" | "hobonichi" | "widescreen";
export type BookTemplateId = TravelTemplateId | "pet-editorial" | "pet-postcards" | "pet-club" | "pet-wild" | "pet-couture" | "love-story" | "love-sunday" | "love-night" | "love-green" | "love-cosmos" | "family-world" | "family-besties" | "family-grandma" | "family-heirloom" | "family-hours" | "everyday-little" | "everyday-dear" | "everyday-morning" | "everyday-olddays";

export type LoveStoryLayoutId =
  | "ls-cover"
  | "ls-met"
  | "ls-firstdate"
  | "ls-reasons"
  | "ls-memories"
  | "ls-places"
  | "ls-playlist"
  | "ls-traditions"
  | "ls-letter"
  | "ls-closing";

export const LOVE_STORY_LAYOUTS: {
  id: LoveStoryLayoutId;
  name: string;
  desc: string;
}[] = [
  { id: "ls-cover", name: "01 · Bìa Our Love Story", desc: "Hoa ép góc giấy, ảnh polaroid nghiêng, tên đôi & ngày bắt đầu" },
  { id: "ls-met", name: "02 · Ngày Mình Gặp Nhau", desc: "Ảnh lớn 16:10, thẻ địa điểm – ấn tượng đầu & câu chuyện khởi đầu" },
  { id: "ls-firstdate", name: "03 · Buổi Hẹn Đầu Tiên", desc: "3 ảnh bất đối xứng, nhật ký buổi hẹn & cuống vé kỷ niệm" },
  { id: "ls-reasons", name: "04 · Những Điều Nhỏ Nhặt", desc: "10 ghi chú đánh số 01–10 xen kẽ nền kem và phấn hồng" },
  { id: "ls-memories", name: "05 · Khoảnh Khắc Đáng Nhớ", desc: "4 ảnh polaroid dán washi tape & thanh ghi chú cuối trang" },
  { id: "ls-places", name: "06 · Những Nơi Thuộc Về Nhau", desc: "Bản đồ lãng mạn với 4 thẻ địa điểm ngang kèm ảnh và kỷ niệm" },
  { id: "ls-playlist", name: "07 · Bản Nhạc Tình Yêu", desc: "Khung phát nhạc rượu vang & danh sách 6 bài hát của hai đứa" },
  { id: "ls-traditions", name: "08 · Thói Quen Của Hai Đứa", desc: "6 thẻ thói quen có nút đánh dấu hoàn thành tương tác trực tiếp" },
  { id: "ls-letter", name: "09 · Bức Thư Gửi Người Thương", desc: "Giấy thư kẻ dòng 32px viết tay kèm tem LOVE POST cổ điển" },
  { id: "ls-closing", name: "10 · Còn Nhiều Kỷ Niệm Phía Trước", desc: "Trang kết ảnh lớn 4:3, lời chúc & mốc kỷ niệm tiếp theo" },
];

export const LOVE_STORY_PAPERS: { id: string; name: string; bg: string }[] = [
  { id: "cream", name: "Kem Hồng", bg: "#FFF8F0" },
  { id: "blush", name: "Phấn Hồng", bg: "#FCEEF1" },
  { id: "rose", name: "Hồng Khô", bg: "#F5E1E6" },
  { id: "burgundy", name: "Rượu Vang", bg: "#4E2330" },
];

export type LoveSundayLayoutId =
  | "los-cover"
  | "los-sunshine"
  | "los-coffee"
  | "los-summer"
  | "los-littlethings"
  | "los-anywhere"
  | "los-sweet"
  | "los-golden"
  | "los-bucket"
  | "los-finale"
  | "los-gallery"
  | "los-postcards"
  | "los-filmroll"
  | "los-contact";

export const LOVE_SUNDAY_LAYOUTS: {
  id: LoveSundayLayoutId;
  name: string;
  desc: string;
}[] = [
  { id: "los-cover", name: "01 · Bìa Love On Sunday", desc: "Sọc xanh biển Địa Trung Hải, ảnh chính 4:3, chữ vàng chanh & tem trái chanh" },
  { id: "los-sunshine", name: "02 · You Are My Sunshine", desc: "Bố cục bất đối xứng ảnh 3:4, khung chữ nhật vani & trích dẫn nắng sớm" },
  { id: "los-coffee", name: "03 · Sunday Coffee & Slow Mornings", desc: "Khung biên lai cà phê Chủ nhật, 2 ảnh ghép đôi & ghi chú buổi sáng" },
  { id: "los-summer", name: "04 · Endless Summer", desc: "Ảnh toàn khổ đậm chất điện ảnh mùa hè kèm nhãn địa điểm san hô" },
  { id: "los-littlethings", name: "05 · All The Little Things", desc: "Lưới 4 ảnh vuông kèm thẻ ghi nhớ những điều nhỏ xinh đáng yêu" },
  { id: "los-anywhere", name: "06 · Anywhere With You", desc: "Thẻ vé hành trình xanh biển, ảnh ngang 16:10 & tọa độ điểm hẹn" },
  { id: "los-sweet", name: "07 · Sweet Escape", desc: "Ảnh polaroid nghiêng trên dải ca-rô xanh trắng & ghi chép ngọt ngào" },
  { id: "los-golden", name: "08 · Golden Hour", desc: "Tông vàng chanh ấm áp, 2 khung ảnh dọc chiều hoàng hôn & lời nhắn" },
  { id: "los-bucket", name: "09 · Summer Bucket List", desc: "Danh sách 8 kế hoạch mùa hè đánh dấu hoàn thành tương tác trực tiếp" },
  { id: "los-finale", name: "10 · Until Next Sunday", desc: "Trang kết sọc Địa Trung Hải, khung ảnh trung tâm & lời hẹn kỳ nghỉ tới" },
  { id: "los-gallery", name: "11 · Sunlit Gallery", desc: "Bộ sưu tập 6 ảnh trưng bày kiểu bảo tàng ven biển kèm chú thích ngắn" },
  { id: "los-postcards", name: "12 · Coastal Postcards", desc: "2 bưu thiếp du lịch đôi xếp chồng có tem bưu chính & dấu tròn" },
  { id: "los-filmroll", name: "13 · Sunday Film Roll", desc: "Cuộn phim 35mm ngang 3 khung hình kèm chỉ số phim & ghi chú màu" },
  { id: "los-contact", name: "14 · Contact Sheet", desc: "Bảng contact sheet 6 ô ảnh đánh số 01–06 kèm thanh ghi chú tổng kết" },
];

export const LOVE_SUNDAY_PAPERS: { id: string; name: string; bg: string }[] = [
  { id: "auto", name: "Tự động", bg: "#F5F0DF" },
  { id: "vanilla", name: "Vani Ấm", bg: "#F5F0DF" },
  { id: "white", name: "Trắng Biển", bg: "#FFFFFF" },
  { id: "sky", name: "Xanh Trời", bg: "#DCEEF3" },
  { id: "lemon", name: "Vàng Chanh", bg: "#FDF3C6" },
];

export type LoveNightLayoutId =
  | "ln-cover"
  | "ln-invite"
  | "ln-lights"
  | "ln-metro"
  | "ln-snack"
  | "ln-arcade"
  | "ln-booth"
  | "ln-rituals"
  | "ln-rooftop"
  | "ln-keepsake";

export const LOVE_NIGHT_LAYOUTS: {
  id: LoveNightLayoutId;
  name: string;
  desc: string;
}[] = [
  { id: "ln-cover", name: "01 · Bìa After Hours, Just Us", desc: "Ảnh phố đêm toàn khổ, tag REC đỏ cherry, sao chrome & tim pixel 8-bit" },
  { id: "ln-invite", name: "02 · Hẹn Nhau Lúc 7:07", desc: "Thẻ vé Date Night Navy đục lỗ 2 bên kèm ảnh góc phố & lời nhắn viết tay" },
  { id: "ln-lights", name: "03 · Ánh Đèn Phố & Ánh Mắt", desc: "Ảnh chân dung dán băng keo xanh băng, thẻ ghi chú tím & 2 ảnh instant" },
  { id: "ln-metro", name: "04 · Hai Tấm Vé, Một Điểm Đến", desc: "Ảnh ga tàu chồng khung cửa sổ, sơ đồ tuyến Metro 3 trạm & 2 vé có mã QR" },
  { id: "ln-snack", name: "05 · Hội Ăn Đêm 24/7", desc: "Tông tím điện, ảnh cửa hàng tiện lợi & hóa đơn nhiệt POS City Mart 24/7" },
  { id: "ln-arcade", name: "06 · Đêm Game Arcade", desc: "Nền Cherry Neon nổi bật, bảng điểm Team Score 100/100 & thẻ Game Ticket" },
  { id: "ln-booth", name: "07 · Photobooth 4 Khung Hình", desc: "Dải ảnh photobooth 4 khung viền bạc chrome kèm ghi chú & ảnh selfie góc" },
  { id: "ln-rituals", name: "08 · Thói Quen Đêm Thành Phố", desc: "Collage 4 thẻ thói quen nhiều màu, ảnh chính giữa & khung chat 23:55" },
  { id: "ln-rooftop", name: "09 · Trên Cao Nhìn Thành Phố", desc: "Ảnh sân thượng 65% kèm polaroid nghiêng góc phải & nhật ký đêm muộn" },
  { id: "ln-keepsake", name: "10 · Hộp Kỷ Vật & To Be Continued", desc: "Hộp kỷ vật lưu vé tàu, hóa đơn, dải ảnh 3 khung & thư kết To Be Continued" },
];

export const LOVE_NIGHT_PAPERS: { id: string; name: string; bg: string }[] = [
  { id: "auto", name: "Tự động", bg: "#17152F" },
  { id: "navy", name: "Đêm Navy", bg: "#17152F" },
  { id: "softwhite", name: "Trắng Bạc", bg: "#F7F5FF" },
  { id: "violet", name: "Tím Điện", bg: "#8557F6" },
  { id: "cherry", name: "Đỏ Cherry", bg: "#FF416C" },
];

export type LoveGreenLayoutId =
  | "lg-cover"
  | "lg-invite"
  | "lg-canopy"
  | "lg-picnic"
  | "lg-discoveries"
  | "lg-waterfall"
  | "lg-specimens"
  | "lg-secret"
  | "lg-fireflies"
  | "lg-keepsake";

export const LOVE_GREEN_LAYOUTS: {
  id: LoveGreenLayoutId;
  name: string;
  desc: string;
}[] = [
  { id: "lg-cover", name: "01 · Bìa Into The Green", desc: "Ảnh lối mòn rừng 75%, washi xanh sương, sticker trái tim lá & chữ serif" },
  { id: "lg-invite", name: "02 · Lạc Nhau Giữa Rừng", desc: "Thiệp mời phiêu lưu có la bàn SVG, ảnh cầu gỗ & tuyến 4 chặng đường" },
  { id: "lg-canopy", name: "03 · Dưới Tán Rừng Khổng Lồ", desc: "Ảnh tán cây lớn, hộp nhật ký thời tiết xanh chanh & 2 polaroid nghiêng" },
  { id: "lg-picnic", name: "04 · Bữa Picnic Bên Suối", desc: "Ảnh picnic toàn cảnh, ảnh đôi dán washi & thẻ thực đơn 4 món viền cam" },
  { id: "lg-discoveries", name: "05 · Khám Phá Trong Rừng", desc: "5 thẻ khám phá tương tác tick trực tiếp lưu tự động kèm bộ đếm spotted" },
  { id: "lg-waterfall", name: "06 · Nơi Dòng Thác Đổ", desc: "Nền xanh sương mát, ảnh thác nước lớn & ảnh đôi inset góc dưới phải" },
  { id: "lg-specimens", name: "07 · Lá Ép & Mẫu Vật Rừng", desc: "Lưới bảo tàng thực vật 2 mẫu lá ép, bảng 4 sắc xanh & polaroid kỷ niệm" },
  { id: "lg-secret", name: "08 · Góc Bí Mật Của Đôi Ta", desc: "Ảnh hiên gỗ 60% kèm 3 thẻ hỏi-đáp cặp đôi & tên bí mật của hai đứa" },
  { id: "lg-fireflies", name: "09 · Khi Khu Rừng Phát Sáng", desc: "Nền đêm rừng sâu, ảnh đom đóm hoàng hôn, polaroid góc & thư ngắn" },
  { id: "lg-keepsake", name: "10 · Lưu Giữ Mảnh Rừng", desc: "Collage polaroid dán washi, thẻ Trail Pass & bức thư kết viền xanh lá" },
];

export const LOVE_GREEN_PAPERS: { id: string; name: string; bg: string }[] = [
  { id: "auto", name: "Tự động", bg: "#FFFDF3" },
  { id: "warmwhite", name: "Kem Sáng", bg: "#FFFDF3" },
  { id: "mist", name: "Xanh Sương", bg: "#CBE9E5" },
  { id: "fern", name: "Dương Xỉ", bg: "#E6F0E2" },
  { id: "nightforest", name: "Rừng Đêm", bg: "#0D261D" },
];

export type LoveCosmosLayoutId =
  | "lc-cover"
  | "lc-pass"
  | "lc-dome"
  | "lc-telescope"
  | "lc-starmap"
  | "lc-moon"
  | "lc-wish"
  | "lc-cafe"
  | "lc-dawn"
  | "lc-pocket";

export const LOVE_COSMOS_LAYOUTS: {
  id: LoveCosmosLayoutId;
  name: string;
  desc: string;
}[] = [
  { id: "lc-cover", name: "01 · Bìa Vũ Trụ", desc: "Ảnh chính ngân hà, dải sao băng & huy hiệu 40.78° N" },
  { id: "lc-pass", name: "02 · Vé Đài Thiên Văn", desc: "Vé hẹn đêm ngắm sao ép bạc & lịch trình 3 mốc giờ" },
  { id: "lc-dome", name: "03 · Dưới Mái Vòm", desc: "Ảnh toàn cảnh mái vòm, trích dẫn & ảnh cận ánh sáng" },
  { id: "lc-telescope", name: "04 · Qua Kính Thiên Văn", desc: "Khung nhìn tròn ống kính, lưới ngắm & bộ ảnh đôi" },
  { id: "lc-starmap", name: "05 · Bản Đồ Chòm Sao", desc: "3 Polaroid trên lưới sao & 4 ghi chú chòm sao riêng" },
  { id: "lc-moon", name: "06 · Nơi Ánh Trăng Đáp", desc: "Bố cục tạp chí ánh trăng, 3 góc nhỏ & nhật ký tối" },
  { id: "lc-wish", name: "07 · Điều Ước Sao Băng", desc: "2 ảnh lớn cực quang & 4 tấm thẻ điều ước viết tay" },
  { id: "lc-cafe", name: "08 · Quán Cà Phê Đêm", desc: "Dải 3 ảnh quán khuya, hóa đơn 2 ly latte & ảnh góc ấm" },
  { id: "lc-dawn", name: "09 · Bình Minh Đang Tới", desc: "Khung phim 35mm rạng đông & ảnh đôi trước giờ về" },
  { id: "lc-pocket", name: "10 · Hộp Thư Ngân Hà", desc: "3 lá thư tay ép bạc, ảnh lưu niệm & trang kết sổ" },
];

export const LOVE_COSMOS_PAPERS: { id: string; name: string; bg: string }[] = [
  { id: "auto", name: "Tự động", bg: "#111A3A" },
  { id: "cosmic", name: "Xanh Vũ Trụ", bg: "#111A3A" },
  { id: "mooncream", name: "Kem Trăng", bg: "#FFF9E9" },
  { id: "lavmist", name: "Sương Oải Hương", bg: "#ECE7FA" },
  { id: "aurorapink", name: "Hồng Cực Quang", bg: "#FBE1EC" },
];

export type FamilyWorldLayoutId =
  | "fw-cover"
  | "fw-people"
  | "fw-family"
  | "fw-friends"
  | "fw-moments"
  | "fw-places"
  | "fw-food"
  | "fw-celebrate"
  | "fw-letters"
  | "fw-finale";

export const FAMILY_WORLD_LAYOUTS: {
  id: FamilyWorldLayoutId;
  name: string;
  desc: string;
}[] = [
  { id: "fw-cover", name: "01 · Bìa Thế Giới Nhỏ", desc: "4 ảnh Polaroid đan xen, sticker nắng & ghi chú mở sổ" },
  { id: "fw-people", name: "02 · Người Thương Nhất", desc: "4 khung chân dung kèm biệt danh & thẻ tính cách pastel" },
  { id: "fw-family", name: "03 · Gia Đình Là Nhà", desc: "Ảnh gia đình cỡ lớn, ảnh phụ góc phải & 4 ô kỷ niệm" },
  { id: "fw-friends", name: "04 · Tình Bạn Diệu Kỳ", desc: "Dải 3 ảnh photobooth & 2 thẻ câu chuyện nội bộ" },
  { id: "fw-moments", name: "05 · Khoảnh Khắc Nhỏ", desc: "Lưới 6 ảnh Polaroid bất đối xứng đầy màu pastel" },
  { id: "fw-places", name: "06 · Nơi Hạnh Phúc", desc: "Ảnh toàn cảnh, 3 điểm dừng, cuống vé & thẻ tọa độ" },
  { id: "fw-food", name: "07 · Món Ngon Cùng Nhau", desc: "Bộ 3 ảnh bữa ăn, sticker pizza/bánh & 4 ô ẩm thực" },
  { id: "fw-celebrate", name: "08 · Ngày Chung Vui", desc: "Ảnh sinh nhật trung tâm, 4 ảnh góc & 3 thẻ sự kiện" },
  { id: "fw-letters", name: "09 · Lá Thư Nhỏ", desc: "3 phong bì gửi người thân & trang giấy kẻ dòng viết thư" },
  { id: "fw-finale", name: "10 · Hành Trình Tiếp Nối", desc: "Ảnh cả nhóm hoàng hôn, kế hoạch & danh sách tick chọn" },
];

export const FAMILY_WORLD_PAPERS: { id: string; name: string; bg: string }[] = [
  { id: "auto", name: "Tự động", bg: "#FFF9EC" },
  { id: "cream", name: "Kem Ấm", bg: "#FFF9EC" },
  { id: "sky", name: "Xanh Trời", bg: "#DFF4FF" },
  { id: "butter", name: "Vàng Bơ", bg: "#FFF0C4" },
  { id: "leaf", name: "Xanh Lá", bg: "#D3FBCF" },
  { id: "coral", name: "San Hô", bg: "#FFEDEC" },
];

export type FamilyBestiesLayoutId =
  | "fb-cover"
  | "fb-crew"
  | "fb-jokes"
  | "fb-booth"
  | "fb-map"
  | "fb-adventures"
  | "fb-chat"
  | "fb-party"
  | "fb-energy"
  | "fb-finale";

export const FAMILY_BESTIES_LAYOUTS: {
  id: FamilyBestiesLayoutId;
  name: string;
  desc: string;
}[] = [
  { id: "fb-cover", name: "01 · Bìa Besties Club", desc: "Ảnh nhóm lớn, 3 ảnh photobooth góc dưới & sticker Pop-Art" },
  { id: "fb-crew", name: "02 · Meet The Crew", desc: "4 thẻ sưu tầm thành viên viền màu bất đối xứng #01–#04" },
  { id: "fb-jokes", name: "03 · Inside Jokes", desc: "4 khung bong bóng thoại câu nói bất hủ & 2 ảnh khoảnh khắc" },
  { id: "fb-booth", name: "04 · Photobooth Madness", desc: "Dải 4 ảnh photobooth dọc giữa trang & 2 ảnh rời Take 01–02" },
  { id: "fb-map", name: "05 · The Hangout Map", desc: "4 điểm tụ tập quen thuộc & dải bản đồ doodle nối tuyến" },
  { id: "fb-adventures", name: "06 · No Plan, Just Go", desc: "Ảnh ngang lớn, 3 ảnh collage & 3 hộp hỏi đáp chuyến đi" },
  { id: "fb-chat", name: "07 · The Group Chat", desc: "Khung chat nhóm 5 bong bóng thoại & 3 thẻ thống kê chat" },
  { id: "fb-party", name: "08 · Party People", desc: "Ảnh tiệc chính, 3 ảnh nhỏ & 3 thẻ kỷ niệm bữa tiệc" },
  { id: "fb-energy", name: "09 · Best Friend Energy", desc: "Ảnh nhóm lớn, 2 khung giấy xé răng cưa & 3 hộp điền nhanh" },
  { id: "fb-finale", name: "10 · More To Come", desc: "Ảnh hoàng hôn, 3 dự định tương lai & Bucket List bấm tick" },
];

export const FAMILY_BESTIES_PAPERS: { id: string; name: string; bg: string }[] = [
  { id: "auto", name: "Tự động", bg: "#2855D9" },
  { id: "cobalt", name: "Xanh Cobalt", bg: "#2855D9" },
  { id: "lemon", name: "Vàng Chanh", bg: "#FFE44D" },
  { id: "cherry", name: "Đỏ Cherry", bg: "#F04452" },
  { id: "lime", name: "Xanh Lime", bg: "#B8E65C" },
  { id: "white", name: "Trắng Zine", bg: "#FFFFFF" },
];

export type FamilyGrandmaLayoutId =
  | "fg-cover"
  | "fg-table"
  | "fg-kitchen"
  | "fg-lunch"
  | "fg-garden"
  | "fg-traditions"
  | "fg-playdate"
  | "fg-picnic"
  | "fg-recipe"
  | "fg-home"
  | "fg-patchhouse"
  | "fg-tapestry"
  | "fg-apron"
  | "fg-tablecloth"
  | "fg-hoop"
  | "fg-clothesline"
  | "fg-playmat"
  | "fg-blanket"
  | "fg-sampler"
  | "fg-quilt";

export const FAMILY_GRANDMA_LAYOUTS: {
  id: FamilyGrandmaLayoutId;
  name: string;
  desc: string;
}[] = [
  { id: "fg-cover", name: "01 · Bìa Sunday at Grandma's", desc: "Bìa màu vàng bơ, khung ảnh vòm băng keo caro & 4 thẻ kỷ niệm" },
  { id: "fg-table", name: "02 · Around The Table", desc: "6 thẻ chân dung gia đình viền màu bất đối xứng quanh bàn ăn" },
  { id: "fg-kitchen", name: "03 · Grandma's Kitchen", desc: "2 ảnh lớn gian bếp, thẻ công thức bí mật & ghi chú mùi hương" },
  { id: "fg-lunch", name: "04 · Sunday Lunch", desc: "Bố cục 4 ảnh mâm cơm Chủ nhật, thẻ món ngon & đánh giá" },
  { id: "fg-garden", name: "05 · In The Garden", desc: "Khung ảnh vòm lớn, ảnh tròn & 3 mẩu giấy xé kỷ niệm khu vườn" },
  { id: "fg-traditions", name: "06 · Family Traditions", desc: "4 khối truyền thống gia đình xen kẽ ảnh & 2 thẻ ghi chú nhỏ" },
  { id: "fg-playdate", name: "07 · Cousins & Playdate", desc: "5 khung ảnh vui chơi tinh nghịch kèm thẻ câu nói đáng yêu" },
  { id: "fg-picnic", name: "08 · Afternoon Picnic", desc: "Ảnh picnic lớn, 2 ảnh phụ & danh sách Picnic Checklist bấm tick" },
  { id: "fg-recipe", name: "09 · A Recipe For Love", desc: "Thẻ công thức tình yêu, ảnh ấm áp & bức thư tay gửi cả nhà" },
  { id: "fg-home", name: "10 · Home Is Here", desc: "Ảnh gia đình cuối tuần, hộp điều biết ơn & lời nhắn hẹn gặp lại" },
  { id: "fg-patchhouse", name: "11 · Ngôi nhà chắp vá", desc: "Mái nhà caro đỏ cà chua, 4 ô cửa sổ phòng ảnh & nhãn gia đình" },
  { id: "fg-tapestry", name: "12 · Cây gia đình", desc: "Khung ảnh trung tâm, 2 nhánh chân dung nối cành lá & 4 thẻ ghi chú" },
  { id: "fg-apron", name: "13 · Túi tạp dề bếp", desc: "Nền caro vàng bơ, 2 túi khâu ảnh nấu ăn + công thức & 3 thẻ bếp" },
  { id: "fg-tablecloth", name: "14 · Khăn trải bàn & Khăn ăn", desc: "Viền caro xanh trời, ảnh mâm cơm chính & 4 khăn ăn gấp góc" },
  { id: "fg-hoop", name: "15 · Khung thêu vườn nhà", desc: "Khung thêu tròn lớn giữa trang & 3 gói hạt giống kỷ niệm" },
  { id: "fg-clothesline", name: "16 · Dây phơi kỷ niệm", desc: "2 dây phơi kẹp gỗ treo 4 mảnh vải truyền thống khác hình dáng" },
  { id: "fg-playmat", name: "17 · Thảm chơi & Bong bóng thoại", desc: "Ảnh game night, ảnh nhỏ nghiêng, bong bóng thoại & 3 thẻ trò chơi" },
  { id: "fg-blanket", name: "18 · Chăn picnic chắp vá", desc: "Chăn 4 ô họa tiết, ảnh chính + 2 ảnh nhỏ, checklist tick & Luggage Tag" },
  { id: "fg-sampler", name: "19 · Khung thêu công thức", desc: "Khung thêu chữ châm ngôn lớn, ảnh nướng bánh & công thức viết tay" },
  { id: "fg-quilt", name: "20 · Chăn kỷ niệm Quilt", desc: "4 mảng màu Quilt, 2 ảnh + Blank Quilt Patch & băng rôn chốt trang" },
];

export const FAMILY_GRANDMA_PAPERS: { id: string; name: string; bg: string }[] = [
  { id: "auto", name: "Tự động", bg: "#FFE69A" },
  { id: "butter", name: "Vàng Bơ", bg: "#FFE69A" },
  { id: "cream", name: "Kem Ấm", bg: "#FFF9ED" },
  { id: "mint", name: "Xanh Bạc Hà", bg: "#B8D8B5" },
  { id: "sky", name: "Xanh Trời", bg: "#A9D4E8" },
  { id: "pink", name: "Hồng Dâu", bg: "#F9D6D9" },
];

export type FamilyHeirloomLayoutId =
  | "fh-cover"
  | "fh-dear"
  | "fh-kitchen"
  | "fh-table"
  | "fh-garden"
  | "fh-rituals"
  | "fh-simple"
  | "fh-day"
  | "fh-happiness"
  | "fh-home"
  | "fh-medallion"
  | "fh-archgallery"
  | "fh-ledger"
  | "fh-radialtable"
  | "fh-geomflora"
  | "fh-occasions"
  | "fh-diagonal"
  | "fh-excursion"
  | "fh-statement"
  | "fh-archfinale";

export const FAMILY_HEIRLOOM_LAYOUTS: {
  id: FamilyHeirloomLayoutId;
  name: string;
  desc: string;
}[] = [
  { id: "fh-cover", name: "01 · Bìa The Art of Being Together", desc: "Khung kẻ đôi dập chìm, tiêu đề serif & ảnh fine-art kèm cành ô-liu" },
  { id: "fh-dear", name: "02 · The People We Hold Dear", desc: "Ảnh gia đình lớn có 4 góc kẹp ảnh, 3 chân dung so le & 4 cột ghi chú" },
  { id: "fh-kitchen", name: "03 · From Our Kitchen", desc: "Ảnh bếp lớn, cột Pantry Notes vẽ mực, công thức & Cooking Memories" },
  { id: "fh-table", name: "04 · A Place at the Table", desc: "Ảnh bàn ăn góc cao cỡ lớn, cột Table Notes đỏ rượu vang & 2 ảnh phụ" },
  { id: "fh-garden", name: "05 · The Garden We Remember", desc: "Ảnh vườn dọc cao, mẫu vật thực vật, 2 ảnh nhỏ & ghi chú khu vườn" },
  { id: "fh-rituals", name: "06 · The Rituals That Make Us", desc: "4 chương nghi lễ gia đình theo mùa kèm khung tròn & nến vẽ mực" },
  { id: "fh-simple", name: "07 · The Joy of Simple Days", desc: "Ảnh game night lớn kèm lời thoại, dải 3 ảnh dọc & 4 mục kỷ niệm" },
  { id: "fh-day", name: "08 · A Day to Remember", desc: "Tem điểm đến kiểu vé, ảnh picnic + đường đi bộ, ảnh dọc & 4 cột nhật ký" },
  { id: "fh-happiness", name: "09 · A Little Recipe for Happiness", desc: "4 dòng thơ lớn, ảnh thân mật & khung viết tay công thức hạnh phúc" },
  { id: "fh-home", name: "10 · Home, Always", desc: "Ảnh lớn + khung Reserved Frame chọn ảnh, thư Dearest ones & dấu sáp" },
  { id: "fh-medallion", name: "11 · Bìa Huy hiệu Kiến trúc", desc: "Nền xanh rừng sâu, khung bước mạ champagne & ảnh tròn huy hiệu trung tâm" },
  { id: "fh-archgallery", name: "12 · Phòng trưng bày Khung vòm", desc: "Ảnh vòm cao có biển tên khắc, ảnh tròn, ảnh khung bậc thang & 3 cột ghi chú" },
  { id: "fh-ledger", name: "13 · Sổ bếp Đêm & Nguyên liệu", desc: "Ảnh bếp lớn, dải nguyên liệu, công thức & cột Kitchen Ledger nền xanh rừng" },
  { id: "fh-radialtable", name: "14 · Bàn ăn Tròn 4 Góc ảnh", desc: "Ảnh bàn ăn tròn trung tâm, 4 ảnh chi tiết 01–04 bốn góc & ghi chú chia 7/5" },
  { id: "fh-geomflora", name: "15 · Vườn Hình học & Mùa hoa", desc: "Ảnh vườn dọc viền xanh rừng, 2 mảnh ảnh so le, thẻ mùa & khung ghi chú rộng" },
  { id: "fh-occasions", name: "16 · 4 Dịp Kỷ niệm Đêm", desc: "Nền xanh rừng, 4 cảnh độc lập: ảnh tròn, huy hiệu số 02, hộp quà & ảnh ngang" },
  { id: "fh-diagonal", name: "17 · Mặt phẳng Chéo & Đêm trò chơi", desc: "Nền đỏ rượu cắt chéo xanh rừng, ảnh game nghiêng, lời thoại & 3 thẻ trò chơi" },
  { id: "fh-excursion", name: "18 · Vé Dã ngoại & 3 Điểm dừng", desc: "Ảnh picnic chính, Excursion Ticket bấm tick, 2 điểm dừng phụ & lưới 4 ô" },
  { id: "fh-statement", name: "19 · Khung Tuyên ngôn Hạnh phúc", desc: "Nền xanh rừng, khung đỏ rượu chứa 4 câu châm ngôn, ảnh nhỏ & Personal Ledger" },
  { id: "fh-archfinale", name: "20 · Vòm Kiến trúc Kết sổ", desc: "Nền xanh rừng, khung vòm lớn bao ảnh gia đình, thư 3 cột & Future Frame chọn ảnh" },
];

export const FAMILY_HEIRLOOM_PAPERS: { id: string; name: string; bg: string }[] = [
  { id: "auto", name: "Tự động", bg: "#F7F4ED" },
  { id: "ivory", name: "Kem Ngà", bg: "#F7F4ED" },
  { id: "champagne", name: "Champagne", bg: "#FDF1DC" },
  { id: "sage", name: "Xanh Xô Thơm", bg: "#E6F2E4" },
  { id: "powder", name: "Xanh Phấn", bg: "#E5F0FA" },
  { id: "rose", name: "Hồng Đào", bg: "#FCECE8" },
  { id: "lavender", name: "Oải Hương", bg: "#EFEBF8" },
  { id: "apricot", name: "Cam Đào", bg: "#FBE8D6" },
  { id: "cobalt", name: "Xanh Đêm", bg: "#182B49" },
  { id: "forest", name: "Rừng Sâu", bg: "#1E352F" },
  { id: "plum", name: "Đỏ Rượu", bg: "#4A2530" },
];

export type EverydayLittleLayoutId =
  | "ll-cover"
  | "ll-morning"
  | "ll-commute"
  | "ll-corner"
  | "ll-people"
  | "ll-delicious"
  | "ll-hours"
  | "ll-afterhours"
  | "ll-memories"
  | "ll-closing"
  | "ll-chaos-cover"
  | "ll-not-morning";

export type EverydayDearLayoutId =
  | "de-cover"
  | "de-morning"
  | "de-transit"
  | "de-bakery"
  | "de-desk"
  | "de-golden"
  | "de-dinner"
  | "de-roxy"
  | "de-fragments"
  | "de-closing"
  | "de-seed-packet"
  | "de-greenhouse"
  | "de-balcony"
  | "de-two-seasons"
  | "de-tuesday-crumbs"
  | "de-botanical-breath"
  | "de-confessional"
  | "de-vine-curve"
  | "de-neighborhood-loop"
  | "de-daily-times"
  | "de-pocket-inventory"
  | "de-half-sunlight"
  | "de-quiet-eye"
  | "de-citrus-study"
  | "de-eight-thoughts"
  | "de-golden-weight"
  | "de-timetable"
  | "de-frosted-vellum"
  | "de-sunday-table"
  | "de-tiny-wonders"
  | "de-rainy-day";

export const EVERYDAY_LITTLE_LAYOUTS: {
  id: EverydayLittleLayoutId;
  name: string;
  desc: string;
}[] = [
  { id: "ll-cover", name: "01 · The Little Life", desc: "Bìa tạp chí full-bleed, tem tròn đỏ & mã vạch" },
  { id: "ll-morning", name: "02 · Slow Morning", desc: "Sáng chậm rãi, khung vàng bơ & nhật ký giờ" },
  { id: "ll-commute", name: "03 · On My Way", desc: "Đường đi làm, tuyến xanh Cobalt & 3 trạm ảnh" },
  { id: "ll-corner", name: "04 · My Little Corner", desc: "Góc bàn làm việc, 4 đánh số & chỉ mục đồ vật" },
  { id: "ll-people", name: "05 · People & Places", desc: "Người & quán quen, khối xanh Cobalt & trích dẫn" },
  { id: "ll-delicious", name: "06 · Something Delicious", desc: "Món ngon mỗi ngày & thẻ Tasting Notes vàng bơ" },
  { id: "ll-hours", name: "07 · Between The Hours", desc: "Khoảng lặng chiều nắng, khoảng thở & 3 ảnh" },
  { id: "ll-afterhours", name: "08 · After Hours", desc: "Đêm muộn nền than chì, khối xanh & đèn ấm" },
  { id: "ll-memories", name: "09 · Random Memories", desc: "Lưới lưu trữ 6 ô ARC-01 đến ARC-06 kiểu Thụy Sĩ" },
  { id: "ll-closing", name: "10 · Life Goes On", desc: "Trang kết tĩnh lặng, ảnh khung lớn & colophon" },
  { id: "ll-chaos-cover", name: "11 · Kind of Chaos", desc: "Bìa phong cách Oops!, tiêu đề lệch & mũi tên vẽ tay" },
  { id: "ll-not-morning", name: "12 · Not A Morning Person", desc: "Khung chữ L, tiêu đề nghiêng & dải báo thức" },
];

export const EVERYDAY_LITTLE_PAPERS: { id: string; name: string; bg: string }[] = [
  { id: "auto", name: "Mặc định bố cục", bg: "#FFF9EE" },
  { id: "cream", name: "Kem nắng sớm", bg: "#FFF9EE" },
  { id: "oat", name: "Giấy yến mạch", bg: "#FAF4E9" },
  { id: "butter", name: "Vàng bơ ấm", bg: "#F6D96B" },
  { id: "cobalt", name: "Xanh Cobalt", bg: "#2855D9" },
  { id: "charcoal", name: "Than chì đêm", bg: "#252525" },
  { id: "blush", name: "Hồng kẹo bông", bg: "#F5A9B8" },
  { id: "powder", name: "Xanh phấn dịu", bg: "#C5D9F2" },
  { id: "sage", name: "Xanh lá nhạt", bg: "#B9C8A8" },
];

export const EVERYDAY_DEAR_LAYOUTS: {
  id: EverydayDearLayoutId;
  name: string;
  desc: string;
}[] = [
  { id: "de-cover", name: "01 · Dear Everyday", desc: "Bìa giấy lanh, tờ giấy xé, tem đỏ & kẹp đồng" },
  { id: "de-morning", name: "02 · Today Started Like This", desc: "Trang vở kẻ dòng, hóa đơn cà phê & giấy nhớ vàng" },
  { id: "de-transit", name: "03 · Transit & In-Between", desc: "Giấy chấm bi, dải xanh lam & vé xe buýt Metro" },
  { id: "de-bakery", name: "04 · The Corner Bakery", desc: "Nền xô thơm, danh sách việc cần làm & giỏ cam" },
  { id: "de-desk", name: "05 · Afternoon Desk", desc: "Giấy Kraft thô, giấy ô vuông 3:30 PM & trích dẫn sách" },
  { id: "de-golden", name: "06 · Golden Hour Walk", desc: "Dải giấy đất nung, nhật ký thời tiết & lá vẽ tay" },
  { id: "de-dinner", name: "07 · Dinner for One (or Two)", desc: "Sổ kẻ ngang, hóa đơn siêu thị & thẻ công thức Pasta" },
  { id: "de-roxy", name: "08 · Late Show at the Roxy", desc: "Nền xanh lam tối, vé rạp phim Roxy & ghế nhung đỏ" },
  { id: "de-fragments", name: "09 · Pocket Fragments", desc: "Giấy ô vuông, dấu KEEP & bộ sưu tập mảnh giấy nhỏ" },
  { id: "de-closing", name: "10 · Still Here, Still Ordinary", desc: "Tờ xanh lam đêm, đèn ngủ & dấu END OF VOL. 01" },
  { id: "de-seed-packet", name: "11 · Field Notes & Seed Packet", desc: "3 ảnh tem nhỏ, dấu lưu trữ xanh & túi hạt giống góc phải" },
  { id: "de-greenhouse", name: "12 · Deep Inside the Greenhouse", desc: "Ảnh tràn trang, góc giấy xé chéo, nhãn giờ đỏ & băng keo xanh" },
  { id: "de-balcony", name: "13 · Five Minutes on the Balcony", desc: "Số 05 lớn bên trái, 4 ảnh đổ bậc bên phải & mũi tên xanh" },
  { id: "de-two-seasons", name: "14 · Walking Through Two Seasons", desc: "Dải vàng bơ chữ dọc, ảnh dải đứng 100%, tem FRESH đỏ & tản văn" },
  { id: "de-tuesday-crumbs", name: "15 · Pocket Crumbs of a Tuesday", desc: "7 mảnh ảnh xé đa giác nối chòm sao xanh & khung đỏ góc trái" },
  { id: "de-botanical-breath", name: "16 · B is for Botanical Breath", desc: "Chữ SLOW BLOOM khổng lồ, nhánh bạch đàn, 1 ảnh nhỏ & tuyên ngôn" },
  { id: "de-confessional", name: "17 · Handwritten Confessional", desc: "Trang vở kẻ dòng khoét ô giấy xé lộ ảnh & chữ viết tay bôi vàng" },
  { id: "de-vine-curve", name: "18 · The Living S-Curve Vine", desc: "Dây thường xuân uốn chữ S, ảnh oval, khung vòm & ảnh vuông lệch" },
  { id: "de-neighborhood-loop", name: "19 · Looping Around the Neighborhood", desc: "Bản đồ màu nước, đường dạo nét đứt, la bàn, 4 ảnh & bảng giờ xe" },
  { id: "de-daily-times", name: "20 · The Little Times (Ed. 09)", desc: "Báo tường rách góc vàng, ảnh đen trắng chồng ảnh màu & bút đỏ" },
  { id: "de-pocket-inventory", name: "21 · Inventory of a Good Afternoon", desc: "Bảng vật phẩm #01–#07: vé tàu, tem cam, túi trà, 2 ảnh cắt & túi bánh" },
  { id: "de-half-sunlight", name: "22 · Half-Hidden Sunlight", desc: "Màn giấy xô thơm xé dọc, vở kẻ góc phải, tiêu đề chia màu & kẹp đỏ" },
  { id: "de-quiet-eye", name: "23 · The Quiet Eye of the Day", desc: "4 dải ảnh ôm sát 4 cạnh & khoảng thở trắng tĩnh lặng giữa trang" },
  { id: "de-citrus-study", name: "24 · Field Study: Citrus & Leaf", desc: "Thước đo lề trái, ảnh mẫu vật, 5 vệt màu gouache & ghi chú cảm giác" },
  { id: "de-eight-thoughts", name: "25 · One Moment, Eight Thoughts", desc: "Vòng cọ vàng, 1 ảnh nghiêng ở tâm & 8 dòng ký ức xoay quanh" },
  { id: "de-golden-weight", name: "26 · Weight of a Golden Afternoon", desc: "Khoảng trống rộng phía trên, 2 ảnh ngang dồn đáy & tiêu đề lớn" },
  { id: "de-timetable", name: "27 · Hours That Stretched & Shrank", desc: "Trục giờ vẽ tay xanh, 3 dải ảnh ngang, hóa đơn bánh & hoa ép" },
  { id: "de-frosted-vellum", name: "28 · Through Frosted Paper", desc: "2 ảnh lớn dưới lớp giấy can mờ, dương xỉ sắc nét & tem POSTE đỏ" },
  { id: "de-sunday-table", name: "29 · Sunday Morning Table", desc: "Khăn trải bàn vải lanh, hương thảo, 2 ảnh in rời, nhãn giá & khăn vàng" },
  { id: "de-tiny-wonders", name: "30 · Zooming In on Tiny Wonders", desc: "Dải phim Kodak 400 chéo 5 khung, kính lúp tròn lớn & dấu bút sáp đỏ" },
  { id: "de-rainy-day", name: "31 · Kept for a Rainy Day", desc: "Phong bì xanh xô thơm góc trái, 2 ảnh & thư vàng tràn ra, dấu bưu điện" },
];


export type EverydayMorningLayoutId =
  | "em-horizon"
  | "em-telemetry"
  | "em-diptych"
  | "em-table04"
  | "em-breakfast"
  | "em-contact-sheet"
  | "em-film-notes"
  | "em-lake-obs"
  | "em-willow-journal"
  | "em-conversations"
  | "em-chronicle"
  | "em-route-map"
  | "em-timeline"
  | "em-specimen-grid"
  | "em-overlapping"
  | "em-still-life"
  | "em-epilogue"
  | "em-colophon";

export const EVERYDAY_MORNING_LAYOUTS: {
  id: EverydayMorningLayoutId;
  name: string;
  desc: string;
  slots: number;
}[] = [
  { id: "em-horizon", name: "01 · First Light Horizon", desc: "Ảnh bình minh tràn trang & tem tọa độ 06:42 AM", slots: 1 },
  { id: "em-telemetry", name: "02 · Telemetry Index", desc: "Bảng thời tiết, ghi chú 35mm & ảnh khung đứng", slots: 1 },
  { id: "em-diptych", name: "03 · Arrival Diptych", desc: "Chia 7:5 mặt tiền quán cà phê & ảnh cận cảnh", slots: 2 },
  { id: "em-table04", name: "04 · Table No. 04", desc: "3 ảnh bậc thang chéo & thực đơn sáng xoay nghiêng", slots: 3 },
  { id: "em-breakfast", name: "05 · Breakfast Record", desc: "Ảnh bữa sáng góc cao, thẻ cảm giác & hóa đơn nhiệt", slots: 1 },
  { id: "em-contact-sheet", name: "06 · 35mm Contact Sheet", desc: "Tờ phim Kodak Portra 400 đen với 12 khung ảnh", slots: 12 },
  { id: "em-film-notes", name: "07 · Film Strips & Notes", desc: "4 dải phim ngang kèm mốc giờ & ghi chú tư thế", slots: 4 },
  { id: "em-lake-obs", name: "08 · The Lake Observation", desc: "Ảnh mặt hồ rộng & 3 lát cắt sắc nước lệch tầng", slots: 4 },
  { id: "em-willow-journal", name: "09 · Willow Bokeh & Journal", desc: "Nền ảnh mờ ảo, nhật ký tay & ảnh kẹp ghim giấy", slots: 2 },
  { id: "em-conversations", name: "10 · Small Conversations", desc: "Báo khổ rộng 3 cột trích lời thoảng qua & 2 ảnh phố", slots: 2 },
  { id: "em-chronicle", name: "11 · Personal Chronicle", desc: "Bài tùy bút 2 cột kèm 2 chú thích ảnh dạng tem", slots: 2 },
  { id: "em-route-map", name: "12 · Cartographic Route", desc: "Bản đồ vector vòng hồ 2.4 km & 4 ảnh trạm dừng", slots: 4 },
  { id: "em-timeline", name: "13 · Chronological Timeline", desc: "Trục thời gian dọc 4 mốc đường về kèm ảnh nhỏ", slots: 4 },
  { id: "em-specimen-grid", name: "14 · Archival Specimen Grid", desc: "Lưới 6 mẫu vật bảo tàng: vé xe, lá liễu, vỏ phim", slots: 0 },
  { id: "em-overlapping", name: "15 · Overlapping Prints", desc: "5 bản in phòng tối xếp chồng & mục lục 5 cột", slots: 5 },
  { id: "em-still-life", name: "16 · What Remains (Plate 16)", desc: "Trang tĩnh vật tối giản với khung ảnh lớn chính giữa", slots: 1 },
  { id: "em-epilogue", name: "17 · Split Epilogue", desc: "Ảnh cửa sổ nhìn ra đông & lời kết 2 cột ký tay", slots: 1 },
  { id: "em-colophon", name: "18 · Master Colophon", desc: "Mục lục cuộn phim 10 chương & con dấu lưu trữ", slots: 0 },
];

export const EVERYDAY_MORNING_PAPERS: { id: string; name: string; bg: string }[] = [
  { id: "auto", name: "Mặc định bố cục", bg: "#F7F5F0" },
  { id: "paper", name: "Giấy trắng dịu", bg: "#F7F5F0" },
  { id: "warmgrey", name: "Xám ấm lưu trữ", bg: "#E8E4DC" },
  { id: "lakeblue", name: "Xanh hồ sâu", bg: "#1D3549" },
  { id: "denim", name: "Xanh denim nhạt", bg: "#D7E0E6" },
  { id: "sunshine", name: "Vàng nắng sớm", bg: "#F5EBD0" },
  { id: "graphite", name: "Đen than phim", bg: "#1E2022" },
  { id: "linen", name: "Sợi bông ngà", bg: "#EFECE4" },
];


export type EverydayOlddaysLayoutId =
  | "od-cover"
  | "od-prologue"
  | "od-alley-map"
  | "od-alley-study"
  | "od-morning-axis"
  | "od-breakfast-ledger"
  | "od-grocery"
  | "od-shelves"
  | "od-home-spread"
  | "od-contact-sheet"
  | "od-riding-home"
  | "od-radio-afternoon"
  | "od-rainy-study"
  | "od-rainy-postcard"
  | "od-specimens"
  | "od-chronicle"
  | "od-gestures"
  | "od-epilogue";

export const EVERYDAY_OLDDAYS_LAYOUTS: {
  id: EverydayOlddaysLayoutId;
  name: string;
  desc: string;
  slots: number;
}[] = [
  { id: "od-cover", name: "01 · Somewhere in the Old Days", desc: "Ảnh bìa phim 35mm tràn trang & tem ngày 99 05 14", slots: 1 },
  { id: "od-prologue", name: "02 · Prologue & Postage", desc: "Lời tựa 3 dòng, tem bưu chính 400đ & ảnh thềm nhà", slots: 1 },
  { id: "od-alley-map", name: "03 · The Little Neighborhood", desc: "Bản đồ con hẻm vẽ tay & 3 ảnh Đầu ngõ – Gốc bàng – Số 14", slots: 3 },
  { id: "od-alley-study", name: "04 · Geometric Alley Study", desc: "Dải xanh xô thơm, ảnh dải ngang, cửa chớp & gạch bông", slots: 3 },
  { id: "od-morning-axis", name: "05 · Morning Routine Axis", desc: "Trục giờ dọc 06:15–07:30 bánh mì, cà phê phin & xe đạp", slots: 4 },
  { id: "od-breakfast-ledger", name: "06 · Cà Phê & Vé Giữ Xe", desc: "Ảnh bữa sáng cùng vé giữ xe 500đ & sổ tay ghi tiền", slots: 1 },
  { id: "od-grocery", name: "07 · Tiệm Tạp Hóa Cô Ba", desc: "Giấy kẻ ngang, 2 ảnh nghiêng, hóa đơn giấy than & kẹo me", slots: 2 },
  { id: "od-shelves", name: "08 · Stacked on Wooden Shelves", desc: "Lưới kệ gỗ kiểu Thụy Sĩ 3 hàng sắc mù tạt–xô thơm–rêu", slots: 4 },
  { id: "od-home-spread", name: "09 · Home Is Here", desc: "Ảnh phòng ăn tràn trái & 2 khung ảnh TV CRT, đài radio", slots: 3 },
  { id: "od-contact-sheet", name: "10 · After School Contact Sheet", desc: "Tờ phim Kodak ColorPlus 200 đen 9 khung 14A–22A", slots: 9 },
  { id: "od-riding-home", name: "11 · Riding Home at Five", desc: "Sổ nắng chiều, nét vẽ chuông xe đạp & 4 ảnh dán băng keo", slots: 4 },
  { id: "od-radio-afternoon", name: "12 · Radio Afternoons", desc: "Dải báo cũ xé dọc, 2 ảnh trưa hè & bìa băng cassette", slots: 2 },
  { id: "od-rainy-study", name: "13 · Rainy Afternoon", desc: "Nền xanh trời mưa tối giản, ảnh đứng & ghi chú máy chữ", slots: 1 },
  { id: "od-rainy-postcard", name: "14 · Dusk After Rain Postcard", desc: "Ảnh con hẻm sau mưa & mặt sau bưu thiếp Việt Nam 90s", slots: 1 },
  { id: "od-specimens", name: "15 · Things We Used to Keep", desc: "Lưới bảo tàng 6 kỷ vật ngăn kéo gia đình (OBJ.01–06)", slots: 6 },
  { id: "od-chronicle", name: "16 · The Neighborhood Chronicle", desc: "Nhật báo khu phố 3 cột năm 1999 kèm ảnh gánh hàng & mèo", slots: 2 },
  { id: "od-gestures", name: "17 · Just Another Day — Gestures", desc: "Nền xanh rêu trầm với 5 ảnh in ngày cam đỏ 99 06–08", slots: 5 },
  { id: "od-epilogue", name: "18 · A Memory to Keep", desc: "Trang thư tay kẻ dòng, ảnh nắng chiều & con dấu lưu trữ", slots: 1 },
];

export const EVERYDAY_OLDDAYS_PAPERS: { id: string; name: string; bg: string }[] = [
  { id: "auto", name: "Mặc định bố cục", bg: "#F4EFE6" },
  { id: "cream", name: "Giấy kem cũ", bg: "#F4EFE6" },
  { id: "sand", name: "Cát ấm báo cũ", bg: "#DFCEB4" },
  { id: "sage", name: "Xanh lá xô thơm", bg: "#8FA18E" },
  { id: "deepgreen", name: "Xanh rêu trầm", bg: "#2F483E" },
  { id: "rainsky", name: "Xanh trời mưa", bg: "#DCE6EC" },
  { id: "sunlit", name: "Nắng chiều nhạt", bg: "#F7F0DC" },
  { id: "charcoal", name: "Đen than phim", bg: "#242422" },
];

export const EVERYDAY_DEAR_PAPERS: { id: string; name: string; bg: string }[] = [
  { id: "auto", name: "Mặc định bố cục", bg: "#E9DDC8" },
  { id: "linen", name: "Vải lanh be", bg: "#E9DDC8" },
  { id: "ivory", name: "Kem chấm giấy", bg: "#F4EBDD" },
  { id: "dotgrid", name: "Chấm bi be", bg: "#E9DDC8" },
  { id: "sage", name: "Xanh xô thơm", bg: "#B7C3A5" },
  { id: "kraft", name: "Giấy Kraft thô", bg: "#E3D3B8" },
  { id: "watercolor", name: "Màu nước ngà", bg: "#F4EBDD" },
  { id: "ledger", name: "Sổ kẻ ngang", bg: "#E9DDC8" },
  { id: "dustyblue", name: "Xanh lam chiều", bg: "#7892A5" },
  { id: "graph", name: "Ô vuông ngà", bg: "#F4EBDD" },
];

export type FamilyHoursLayoutId =
  | "fk-cover"
  | "fk-portraits"
  | "fk-everyday"
  | "fk-dinner"
  | "fk-places"
  | "fk-objects"
  | "fk-laughs"
  | "fk-dreams"
  | "fk-letter"
  | "fk-closing";

export const FAMILY_HOURS_LAYOUTS: {
  id: FamilyHoursLayoutId;
  name: string;
  desc: string;
}[] = [
  { id: "fk-cover", name: "01 · Bìa The Hours We Keep", desc: "Gáy đỏ rượu, ảnh cắt lệch & dấu sáp HK" },
  { id: "fk-portraits", name: "02 · The Portrait Study", desc: "4 chân dung, trích dẫn & sổ Keeper's Notes" },
  { id: "fk-everyday", name: "03 · Ordinary Kind of Magic", desc: "Ảnh đời thường, ghi chú lề & 2 ảnh nhỏ" },
  { id: "fk-dinner", name: "04 · Tables, Talks & Evenings", desc: "Bàn tiệc, thực đơn gấp đôi & 4 ghi chú" },
  { id: "fk-places", name: "05 · Places That Feel Like Ours", desc: "Phố châu Âu, tuyến đường nét đứt & lá ép" },
  { id: "fk-objects", name: "06 · Little Things We Remember", desc: "Ảnh tĩnh vật & 6 nhãn chú thích vellum" },
  { id: "fk-laughs", name: "07 · A Thousand Little Laughs", desc: "5 ảnh polaroid nghiêng tự nhiên & băng keo" },
  { id: "fk-dreams", name: "08 · Somewhere, Someday", desc: "Ảnh biển, 3 ghi chú điểm đến & khung chờ" },
  { id: "fk-letter", name: "09 · A Note For You", desc: "Thư tay giấy vellum gấp đôi & dấu sáp IX" },
  { id: "fk-closing", name: "10 · Always, In Some Way", desc: "Ảnh vòm kết sổ, monogram A&F & dấu sáp X" },
];

export const FAMILY_HOURS_PAPERS: { id: string; name: string; bg: string }[] = [
  { id: "auto", name: "Tự động", bg: "#FEF9F1" },
  { id: "ivory", name: "Kem Ngà", bg: "#FEF9F1" },
  { id: "vellum", name: "Giấy Vellum", bg: "#F8F3EB" },
  { id: "blush", name: "Hồng Phấn", bg: "#FCEEF2" },
  { id: "champagne", name: "Champagne", bg: "#FBF1DE" },
  { id: "mauve", name: "Tím Khói", bg: "#F2ECF2" },
  { id: "sage", name: "Xanh Nhạt", bg: "#EDF3EC" },
  { id: "burgundy", name: "Đỏ Rượu Đậm", bg: "#3E1F2A" },
  { id: "plum", name: "Mận Đêm", bg: "#231924" },
];

export type PetCoutureLayoutId =
  | "cout-cover"
  | "cout-elegance"
  | "cout-profile"
  | "cout-accessories"
  | "cout-monochrome"
  | "cout-campaign"
  | "cout-runway"
  | "cout-details"
  | "cout-collection"
  | "cout-icon";

export const PET_COUTURE_LAYOUTS: {
  id: PetCoutureLayoutId;
  name: string;
  desc: string;
}[] = [
  { id: "cout-cover", name: "01 · Bìa Paw Couture", desc: "Bìa đen tuyền, tiêu đề lớn & dòng giới thiệu số báo" },
  { id: "cout-elegance", name: "02 · Gương Mặt Thanh Lịch", desc: "Chân dung cận cảnh, tiêu đề serif nghiêng & khoảng thở" },
  { id: "cout-profile", name: "03 · Hồ Sơ Phong Cách", desc: "Ảnh toàn thân, bảng thông số thời trang & ảnh chi tiết" },
  { id: "cout-accessories", name: "04 · Phụ Kiện Thượng Lưu", desc: "Bộ ảnh phụ kiện vòng cổ, khăn lụa & đệm linen" },
  { id: "cout-monochrome", name: "05 · Biểu Tượng Đen Trắng", desc: "Bộ ảnh đen trắng tương phản cao & trích dẫn nghệ thuật" },
  { id: "cout-campaign", name: "06 · Chiến Dịch Couture", desc: "Trang quảng cáo đỏ rượu vang, khung vàng champagne" },
  { id: "cout-runway", name: "07 · Hàng Ghế Đầu", desc: "3 khung ảnh sàn diễn Look 01–03 & chú thích nghiêng" },
  { id: "cout-details", name: "08 · Chi Tiết Xa Xỉ", desc: "Lưới ảnh macro ánh mắt, chất liệu & khóa kim loại" },
  { id: "cout-collection", name: "09 · Bộ Sưu Tập Riêng", desc: "Phòng trưng bày 4 khung đa tỷ lệ đánh số lớn" },
  { id: "cout-icon", name: "10 · Biểu Tượng Mãi Mãi", desc: "Poster kết đen–vàng champagne & viền mảnh sang trọng" },
];

export const PET_COUTURE_PAPERS: { id: string; name: string; bg: string }[] = [
  { id: "auto", name: "Theo trang", bg: "#171717" },
  { id: "noir", name: "Noir Đen", bg: "#171717" },
  { id: "ivory", name: "Ngà Ấm", bg: "#F4F0E8" },
  { id: "burgundy", name: "Rượu Vang", bg: "#692F3B" },
];

export type PetWildLayoutId =
  | "ww-cover"
  | "ww-species"
  | "ww-garden"
  | "ww-wings"
  | "ww-macro"
  | "ww-habitat"
  | "ww-bloom"
  | "ww-fieldnotes"
  | "ww-seasons"
  | "ww-epilogue";

export const PET_WILD_LAYOUTS: {
  id: PetWildLayoutId;
  name: string;
  desc: string;
}[] = [
  { id: "ww-cover", name: "01 · Bìa Wild & Wonder", desc: "Bìa tạp chí thiên nhiên, khung vòm & nét vẽ thực vật" },
  { id: "ww-species", name: "02 · Hồ Sơ Loài Vật", desc: "Bản mẫu tự nhiên học, tên Latin & bảng đặc điểm" },
  { id: "ww-garden", name: "03 · Khu Vườn Bí Mật", desc: "Collage hoa ép bất đối xứng, viền xé & thẻ tiêu bản" },
  { id: "ww-wings", name: "04 · Thế Giới Đôi Cánh", desc: "Nghiên cứu cánh chim/bướm, tiêu bản bảo tàng & sơ đồ gân cánh" },
  { id: "ww-macro", name: "05 · Chi Tiết Tự Nhiên", desc: "Bộ ảnh cận cảnh 1:1 mắt, đệm chân, lá sương & vảy cánh" },
  { id: "ww-habitat", name: "06 · Nơi Hoang Dã Sống", desc: "Ảnh toàn cảnh sinh cảnh, đường đồng mức & 3 thẻ hệ sinh thái" },
  { id: "ww-bloom", name: "07 · Hoa Nở & Dấu Chân", desc: "Khung tròn sắc hồng đất dịu dàng & chân dung giữa hoa dại" },
  { id: "ww-fieldnotes", name: "08 · Sổ Tay Điền Dã", desc: "Giấy chấm bi quan sát, nhật ký dấu chân & ký họa giải phẫu" },
  { id: "ww-seasons", name: "09 · Bốn Mùa Sự Sống", desc: "4 dải màu Xuân · Hạ · Thu · Đông cân đối theo mùa" },
  { id: "ww-epilogue", name: "10 · Thế Giới Hoang Dã", desc: "Trang kết giàu khoảng thở, ảnh rộng & nhành lá vẽ tay" },
];

export const PET_WILD_PAPERS: { id: string; name: string; bg: string }[] = [
  { id: "ivory", name: "Ngà Mỹ Thuật", bg: "#F3EFE3" },
  { id: "moss", name: "Rêu Mờ (Moss)", bg: "#ECEFE5" },
  { id: "rose", name: "Hồng Đất (Rose)", bg: "#F6EDE6" },
  { id: "field", name: "Giấy Chấm Bi", bg: "#F3EFE3" },
];

export type PetClubLayoutId =
  | "pc-cover"
  | "pc-character"
  | "pc-moods"
  | "pc-awards"
  | "pc-colorstudy"
  | "pc-play"
  | "pc-members"
  | "pc-chaos"
  | "pc-archive"
  | "pc-bff";

export const PET_CLUB_LAYOUTS: {
  id: PetClubLayoutId;
  name: string;
  desc: string;
}[] = [
  { id: "pc-cover", name: "01 · Bìa Pet Club", desc: "Bìa tạp chí Cobalt, khung vòm & thẻ thành viên" },
  { id: "pc-character", name: "02 · Nhân Vật Chính", desc: "Poster giới thiệu, 4 thẻ thông số & điểm năng lượng" },
  { id: "pc-moods", name: "03 · Tâm Trạng Hôm Nay", desc: "4 biểu cảm khung hình khác nhau & bóng thoại comic" },
  { id: "pc-awards", name: "04 · Giải Thưởng Thú Cưng", desc: "Bục trao 5 giải thưởng hài hước & huy hiệu" },
  { id: "pc-colorstudy", name: "05 · Khối Màu Pop Art", desc: "Bố cục Mondrian 5 khối màu & ảnh cận cảnh" },
  { id: "pc-play", name: "06 · Chơi Đùa & Hành Động", desc: "Ảnh hành động trung tâm, mũi tên vẽ tay & 3 hoạt động" },
  { id: "pc-members", name: "07 · Hội Viên Pet Club", desc: "Danh bạ 6 thẻ thành viên đầy màu sắc" },
  { id: "pc-chaos", name: "08 · Chế Độ Quậy Phá", desc: "Scrapbook nghiêng năng động, bóng thoại & nhật ký sự cố" },
  { id: "pc-archive", name: "09 · Lưu Trữ Niềm Vui", desc: "Collage khung màu đa tỷ lệ & thẻ ghi chú kỷ niệm" },
  { id: "pc-bff", name: "10 · Best Friends Forever", desc: "Poster kết Cobalt nổi bật & lời nhắn ký tên" },
];

export const PET_CLUB_PAPERS: { id: string; name: string; bg: string }[] = [
  { id: "auto", name: "Theo trang", bg: "#FFF6E8" },
  { id: "cream", name: "Warm Cream", bg: "#FFF6E8" },
  { id: "cobalt", name: "Cobalt Pop", bg: "#3155D9" },
  { id: "butter", name: "Butter Yellow", bg: "#F6D85B" },
];

export type PetPostcardsLayoutId =
  | "pp-cover"
  | "pp-passport"
  | "pp-postcards"
  | "pp-roadtrip"
  | "pp-tickets"
  | "pp-stamps"
  | "pp-letter"
  | "pp-explorer"
  | "pp-transit"
  | "pp-home";

export const PET_POSTCARDS_LAYOUTS: {
  id: PetPostcardsLayoutId;
  name: string;
  desc: string;
}[] = [
  { id: "pp-cover", name: "01 · Bìa bưu thiếp", desc: "Viền airmail sọc đỏ xanh, dấu bưu điện & lời chào" },
  { id: "pp-passport", name: "02 · Hộ chiếu thú cưng", desc: "Bìa xanh navy, ảnh thẻ 3:4 & 3 dấu visa chéo" },
  { id: "pp-postcards", name: "03 · Bưu thiếp muôn nơi", desc: "3 tấm bưu thiếp 3 phong cách trên nền giấy kraft" },
  { id: "pp-roadtrip", name: "04 · Nhật ký road trip", desc: "Bản đồ lộ trình đứt nét, ảnh lớn & cuống hành trình" },
  { id: "pp-tickets", name: "05 · Vé cho chuyến đi", desc: "3 kiểu vé tàu, xe & phà răng cưa xếp lớp" },
  { id: "pp-stamps", name: "06 · Bộ sưu tập tem", desc: "6 con tem răng cưa kèm mệnh giá & địa danh" },
  { id: "pp-letter", name: "07 · Thư gửi bạn thân", desc: "Ảnh chân dung + giấy thư kẻ dòng viết tay ấm áp" },
  { id: "pp-explorer", name: "08 · Nhà thám hiểm nhỏ", desc: "Collage 4 khung năng động, dấu chân & thẻ địa điểm" },
  { id: "pp-transit", name: "09 · Ký ức trên đường", desc: "Dải phim 35mm ngang xanh navy & ghi chú cuộn phim" },
  { id: "pp-home", name: "10 · Địa chỉ: Về nhà", desc: "Mặt sau bưu thiếp airmail, lời kết & địa chỉ hồi âm" },
];

export const PET_POSTCARDS_PAPERS: { id: string; name: string; bg: string }[] = [
  { id: "aged", name: "Giấy cũ (Aged)", bg: "#F1E7D3" },
  { id: "cream", name: "Kem ấm (Cream)", bg: "#FAF4E8" },
  { id: "kraft", name: "Giấy Kraft", bg: "#DFC9A6" },
  { id: "navy", name: "Xanh Navy cổ", bg: "#263B52" },
];

export type PetEditorialLayoutId =
  | "pet-cover"
  | "pet-profile"
  | "pet-moments"
  | "pet-day"
  | "pet-details"
  | "pet-favorites"
  | "pet-outdoors"
  | "pet-photobooth"
  | "pet-remember"
  | "pet-forever";

export const PET_EDITORIAL_LAYOUTS: {
  id: PetEditorialLayoutId;
  name: string;
  desc: string;
}[] = [
  { id: "pet-cover", name: "01 · Bìa tạp chí", desc: "Bìa Pet Life với ảnh đứng & tiêu đề serif lớn" },
  { id: "pet-profile", name: "02 · Hồ sơ thú cưng", desc: "Chân dung full-height, tiểu sử & thông số" },
  { id: "pet-moments", name: "03 · Khoảnh khắc nhỏ", desc: "Collage tự do bất đối xứng & ghi chú tay" },
  { id: "pet-day", name: "04 · Một ngày cùng nhau", desc: "Nhịp sống sáng–tối đan xen 4 khung tỉ lệ" },
  { id: "pet-details", name: "05 · Chi tiết đáng yêu", desc: "Cận cảnh bàn chân, mắt, lông & khoảng thở" },
  { id: "pet-favorites", name: "06 · Món đồ yêu thích", desc: "3 cụm đồ chơi, góc ngủ & thói quen so le" },
  { id: "pet-outdoors", name: "07 · Dạo chơi ngoài trời", desc: "Ảnh toàn cảnh panorama, tọa độ & nhật ký" },
  { id: "pet-photobooth", name: "08 · Dải phim 35mm", desc: "Dải phim dọc 4 biểu cảm phong cách analog" },
  { id: "pet-remember", name: "09 · Điều muốn nhớ mãi", desc: "Chân dung, ảnh góc nhỏ & 3 dòng nhật ký" },
  { id: "pet-forever", name: "10 · Mãi trong tim", desc: "Trang kết điện ảnh tràn viền & lời nhắn" },
];

export const PET_EDITORIAL_PAPERS: { id: string; name: string; bg: string }[] = [
  { id: "ivory", name: "Ngà ấm (Ivory)", bg: "#F7F5EF" },
  { id: "beige", name: "Be mềm (Beige)", bg: "#E9E2D7" },
  { id: "linen", name: "Vải lanh (Linen)", bg: "#F2ECE2" },
  { id: "charcoal", name: "Than chì (Dark)", bg: "#292929" },
];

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
  if (pg.extras?.templateId === "family-heirloom") return "family-heirloom";
  if (pg.extras?.templateId === "family-hours") return "family-hours";
  if (pg.extras?.templateId === "everyday-little") return "everyday-little";
  if (pg.extras?.templateId === "everyday-dear") return "everyday-dear";
  if (pg.extras?.templateId === "everyday-morning") return "everyday-morning";
  if (pg.extras?.templateId === "everyday-olddays") return "everyday-olddays";
  if (pg.extras?.templateId === "family-grandma") return "family-grandma";
  if (pg.extras?.templateId === "family-besties") return "family-besties";
  if (pg.extras?.templateId === "family-world") return "family-world";
  if (pg.extras?.templateId === "love-cosmos") return "love-cosmos";
  if (pg.extras?.templateId === "love-green") return "love-green";
  if (pg.extras?.templateId === "love-night") return "love-night";
  if (pg.extras?.templateId === "love-sunday") return "love-sunday";
  if (pg.extras?.templateId === "love-story") return "love-story";
  if (pg.extras?.templateId === "pet-couture") return "pet-couture";
  if (pg.extras?.templateId === "pet-wild") return "pet-wild";
  if (pg.extras?.templateId === "pet-club") return "pet-club";
  if (pg.extras?.templateId === "pet-postcards") return "pet-postcards";
  if (pg.extras?.templateId === "pet-editorial") return "pet-editorial";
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

export function getPetEditorialLayout(pg: WrapbookPage, index: number): PetEditorialLayoutId {
  const raw = pg.extras?.petLayout as PetEditorialLayoutId | undefined;
  if (raw && PET_EDITORIAL_LAYOUTS.some((l) => l.id === raw)) return raw;
  return PET_EDITORIAL_LAYOUTS[index % PET_EDITORIAL_LAYOUTS.length].id;
}

export function getPetPostcardsLayout(pg: WrapbookPage, index: number): PetPostcardsLayoutId {
  const raw = pg.extras?.ppLayout as PetPostcardsLayoutId | undefined;
  if (raw && PET_POSTCARDS_LAYOUTS.some((l) => l.id === raw)) return raw;
  return PET_POSTCARDS_LAYOUTS[index % PET_POSTCARDS_LAYOUTS.length].id;
}

export function getPetClubLayout(pg: WrapbookPage, index: number): PetClubLayoutId {
  const raw = pg.extras?.pcLayout as PetClubLayoutId | undefined;
  if (raw && PET_CLUB_LAYOUTS.some((l) => l.id === raw)) return raw;
  return PET_CLUB_LAYOUTS[index % PET_CLUB_LAYOUTS.length].id;
}

export function getPetWildLayout(pg: WrapbookPage, index: number): PetWildLayoutId {
  const raw = pg.extras?.wwLayout as PetWildLayoutId | undefined;
  if (raw && PET_WILD_LAYOUTS.some((l) => l.id === raw)) return raw;
  return PET_WILD_LAYOUTS[index % PET_WILD_LAYOUTS.length].id;
}

export function getPetCoutureLayout(pg: WrapbookPage, index: number): PetCoutureLayoutId {
  const raw = pg.extras?.pcoutLayout as PetCoutureLayoutId | undefined;
  if (raw && PET_COUTURE_LAYOUTS.some((l) => l.id === raw)) return raw;
  return PET_COUTURE_LAYOUTS[index % PET_COUTURE_LAYOUTS.length].id;
}

export function getLoveStoryLayout(pg: WrapbookPage, index: number): LoveStoryLayoutId {
  const raw = pg.extras?.lsLayout as LoveStoryLayoutId | undefined;
  if (raw && LOVE_STORY_LAYOUTS.some((l) => l.id === raw)) return raw;
  return LOVE_STORY_LAYOUTS[index % LOVE_STORY_LAYOUTS.length].id;
}

export function getLoveSundayLayout(pg: WrapbookPage, index: number): LoveSundayLayoutId {
  const raw = pg.extras?.losLayout as LoveSundayLayoutId | undefined;
  if (raw && LOVE_SUNDAY_LAYOUTS.some((l) => l.id === raw)) return raw;
  return LOVE_SUNDAY_LAYOUTS[index % LOVE_SUNDAY_LAYOUTS.length].id;
}

export function getLoveNightLayout(pg: WrapbookPage, index: number): LoveNightLayoutId {
  const raw = pg.extras?.lnLayout as LoveNightLayoutId | undefined;
  if (raw && LOVE_NIGHT_LAYOUTS.some((l) => l.id === raw)) return raw;
  return LOVE_NIGHT_LAYOUTS[index % LOVE_NIGHT_LAYOUTS.length].id;
}

export function getLoveGreenLayout(pg: WrapbookPage, index: number): LoveGreenLayoutId {
  const raw = pg.extras?.lgLayout as LoveGreenLayoutId | undefined;
  if (raw && LOVE_GREEN_LAYOUTS.some((l) => l.id === raw)) return raw;
  return LOVE_GREEN_LAYOUTS[index % LOVE_GREEN_LAYOUTS.length].id;
}

export function getLoveCosmosLayout(pg: WrapbookPage, index: number): LoveCosmosLayoutId {
  const raw = pg.extras?.lcLayout as LoveCosmosLayoutId | undefined;
  if (raw && LOVE_COSMOS_LAYOUTS.some((l) => l.id === raw)) return raw;
  return LOVE_COSMOS_LAYOUTS[index % LOVE_COSMOS_LAYOUTS.length].id;
}

export function getFamilyWorldLayout(pg: WrapbookPage, index: number): FamilyWorldLayoutId {
  const raw = pg.extras?.fwLayout as FamilyWorldLayoutId | undefined;
  if (raw && FAMILY_WORLD_LAYOUTS.some((l) => l.id === raw)) return raw;
  return FAMILY_WORLD_LAYOUTS[index % FAMILY_WORLD_LAYOUTS.length].id;
}

export function getFamilyBestiesLayout(pg: WrapbookPage, index: number): FamilyBestiesLayoutId {
  const raw = pg.extras?.fbLayout as FamilyBestiesLayoutId | undefined;
  if (raw && FAMILY_BESTIES_LAYOUTS.some((l) => l.id === raw)) return raw;
  return FAMILY_BESTIES_LAYOUTS[index % FAMILY_BESTIES_LAYOUTS.length].id;
}

export function getFamilyGrandmaLayout(pg: WrapbookPage, index: number): FamilyGrandmaLayoutId {
  const raw = pg.extras?.fgLayout as FamilyGrandmaLayoutId | undefined;
  if (raw && FAMILY_GRANDMA_LAYOUTS.some((l) => l.id === raw)) return raw;
  return FAMILY_GRANDMA_LAYOUTS[index % FAMILY_GRANDMA_LAYOUTS.length].id;
}

export function getFamilyHeirloomLayout(pg: WrapbookPage, index: number): FamilyHeirloomLayoutId {
  const raw = pg.extras?.fhLayout as FamilyHeirloomLayoutId | undefined;
  if (raw && FAMILY_HEIRLOOM_LAYOUTS.some((l) => l.id === raw)) return raw;
  return FAMILY_HEIRLOOM_LAYOUTS[index % FAMILY_HEIRLOOM_LAYOUTS.length].id;
}

export function getFamilyHoursLayout(pg: WrapbookPage, index: number): FamilyHoursLayoutId {
  const raw = pg.extras?.fkLayout as FamilyHoursLayoutId | undefined;
  if (raw && FAMILY_HOURS_LAYOUTS.some((l) => l.id === raw)) return raw;
  return FAMILY_HOURS_LAYOUTS[index % FAMILY_HOURS_LAYOUTS.length].id;
}

export function getEverydayLittleLayout(pg: WrapbookPage, index: number): EverydayLittleLayoutId {
  const raw = pg.extras?.llLayout as EverydayLittleLayoutId | undefined;
  if (raw && EVERYDAY_LITTLE_LAYOUTS.some((l) => l.id === raw)) return raw;
  return EVERYDAY_LITTLE_LAYOUTS[index % EVERYDAY_LITTLE_LAYOUTS.length].id;
}

export function getEverydayDearLayout(pg: WrapbookPage, index: number): EverydayDearLayoutId {
  const raw = pg.extras?.deLayout as EverydayDearLayoutId | undefined;
  if (raw && EVERYDAY_DEAR_LAYOUTS.some((l) => l.id === raw)) return raw;
  return EVERYDAY_DEAR_LAYOUTS[index % EVERYDAY_DEAR_LAYOUTS.length].id;
}

export function getEverydayMorningLayout(pg: WrapbookPage, index: number): EverydayMorningLayoutId {
  const raw = pg.extras?.emLayout as EverydayMorningLayoutId | undefined;
  if (raw && EVERYDAY_MORNING_LAYOUTS.some((l) => l.id === raw)) return raw;
  return EVERYDAY_MORNING_LAYOUTS[index % EVERYDAY_MORNING_LAYOUTS.length].id;
}

export function getEverydayOlddaysLayout(pg: WrapbookPage, index: number): EverydayOlddaysLayoutId {
  const raw = pg.extras?.odLayout as EverydayOlddaysLayoutId | undefined;
  if (raw && EVERYDAY_OLDDAYS_LAYOUTS.some((l) => l.id === raw)) return raw;
  return EVERYDAY_OLDDAYS_LAYOUTS[index % EVERYDAY_OLDDAYS_LAYOUTS.length].id;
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
  if (tpl === "everyday-olddays") {
    return {
      id: "everyday-olddays" as BookTemplateId,
      num: "04",
      shortName: "Somewhere in the Old Days",
      name: "Somewhere in the Old Days",
      vibe: "Sách ảnh hoài niệm con hẻm Việt Nam 1998–2002 sắc kem cũ–xanh rêu trầm–đất nung–vàng mù tạt với 18 bố cục bản đồ hẻm, vé giữ xe, tiệm tạp hóa Cô Ba, contact sheet, bưu thiếp mưa & nhật báo khu phố",
      badge: "18 BỐ CỤC",
      accent: "#2F483E",
      paper: "#F4EFE6",
      grain: "kraft" as PaperGrainId,
    };
  }
  if (tpl === "everyday-morning") {
    return {
      id: "everyday-morning" as BookTemplateId,
      num: "03",
      shortName: "The Morning We Almost Forgot",
      name: "The Morning We Almost Forgot",
      vibe: "Sách ảnh tài liệu & nhật ký điền dã phim 35mm sắc giấy trắng dịu–xanh hồ sâu–đỏ gạch–vàng nắng sớm với 18 bố cục bình minh, quán cà phê, contact sheet, bản đồ đi bộ, mẫu vật & mục lục cuộn phim",
      badge: "18 BỐ CỤC",
      accent: "#1D3549",
      paper: "#F7F5F0",
      grain: "cotton" as PaperGrainId,
    };
  }
  if (tpl === "everyday-dear") {
    return {
      id: "everyday-dear" as BookTemplateId,
      num: "02",
      shortName: "Dear Everyday",
      name: "Dear Everyday",
      vibe: "Sổ dán Junk Journal & Scrapbook thủ công sắc giấy be–ngà–xanh xô thơm–đất nung–xanh lam với 31 bố cục giấy xé, thực vật, báo tường, băng keo, kẹp giấy, vé xe, hóa đơn & ghi chú tay",
      badge: "31 BỐ CỤC",
      accent: "#C77D67",
      paper: "#E9DDC8",
      grain: "kraft" as PaperGrainId,
    };
  }
  if (tpl === "everyday-little") {
    return {
      id: "everyday-little" as BookTemplateId,
      num: "01",
      shortName: "The Little Life",
      name: "The Little Life",
      vibe: "Tạp chí đời thường phong cách Swiss Editorial sắc kem nắng–xanh Cobalt–vàng bơ–đỏ cà chua với 12 bố cục sáng chậm, đi làm, góc bàn, món ngon, đêm muộn & Chaos",
      badge: "12 BỐ CỤC",
      accent: "#2855D9",
      paper: "#FFF9EE",
      grain: "none" as PaperGrainId,
    };
  }
  if (tpl === "family-hours") {
    return {
      id: "family-hours" as BookTemplateId,
      num: "05",
      shortName: "The Hours We Keep",
      name: "The Hours We Keep",
      vibe: "Ấn phẩm lưu trữ tình bạn phong cách châu Âu Quiet Luxury sắc kem ngà–đỏ rượu trầm–vàng champagne với 10 bố cục gáy sách, vellum, thực đơn, tĩnh vật & thư tay",
      badge: "10 BỐ CỤC",
      accent: "#623C49",
      paper: "#FEF9F1",
      grain: "cotton" as PaperGrainId,
    };
  }
  if (tpl === "family-heirloom") {
    return {
      id: "family-heirloom" as BookTemplateId,
      num: "04",
      shortName: "Heirloom Together",
      name: "The Art of Being Together",
      vibe: "Tạp chí kỷ vật gia truyền & kiến trúc Art Deco sắc kem ngà–xanh rừng–đỏ rượu vang–vàng champagne với 20 bố cục chân dung, khung vòm, sổ bếp & huy hiệu",
      badge: "20 BỐ CỤC",
      accent: "#34453D",
      paper: "#F7F4ED",
      grain: "cotton" as PaperGrainId,
    };
  }
  if (tpl === "family-grandma") {
    return {
      id: "family-grandma" as BookTemplateId,
      num: "03",
      shortName: "Sunday at Grandma's",
      name: "Sunday at Grandma's",
      vibe: "Scrapbook gia đình phong cách sách tranh & vải chắp vá màu bơ–đỏ cà chua–xanh bạc hà–xanh trời với 20 bố cục mâm cơm, tạp dề, khung thêu, dây phơi & chăn Quilt",
      badge: "20 BỐ CỤC",
      accent: "#E95B48",
      paper: "#FFE69A",
      grain: "none" as PaperGrainId,
    };
  }
  if (tpl === "family-besties") {
    return {
      id: "family-besties" as BookTemplateId,
      num: "02",
      shortName: "Besties Club",
      name: "Besties Club",
      vibe: "Zine hội bạn thân phong cách Y2K Pop-Art sắc xanh Cobalt–vàng chanh–đỏ Cherry–xanh Lime với 10 bố cục thẻ thành viên, photobooth, bản đồ tụ tập & group chat",
      badge: "10 BỐ CỤC",
      accent: "#2855D9",
      paper: "#2855D9",
      grain: "none" as PaperGrainId,
    };
  }
  if (tpl === "family-world") {
    return {
      id: "family-world" as BookTemplateId,
      num: "01",
      shortName: "Our Little World",
      name: "Our Little World",
      vibe: "Scrapbook gia đình & hội bạn thân sắc kem ấm–vàng bơ–xanh trời–san hô với 10 bố cục chân dung, photobooth, ẩm thực, sinh nhật & thư tay",
      badge: "10 BỐ CỤC",
      accent: "#FF9E9E",
      paper: "#FFF9EC",
      grain: "dots" as PaperGrainId,
    };
  }
  if (tpl === "love-cosmos") {
    return {
      id: "love-cosmos" as BookTemplateId,
      num: "05",
      shortName: "Universe Picked Us",
      name: "The Universe Picked Us",
      vibe: "Scrapbook thiên hà & ngắm sao sắc Xanh Vũ Trụ–Tím Cực Quang–Bạc Ánh Sao với 10 bố cục vé đài thiên văn, mái vòm, bản đồ sao & hộp thư ngân hà",
      badge: "10 BỐ CỤC",
      accent: "#425AE8",
      paper: "#111A3A",
      grain: "none" as PaperGrainId,
    };
  }
  if (tpl === "love-green") {
    return {
      id: "love-green" as BookTemplateId,
      num: "04",
      shortName: "Into The Green",
      name: "Into The Green With You",
      vibe: "Scrapbook rừng nhiệt đới sắc xanh lá–vàng chanh–sương bạc với 10 bố cục picnic bên suối, thác nước, lá ép & đom đóm đêm",
      badge: "10 BỐ CỤC",
      accent: "#21664B",
      paper: "#FFFDF3",
    };
  }
  if (tpl === "love-night") {
    return {
      id: "love-night" as BookTemplateId,
      num: "03",
      shortName: "After Hours",
      name: "After Hours, Just Us",
      vibe: "Scrapbook đêm thành phố sắc Navy–Tím điện–Cherry Neon–Xanh băng với 10 bố cục vé hẹn 7:07, metro, konbini 24/7, arcade & photobooth",
      badge: "10 BỐ CỤC",
      accent: "#FF416C",
      paper: "#17152F",
    };
  }
  if (tpl === "love-sunday") {
    return {
      id: "love-sunday" as BookTemplateId,
      num: "02",
      shortName: "Love On Sunday",
      name: "Love On Sunday",
      vibe: "Scrapbook mùa hè Địa Trung Hải sắc vàng chanh–xanh biển–san hô với 14 bố cục bưu thiếp, cuộn phim & bucket list",
      badge: "14 BỐ CỤC",
      accent: "#507D78",
      paper: "#F5F0DF",
    };
  }
  if (tpl === "love-story") {
    return {
      id: "love-story" as BookTemplateId,
      num: "01",
      shortName: "Our Love Story",
      name: "Our Love Story",
      vibe: "Scrapbook tình yêu lãng mạn sắc hồng phấn–kem ấm–rượu vang với 10 bố cục nhật ký, playlist & thư tay",
      badge: "10 BỐ CỤC",
      accent: "#803D50",
      paper: "#FFF8F0",
    };
  }
  if (tpl === "pet-couture") {
    return {
      id: "pet-couture" as BookTemplateId,
      num: "05",
      shortName: "Paw Couture",
      name: "Paw Couture",
      vibe: "Tạp chí thời trang cao cấp đen–ngà–vàng champagne, chân dung studio, sàn diễn & bộ sưu tập đen trắng",
      badge: "10 BỐ CỤC",
      accent: "#C6A875",
      paper: "#171717",
    };
  }
  if (tpl === "pet-wild") {
    return {
      id: "pet-wild" as BookTemplateId,
      num: "04",
      shortName: "Wild & Wonder",
      name: "Wild & Wonder",
      vibe: "Tạp chí thiên nhiên & động vật phong cách thực vật, tranh màu nước, hồ sơ loài & sổ tay điền dã",
      badge: "10 BỐ CỤC",
      accent: "#344C3B",
      paper: "#F3EFE3",
    };
  }
  if (tpl === "pet-club") {
    return {
      id: "pet-club" as BookTemplateId,
      num: "03",
      shortName: "Pet Club",
      name: "Pet Club",
      vibe: "Tạp chí Pop Art năng động, bóng thoại comic, bảng màu khối & thẻ thành viên thú cưng",
      badge: "10 BỐ CỤC",
      accent: "#3155D9",
      paper: "#FFF6E8",
    };
  }
  if (tpl === "pet-postcards") {
    return {
      id: "pet-postcards" as BookTemplateId,
      num: "02",
      shortName: "Paws & Postcards",
      name: "Paws & Postcards",
      vibe: "Nhật ký du lịch cùng thú cưng phong cách bưu thiếp, hộ chiếu & tem cổ điển",
      badge: "10 BỐ CỤC",
      accent: "#B95D49",
      paper: "#F1E7D3",
    };
  }
  if (tpl === "pet-editorial") {
    return {
      id: "pet-editorial" as BookTemplateId,
      num: "01",
      shortName: "Pet Life Editorial",
      name: "Pet Life Editorial",
      vibe: "Tạp chí phong cách sống & scrapbook thú cưng 10 bố cục độc lập",
      badge: "10 BỐ CỤC",
      accent: "#A77C5B",
      paper: "#F7F5EF",
    };
  }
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
  if (tpl === "family-heirloom") return "#F7F4ED";
  if (tpl === "family-hours") return "#FEF9F1";
  if (tpl === "everyday-little") return "#FFF9EE";
  if (tpl === "everyday-dear") return "#E9DDC8";
  if (tpl === "everyday-morning") return "#F7F5F0";
  if (tpl === "everyday-olddays") return "#F4EFE6";
  if (tpl === "family-grandma") return "#FFE69A";
  if (tpl === "family-besties") return "#2855D9";
  if (tpl === "family-world") return "#FFF9EC";
  if (tpl === "love-cosmos") return "#111A3A";
  if (tpl === "love-green") return "#FFFDF3";
  if (tpl === "love-night") return "#17152F";
  if (tpl === "love-sunday") return "#F5F0DF";
  if (tpl === "love-story") return "#FFF8F0";
  if (tpl === "pet-couture") return "#171717";
  if (tpl === "pet-wild") return "#F3EFE3";
  if (tpl === "pet-club") return "#FFF6E8";
  if (tpl === "pet-postcards") return "#F1E7D3";
  if (tpl === "pet-editorial") return "#F7F5EF";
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
  if (tpl === "family-heirloom") return "#34453D";
  if (tpl === "family-hours") return "#623C49";
  if (tpl === "everyday-little") return "#2855D9";
  if (tpl === "everyday-dear") return "#C77D67";
  if (tpl === "everyday-morning") return "#1D3549";
  if (tpl === "everyday-olddays") return "#2F483E";
  if (tpl === "family-grandma") return "#E95B48";
  if (tpl === "family-besties") return "#2855D9";
  if (tpl === "family-world") return "#FF9E9E";
  if (tpl === "love-cosmos") return "#425AE8";
  if (tpl === "love-green") return "#21664B";
  if (tpl === "love-night") return "#FF416C";
  if (tpl === "love-sunday") return "#507D78";
  if (tpl === "love-story") return "#803D50";
  if (tpl === "pet-couture") return "#C6A875";
  if (tpl === "pet-wild") return "#344C3B";
  if (tpl === "pet-club") return "#3155D9";
  if (tpl === "pet-postcards") return "#B95D49";
  if (tpl === "pet-editorial") return "#A77C5B";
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

export type WrapbookFontPresetId =
  | "default"
  | "editorial"
  | "modern"
  | "romantic"
  | "diary"
  | "retro";

export const WRAPBOOK_FONT_PRESETS: {
  id: WrapbookFontPresetId;
  name: string;
  sample: string;
  desc: string;
  previewFont: string;
}[] = [
  {
    id: "default",
    name: "Mặc định mẫu",
    sample: "Giữ nguyên bản gốc",
    desc: "Dùng đúng bộ chữ thiết kế riêng của từng mẫu",
    previewFont: "var(--font-lora), Georgia, serif",
  },
  {
    id: "editorial",
    name: "Tạp chí cổ điển",
    sample: "Ký ức mùa thu",
    desc: "Playfair Display & Lora thanh lịch, đậm chất tạp chí in",
    previewFont: "var(--font-playfair), Georgia, serif",
  },
  {
    id: "modern",
    name: "Hiện đại tối giản",
    sample: "Hành trình mới",
    desc: "Be Vietnam Pro sắc nét, sạch sẽ, dễ đọc mọi cỡ chữ",
    previewFont: "var(--font-be-vietnam), sans-serif",
  },
  {
    id: "romantic",
    name: "Lãng mạn bay bổng",
    sample: "Gửi người thương",
    desc: "Dancing Script viết tay mềm mại kết hợp Lora ấm áp",
    previewFont: "var(--font-dancing), cursive",
  },
  {
    id: "diary",
    name: "Nhật ký viết tay",
    sample: "Một ngày thật vui",
    desc: "Patrick Hand gần gũi như nét bút ghi chép mỗi ngày",
    previewFont: "var(--font-patrick-hand), cursive",
  },
  {
    id: "retro",
    name: "Máy đánh chữ Retro",
    sample: "FRAME 01 · 35MM",
    desc: "JetBrains Mono hoài cổ phong cách hồ sơ & phim ảnh",
    previewFont: "var(--font-jetbrains), monospace",
  },
];

export type WrapbookTitleStyleId = "default" | "italic" | "uppercase" | "light";
export const WRAPBOOK_TITLE_STYLES: { id: WrapbookTitleStyleId; label: string }[] = [
  { id: "default", label: "Mặc định" },
  { id: "italic", label: "Chữ nghiêng" },
  { id: "uppercase", label: "In hoa" },
  { id: "light", label: "Nét mảnh" },
];

export type WrapbookSpacingPresetId = "default" | "compact" | "airy";
export const WRAPBOOK_SPACING_PRESETS: { id: WrapbookSpacingPresetId; label: string }[] = [
  { id: "default", label: "Mặc định" },
  { id: "compact", label: "Gọn gàng" },
  { id: "airy", label: "Thoáng rộng" },
];

export type WrapbookPhotoRadiusId = "default" | "sharp" | "soft" | "round";
export const WRAPBOOK_PHOTO_RADII: { id: WrapbookPhotoRadiusId; label: string }[] = [
  { id: "default", label: "Mặc định" },
  { id: "sharp", label: "Vuông sắc" },
  { id: "soft", label: "Bo nhẹ" },
  { id: "round", label: "Bo mềm" },
];

export function getPageFontPreset(pg: WrapbookPage | undefined): WrapbookFontPresetId {
  const v = pg?.extras?.wbFont as WrapbookFontPresetId | undefined;
  if (v && WRAPBOOK_FONT_PRESETS.some((p) => p.id === v)) return v;
  return "default";
}

export function getPageTitleStyle(pg: WrapbookPage | undefined): WrapbookTitleStyleId {
  const v = pg?.extras?.wbTitleStyle as WrapbookTitleStyleId | undefined;
  if (v && WRAPBOOK_TITLE_STYLES.some((p) => p.id === v)) return v;
  return "default";
}

export function getPageSpacingPreset(pg: WrapbookPage | undefined): WrapbookSpacingPresetId {
  const v = pg?.extras?.wbSpacing as WrapbookSpacingPresetId | undefined;
  if (v && WRAPBOOK_SPACING_PRESETS.some((p) => p.id === v)) return v;
  return "default";
}

export function getPagePhotoRadius(pg: WrapbookPage | undefined): WrapbookPhotoRadiusId {
  const v = pg?.extras?.wbPhotoRadius as WrapbookPhotoRadiusId | undefined;
  if (v && WRAPBOOK_PHOTO_RADII.some((p) => p.id === v)) return v;
  return "default";
}
