# WanderLog — Kho Ký Ức & Studio Sổ Ảnh Wrapbook

**WanderLog** là ứng dụng web lưu giữ ký ức cá nhân và thiết kế sổ ảnh **Wrapbook** chuẩn ấn phẩm nghệ thuật, xây dựng trên **Next.js 16 (App Router + Turbopack)**, **React**, **TypeScript**, **Tailwind CSS v4**, **PostgreSQL (Supabase)**, **Prisma**, **Cloudinary**, **MapLibre GL JS** và **Gemini Vision API**.

---

## 1. Tính năng nổi bật

### A. Kho Ký Ức & Tủ Sổ Wrapbook

- **Thư viện ảnh & bộ sưu tập cá nhân**: Phân loại theo 11+ chủ đề (Du lịch, Tình yêu, Gia đình, Thú cưng, Ẩm thực, Đời thường...), yêu thích, thẻ tag và bản đồ dấu chân GPS.
- **Tủ sổ Wrapbook (Bookshelf & Grid)**: Hiển thị kệ sách gỗ đồng bộ **1-1** với bìa sổ bạn thiết kế trong Studio (góc vuông artbook, gáy vải Nhật, đường đồng mức hải đồ, tiêu đề, màu mực, chất liệu & ảnh bìa).
- **Trang cá nhân (`/profile`) & Kết bạn (`@username`)**: Hồ sơ cá nhân, huy hiệu hộ chiếu Việt Nam theo tỉnh thành GPS, bản đồ dấu chân hành trình, quyền riêng tư (`PUBLIC` / `FRIENDS` / `PRIVATE`) và chế độ đồng sáng tác **Co-op**.

### B. Studio Thiết Kế Bìa Sổ (12 Mẫu Bìa Chuẩn In)

- **6 Mẫu Artbook Studio (thiết kế chuẩn ấn phẩm in ấn)**:
  1. **01 · Swiss Grid**: Lưới 6×8 Thụy Sĩ, đường đồng mức địa hình dập chìm, cột ảnh sắc nét 90° & chấm tọa độ đỏ san hô.
  2. **02 · Gáy vải Nhật (Quarter-Cloth)**: Bìa 2 chất liệu với gáy vải lanh xanh chàm 18%, khoảng thở giấy ngà và khung ảnh dập lõm 1.5mm.
  3. **03 · Tạp chí Đại (Crop-Edge Editorial)**: Tiêu đề serif khổ đại 2 dòng tràn biên, ảnh góc dưới phải phủ ánh bóng UV.
  4. **04 · Hồ sơ Lưu trữ (Museum Specimen)**: Khung kẻ mảnh 3 ngăn (14% / 72% / 14%), 3 ô metadata & dấu triện tròn dập nổi.
  5. **05 · Chân trời 38/62 (Brutalist Horizon)**: Cắt ngang 38% khối chữ đen đặc / 62% ảnh tràn 3 mép ngăn bởi vạch cam đất 3px.
  6. **06 · Dập nổi Vòm (Botanical Blind Emboss)**: Tối giản không ảnh với vòm thực vật dập nổi 3D tone-on-tone và dấu ép kim.
- **6 Mẫu Cơ bản**: Cổ điển, Tràn viền, Khung vòm Kinfolk, Tạp chí, Ép kim, Polaroid.
- **Tùy biến sâu & Xem trước trực tiếp**: Bảng chỉnh bìa gắn gọn cạnh phải gồm 3 tab (**Mẫu bìa** có thumbnail trực quan, **Màu & Chữ**, **Ảnh bìa** kèm căn góc Trên/Giữa/Dưới), đồng bộ hoàn toàn từ DB → Studio → Tủ sổ → Trang cá nhân → Bản in PDF.

### C. Wrapbook Studio (Dàn Trang, Tự Động & AI)

- **29 Mẫu Trang (Templates)** phân theo 5 bộ chủ đề (Du lịch, Thú cưng, Tình yêu, Gia đình, Đời thường) với khả năng đổi chủ đề nhanh (**Topic Pack Swap**).
- **Tự dàn trang thông minh (Auto-Layout + Lọc ảnh trùng)**:
  - Phân tích tỷ lệ ảnh, cụm cảnh và lưới sáng 8×8 (`microGrid`) để tự loại bỏ ảnh chụp trùng/liên tiếp giống hệt nhau.
  - Đảm bảo không lặp cùng một ảnh trên toàn bộ cuốn sổ.
- **AI Viết lời & Chú thích ảnh (Gemini Vision)**:
  - Đọc trực tiếp từng bức ảnh trong trang để viết tiêu đề, đoạn nhật ký và chú thích ảnh theo 3 giọng văn + yêu cầu riêng.
  - Hỗ trợ **Chỉ điền trang trống** (mặc định bật) và **Lưu từng trang ngay lập tức** (Incremental Save — không mất công sức nếu giữa chừng bị giới hạn hạn mức API).
- **Thẻ lưu niệm tự dựng (Smart Keepsakes)**:
  - Tự tạo hoặc nhờ **AI quét ảnh vé/hóa đơn** để dựng thẻ vé máy bay, vé tàu cao tốc, hóa đơn quán cà phê, dấu mộc bưu điện dán trực tiếp lên trang.
- **Tương tác trực tiếp trên trang**:
  - Kéo-thả đổi vị trí ảnh giữa các khung, phóng to/di chuyển (`photoTransforms`), chọn chế độ **Giữ nguyên ảnh gốc (`contain`)** hoặc **Phủ kín khung (`cover`)**, đổi font, màu giấy, vân giấy, ánh nắng, sticker & bút vẽ tay.
  - Thanh **Dock dưới tinh gọn** (gom chỉnh thiết kế vào nút **Thiết kế**, xuất PNG/In PDF vào nút **Xuất**), kèm cảnh báo `beforeunload` tránh lỡ đóng tab khi đang lưu.

### D. Luồng Đọc Sổ & Xuất Bản In Ấn

- **Luồng Bìa sổ ↔ Trang 01 mượt mà**:
  - Hiệu ứng mở bìa 3D xoay bản lề trái khi vào **Trang 01** và lật trang êm dịu.
  - Ở **Bìa sổ**: bấm vào bìa (chế độ Đọc sổ), bấm mũi tên `→`, nhấn phím `→`, vuốt trái hoặc bấm **Mở vào Trang 01** để mở thẳng vào Trang 01.
  - Ở **Trang 01**: bấm mũi tên `←` hoặc nhấn phím `←` để khép mượt về lại **Bìa sổ**.
  - Bấm trực tiếp số trang bất kỳ (`01`, `02`, `03`...) trên thanh đầu để nhảy thẳng vào đúng trang đó.
- **Chế độ Đọc sổ sạch thanh công cụ (Clean Reader)** + **Bản đồ GPS hành trình** ngay trong thanh đọc để bạn bè xem lộ trình các điểm dừng.
- **Xuất PDF chuẩn in sách thật (Print-Ready Booklet)**:
  - Hỗ trợ khổ **A5**, **A4**, **Vuông 20×20cm**.
  - Tự động chèn **Trang bìa** (đồng bộ tiêu đề, nhãn, màu mực, góc cắt ảnh), **Mục lục hành trình**, **Lề gáy chẵn–lẻ 20mm** chuẩn đóng bìa cứng, giữ nguyên **zoom/pan ảnh**, **thẻ lưu niệm** và tự vẽ **Bản đồ GPS lộ trình vector** ở cuối sổ.

---

## 2. Kiến trúc thư mục chính

```text
src/
├── proxy.ts                              # Làm mới cookie phiên Supabase Auth (Next.js 16)
├── app/
│   ├── page.tsx                          # Trang chủ: Kho ký ức & Tủ sổ Wrapbook (đồng bộ bìa đầy đủ)
│   ├── profile/page.tsx                  # Trang cá nhân, hộ chiếu GPS & danh sách chuyến đi
│   ├── trips/[slug]/page.tsx             # Trang mở chi tiết sổ (Bàn vẽ tự do / Wrapbook Studio)
│   ├── not-found.tsx                     # Trang 404 tùy chỉnh
│   └── api/
│       └── trips/[tripId]/
│           ├── route.ts                  # Lưu/tải canvasItems, wrapbookCover, wrapbookPages
│           ├── ai-captions/route.ts      # Gemini Vision viết lời & chú thích trang
│           └── ai-keepsake/route.ts      # Gemini Vision quét ảnh vé/hóa đơn thành thẻ lưu niệm
└── components/
    ├── TripLibraryClient.tsx             # Kệ sách Tủ sổ Wrapbook (dùng WrapbookCoverRenderer)
    ├── MemoryLibraryView.tsx             # Kho ký ức tổng hợp & bộ lọc chủ đề
    ├── ProfileClient.tsx                 # Giao diện Trang cá nhân & bản đồ dấu chân
    ├── OpenScrapbookBoard.tsx            # Quản lý state & lưu/tải đầy đủ wrapbookCover + pages
    ├── WrapbookStudioView.tsx            # Studio dàn trang, đọc sổ, luồng Bìa ↔ Trang 01
    └── wrapbook/
        ├── WrapbookCoverRenderer.tsx     # Bộ render 12 mẫu bìa (6 Artbook Stitch + 6 Cơ bản)
        ├── CoverStudioPopover.tsx        # Bảng chọn bìa 3 tab gắn cạnh phải + thumbnail trực quan
        ├── PrintBookletModal.tsx         # Xuất PDF chuẩn in ấn (mục lục, lề gáy, bản đồ GPS)
        ├── KeepsakeBuilderPopover.tsx    # Tạo / quét AI thẻ lưu niệm
        ├── KeepsakeStickerOverlay.tsx    # Hiển thị thẻ vé/hóa đơn/dấu mộc trên trang
        ├── ReaderGpsMapModal.tsx         # Bản đồ lộ trình GPS trong chế độ Đọc sổ
        ├── photo-analyzer.ts             # Phân tích ảnh & lọc trùng microGrid 8×8
        ├── auto-layout.ts                # Thuật toán tự dàn trang không lặp ảnh
        └── themes/                       # 29 mẫu trang & bộ chủ đề
```

---

## 3. Luồng dữ liệu & đồng bộ toàn hệ thống

1. **Chỉnh bìa / Chỉnh trang trong Studio (`WrapbookStudioView.tsx`)**→ Cập nhật state tại `OpenScrapbookBoard.tsx` → Auto-save gửi `PATCH /api/trips/[tripId]` lưu toàn bộ `canvasItems.wrapbookCover` (gồm `color`, `subtitle`, `coverPhotoId`, `layout`, `texture`, `fontStyle`, `foilColor`, `customTitle`, `badgeText`, `showRibbon`, `photoFocal`) và `canvasItems.wrapbookPages` vào PostgreSQL.
2. **Tải lại trang / Mở lại sổ (`OpenScrapbookBoard.tsx`)**→ Khôi phục đầy đủ toàn bộ thuộc tính `wrapbookCover` và `wrapbookPages` từ DB (không làm rơi thuộc tính bìa mới).
3. **Ngoài Tủ sổ Wrapbook (`src/app/page.tsx` → `TripLibraryClient.tsx`)**→ Đọc đầy đủ `canvasItems.wrapbookCover` + `pageCount` và render trực tiếp bằng `WrapbookCoverRenderer` (chế độ `compact`), đảm bảo bìa ngoài kệ giống hệt trong Studio.
4. **Trang cá nhân (`src/app/profile/page.tsx`)**→ Ưu tiên hiển thị ảnh bìa khớp `wrapbookCover.coverPhotoId` nếu đã chọn.
5. **Xuất PDF (`PrintBookletModal.tsx`)**
   → Đồng bộ `customTitle`, `badgeText`, `foilColor`, `photoFocal`, chế độ ẩn ảnh cho bìa `minimal` / `monolith`, cùng `photoTransforms` (zoom/pan) của từng ảnh trong ruột sổ.

---

## 4. Cài đặt & chạy dự án

### Yêu cầu môi trường

- Node.js `>= 20`
- PostgreSQL (Supabase)
- Tài khoản Cloudinary (upload ảnh)
- Gemini API Key (cho tính năng AI Viết lời & Quét vé lưu niệm — hoạt động cả trên Free Tier)

### Biến môi trường (`.env.local`)

```env
DATABASE_URL="postgresql://..."
DIRECT_URL="postgresql://..."

NEXT_PUBLIC_SUPABASE_URL="https://xxx.supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="..."

NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME="..."
CLOUDINARY_API_KEY="..."
CLOUDINARY_API_SECRET="..."

GEMINI_API_KEY="..."
```

### Khởi chạy & cập nhật bản mới

```bash
# Cài đặt thư viện (lần đầu)
npm install
npx prisma generate

# Chạy môi trường phát triển
npm run dev
```

## 5. Xử lý nhanh các lỗi thường gặp

- **Mở `/profile` bị báo 404 sau khi khởi động lại server**: Nhấn `Cmd + Shift + R` (hoặc `Ctrl + Shift + R`) tải cứng trang một lần. Toàn bộ nút Trang cá nhân đã chuyển sang thẻ `<a href="/profile">` tải trang trực tiếp để tránh lỗi cache router của Next.js 16.
- **AI Viết lời báo 503 hoặc 429**: Hệ thống tự động xoay vòng qua các model Gemini Vision khả dụng và **đã lưu ngay từng trang hoàn thành**, bạn chỉ cần đợi 1–2 phút rồi bấm chạy tiếp (để sẵn **Chỉ điền trang trống** để viết tiếp phần còn lại).
- **Lề in PDF bị lệch khi xuất từ trình duyệt**: Trong hộp thoại In của Chrome/Safari, chọn **Khổ giấy trùng với lựa chọn trong modal (A5/A4)**, đặt **Lề (Margins) = Không (None)** và bật **Đồ họa nền (Background graphics)**.
