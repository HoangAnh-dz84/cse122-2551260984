# Bài 21: Hệ thống bài tập Lập trình Web

## Giới thiệu bài tập

Bài thực hành số 21 học phần **Nền tảng Phát triển Web (CSE122)** — xây dựng cổng thông tin bài tập Lập trình Web gồm 4 vùng bố cục (Banner, Menu danh mục, Nội dung chính, Cột quảng cáo) sử dụng **CSS Grid Areas**.

## Minh họa giao diện

![Minh họa giao diện Bài 21](images/preview.png)

## Công nghệ sử dụng

- **HTML5**: Thẻ ngữ nghĩa (`header`, `nav`, `main`, `section`, `aside`, `h1`, `h2`, `ul`, `li`, `a`, `p`, `span`, `img`, `div`), gắn `aria-current="page"`, `aria-label` và `loading="lazy"`.
- **CSS3**: Biến CSS `:root`, bố cục 4 vùng bằng `grid-template-areas` (`banner`, `menu`, `main`, `qc`), gradient menu, trạng thái active/focus rõ ràng, responsive tại `≤ 960px` và `≤ 768px` (xếp dọc 1 cột), hỗ trợ `prefers-reduced-motion`, `prefers-color-scheme: dark` và `@media print` (ẩn cột quảng cáo khi in).

## Cấu trúc thư mục

```text
ex21/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── LogoTT.gif
    ├── Nen_banner.jpg
    ├── preview.png
    ├── Qcao01.gif
    └── Qcao02.gif
```

## Hướng dẫn cài đặt & cách chạy

1. Clone repository về máy:
   ```bash
   git clone https://github.com/HoangAnh-dz84/cse122-2551260984.git
   cd cse122-2551260984
   ```
2. Mở trực tiếp tệp `ex21/index.html` bằng trình duyệt web, hoặc chạy HTTP server cục bộ:
   ```bash
   python -m http.server 8000
   ```
   rồi truy cập `http://localhost:8000/ex21/`.

## Thông tin sinh viên

- **Họ và tên:** Nguyễn Thế Hoàng Anh
- **Lớp:** 67TTNT2
- **MSV:** 2551260984
- **GitHub:** [HoangAnh-dz84](https://github.com/HoangAnh-dz84)
