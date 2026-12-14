export interface DefaultCategorySeed {
  slug: string;
  name: string;
  icon: string;
  color: string;
  pastelBg: string;
  shortDesc: string;
  emptyPrompt: string;
  defaultCoverUrl: string;
  subcategories: string[];
}

export const DEFAULT_MEMORY_CATEGORIES: DefaultCategorySeed[] = [
  {
    slug: "pets-animals",
    name: "Thú cưng & Động vật",
    icon: "paw",
    color: "#A9472F",
    pastelBg: "#F6EAE4",
    shortDesc: "Những giấc ngủ trưa, ánh mắt tròn xoe và niềm vui bốn chân.",
    emptyPrompt:
      "Những khoảnh khắc đáng yêu của các thành viên bốn chân sẽ bắt đầu từ đây.",
    defaultCoverUrl:
      "https://images.unsplash.com/photo-1515073883629-5e2924e3e106?auto=format&fit=crop&w=900&q=80",
    subcategories: [
      "Mèo của mình",
      "Chó của mình",
      "Khoảnh khắc dễ thương",
      "Lúc đang ngủ",
      "Khoảnh khắc hài hước",
      "Sinh nhật thú cưng",
      "Hành trình lớn lên",
    ],
  },
  {
    slug: "love-relationships",
    name: "Tình yêu & Hẹn hò",
    icon: "heart",
    color: "#B04B5E",
    pastelBg: "#F7EAEF",
    shortDesc: "Những chiều dạo phố, buổi hẹn dịu dàng và kỷ niệm của riêng hai người.",
    emptyPrompt: "Lưu lại những ngày đặc biệt bên người bạn thương.",
    defaultCoverUrl:
      "https://images.unsplash.com/photo-1531306760863-7fb02a41db12?auto=format&fit=crop&w=900&q=80",
    subcategories: [
      "Buổi hẹn hò",
      "Kỷ niệm của tụi mình",
      "Ngày kỷ niệm",
      "Quà tặng",
      "Ngày đặc biệt",
      "Ảnh đôi",
    ],
  },
  {
    slug: "family-friends",
    name: "Gia đình & Bạn bè",
    icon: "users",
    color: "#4E684B",
    pastelBg: "#EBF1EA",
    shortDesc: "Bữa cơm sum vầy, tiếng cười cuối tuần và những người luôn ở cạnh.",
    emptyPrompt: "Những bức ảnh chụp cùng người thân và hội bạn thân sẽ ấm áp ở đây.",
    defaultCoverUrl:
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=900&q=80",
    subcategories: [
      "Gia đình",
      "Hội bạn thân",
      "Bữa cơm sum vầy",
      "Ngày gặp lại",
      "Tụ tập cuối tuần",
    ],
  },
  {
    slug: "travel-places",
    name: "Du lịch & Địa điểm",
    icon: "compass",
    color: "#3B5F93",
    pastelBg: "#E9EFF6",
    shortDesc: "Cung đường nắng gió, thành phố xa lạ và những nơi trái tim từng ghé qua.",
    emptyPrompt: "Mỗi vùng đất đi qua đều xứng đáng một khung hình lưu niệm.",
    defaultCoverUrl:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80",
    subcategories: [
      "Chuyến đi",
      "Thành phố",
      "Biển & Đảo",
      "Núi & Cao nguyên",
      "Khách sạn & Homestay",
      "Quán ngon địa phương",
      "Nhật ký hành trình",
    ],
  },
  {
    slug: "everyday-life",
    name: "Cuộc sống thường ngày",
    icon: "sun",
    color: "#A87434",
    pastelBg: "#F6EFE4",
    shortDesc: "Ánh nắng qua khung cửa, tách trà sáng và những phút bình yên giản dị.",
    emptyPrompt: "Đôi khi những điều bình thường lại là những điều đáng nhớ nhất.",
    defaultCoverUrl:
      "https://images.unsplash.com/photo-1444418185997-114540bb0e8b?auto=format&fit=crop&w=900&q=80",
    subcategories: [
      "Khoảnh khắc mỗi ngày",
      "Giờ cà phê",
      "Góc phòng của mình",
      "Cuối tuần",
      "Niềm vui nhỏ bé",
      "Ngẫu nhiên",
    ],
  },
  {
    slug: "food-drinks",
    name: "Ẩm thực & Đồ uống",
    icon: "coffee",
    color: "#9D3D26",
    pastelBg: "#F5EAE6",
    shortDesc: "Tách cà phê thơm lừng, chiếc bánh ngọt chiều và hương vị khó quên.",
    emptyPrompt: "Ghi lại những quán quen, món ngon và ly cà phê làm ngày mới dịu lại.",
    defaultCoverUrl:
      "https://images.unsplash.com/photo-1542372147193-a7aca54189cd?auto=format&fit=crop&w=900&q=80",
    subcategories: [
      "Cà phê & Trà",
      "Quán ngon",
      "Tự nấu ở nhà",
      "Bánh ngọt & Tráng miệng",
      "Đồ ăn vặt",
    ],
  },
  {
    slug: "me-self",
    name: "Bản thân (Me & Self)",
    icon: "user",
    color: "#7C526E",
    pastelBg: "#F2ECF1",
    shortDesc: "Nhật ký phong cách, những bức chân dung và hành trình trưởng thành.",
    emptyPrompt: "Lưu lại phiên bản của chính bạn qua từng mùa và từng cột mốc.",
    defaultCoverUrl:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=80",
    subcategories: [
      "Selfie",
      "Nhật ký trang phục",
      "Chân dung",
      "Hành trình trưởng thành",
      "Cột mốc cá nhân",
    ],
  },
  {
    slug: "events-milestones",
    name: "Sự kiện & Cột mốc",
    icon: "sparkles",
    color: "#A35A2A",
    pastelBg: "#F6ECE4",
    shortDesc: "Ánh nến sinh nhật, ngày tốt nghiệp và những dịp đáng ăn mừng.",
    emptyPrompt: "Đừng để những ngày trọng đại trôi qua mà không có một trang lưu giữ.",
    defaultCoverUrl:
      "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=900&q=80",
    subcategories: [
      "Sinh nhật",
      "Tốt nghiệp",
      "Lễ hội & Tết",
      "Tiệc kỷ niệm",
      "Thành tựu đáng nhớ",
    ],
  },
  {
    slug: "nature-outdoors",
    name: "Thiên nhiên & Bầu trời",
    icon: "leaf",
    color: "#3E6B52",
    pastelBg: "#E9F1EC",
    shortDesc: "Hoàng hôn rực rỡ, nhành hoa ven đường và khoảng trời rộng mở.",
    emptyPrompt: "Mỗi áng mây, nhành hoa hay chiều hoàng hôn đẹp đều có chỗ ở đây.",
    defaultCoverUrl:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=900&q=80",
    subcategories: [
      "Bầu trời & Hoàng hôn",
      "Hoa & Cây cỏ",
      "Biển & Sông",
      "Dạo công viên",
    ],
  },
  {
    slug: "hobbies-creativity",
    name: "Sở thích & Sáng tạo",
    icon: "palette",
    color: "#4F5E94",
    pastelBg: "#ECEEF6",
    shortDesc: "Trang sách hay, cuộn phim cũ, âm nhạc và những giờ phút sáng tạo.",
    emptyPrompt: "Không gian cho những đam mê nuôi dưỡng cảm hứng mỗi ngày.",
    defaultCoverUrl:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=900&q=80",
    subcategories: [
      "Sách & Đọc",
      "Âm nhạc",
      "Nhiếp ảnh",
      "Vẽ & Thủ công",
      "Phim ảnh",
    ],
  },
  {
    slug: "collections-objects",
    name: "Đồ vật & Bộ sưu tập",
    icon: "box",
    color: "#6B5744",
    pastelBg: "#F1ECE6",
    shortDesc: "Góc decor nhỏ, món đồ gốm yêu thích và những kỷ vật mang câu chuyện.",
    emptyPrompt: "Tập hợp những món đồ nhỏ xinh mà bạn luôn muốn giữ bên mình.",
    defaultCoverUrl:
      "https://images.unsplash.com/photo-1567016376408-0226e4d0c1ea?auto=format&fit=crop&w=900&q=80",
    subcategories: [
      "Góc sưu tầm",
      "Kỷ vật giữ lại",
      "Đồ decor",
      "Sổ tay & Văn phòng phẩm",
    ],
  },
  {
    slug: "work-study",
    name: "Công việc & Học tập",
    icon: "book",
    color: "#455564",
    pastelBg: "#ECEFF2",
    shortDesc: "Bàn làm việc gọn gàng, trang ghi chép và dấu ấn những dự án tâm huyết.",
    emptyPrompt: "Ghi dấu hành trình nỗ lực, học hỏi và những góc làm việc đầy cảm hứng.",
    defaultCoverUrl:
      "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=900&q=80",
    subcategories: [
      "Bàn làm việc",
      "Ghi chép học tập",
      "Dự án cá nhân",
      "Đồng nghiệp & Lớp học",
    ],
  },
];

export interface CategoryEditorialMeta {
  pastelBg: string;
  shortDesc: string;
  emptyPrompt: string;
  defaultCoverUrl: string;
}

const EDITORIAL_MAP = new Map<string, CategoryEditorialMeta>(
  DEFAULT_MEMORY_CATEGORIES.map((c) => [
    c.slug,
    {
      pastelBg: c.pastelBg,
      shortDesc: c.shortDesc,
      emptyPrompt: c.emptyPrompt,
      defaultCoverUrl: c.defaultCoverUrl,
    },
  ])
);

export function getCategoryEditorialMeta(slug: string): CategoryEditorialMeta {
  return (
    EDITORIAL_MAP.get(slug) || {
      pastelBg: "#EEE6DD",
      shortDesc: "Bộ sưu tập ký ức mang dấu ấn cá nhân của riêng bạn.",
      emptyPrompt: "Hãy thêm khoảnh khắc đầu tiên để mở trang cho chủ đề này.",
      defaultCoverUrl:
        "https://images.unsplash.com/photo-1444418185997-114540bb0e8b?auto=format&fit=crop&w=900&q=80",
    }
  );
}

export const HERO_MOOD_COLLAGE = [
  {
    url: "https://images.unsplash.com/photo-1515073883629-5e2924e3e106?auto=format&fit=crop&w=700&q=80",
    label: "Thú cưng",
    caption: "Giấc ngủ chiều",
  },
  {
    url: "https://images.unsplash.com/photo-1542372147193-a7aca54189cd?auto=format&fit=crop&w=700&q=80",
    label: "Đời thường",
    caption: "Sáng cuối tuần",
  },
  {
    url: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=700&q=80",
    label: "Hành trình",
    caption: "Nắng trên cung đường",
  },
];

export const CATEGORY_COLOR_SWATCHES = [
  "#A9472F",
  "#B04B5E",
  "#4E684B",
  "#3B5F93",
  "#A87434",
  "#9D3D26",
  "#7C526E",
  "#3E6B52",
  "#4F5E94",
  "#6B5744",
  "#455564",
  "#2A2725",
];

export const CATEGORY_ICON_OPTIONS = [
  { id: "paw", label: "Thú cưng" },
  { id: "heart", label: "Tình yêu" },
  { id: "users", label: "Gia đình" },
  { id: "compass", label: "Du lịch" },
  { id: "sun", label: "Hằng ngày" },
  { id: "coffee", label: "Ẩm thực" },
  { id: "user", label: "Bản thân" },
  { id: "sparkles", label: "Sự kiện" },
  { id: "leaf", label: "Thiên nhiên" },
  { id: "palette", label: "Sáng tạo" },
  { id: "box", label: "Sưu tầm" },
  { id: "book", label: "Học tập" },
] as const;

export function slugifyVi(input: string): string {
  return (
    input
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || "muc"
  );
}

export function normalizeTagName(raw: string): string {
  return raw
    .trim()
    .replace(/^#+/, "")
    .toLowerCase()
    .replace(/\s+/g, "");
}
