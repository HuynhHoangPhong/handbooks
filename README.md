# Handbooks — Nearby Stories & Lab Booking

Website tài liệu sản phẩm dùng chung một ứng dụng **React + TypeScript + Vite** cho hai sổ tay:
- **Nearby Stories Handbook** (`#/nearby-stories`)
- **Lab Booking Handbook** (`#/lab-booking`)

Project có dữ liệu, ảnh, phông, cấu hình và dependency riêng. Không cần khởi động backend hoặc cơ sở dữ liệu.

## Chạy website

Tại thư mục gốc `C:\code\CNPM\V2\Handbooks`:

```sh
npm install
npm run dev
```

Mở `http://127.0.0.1:5175` theo địa chỉ Vite in ra.

```sh
npm run typecheck
npm test
npm run build
npm run preview
```

Bản production nằm trong một thư mục `dist/` duy nhất chứa cả hai handbook. Đây là frontend tĩnh, có thể đưa nguyên thư mục lên hosting tĩnh.

## Điều hướng

- `#/` mở màn hình chọn handbook.
- `#/nearby-stories` mở Nearby Stories Handbook (mặc định vào `#/nearby-stories/gioi-thieu`).
- `#/lab-booking` mở Lab Booking Handbook.
- Mỗi mục con có URL riêng, ví dụ `#/nearby-stories/uc6`. Trong mỗi handbook đều có nút **Chọn sổ tay** và breadcrumb **Tất cả sổ tay** để quay về màn hình chọn `#/`.
- Các URL Nearby Stories dạng cũ như `#/uc6` hoặc `#/dfd-level-1` được tự động chuyển hướng sang `#/nearby-stories/uc6` hoặc `#/nearby-stories/dfd-level-1` khi truy cập trên website chung.

## Cấu trúc

```text
Handbooks/
  package.json
  vite.config.ts
  index.html
  src/
    main.tsx
    App.tsx
    shared/
      assets/fonts/           Be Vietnam Pro tự lưu trong project
      components/             Màn hình chọn handbook (HandbookSelector)
      lib/                    Hiệu ứng giấy, âm thanh và hàm đường dẫn tài nguyên
      test/                   Cấu hình Vitest dùng chung
      navigation.ts           Bộ phân giải tuyến #/, #/nearby-stories/*, #/lab-booking/* và URL cũ
      styles.css              Giao diện khung đọc sách và màn hình chọn
    handbooks/
      nearby-stories/
        components/           Sidebar, trang nội dung, phần mã nguồn, hình phóng to, lịch sử commit
        content/              Dữ liệu từ DOCX, diễn giải tiếng Việt, mục lục, code map, kiểm thử
        config.ts             Đường dẫn ảnh và repository Nearby Stories
        NearbyStoriesHandbook.tsx
      lab-booking/
        content/              Vị trí nội dung Lab Booking (triển khai chi tiết ở Prompt 2)
        LabBookingHandbook.tsx
  public/
    favicon.svg
    nearby-stories/
      diagrams/               35 hình từ PRD và báo cáo của Nearby Stories
      documents/              Bản PRD gốc lưu kèm của Nearby Stories
    lab-booking/
      diagrams/               Thư mục hình sơ đồ của Lab Booking
      documents/              Thư mục tài liệu của Lab Booking
  tools/Handbook/             Công cụ cập nhật nội dung và kiểm tra bằng trình duyệt
  docs/                       Kế hoạch và đối chiếu mã nguồn
```

## Cập nhật dữ liệu Nearby Stories

Khi có tài liệu Word mới của Nearby Stories:

```sh
python tools/Handbook/extract_document.py --source "C:/code/CNPM/V2/PRD.docx" --report "C:/code/CNPM/V2/Nhom2_BaoCao_CNPM.docx" --dfd "C:/code/CNPM/V2/PRD_DFD.docx" --app .
```

Tạo lại các liên kết mã nguồn từ phiên bản đã có trên GitHub:

```sh
python tools/Handbook/build_code_references.py --root "C:/code/Nearby-Stories" --revision origin/main --app .
```
