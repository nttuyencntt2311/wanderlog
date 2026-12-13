# WanderLog — Xưởng Sổ Ký Ức Du Lịch, Wrapbook 10 Mẫu & Bản Đồ Hành Trình

**WanderLog** là ứng dụng web nhật ký du lịch cá nhân hướng tới trải nghiệm thủ công tinh tế — kết hợp giữa tạp chí *Kinfolk*, phòng tối phim 35mm, sổ tay *Hobonichi*, bảng màu *Pantone*, sách ảnh *Swiss-Japanese* và khung hình điện ảnh *Cinematic HUD*. Mỗi chuyến đi không chỉ là một album ảnh, mà là một **cuốn sổ ký ức sống** có tọa độ GPS, âm thanh/nhạc nền, mộc hộ chiếu tỉnh thành và lưu bút cùng bạn đồng hành.

---

## 1. Hệ sinh thái Trải nghiệm & Tính năng Chính

### 5 Không gian Trình bày cho cùng 1 Chuyến đi
1. **Wrapbook Studio (`WrapbookStudioView.tsx` — Trọn bộ 10 Mẫu × 10 Bố cục = 100 thiết kế độc lập):**
   - **Thư viện 10 mẫu sổ trực quan (`TEMPLATE_CATALOG`):** Chuyển nhanh mẫu cho **Cả cuốn sổ** hoặc **Chỉ trang này** kèm bản xem trước thu nhỏ.
   - **Thanh công cụ đáy đồng nhất 5 nút:** `Ảnh · Mẫu sổ · Bố cục · Màu & Giấy · Chi tiết` cùng các thao tác Xóa trang / Lưu / In PDF.
   - **3 chế độ xem:** `Mở đôi` (2 trang đối diện bằng chiều cao, có nếp gáy sách), `Từng trang`, `Cuộn dọc`.
   - **Chỉnh sửa trực tiếp trên giấy (Zero Clutter):** Nhấp sửa trực tiếp mọi tiêu đề, ngày tháng, nhật ký, hóa đơn, tọa độ; bấm thẳng vào khung ảnh để đổi ảnh từ thư viện chuyến đi; `+ Thêm trang` tự động xoay vòng bố cục không lặp lại và khóa đúng định dạng mẫu đang chọn.
   - **Trọn bộ 10 Mẫu Sổ đã tích hợp (v55):**
     - `01` **Editorial Magazine (Kinfolk):** Bố cục tạp chí thanh lịch, chữ serif tinh tế, ghi chú biên tập.
     - `02` **Polaroid Scrapbook (Cosmos):** Khung ảnh lấy liền nghiêng tự nhiên, băng keo washi, chữ viết tay.
     - `03` **Airmail Vintage:** Bưu thiếp viền đỏ-xanh, tem thư, dấu bưu cục và cuống vé cổ điển.
     - `04` **35mm Film Archive (Darkroom):** Nền tối phòng tối, dải phim 35mm đục lỗ sprocket, mã DX, bảng contact sheet & kính lúp loupe.
     - `05` **GPS Route & Photo Map:** Bản đồ lộ trình chấm nét đứt, mốc độ cao, tọa độ GPS và ghim ảnh tròn.
     - `06` **Café Receipt & Food Journal:** Hóa đơn in nhiệt, thẻ tasting notes cà phê, dấu vòng cà phê, sticker và 3 bảng màu quán.
     - `07` **Swiss-Japanese Editorial (Art Book):** Lưới 12 cột Thụy Sĩ, khoảng trắng chủ đích *Ma*, chữ dọc Nhật, con dấu đỏ *Hanko* và 3 chất giấy Washi/Gallery/Charcoal.
     - `08` **Pantone Color & Travel Moodboard:** Thẻ màu Pantone bấm sao chép mã HEX tức thì, đường nối trích màu Eyedropper SVG, giấy can mờ, mẫu vải lanh/kraft và 3 chủ đề màu.
     - `09` **Hobonichi Grid Travel Diary:** Giấy Tomoe River kẻ ô 5mm (4 tông giấy), lịch trình theo giờ, dải ảnh Photobooth, checklist bấm tick trực tiếp, doodle vẽ tay và cuống vé.
     - `10` **Cinematic Panorama & Frosted HUD:** Ảnh toàn cảnh 2.39:1, kính mờ Frosted HUD, tâm ngắm target lock, thước độ cao, la bàn, thanh letterbox và 3 hệ màu phim (*Deep Cinematic*, *Golden Hour*, *Arctic Glass*).
2. **Tự do (`OpenScrapbookBoard.tsx` — Bàn vẽ vô cực 60fps mã nguồn mở):**
   - Kéo thả, xoay 360°, phóng to/thu nhỏ mượt 60fps, vẽ tay tự do, hoàn tác/làm lại (`Ctrl/Cmd + Z/Y`), 8 tông màu giấy, 4 chất liệu giấy, 8 khung ảnh, 6 dáng cắt ảnh, 7 bộ lọc màu phim và 5 bố cục mẫu 1 chạm.
   - Tích hợp **Thẻ Ghi âm Cassette** (thu âm trực tiếp trên trình duyệt), **Đĩa than Spotify**, và **Story Camera Tour** (tự động lướt camera qua từng ảnh theo trình tự thời gian).
3. **Mẫu tạp chí (`EditorialTemplatesView.tsx`):** Xem nhanh và chỉnh sửa nội dung biên tập trên giao diện đọc tạp chí cổ điển.
4. **Bố cục gọn (`Masonry Grid` & `ScrollytellingTrip.tsx`):** Lọc ảnh, sắp xếp lại thứ tự (`/api/trips/[tripId]/photos/reorder`) và chế độ đọc cuộn kể chuyện.
5. **Bản đồ ký ức (MapLibre GL JS):** Tự đọc EXIF (`lat`, `lng`, ngày giờ chụp), tính tổng quãng đường Haversine, ghim GPS thủ công và bay mượt (`flyTo`) tới vị trí ảnh.

### Các Tính năng Nổi bật Khác
- **AI Book Designer (`AiBookDesignerModal.tsx` + `/api/trips/[tripId]/ai-design`):** Hỗ trợ tự động dàn trang và gợi ý cấu trúc sách ảnh từ bộ ảnh của chuyến đi.
- **Trải nghiệm Kỷ vật (`SealedEnvelopeOverlay.tsx`, `MagazineCoverModal.tsx`, `MemoryArtifactModal.tsx`, `TripWrappedModal.tsx`):** Hiệu ứng mở phong bì niêm phong, tạo bìa tạp chí, thẻ kỷ vật và Trip Wrapped 9:16.
- **Hộ chiếu tỉnh thành & Bạn bè Co-op (`/profile`, `FriendsDrawer.tsx`):** Tự mở khóa 14 mộc hộ chiếu địa danh Việt Nam từ GPS, kết bạn qua `@username`, chia sẻ quyền xem (`PRIVATE` / `FRIENDS` / `PUBLIC`) và ký lưu bút (`/api/trips/[tripId]/guestbook`).

---

## 2. Nhật ký Chỉnh sửa (Changelog)

- **v1 → v5 (Nền tảng):** Next.js 16.5, Supabase Auth (Google OAuth), Prisma PostgreSQL, Cloudinary Signed Upload, đọc EXIF + nén WebP + giữ GIF/Video + BlurHash, bản đồ MapLibre + Haversine, Trip Wrapped 9:16, kết bạn `@username`.
- **v6 → v12 (6 tính năng sáng tạo & Lõi bàn vẽ mở):** 14 mộc hộ chiếu (`/profile`), API Co-op & Guestbook, thẻ ghi âm Cassette & Đĩa than Spotify, Story Camera Tour, gỡ hoàn toàn `tldraw` để thay bằng `OpenScrapbookBoard.tsx` 60fps mã nguồn mở.
- **v13 → v19 (Ổn định API & Chế độ đọc):** Sửa lỗi upload Cloudinary (`processed.uploadFile`), sửa API lưu ảnh `/api/trips/[tripId]/photos`, vá lỗi TDZ (`ReferenceError`), thêm `AiBookDesignerModal`, `SealedEnvelopeOverlay`, `ScrollytellingTrip`.
- **v20 → v55 (Hoàn thiện Trọn bộ 10 Mẫu Wrapbook Studio):**
  - Chuẩn hóa **100% phông chữ an toàn tiếng Việt** (`Lora`, `Patrick Hand`, `Be Vietnam Pro`, `JetBrains Mono`).
  - Chuẩn hóa **thanh công cụ đáy 5 nút** và **Thư viện chọn mẫu trực quan** cho toàn bộ 10 mẫu.
  - Xây dựng và tích hợp đầy đủ **Mẫu 01 → Mẫu 10** vào `WrapbookStudioView.tsx` (tổng 100 bố cục trang độc lập không lặp lại, xác thực cân bằng cú pháp TS/JSX và đầy đủ hàm render).
- **v56 (Sạch lỗi TypeScript Build):** Vá lỗi thiếu tham số `isSelected` trong `OpenScrapbookBoard.tsx` và lỗi ref `quickFileInputRef` trong `ScrapbookWorkspace.tsx`.

---

## 3. Đánh giá Tiến độ Thực tế (~70% Hoàn thiện)

| Hạng mục | Trạng thái hiện tại | Việc cần làm tiếp |
| --- | --- | --- |
| **10 Mẫu Wrapbook Studio** | Đã hoàn thiện đủ 10/10 mẫu (100 bố cục) | Tách nhỏ `WrapbookStudioView.tsx` (hiện ~9.400 dòng) thành các module theo từng mẫu để dễ bảo trì và tăng tốc biên dịch. |
| **Lưu dữ liệu & Đồng bộ** | Lưu tốt `pages` và `extras` vào `Trip.canvasItems` | Bổ sung tự động lưu (auto-save debounce) + chỉ báo trạng thái *"Đang lưu / Đã lưu"* và đồng bộ đầy đủ cài đặt Bìa sổ (`coverColor`, `coverSubtitle`, `coverPhotoId`). |
| **Thao tác ảnh trong Wrapbook** | Bấm đổi ảnh trực tiếp trên từng ô | Thêm chỉnh vùng cắt (focal point `object-position`), kéo-thả đổi chỗ 2 ảnh (drag-to-swap) và tải ảnh mới ngay trong popover chọn ảnh. |
| **Xuất PDF & Chia sẻ ảnh** | Có nút in `window.print()` cơ bản | Chuẩn hóa `@media print` từng trang sạch đẹp không lệch lề, và xuất từng trang Wrapbook thành ảnh PNG 2x (4:5 / 9:16) để chia sẻ mạng xã hội. |
| **Kiểm thử Build & Deploy** | Đang chạy ở môi trường Local Dev | Chạy kiểm tra `npm run build` (TypeScript strict), tối ưu tải ảnh (lazy-load), kiểm thử Mobile UX và deploy lên Vercel. |

---

## 4. Lộ trình Bước tiếp theo (70% → 100%)

### Bước 1 — Kiểm tra chạy thực tế & `npm run build` (Ưu tiên ngay)
- [ ] Test chuyển đổi qua lại đủ 10 mẫu (01–10), test nút `+ Thêm trang`, lưu trang rồi F5 xác nhận dữ liệu không bị mất.
- [x] Đã vá sạch lỗi TypeScript ở `OpenScrapbookBoard.tsx` và `ScrapbookWorkspace.tsx` (v56); sẵn sàng chạy `npx tsc --noEmit && npm run build`.

### Bước 2 — Tách module `WrapbookStudioView.tsx` & Thêm Auto-save (70% → 80%)
- [ ] Tách phần hằng số & hàm render của 10 mẫu sang thư mục `src/components/wrapbook/templates/` (mỗi mẫu 1 file nhỏ gọn 400–600 dòng) để code sạch, nhẹ và dễ chỉnh sửa từng mẫu về sau.
- [ ] Thêm **Auto-save (debounce 1.5s)** + trạng thái *"Đã lưu lúc HH:MM"* và đảm bảo Bìa sổ Wrapbook lưu bền vững xuống `Trip.canvasItems`.

### Bước 3 — Nâng cấp Thao tác Ảnh & Xuất Ấn phẩm (80% → 92%)
- [ ] Thêm nút **tải ảnh mới trực tiếp** ngay trong popover `Ảnh` của Wrapbook (không cần quay ra ngoài uploader), hỗ trợ **căn khung ảnh** (`Trên / Giữa / Dưới`) và **kéo-thả đổi vị trí ảnh**.
- [ ] Hoàn thiện **Xuất PDF chuẩn sách in** (mỗi trang đôi/đơn = 1 trang giấy chuẩn, ẩn hoàn toàn thanh điều khiển) và nút **Xuất PNG từng trang** để đăng Instagram/Threads/Facebook.

### Bước 4 — Tối ưu Mobile, Kệ sách 3D & Deploy Production (92% → 100%)
- [ ] Tối ưu trải nghiệm di động (tự động chuyển sang chế độ `Từng trang` / `Cuộn dọc` trên màn hình nhỏ, thanh dock đáy gọn tay).
- [ ] Thêm chế độ xem **Kệ sách Wrapbook** trên Trang chủ (`TripLibraryClient.tsx`).
- [ ] Triển khai bản Production lên **Vercel** (cấu hình biến môi trường Supabase, Cloudinary, Google OAuth Redirect URL) và kiểm thử thực tế với người dùng.

---

## 5. Tech Stack, Database Schema & Cấu trúc Thư mục

- **Frontend:** Next.js 16.5 (App Router, Turbopack), TypeScript, Tailwind CSS v4, Lucide Icons
- **Bản đồ:** MapLibre GL JS + OpenFreeMap Vector Tiles
- **Xử lý ảnh & Media:** `exifr`, Canvas API (nén `.webp`, giữ GIF/Video), `blurhash`
- **Backend & Storage:** Next.js API Routes, PostgreSQL (Supabase), Prisma ORM v6, Supabase Auth (Google OAuth), Cloudinary Signed Upload

### Mô hình Cơ sở dữ liệu (`prisma/schema.prisma`)
- `User`: Thông tin tài khoản, `@username`, hồ sơ và quyền riêng tư mặc định (`PRIVATE` / `FRIENDS` / `PUBLIC`).
- `Friendship`: Quan hệ kết bạn (`PENDING` / `ACCEPTED`).
- `Trip`: Thông tin chuyến đi, `slug`, quãng đường `totalDistanceKm`, tùy chỉnh giấy/mực và toàn bộ dữ liệu bàn vẽ + Wrapbook trong trường JSON `canvasItems`.
- `Photo`: Ảnh/media Cloudinary, `blurhash`, tọa độ GPS (`lat`, `lng`), `provinceName`, `takenAt`, thứ tự `sortOrder` và tọa độ tự do trên canvas.
- `Stamp`: Mộc hộ chiếu địa danh gắn với chuyến đi.

### Cấu trúc mã nguồn (`src/` — 49 files)
```text
src/
├── app/
│   ├── api/
│   │   ├── cloudinary/sign/          # Ký chữ ký upload ảnh/video/audio an toàn
│   │   ├── friends/                  # Kết bạn theo @username & duyệt lời mời
│   │   ├── photos/[photoId]/         # Cập nhật khung ảnh, chú thích & GPS
│   │   ├── profile/                  # Cập nhật hồ sơ & @username
│   │   └── trips/                    # CRUD chuyến đi, ảnh, reorder, guestbook, ai-design
│   ├── auth/callback/                # Google OAuth & đồng bộ User
│   ├── profile/                      # Trang cá nhân & Hộ chiếu 14 mộc tỉnh thành
│   ├── trips/[slug]/                 # Không gian 5 chế độ của chuyến đi
│   └── page.tsx                      # Thư viện chuyến đi & tạo hành trình mới
├── components/
│   ├── WrapbookStudioView.tsx        # Xưởng Wrapbook trọn bộ 10 mẫu × 10 bố cục (100 layouts)
│   ├── OpenScrapbookBoard.tsx        # Bàn vẽ tự do 60fps, ghi âm, đĩa than, Story Tour
│   ├── EditorialTemplatesView.tsx    # Chế độ đọc & sửa tạp chí biên tập
│   ├── ScrapbookWorkspace.tsx        # Khung điều phối 5 chế độ + Masonry + Bản đồ MapLibre
│   ├── AiBookDesignerModal.tsx       # Trợ lý AI dàn trang tự động
│   ├── ScrollytellingTrip.tsx        # Chế độ cuộn kể chuyện hành trình
│   ├── SealedEnvelopeOverlay.tsx     # Hiệu ứng mở phong bì niêm phong
│   ├── MagazineCoverModal.tsx        # Tạo bìa tạp chí chuyến đi
│   ├── MemoryArtifactModal.tsx       # Thẻ kỷ vật chuyến đi
│   ├── SignatureExperiencesView.tsx  # Trải nghiệm dấu ấn đặc biệt
│   ├── StudioRightPanel.tsx          # Bảng thuộc tính phụ trợ
│   ├── StickerStudio.tsx             # Xưởng sticker, washi tape, tem & vé
│   ├── TripLibraryClient.tsx         # Quản lý danh sách chuyến đi trang chủ
│   ├── TripUploader.tsx              # Tải ảnh hàng loạt, nén WebP & ghim GPS
│   ├── TripWrappedModal.tsx          # Thẻ tổng kết Trip Wrapped 9:16
│   ├── FriendsDrawer.tsx / Modal.tsx # Quản lý bạn bè & lời mời kết bạn
│   ├── ProfileClient.tsx             # Hồ sơ cá nhân & bộ sưu tập mộc hộ chiếu
│   ├── BlurHashImage.tsx             # Hiển thị ảnh/GIF/video kèm BlurHash & bộ lọc phim
│   ├── Navbar.tsx & LoginButton.tsx  # Thanh điều hướng & đăng nhập Google
└── lib/
    ├── open-scrapbook-types.ts       # Kiểu dữ liệu bàn vẽ & 10 kiểu Wrapbook
    ├── wrapbook-vibes.ts             # Bảng màu & sắc thái Wrapbook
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
5. Kiểm tra build trước khi deploy:
   ```bash
   npx tsc --noEmit && npm run build
   ```