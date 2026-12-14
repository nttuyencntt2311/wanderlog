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
- **Hệ thống mẫu Wrapbook theo chủ đề**: Kiến trúc tách riêng từng chủ đề và từng bộ renderer (`src/components/wrapbook/`), hiện có sẵn 10 mẫu thiết kế riêng cho chủ đề *Du lịch & Địa điểm* (87 bố cục trang).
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
        *.ts                     # File cấu hình cho 11 chủ đề còn lại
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

- Bổ sung dần các mẫu Wrapbook riêng cho 11 chủ đề còn lại trong `src/components/wrapbook/themes/` (Thú cưng, Tình yêu, Gia đình & Bạn bè, Ẩm thực, Cuộc sống thường ngày, Bản thân, Sự kiện, Thiên nhiên, Sở thích, Bộ sưu tập, Công việc & Học tập).
- Rà soát và tinh chỉnh chi tiết giao diện các mẫu còn lại trong nhóm 10 mẫu Du lịch theo đúng bản thiết kế gốc.
- Hoàn thiện xuất sổ sang PDF / ảnh độ phân giải cao và chia sẻ liên kết xem sổ công khai hoặc riêng tư.

## Nhật ký cập nhật

- **14/12/2026**: Tách 10 bộ renderer của chủ đề Du lịch ra các file độc lập trong `src/components/wrapbook/themes/travel/renderers/`, rút gọn `WrapbookStudioView.tsx` còn ~3.600 dòng; đồng bộ lại 10 bố cục của Mẫu 09 (Hobonichi Grid) theo bản thiết kế gốc.
- **13/12/2026**: Dựng khung 12 chủ đề cho thư viện mẫu Wrapbook (`TemplateGalleryPopover`, `registry.ts`); thêm chọn nhiều ảnh hàng loạt, kéo-thả tải ảnh và tạo Wrapbook trực tiếp từ Kho ký ức; giữ thanh điều hướng trái và lối vào Trang cá nhân xuyên suốt giữa Kho ký ức và Tủ sổ.
