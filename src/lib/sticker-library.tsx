import React from "react";

export type StickerThemeId =
  | "pets"
  | "love"
  | "family"
  | "travel"
  | "everyday"
  | "food"
  | "self"
  | "events"
  | "nature"
  | "hobbies";

export type StickerStyleLabel =
  | "Vẽ tay"
  | "Tem cổ điển"
  | "Nhãn dán"
  | "Minimal";

export interface ThemedStickerDef {
  id: string;
  name: string;
  theme: StickerThemeId;
  style: StickerStyleLabel;
  keywords: string;
  /** Optional legacy SVG_ART_LIST id if this sticker wraps an existing illustration */
  legacyArtId?: string;
}

export const STICKER_THEMES: { id: StickerThemeId; label: string; color: string }[] = [
  { id: "pets", label: "Thú cưng", color: "#A9472F" },
  { id: "love", label: "Tình yêu", color: "#B04B5E" },
  { id: "family", label: "Gia đình & Bạn bè", color: "#4E684B" },
  { id: "travel", label: "Du lịch", color: "#3B5F93" },
  { id: "everyday", label: "Đời thường", color: "#A87434" },
  { id: "food", label: "Ẩm thực", color: "#9D3D26" },
  { id: "self", label: "Bản thân", color: "#7C526E" },
  { id: "events", label: "Sự kiện", color: "#A35A2A" },
  { id: "nature", label: "Thiên nhiên", color: "#3E6B52" },
  { id: "hobbies", label: "Sở thích", color: "#4F5E94" },
];

export const THEMED_STICKER_PACK: ThemedStickerDef[] = [
  // 1. PETS
  { id: "pet-sleeping-cat", name: "Mèo ngủ trưa", theme: "pets", style: "Vẽ tay", keywords: "mèo cat ngủ thú cưng pet cute" },
  { id: "pet-paw-stamp", name: "Dấu chân mèo", theme: "pets", style: "Tem cổ điển", keywords: "dấu chân paw thú cưng chó mèo" },
  { id: "pet-shiba-smile", name: "Cún Shiba", theme: "pets", style: "Vẽ tay", keywords: "chó dog shiba cún thú cưng" },
  { id: "pet-yarn-ball", name: "Cuộn len mèo", theme: "pets", style: "Nhãn dán", keywords: "len yarn mèo chơi" },

  // 2. LOVE
  { id: "love-letter", name: "Thư tình sáp đỏ", theme: "love", style: "Tem cổ điển", keywords: "thư tình love letter tim hẹn hò" },
  { id: "love-two-hearts", name: "Đôi tim vẽ tay", theme: "love", style: "Vẽ tay", keywords: "tim heart tình yêu yêu thương" },
  { id: "love-date-tag", name: "Nhãn Date Night", theme: "love", style: "Nhãn dán", keywords: "hẹn hò date night người yêu" },
  { id: "love-rose-stem", name: "Nhành hồng", theme: "love", style: "Minimal", keywords: "hoa hồng rose lãng mạn" },

  // 3. FAMILY & FRIENDS
  { id: "family-home-warm", name: "Mái nhà ấm", theme: "family", style: "Vẽ tay", keywords: "nhà home gia đình sum vầy" },
  { id: "family-cheers", name: "Cụng ly bạn thân", theme: "family", style: "Nhãn dán", keywords: "bạn bè friends tụ tập tiệc" },
  { id: "family-polaroid-duo", name: "Khung ảnh nhóm", theme: "family", style: "Minimal", keywords: "ảnh nhóm polaroid gia đình bạn thân" },
  { id: "family-ribbon-bestie", name: "Huy hiệu Besties", theme: "family", style: "Tem cổ điển", keywords: "bạn thân besties kỷ niệm" },

  // 4. TRAVEL
  { id: "travel-compass", name: "La bàn cổ", theme: "travel", style: "Tem cổ điển", keywords: "la bàn compass du lịch bản đồ", legacyArtId: "compass" },
  { id: "travel-suitcase", name: "Vali dán tem", theme: "travel", style: "Vẽ tay", keywords: "vali suitcase chuyến đi du lịch", legacyArtId: "suitcase" },
  { id: "travel-non-la", name: "Nón lá VN", theme: "travel", style: "Vẽ tay", keywords: "nón lá việt nam du lịch", legacyArtId: "non-la" },
  { id: "travel-sailboat", name: "Thuyền buồm", theme: "travel", style: "Minimal", keywords: "thuyền biển đảo du lịch", legacyArtId: "sailboat" },

  // 5. EVERYDAY LIFE
  { id: "daily-window-sun", name: "Ô cửa nắng sớm", theme: "everyday", style: "Vẽ tay", keywords: "cửa sổ nắng sáng đời thường phòng" },
  { id: "daily-journal-open", name: "Trang sổ tay", theme: "everyday", style: "Minimal", keywords: "sổ tay nhật ký viết lách đời thường" },
  { id: "daily-paperclip", name: "Kẹp giấy vàng", theme: "everyday", style: "Nhãn dán", keywords: "kẹp giấy ghim văn phòng phẩm", legacyArtId: "paperclip" },
  { id: "daily-slow-badge", name: "Tem Slow Day", theme: "everyday", style: "Tem cổ điển", keywords: "chậm rãi bình yên cuối tuần" },

  // 6. FOOD & DRINKS
  { id: "food-iced-coffee", name: "Cà phê sữa đá", theme: "food", style: "Vẽ tay", keywords: "cà phê coffee quán uống", legacyArtId: "iced-coffee" },
  { id: "food-croissant", name: "Bánh sừng bò", theme: "food", style: "Vẽ tay", keywords: "bánh ngọt croissant tiệm bánh ăn sáng" },
  { id: "food-matcha", name: "Ly Matcha Latte", theme: "food", style: "Nhãn dán", keywords: "trà xanh matcha đồ uống quán cafe" },
  { id: "food-pho-bowl", name: "Tô phở nóng", theme: "food", style: "Vẽ tay", keywords: "phở ẩm thực món ngon", legacyArtId: "pho" },

  // 7. ME & SELF
  { id: "self-mirror-glow", name: "Gương cổ điển", theme: "self", style: "Minimal", keywords: "gương selfie outfit bản thân" },
  { id: "self-sparkle-star", name: "Sao lấp lánh", theme: "self", style: "Nhãn dán", keywords: "lấp lánh tỏa sáng bản thân", legacyArtId: "sparkle-stars" },
  { id: "self-sunglasses", name: "Kính râm retro", theme: "self", style: "Vẽ tay", keywords: "kính thời trang outfit chân dung" },
  { id: "self-mood-label", name: "Nhãn Mood Today", theme: "self", style: "Tem cổ điển", keywords: "tâm trạng mood nhật ký bản thân" },

  // 8. EVENTS & MILESTONES
  { id: "event-birthday-cake", name: "Bánh sinh nhật", theme: "events", style: "Vẽ tay", keywords: "sinh nhật bánh nến birthday tiệc" },
  { id: "event-grad-cap", name: "Mũ tốt nghiệp", theme: "events", style: "Tem cổ điển", keywords: "tốt nghiệp graduation cột mốc thành tựu" },
  { id: "event-lantern", name: "Đèn lồng lễ hội", theme: "events", style: "Vẽ tay", keywords: "đèn lồng tết lễ hội trung thu", legacyArtId: "lantern" },
  { id: "event-confetti", name: "Pháo giấy chúc mừng", theme: "events", style: "Nhãn dán", keywords: "chúc mừng confetti kỷ niệm tiệc" },

  // 9. NATURE & OUTDOORS
  { id: "nature-sunflower", name: "Hoa dã quỳ", theme: "nature", style: "Vẽ tay", keywords: "hoa vàng thiên nhiên dã quỳ", legacyArtId: "sunflower" },
  { id: "nature-pine", name: "Cành thông xanh", theme: "nature", style: "Minimal", keywords: "cành thông cây rừng thiên nhiên", legacyArtId: "pine" },
  { id: "nature-crescent", name: "Trăng khuyết & Mây", theme: "nature", style: "Minimal", keywords: "trăng bầu trời hoàng hôn đêm" },
  { id: "nature-pressed-leaf", name: "Lá ép sổ", theme: "nature", style: "Tem cổ điển", keywords: "lá cây ép hoa thiên nhiên" },

  // 10. HOBBIES & CREATIVITY
  { id: "hobby-camera35", name: "Máy ảnh 35mm", theme: "hobbies", style: "Vẽ tay", keywords: "máy ảnh film nhiếp ảnh chụp", legacyArtId: "camera35" },
  { id: "hobby-filmroll", name: "Cuộn phim cổ", theme: "hobbies", style: "Tem cổ điển", keywords: "cuộn phim film 35mm nhiếp ảnh", legacyArtId: "filmroll" },
  { id: "hobby-vinyl", name: "Đĩa than Vinyl", theme: "hobbies", style: "Nhãn dán", keywords: "âm nhạc vinyl đĩa nhạc nghe nhạc" },
  { id: "hobby-palette", name: "Bảng màu vẽ", theme: "hobbies", style: "Vẽ tay", keywords: "vẽ tranh màu nước sáng tạo nghệ thuật" },
];

export function renderThemedStickerSvg(id: string, size = 64): React.ReactNode | null {
  const props = {
    width: size,
    height: size,
    viewBox: "0 0 80 80",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
  };

  switch (id) {
    // --- PETS ---
    case "pet-sleeping-cat":
      return (
        <svg {...props}>
          <ellipse cx="40" cy="58" rx="26" ry="8" fill="#EEE6DD" />
          <path d="M18 52 C18 35, 32 28, 46 31 C57 33, 63 42, 62 52 C61 58, 52 60, 40 60 C27 60, 18 58, 18 52 Z" fill="#D99B66" stroke="#4A3224" strokeWidth="2.4" />
          <path d="M24 34 L20 22 L31 28 Z" fill="#D99B66" stroke="#4A3224" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M35 29 L41 19 L44 30 Z" fill="#D99B66" stroke="#4A3224" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M27 42 Q30 45 33 42" stroke="#4A3224" strokeWidth="2" strokeLinecap="round" />
          <path d="M38 42 Q41 45 44 42" stroke="#4A3224" strokeWidth="2" strokeLinecap="round" />
          <circle cx="35.5" cy="46" r="1.6" fill="#B04B5E" />
          <path d="M56 54 C64 54, 68 46, 62 42" stroke="#4A3224" strokeWidth="2.4" strokeLinecap="round" />
          <text x="54" y="25" fill="#94877F" fontSize="9" fontWeight="700" fontFamily="serif">z</text>
          <text x="61" y="18" fill="#94877F" fontSize="11" fontWeight="700" fontFamily="serif">Z</text>
        </svg>
      );
    case "pet-paw-stamp":
      return (
        <svg {...props}>
          <circle cx="40" cy="40" r="31" fill="#FAF6F0" stroke="#A9472F" strokeWidth="2.2" strokeDasharray="4 3" />
          <circle cx="40" cy="40" r="25" stroke="#A9472F" strokeWidth="1.2" opacity="0.45" />
          <ellipse cx="40" cy="47" rx="11" ry="9" fill="#A9472F" />
          <circle cx="27" cy="34" r="4.5" fill="#A9472F" />
          <circle cx="35" cy="28" r="4.5" fill="#A9472F" />
          <circle cx="45" cy="28" r="4.5" fill="#A9472F" />
          <circle cx="53" cy="34" r="4.5" fill="#A9472F" />
        </svg>
      );
    case "pet-shiba-smile":
      return (
        <svg {...props}>
          <path d="M22 30 L18 14 L33 22 Z" fill="#D98B48" stroke="#4A3224" strokeWidth="2.3" strokeLinejoin="round" />
          <path d="M58 30 L62 14 L47 22 Z" fill="#D98B48" stroke="#4A3224" strokeWidth="2.3" strokeLinejoin="round" />
          <circle cx="40" cy="44" r="22" fill="#E39D5B" stroke="#4A3224" strokeWidth="2.4" />
          <path d="M21 48 C24 38, 35 38, 40 44 C45 38, 56 38, 59 48 C56 60, 48 66, 40 66 C32 66, 24 60, 21 48 Z" fill="#FFF9F0" />
          <circle cx="32" cy="41" r="2.2" fill="#30241D" />
          <circle cx="48" cy="41" r="2.2" fill="#30241D" />
          <ellipse cx="40" cy="47" rx="3.2" ry="2.2" fill="#30241D" />
          <path d="M35 52 Q40 56 45 52" stroke="#30241D" strokeWidth="2" strokeLinecap="round" />
          <circle cx="27" cy="49" r="3" fill="#F0B5AE" opacity="0.7" />
          <circle cx="53" cy="49" r="3" fill="#F0B5AE" opacity="0.7" />
        </svg>
      );
    case "pet-yarn-ball":
      return (
        <svg {...props}>
          <circle cx="38" cy="40" r="22" fill="#D97A68" stroke="#4A3224" strokeWidth="2.3" />
          <path d="M20 33 C30 28, 48 34, 58 46" stroke="#FAF6F0" strokeWidth="2" opacity="0.65" />
          <path d="M22 46 C34 40, 48 44, 54 55" stroke="#FAF6F0" strokeWidth="2" opacity="0.65" />
          <path d="M34 19 C30 33, 35 49, 44 61" stroke="#4A3224" strokeWidth="1.8" opacity="0.55" />
          <path d="M56 54 C64 58, 69 52, 65 45 C62 40, 70 36, 73 41" stroke="#D97A68" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      );

    // --- LOVE ---
    case "love-letter":
      return (
        <svg {...props}>
          <rect x="12" y="22" width="56" height="38" rx="5" fill="#FFFDF9" stroke="#65463B" strokeWidth="2.3" />
          <path d="M13 24 L40 44 L67 24" stroke="#65463B" strokeWidth="2.1" strokeLinejoin="round" />
          <circle cx="40" cy="43" r="8" fill="#B04B5E" />
          <path d="M40 46.5 C36 43.8 35.8 40.5 38 39.8 C39.2 39.4 40 40.5 40 40.5 C40 40.5 40.8 39.4 42 39.8 C44.2 40.5 44 43.8 40 46.5 Z" fill="#FFFDF9" />
        </svg>
      );
    case "love-two-hearts":
      return (
        <svg {...props}>
          <path d="M33 56 C18 45, 14 33, 21 26 C26 21, 32 25, 33 29 C34 25, 40 21, 45 26 C52 33, 48 45, 33 56 Z" fill="#D97A8B" stroke="#5A2A35" strokeWidth="2.2" />
          <path d="M52 52 C42 44, 40 36, 44 31 C47 28, 51 30, 52 33 C53 30, 57 28, 60 31 C64 36, 62 44, 52 52 Z" fill="#FAF0EB" stroke="#A9472F" strokeWidth="2.2" />
        </svg>
      );
    case "love-date-tag":
      return (
        <svg {...props}>
          <rect x="10" y="24" width="60" height="32" rx="16" fill="#F7EAEF" stroke="#B04B5E" strokeWidth="2.2" />
          <text x="40" y="38" textAnchor="middle" fill="#B04B5E" fontSize="9.5" fontWeight="700" letterSpacing="1.4" fontFamily="monospace">DATE</text>
          <text x="40" y="49" textAnchor="middle" fill="#65463B" fontSize="9" fontStyle="italic" fontFamily="serif">together</text>
        </svg>
      );
    case "love-rose-stem":
      return (
        <svg {...props}>
          <path d="M40 66 C40 52, 41 44, 40 32" stroke="#4E684B" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M40 52 C32 49, 28 43, 33 41 C37 40, 40 46, 40 52 Z" fill="#6A8A65" />
          <path d="M40 46 C48 43, 52 37, 47 35 C43 34, 40 40, 40 46 Z" fill="#6A8A65" />
          <circle cx="40" cy="26" r="11" fill="#C45B6E" stroke="#65463B" strokeWidth="2" />
          <path d="M35 25 C37 21, 43 21, 44 26 C44 29, 39 31, 37 28" stroke="#FAF6F0" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    // --- FAMILY & FRIENDS ---
    case "family-home-warm":
      return (
        <svg {...props}>
          <path d="M16 40 L40 19 L64 40" stroke="#A9472F" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="22" y="38" width="36" height="26" rx="2" fill="#FFFDF9" stroke="#65463B" strokeWidth="2.3" />
          <rect x="34" y="47" width="12" height="17" rx="6" fill="#E6C9A8" stroke="#65463B" strokeWidth="2" />
          <path d="M40 31 C37 29, 37 26, 39 25.5 C39.7 25.3 40 26 40 26 C40 26 40.3 25.3 41 25.5 C43 26, 43 29, 40 31 Z" fill="#A9472F" />
        </svg>
      );
    case "family-cheers":
      return (
        <svg {...props}>
          <path d="M22 28 L35 25 L33 44 C32 48 26 49 24 45 Z" fill="#F2D08B" stroke="#65463B" strokeWidth="2.1" />
          <path d="M28 47 L26 60 M21 60 L31 60" stroke="#65463B" strokeWidth="2.1" strokeLinecap="round" />
          <path d="M58 28 L45 25 L47 44 C48 48 54 49 56 45 Z" fill="#E8A598" stroke="#65463B" strokeWidth="2.1" />
          <path d="M52 47 L54 60 M49 60 L59 60" stroke="#65463B" strokeWidth="2.1" strokeLinecap="round" />
          <path d="M40 14 L40 20 M34 17 L37 21 M46 17 L43 21" stroke="#A9472F" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "family-polaroid-duo":
      return (
        <svg {...props}>
          <g transform="rotate(-8 34 40)">
            <rect x="16" y="18" width="32" height="40" rx="2.5" fill="#FFFDF9" stroke="#65463B" strokeWidth="2" />
            <rect x="20" y="22" width="24" height="24" fill="#DCE6D8" />
          </g>
          <g transform="rotate(7 48 42)">
            <rect x="32" y="22" width="32" height="40" rx="2.5" fill="#FFFDF9" stroke="#65463B" strokeWidth="2" />
            <rect x="36" y="26" width="24" height="24" fill="#F4DCD4" />
          </g>
        </svg>
      );
    case "family-ribbon-bestie":
      return (
        <svg {...props}>
          <circle cx="40" cy="36" r="20" fill="#EBF1EA" stroke="#4E684B" strokeWidth="2.3" />
          <path d="M30 53 L26 67 L35 62 L39 67 L39 55" fill="#4E684B" />
          <path d="M50 53 L54 67 L45 62 L41 67 L41 55" fill="#4E684B" />
          <text x="40" y="39" textAnchor="middle" fill="#4E684B" fontSize="8.5" fontWeight="700" letterSpacing="1" fontFamily="monospace">BESTIES</text>
        </svg>
      );

    // --- EVERYDAY ---
    case "daily-window-sun":
      return (
        <svg {...props}>
          <rect x="18" y="16" width="44" height="48" rx="4" fill="#F9E9C8" stroke="#65463B" strokeWidth="2.3" />
          <line x1="40" y1="16" x2="40" y2="64" stroke="#65463B" strokeWidth="2.2" />
          <line x1="18" y1="40" x2="62" y2="40" stroke="#65463B" strokeWidth="2.2" />
          <circle cx="30" cy="28" r="5" fill="#E59B43" />
          <path d="M22 60 L58 46" stroke="#FFFDF9" strokeWidth="4" opacity="0.55" />
        </svg>
      );
    case "daily-journal-open":
      return (
        <svg {...props}>
          <path d="M14 24 C22 21, 34 21, 40 26 C46 21, 58 21, 66 24 L66 58 C58 55, 46 55, 40 60 C34 55, 22 55, 14 58 Z" fill="#FFFDF9" stroke="#65463B" strokeWidth="2.3" strokeLinejoin="round" />
          <line x1="40" y1="26" x2="40" y2="60" stroke="#65463B" strokeWidth="1.8" />
          <line x1="20" y1="34" x2="34" y2="34" stroke="#C5B5AA" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="20" y1="41" x2="33" y2="41" stroke="#C5B5AA" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="46" y1="34" x2="60" y2="34" stroke="#C5B5AA" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="46" y1="41" x2="57" y2="41" stroke="#C5B5AA" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "daily-slow-badge":
      return (
        <svg {...props}>
          <rect x="11" y="21" width="58" height="38" rx="6" fill="#FAF5EB" stroke="#A87434" strokeWidth="2.2" strokeDasharray="3 2" />
          <text x="40" y="37" textAnchor="middle" fill="#A87434" fontSize="9.5" fontWeight="700" letterSpacing="1.6" fontFamily="monospace">SLOW DAY</text>
          <text x="40" y="50" textAnchor="middle" fill="#65463B" fontSize="8.5" fontStyle="italic" fontFamily="serif">little joys</text>
        </svg>
      );

    // --- FOOD ---
    case "food-croissant":
      return (
        <svg {...props}>
          <path d="M16 47 C18 32, 30 24, 40 24 C50 24, 62 32, 64 47 C62 54, 54 56, 48 52 C43 55, 37 55, 32 52 C26 56, 18 54, 16 47 Z" fill="#DFA056" stroke="#65463B" strokeWidth="2.3" strokeLinejoin="round" />
          <path d="M30 27 C28 36, 30 46, 33 52" stroke="#65463B" strokeWidth="2" strokeLinecap="round" />
          <path d="M50 27 C52 36, 50 46, 47 52" stroke="#65463B" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "food-matcha":
      return (
        <svg {...props}>
          <path d="M25 25 L55 25 L51 64 C50 67 48 68 45 68 L35 68 C32 68 30 67 29 64 Z" fill="#FFFDF9" stroke="#4E684B" strokeWidth="2.3" />
          <path d="M27 38 L53 38 L50 64 C49 66 47 67 44 67 L36 67 C33 67 31 66 30 64 Z" fill="#88A97C" />
          <path d="M44 12 L41 44" stroke="#A9472F" strokeWidth="3.2" strokeLinecap="round" />
        </svg>
      );

    // --- SELF ---
    case "self-mirror-glow":
      return (
        <svg {...props}>
          <rect x="22" y="14" width="36" height="52" rx="18" fill="#F2ECF1" stroke="#7C526E" strokeWidth="2.5" />
          <rect x="27" y="19" width="26" height="42" rx="13" fill="#FFFDF9" stroke="#C7B2C0" strokeWidth="1.5" />
          <path d="M33 30 L45 24 M33 38 L47 31" stroke="#E5D6E0" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M58 20 L60 15 L62 20 L67 22 L62 24 L60 29 L58 24 L53 22 Z" fill="#D49A4A" />
        </svg>
      );
    case "self-sunglasses":
      return (
        <svg {...props}>
          <rect x="12" y="30" width="24" height="19" rx="9" fill="#3B2E2A" stroke="#A9472F" strokeWidth="2.4" />
          <rect x="44" y="30" width="24" height="19" rx="9" fill="#3B2E2A" stroke="#A9472F" strokeWidth="2.4" />
          <path d="M36 37 Q40 34 44 37" stroke="#A9472F" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M18 36 L24 34 M50 36 L56 34" stroke="#FFFDF9" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
        </svg>
      );
    case "self-mood-label":
      return (
        <svg {...props}>
          <rect x="10" y="23" width="60" height="34" rx="8" fill="#F2ECF1" stroke="#7C526E" strokeWidth="2.2" />
          <text x="40" y="38" textAnchor="middle" fill="#7C526E" fontSize="9" fontWeight="700" letterSpacing="1.4" fontFamily="monospace">MY MOOD</text>
          <text x="40" y="49" textAnchor="middle" fill="#65463B" fontSize="8.5" fontStyle="italic" fontFamily="serif">soft &amp; calm</text>
        </svg>
      );

    // --- EVENTS ---
    case "event-birthday-cake":
      return (
        <svg {...props}>
          <rect x="18" y="38" width="44" height="24" rx="5" fill="#F6DCD4" stroke="#65463B" strokeWidth="2.2" />
          <path d="M18 45 Q24 50 29 45 Q35 50 40 45 Q45 50 51 45 Q56 50 62 45" stroke="#B04B5E" strokeWidth="2.5" fill="none" />
          <line x1="32" y1="26" x2="32" y2="38" stroke="#A9472F" strokeWidth="2.8" strokeLinecap="round" />
          <line x1="40" y1="23" x2="40" y2="38" stroke="#4E684B" strokeWidth="2.8" strokeLinecap="round" />
          <line x1="48" y1="26" x2="48" y2="38" stroke="#D49A4A" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="32" cy="21" r="2.6" fill="#F2B84B" />
          <circle cx="40" cy="18" r="2.8" fill="#F2B84B" />
          <circle cx="48" cy="21" r="2.6" fill="#F2B84B" />
        </svg>
      );
    case "event-grad-cap":
      return (
        <svg {...props}>
          <path d="M12 35 L40 21 L68 35 L40 49 Z" fill="#3F4F5F" stroke="#1B1C1A" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M24 41 L24 54 C24 58 56 58 56 54 L56 41" fill="#4E6073" stroke="#1B1C1A" strokeWidth="2.2" />
          <path d="M60 39 L60 56" stroke="#D49A4A" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="60" cy="58" r="3" fill="#D49A4A" />
        </svg>
      );
    case "event-confetti":
      return (
        <svg {...props}>
          <path d="M20 60 L34 26 L54 46 Z" fill="#F4D7B0" stroke="#A9472F" strokeWidth="2.2" strokeLinejoin="round" />
          <circle cx="52" cy="22" r="3.5" fill="#B04B5E" />
          <circle cx="62" cy="34" r="3" fill="#4E684B" />
          <rect x="40" y="14" width="6" height="6" rx="1" fill="#D49A4A" transform="rotate(20 43 17)" />
          <path d="M56 26 Q63 22 66 28" stroke="#3B5F93" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );

    // --- NATURE ---
    case "nature-crescent":
      return (
        <svg {...props}>
          <path d="M46 18 C32 20, 24 32, 26 45 C28 57, 40 65, 53 61 C42 59, 36 49, 37 38 C38 29, 41 23, 46 18 Z" fill="#E8C268" stroke="#65463B" strokeWidth="2.2" strokeLinejoin="round" />
          <circle cx="54" cy="29" r="2.2" fill="#A9472F" />
          <circle cx="60" cy="40" r="1.8" fill="#65463B" />
        </svg>
      );
    case "nature-pressed-leaf":
      return (
        <svg {...props}>
          <path d="M40 64 C24 52, 20 32, 40 16 C60 32, 56 52, 40 64 Z" fill="#DCE8DC" stroke="#3E6B52" strokeWidth="2.2" />
          <line x1="40" y1="18" x2="40" y2="66" stroke="#3E6B52" strokeWidth="2" strokeLinecap="round" />
          <path d="M40 34 L31 28 M40 44 L30 39 M40 34 L49 28 M40 44 L50 39" stroke="#3E6B52" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    // --- HOBBIES ---
    case "hobby-vinyl":
      return (
        <svg {...props}>
          <circle cx="40" cy="40" r="26" fill="#2A2725" stroke="#1B1C1A" strokeWidth="2" />
          <circle cx="40" cy="40" r="19" stroke="#56423D" strokeWidth="1.2" opacity="0.6" />
          <circle cx="40" cy="40" r="10" fill="#A9472F" />
          <circle cx="40" cy="40" r="3" fill="#FAF8F5" />
        </svg>
      );
    case "hobby-palette":
      return (
        <svg {...props}>
          <path d="M40 16 C24 16, 14 27, 14 41 C14 55, 25 64, 38 64 C44 64, 47 60, 46 55 C45 50, 49 48, 54 48 C61 48, 66 43, 66 36 C66 24, 54 16, 40 16 Z" fill="#F6EFE4" stroke="#65463B" strokeWidth="2.3" />
          <circle cx="29" cy="31" r="4.2" fill="#A9472F" />
          <circle cx="42" cy="26" r="4.2" fill="#D49A4A" />
          <circle cx="53" cy="33" r="4.2" fill="#4E684B" />
          <circle cx="26" cy="44" r="4.2" fill="#3B5F93" />
          <circle cx="36" cy="53" r="3.8" fill="#FAF8F5" stroke="#65463B" strokeWidth="1.8" />
        </svg>
      );
    default:
      return null;
  }
}
