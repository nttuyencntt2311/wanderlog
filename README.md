# WanderLog — Xưởng Sổ Ký Ức Du Lịch, Wrapbook & Bản Đồ Hành Trình

**WanderLog** là ứng dụng web nhật ký du lịch cá nhân hướng tới trải nghiệm thủ công tinh tế (lấy cảm hứng từ tạp chí *Kinfolk*, sổ tay *Hobonichi*, phòng tối phim 35mm và sách ảnh *Wrapbook*). Thay vì chỉ là một thư viện ảnh phẳng, mỗi chuyến đi trong WanderLog là một **cuốn ký ức sống** — có tọa độ GPS chính xác, âm thanh/nhạc nền của khoảnh khắc, chữ viết tay, mộc hộ chiếu tỉnh thành và lưu bút cùng bạn đồng hành.

---

## 1. Tầm nhìn & Toàn bộ Ý tưởng Sản phẩm

### 5 Không gian Trình bày cho cùng 1 Chuyến đi
1. **Tự do (Open-source 60fps Infinite Canvas):**
   - Bàn vẽ vô cực tự xây hoàn toàn mã nguồn mở (không `tldraw`, không watermark, không phí bản quyền).
   - Kéo thả, xoay 360°, phóng to/thu nhỏ mượt 60fps, vẽ tay tự do (bút bi, bút dạ, bút nhớ, tẩy nét), hoàn tác/làm lại (`Ctrl/Cmd + Z/Y`).
   - 8 tông màu giấy & 4 chất liệu giấy (chấm bi, kẻ ngang, kraft, trơn mịn); 8 khung ảnh (Polaroid, Wrapbook, Giấy xé, Phim 35mm, Bưu thiếp, Tem thư, Khung vòm, Tạp chí); 6 dáng cắt ảnh (Vuông, Tròn, Tim, Sao, Mây, Vé xé); 7 bộ lọc màu phim và lật ảnh.
   - 5 bố cục mẫu 1 chạm thả trực tiếp lên bàn vẽ (`Bìa tạp chí`, `Nhật ký 1 ngày`, `Food Tour`, `Cuộn phim 35mm`, `Vé tàu & Hộ chiếu`).
2. **Mẫu tạp chí (10 Mẫu Biên tập Viết chữ Trực tiếp):**
   - Bộ 10 thiết kế tạp chí đặc trưng:
     - `01` **Tạp chí Kinfolk** — Bố cục hiện đại, ảnh bìa lớn và ghi chú biên tập.
     - `02` **Collage Hiện đại (Cosmos)** — Cắt dán tự do, băng keo washi, khung ảnh nghiêng.
     - `03` **Vé tàu & Bưu thiếp Airmail** — Cuống vé máy bay/tàu hỏa và viền bưu thiếp đỏ-xanh.
     - `04` **Bàn soi phim Darkroom** — Nền tối sâu, dải phim 35mm Kodak Portra và túi phim.
     - `05` **Bản đồ GPS & Ghim tròn** — Đường nét đứt nối các điểm dừng ảnh tròn theo tọa độ.
     - `06` **Góc cà phê & Hóa đơn nhiệt** — Phiếu thưởng thức in nhiệt ghi món ngon & giá tiền.
     - `07` **Sách ảnh Swiss-Japanese** — Trang đôi tối giản, nhiều khoảng thở và mục lục khung ảnh.
     - `08` **Moodboard Pantone (Are.na)** — Bảng màu sắc thái của chuyến đi kèm lưới ảnh.
     - `09` **Sổ tay Hobonichi Timeline** — Giấy ô ly kẻ mờ theo dòng thời gian sáng–trưa–tối.
     - `10` **Điện ảnh Widescreen & GPS HUD** — Khung toàn cảnh 21:9 kèm lớp phủ thông số tọa độ.
   - Cho phép chuyển nhanh `01`–`10`, không lặp ảnh ở ô trống, nhấp viết trực tiếp tiêu đề, ghi chú, hóa đơn và chú thích từng ảnh ngay bên trong mẫu.
3. **Wrapbook (Chế độ Sổ Bìa Vải Đóng Quyển Nhiều Trang):**
   - Khởi đầu bằng **Bìa sổ bìa cứng** tùy chọn 5 màu vải linen (Đất nung, Xanh thông, Chàm đêm, Đen Charcoal, Vải Linen), ruy-băng đánh dấu trang, ảnh bìa và phụ đề.
   - Bấm **Mở cuốn sổ** để lật từng **trang đôi** (`Trang 1`, `Trang 2`, `+ Thêm trang`): cột trái gõ thẳng tiêu đề, ngày, địa điểm, tâm trạng và nhật ký; cột phải tự cân bố cục theo đúng số ảnh gắn vào trang đó kèm chú thích dưới mỗi tấm.
   - Mỗi trang có thể chọn 1 phong cách giấy riêng trong 10 kiểu, gắn/gỡ ảnh từ thư viện chuyến đi và bật chế độ **Tự lật trang**.
4. **Bố cục gọn (Masonry Grid):** Xem nhanh toàn bộ ảnh theo thứ tự ngày chụp gọn gàng, hỗ trợ lọc và sửa nhanh.
5. **Bản đồ ký ức (MapLibre GL JS):** Tự đọc EXIF (`lat`, `lng`, ngày giờ chụp), tính tổng quãng đường Haversine, ghim GPS thủ công và bay mượt (`flyTo`) tới đúng vị trí khi bấm ảnh.

### 6 Nhóm Tính năng Sáng tạo Cốt lõi
1. **Bố cục mẫu 1 chạm (Scrapbook & Magazine Templates):** Giảm cảm giác bí ý tưởng khi mở trang trắng.
2. **Thẻ Ghi âm & Đĩa than nhạc nền (Audio & Soundtrack Card):** Thu âm trực tiếp trên trình duyệt (tiếng sóng biển, tiếng mưa, giọng kể tối đa 30s) thành băng cát-xét, hoặc gắn link Spotify thành đĩa than xoay phát nhạc ngay trên trang sổ.
3. **Phát hành trình (Story Camera Tour):** Camera tự động lướt & zoom mượt qua từng ảnh theo trình tự thời gian kèm chú thích — biến cuốn sổ thành thước phim recap không cần dựng video.
4. **Cắt dáng ảnh & Thẻ ngữ cảnh (Shape Mask & Mood/Food Cards):** Cắt dáng ảnh sáng tạo kết hợp thẻ thời tiết/tâm trạng và phiếu món ngon/chi tiêu.
5. **Lưu bút & Trang trí chung (Co-op Scrapbook):** Kết bạn qua `@username`, mở quyền Co-op để bạn đi cùng dán ảnh, ký lưu bút trực tiếp lên chuyến đi.
6. **Hộ chiếu đóng mộc tỉnh thành & Xuất ấn phẩm:** Tự động mở khóa 14 mộc vẽ tay địa danh Việt Nam trên trang cá nhân `/profile` từ tọa độ GPS ảnh đã ghim, kèm nút xuất PNG 2x, Trip Wrapped Story 9:16 và in PDF.

### Ý tưởng Mở rộng Tương lai (Để sản phẩm thật sự "đã" & khác biệt)
- **Kệ sách Wrapbook 3D (Bookshelf Library):** Trang chủ hiển thị các chuyến đi như những cuốn sách vải đặt cạnh nhau trên kệ gỗ (thấy gáy sách, màu bìa, năm đi) thay vì chỉ là lưới thẻ thông thường.
- **Tự động điền Thời tiết lịch sử & Địa danh:** Dựa trên ngày chụp EXIF + GPS, tự gợi ý thời tiết hôm đó (nắng/mưa/nhiệt độ) và tên địa điểm/tỉnh thành chính xác.
- **Lật trang 3D & Nhạc nền theo từng chương:** Chuyển trang Wrapbook có hiệu ứng lật giấy vật lý, mỗi chương/trang có thể gắn 1 bản nhạc Spotify hoặc đoạn âm thanh nền riêng.
- **Bưu thiếp kỹ thuật số (Send a Postcard):** Chọn 1 ảnh đẹp nhất + vài dòng nhắn gửi + tem mộc GPS để tạo link bưu thiếp gửi tặng bạn bè (mở ra như xé phong bì).
- **Trợ lý biên tập nhật ký (AI Editor tùy chọn):** Gợi ý tiêu đề tạp chí, chỉnh giọng văn nhật ký (mộc mạc / thơ mộng / vui nhộn) hoặc tự phân nhóm ảnh theo ngày/địa điểm để chia trang Wrapbook tự động.
- **Bản đồ chinh phục 63 tỉnh thành Việt Nam:** Tô sáng từng tỉnh đã đi qua trên bản đồ SVG kèm bộ sưu tập đầy đủ mộc hộ chiếu vẽ tay.
- **Xuất Sách in & Bộ ảnh Carousel:** Xuất PDF khổ A5/Vuông chuẩn đem ra tiệm in thành sách thật, và xuất hàng loạt từng trang thành ảnh 4:5 hoặc 9:16 đăng Instagram/Threads/Facebook.

---

## 2. Nhật ký Chỉnh sửa đã thực hiện (Changelog)

- **Giai đoạn nền tảng (v1 → v5):** Next.js 16.5, Supabase Auth (Google Login), Prisma PostgreSQL, Cloudinary Signed Upload, đọc EXIF + nén WebP + giữ GIF/Video + BlurHash, bản đồ MapLibre + Haversine, Trip Wrapped 9:16, kết bạn `@username`.
- **Giai đoạn 6 tính năng sáng tạo (v6 → v8):** Thêm 14 mộc hộ chiếu tỉnh thành (`/profile`), API Co-op & Guestbook, thẻ ghi âm Cassette & Đĩa than Spotify, Story Camera Tour, 6 dáng cắt ảnh & 7 màu phim.
- **Giai đoạn thay lõi bàn vẽ mở (v9 → v12):** Gỡ hoàn toàn `tldraw` v4 (loại bỏ lỗi crash `getIndicatorPath` và watermark `"Get a license for production"`), tự xây bàn vẽ 60fps mã nguồn mở (`OpenScrapbookBoard.tsx`), loại bỏ toàn bộ OS emoji thô thay bằng icon vector Lucide.
- **Giai đoạn 10 Mẫu tạp chí & Wrapbook (v13 → v18):**
  - Tích hợp 10 mẫu biên tập (`EditorialTemplatesView.tsx`), sửa lỗi nhân bản 1 ảnh ra 10 khung trống, gỡ khung thừa trên/dưới để sửa tiêu đề, ghi chú & chú thích ảnh trực tiếp ngay trong từng mẫu.
  - Tách **Wrapbook** thành chế độ riêng (`WrapbookStudioView.tsx`) có **Bìa sổ vải 5 màu**, ruy-băng đánh dấu, nhiều trang mở đôi thích ứng theo số ảnh thật và tự lật trang.
  - Mở rộng thanh điều hướng thành 5 chế độ rõ ràng: **Tự do · Mẫu tạp chí · Wrapbook · Bố cục gọn · Bản đồ**.
- **Giai đoạn vá lỗi nghiêm trọng (v16 → v19):**
  - Sửa lỗi tải ảnh thất bại lên Cloudinary (`processed.uploadFile`, `processed.resourceType`, `processed.mediaKind`, `processed.blurhash`).
  - Sửa lỗi API `/api/trips/[tripId]/photos` gửi đúng `{ photos: [...] }` và trả về `createdPhotos` chứa ID thật từ database.
  - Sửa lỗi `Runtime ReferenceError: Cannot access uninitialized variable` (TDZ) do thứ tự khai báo `dynamic()` và `useEffect` trong `ScrapbookWorkspace.tsx`, `OpenScrapbookBoard.tsx` và `WrapbookStudioView.tsx`.

---

## 3. Đánh giá thẳng thắn: Vì sao hiện tại mới đạt ~40%?

| Hạng mục | Thực trạng hiện tại | Vấn đề cần khắc phục |
| --- | --- | --- |
| **Đồng nhất thiết kế (UI/UX)** | 5 chế độ đã chạy được nhưng cảm giác còn rời rạc | Thanh công cụ, phông chữ, khoảng thở giữa `Tự do`, `Mẫu tạp chí`, `Wrapbook` chưa chung một ngôn ngữ biên tập tinh gọn. |
| **Chỉnh sửa ảnh trong Mẫu & Wrapbook** | Ảnh mới xếp theo thứ tự mặc định, cắt `object-cover` cố định | Chưa cho bấm từng ô để chọn ảnh cụ thể, chưa kéo-thả đổi vị trí (drag-to-swap), chưa chỉnh vùng cắt (crop/focal point). |
| **Lưu dữ liệu Bìa sổ Wrapbook** | Đổi màu bìa & phụ đề hoạt động trên UI | Chưa lưu `coverColor`, `coverSubtitle`, `coverPhotoId` xuống `Trip.canvasItems` nên F5 sẽ bị reset về mặc định. |
| **Công cụ dàn trang Bàn vẽ Tự do** | Có kéo/xoay/vẽ/khung/sticker cơ bản | Thiếu đường gióng căn lề thông minh (snap guides), chọn nhiều đối tượng (multi-select), khóa lớp (lock) và xuất PNG 2x chưa vẽ đủ sticker SVG / font tiếng Việt. |
| **Xuất ấn phẩm (PDF / Story)** | Dùng `window.print()` mặc định | Dễ vỡ trang khi in nhiều trang; chưa xuất từng trang Wrapbook/Mẫu tạp chí thành ảnh PNG sắc nét đăng mạng xã hội. |
| **Mobile & Co-op Realtime** | Chủ yếu mới ổn trên Desktop, Co-op cần F5 | Thiếu pinch-to-zoom mượt trên điện thoại, thiếu bottom sheet inspector, và Co-op chưa đồng bộ thời gian thực qua Supabase Realtime. |

---

## 4. Kế hoạch Chỉnh sửa & Nâng cấp (40% → 100%)

### Chặng 1 — Làm "đã tay" & hoàn thiện lõi sử dụng (40% → 65%)
- [ ] **Lưu bền vững Bìa sổ Wrapbook:** Lưu `coverColor`, `coverSubtitle`, `coverPhotoId` vào `Trip.canvasItems` (kèm chọn ảnh bìa từ thư viện chuyến đi).
- [ ] **Điều khiển ảnh linh hoạt trong 10 Mẫu tạp chí & Wrapbook:**
  - Bấm trực tiếp vào bất kỳ ô ảnh nào để chọn ảnh từ thư viện, tải ảnh mới vào đúng ô đó, hoặc **kéo-thả đổi chỗ** 2 ảnh.
  - Thêm nút căn khung cắt (`Trên / Giữa / Dưới`) và xoay/đổi bộ lọc màu phim ngay trên từng ảnh.
- [ ] **Gọt lại giao diện đồng nhất:** Tinh gọn thanh công cụ, đồng bộ hệ màu giấy ấm + Playfair/Spline Sans Mono xuyên suốt 5 chế độ, không còn cảm giác ghép màn hình.

### Chặng 2 — Nâng tầm Wrapbook & Xuất bản ấn phẩm (65% → 80%)
- [ ] **Hiệu ứng lật trang 3D nhẹ & thanh xem trước trang (Page Thumbnails):** Lật trang mượt như sách thật, kéo đổi thứ tự trang.
- [ ] **Gắn Thẻ Ghi âm, Đĩa than Spotify & Thời tiết vào trang Wrapbook:** Đọc nhật ký kèm nghe đúng âm thanh/nhạc nền của ngày hôm đó.
- [ ] **Xuất PDF chuẩn sách in & xuất ảnh Carousel/Story:** Quy chuẩn CSS `@media print` (mỗi trang Wrapbook = 1 trang PDF sạch sẽ, không dính UI thừa) và nút tải từng trang thành ảnh PNG độ phân giải cao.

### Chặng 3 — Bàn vẽ Tự do chuẩn Figma-mini (80% → 92%)
- [ ] **Đường gióng căn lề thông minh (Smart Snap Guides):** Tự bắt dính mép và tâm khi kéo thả ảnh/ghi chú.
- [ ] **Thao tác chuyên sâu:** Kéo khung chọn nhiều vật thể (multi-select), nhân bản nhanh (`Cmd/Ctrl + D`), khóa vị trí (Lock), nhóm lớp (Group).
- [ ] **Nâng cấp bộ xuất PNG 2x:** Render trung thực toàn bộ khung giấy xé, băng keo washi, sticker SVG và phông chữ tiếng Việt.

### Chặng 4 — Kệ sách, Co-op Realtime, Hộ chiếu & Mobile (92% → 100%)
- [ ] **Kệ sách Wrapbook trên Trang chủ & Hồ sơ:** Xem bộ sưu tập chuyến đi dưới dạng kệ sách bìa vải bên cạnh chế độ thẻ mặc định.
- [ ] **Tối ưu di động (Mobile UX):** Pinch-to-zoom 2 ngón trên bàn vẽ, thanh chỉnh sửa dạng Bottom Sheet gọn tay.
- [ ] **Co-op Realtime (Supabase Realtime) & Bưu thiếp:** Thấy bạn bè đang dán ảnh/ký lưu bút trực tiếp, hiệu ứng đóng mộc hộ chiếu ngay khi ghim GPS mới, và gửi bưu thiếp kỹ thuật số qua link.

---

## 5. Tech Stack & Cấu trúc thư mục hiện tại

- **Frontend:** Next.js 16.5 (App Router, Turbopack), TypeScript, Tailwind CSS v4, Lucide Icons
- **Bản đồ:** MapLibre GL JS + OpenFreeMap Vector Tiles
- **Xử lý ảnh & Media:** `exifr`, Canvas API (nén `.webp`, giữ nguyên GIF/Video), `blurhash`
- **Backend & Storage:** Next.js API Routes, PostgreSQL (Supabase), Prisma ORM v6, Supabase Auth (Google OAuth), Cloudinary Signed Upload

```text
src/
├── app/
│   ├── api/
│   │   ├── cloudinary/sign/          # Ký chữ ký upload ảnh/video/audio an toàn
│   │   ├── friends/                  # Kết bạn theo @username & duyệt lời mời
│   │   ├── photos/[photoId]/         # Cập nhật khung ảnh, chú thích & tọa độ GPS
│   │   ├── profile/                  # Cập nhật hồ sơ & @username
│   │   └── trips/                    # CRUD chuyến đi, lưu ảnh, Haversine, guestbook
│   ├── auth/callback/                # Google OAuth & đồng bộ User
│   ├── profile/                      # Trang cá nhân & Hộ chiếu 14 mộc tỉnh thành
│   ├── trips/[slug]/                 # Không gian 5 chế độ của chuyến đi
│   └── page.tsx                      # Thư viện chuyến đi & tạo hành trình mới
├── components/
│   ├── OpenScrapbookBoard.tsx        # Bàn vẽ tự do 60fps, ghi âm, đĩa than, Story Tour
│   ├── EditorialTemplatesView.tsx    # 10 mẫu tạp chí biên tập sửa chữ & chú thích trực tiếp
│   ├── WrapbookStudioView.tsx        # Sổ bìa vải cứng nhiều trang mở đôi & tự lật trang
│   ├── ScrapbookWorkspace.tsx        # Khung điều phối 5 chế độ + Masonry + Bản đồ MapLibre
│   ├── StickerStudio.tsx             # Xưởng sticker, washi tape, tem & vé
│   ├── ProfileClient.tsx             # Hồ sơ cá nhân & bộ sưu tập mộc hộ chiếu
│   ├── BlurHashImage.tsx             # Hiển thị ảnh/GIF/video kèm BlurHash & màu phim
│   ├── TripUploader.tsx              # Trình tải ảnh hàng loạt, nén WebP & ghim GPS
│   └── TripWrappedModal.tsx          # Thẻ tổng kết Trip Wrapped 9:16
└── lib/
    ├── open-scrapbook-types.ts       # Kiểu dữ liệu bàn vẽ, Wrapbook & 5 mẫu tự do
    ├── image-processor.ts            # Đọc EXIF, nén WebP, xử lý GIF/Video & BlurHash
    ├── vietnam-stamps.ts             # 14 mộc hộ chiếu tỉnh thành Việt Nam
    ├── media.ts                      # 7 bộ lọc màu phim & tiện ích media
    ├── prisma.ts                     # Prisma Client singleton
    └── supabase/                     # Supabase client cho Browser & Server
```

---

## 6. Cài đặt & Chạy trên máy (Local Development)

1. Cài đặt thư viện:
   ```bash
   npm install
   ```
2. Cấu hình biến môi trường trong `.env.local` và `.env`:
   - Supabase: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `DATABASE_URL`, `DIRECT_URL`
   - Cloudinary: `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`
3. Đồng bộ schema PostgreSQL:
   ```bash
   npx prisma db push
   ```
4. Chạy môi trường phát triển:
   ```bash
   npm run dev
   ```