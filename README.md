# WanderLog

Ứng dụng web lưu trữ ảnh kỷ niệm cá nhân và biên tập sổ tay Wrapbook theo chủ đề.

## Công nghệ sử dụng

- **Frontend / Fullstack**: Next.js (App Router), React, TypeScript, Tailwind CSS
- **Database & ORM**: PostgreSQL (Supabase), Prisma
- **Auth & Lưu trữ ảnh**: Supabase Auth, Cloudinary (signed upload)
- **Bản đồ**: MapLibre GL JS

## Tính năng chính

- **Kho ký ức**: Lưu ảnh kèm mô tả, ngày chụp, địa điểm, người thân, thẻ tag, cảm xúc và 12 chủ đề phân loại; hỗ trợ kéo-thả tải ảnh trực tiếp, chọn nhiều ảnh để gom vào bộ sưu tập hoặc tạo nhanh cuốn Wrapbook mới.
- **Tủ sổ Wrapbook**: Trưng bày các cuốn sổ trên kệ sách, mở đọc theo chế độ bìa / mở đôi / từng trang / cuộn dọc và chuyển nhanh sang chế độ chỉnh sửa trực tiếp trên trang.
- **Hệ thống mẫu Wrapbook theo chủ đề**: Kiến trúc tách riêng từng chủ đề và từng bộ renderer (`src/components/wrapbook/`), hiện có sẵn 10 mẫu cho chủ đề *Du lịch & Địa điểm*, 5 mẫu thiết kế riêng (*Pet Life Editorial*, *Paws & Postcards*, *Pet Club*, *Wild & Wonder*, *Paw Couture*) cho chủ đề *Thú cưng & Động vật* 5 mẫu (*Our Love Story*, *Love On Sunday*, *After Hours, Just Us*, *Into The Green With You*, *The Universe Picked Us*) cho chủ đề *Tình yêu & Hẹn hò* và 4 mẫu (*Our Little World*, *Besties Club*, *Sunday at Grandma's*, *The Art of Being Together`, `The Hours We Keep*) cho chủ đề *Gia đình & Bạn bè*.
- **Trang cá nhân & Bản đồ**: Xem thống kê kho ký ức, bộ sưu tập, sổ Wrapbook và lộ trình các địa điểm đã đi qua.

## Cấu trúc thư mục chính

```text
prisma/
  schema.prisma                  # Lược đồ dữ liệu chính
src/
  app/                           # App Router pages & API routes
  components/
    MemoryLibraryView.tsx        # Kho ký ức & thanh điều hướng chính
    TripLibraryClient.tsx        # Tủ sổ Wrapbook (Kệ sách / Thẻ)
    ScrapbookWorkspace.tsx       # Không gian đọc & chỉnh sửa sổ
    WrapbookStudioView.tsx       # Studio biên tập sổ Wrapbook
    wrapbook/
      types.ts                   # Khai báo 12 chủ đề và kiểu mẫu
      registry.ts                # Gom danh sách mẫu từ các chủ đề
      wrapbook-catalog.ts        # Bảng màu, chất liệu giấy và bố cục trang
      TemplateGalleryPopover.tsx # Hộp thoại duyệt & chọn mẫu theo chủ đề
      shared/                    # InlineText và context dùng chung
      themes/
        travel/renderers/        # 10 file renderer riêng cho chủ đề Du lịch
        pets/renderers/          # 5 file renderer riêng cho chủ đề Thú cưng & Động vật
        love/renderers/          # Renderer riêng cho chủ đề Tình yêu & Hẹn hò
        *.ts                     # File cấu hình cho các chủ đề
  lib/                           # Kết nối Prisma, Supabase, Cloudinary, xuất PNG
```

## Chạy dự án ở máy local

1. Cài dependencies:
   ```bash
   npm install
   ```
2. Tạo file `.env` với các biến kết nối Supabase, PostgreSQL (`DATABASE_URL`, `DIRECT_URL`) và Cloudinary.
3. Đồng bộ Prisma và chạy dev server:
   ```bash
   npx prisma generate
   npm run dev
   ```
4. Kiểm tra kiểu và build trước khi đẩy code:
   ```bash
   npx tsc --noEmit && npm run build
   ```

## Hướng phát triển tiếp theo

- Bổ sung dần các mẫu Wrapbook riêng cho các chủ đề còn lại trong `src/components/wrapbook/themes/` (Thú cưng, Tình yêu, Gia đình & Bạn bè, Ẩm thực, Cuộc sống thường ngày, Bản thân, Sự kiện, Thiên nhiên, Sở thích, Bộ sưu tập, Công việc & Học tập).
- Rà soát và tinh chỉnh chi tiết giao diện các mẫu còn lại trong nhóm 10 mẫu Du lịch theo đúng bản thiết kế gốc.
- Hoàn thiện xuất sổ sang PDF / ảnh độ phân giải cao và chia sẻ liên kết xem sổ công khai hoặc riêng tư.

## Nhật ký cập nhật

- **15/12/2026**: Thêm mẫu 02 (*Love On Sunday*), mẫu 03 (*After Hours, Just Us*) và mẫu 04 (*Into The Green With You* — 10 bố cục rừng nhiệt đới có thẻ khám phá tương tác) cho chủ đề *Tình yêu & Hẹn hò*; đồng nhất nhãn ô ảnh trống thành *Chọn ảnh* / *Chưa có ảnh* trên toàn bộ 19 mẫu và bổ sung hộp thoại **Chữ & Kiểu** trong Studio.
- **14/12/2026**: Tách 10 bộ renderer chủ đề Du lịch ra các file độc lập, đồng bộ Mẫu 09 (Hobonichi Grid); thêm 5 mẫu cho chủ đề Thú cưng & Động vật (*Pet Life Editorial*, *Paws & Postcards*, *Pet Club*, *Wild & Wonder*, *Paw Couture*) và mẫu đầu tiên cho chủ đề Tình yêu & Hẹn hò (*Our Love Story* — 10 bố cục nhật ký, playlist, thói quen tương tác & thư tay); đồng bộ căn giãn chiều cao toàn trang cho cả 16 mẫu.
- **13/12/2026**: Dựng khung 12 chủ đề cho thư viện mẫu Wrapbook (`TemplateGalleryPopover`, `registry.ts`); thêm chọn nhiều ảnh hàng loạt, kéo-thả tải ảnh và tạo Wrapbook trực tiếp từ Kho ký ức; giữ thanh điều hướng trái và lối vào Trang cá nhân xuyên suốt giữa Kho ký ức và Tủ sổ.

### Tối ưu hiệu năng
- **Tối ưu hiệu năng & tải trang**: Tách tải động (dynamic code-splitting) riêng lẻ cho toàn bộ 25 renderer mẫu sách (chỉ tải chunk của mẫu đang mở, có bộ nhớ đệm tránh tải lại) và gắn `loading="lazy" decoding="async"` cho toàn bộ ảnh trong studio và 25 bộ mẫu.
