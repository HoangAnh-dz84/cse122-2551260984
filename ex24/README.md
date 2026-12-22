# Bài 24: Bảng giá khoá học (Pricing Table)

## Giới thiệu bài tập

Bài thực hành số 24 học phần **Nền tảng Phát triển Web (CSE122)** — thiết kế **Bảng giá 3 gói khoá học** (`Starter`, `Pro`, `Team`) với hiệu ứng nâng thẻ khi rê chuột, làm nổi bật gói phổ biến nhất (`Pro`) và căn thẳng hàng các nút hành động ở đáy thẻ.

## Minh họa giao diện

![Minh họa giao diện Bài 24](images/preview.png)

## Công nghệ sử dụng

- **HTML5**: Thẻ ngữ nghĩa (`header`, `main`, `article`, `h1`, `h2`, `ul`, `li`, `p`, `strong`, `span`, `a`, `div`) kèm nhãn `aria-label` rõ nghĩa cho từng nút chọn gói.
- **CSS3**: Biến CSS `:root`, kết hợp CSS Grid 3 cột (`repeat(3, 1fr)`, `align-items: stretch`) và Flexbox dọc bên trong mỗi thẻ (`flex: 1` đẩy nút xuống đáy), `font-variant-numeric: tabular-nums` cho giá tiền, nâng gói `.plan.hot` bằng `translateY(-10px)`, responsive tại `≤ 960px` và `≤ 768px`, hỗ trợ `prefers-reduced-motion`, `prefers-color-scheme: dark` và `@media print`.

## Cấu trúc thư mục

```text
ex24/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    └── preview.png
```

## Hướng dẫn cài đặt & cách chạy

1. Clone repository về máy:
   ```bash
   git clone https://github.com/HoangAnh-dz84/cse122-2551260984.git
   cd cse122-2551260984
   ```
2. Mở trực tiếp tệp `ex24/index.html` bằng trình duyệt web, hoặc chạy HTTP server cục bộ:
   ```bash
   python -m http.server 8000
   ```
   rồi truy cập `http://localhost:8000/ex24/`.

## Thông tin sinh viên

- **Họ và tên:** Nguyễn Thế Hoàng Anh
- **Lớp:** 67TTNT2
- **MSV:** 2551260984
- **GitHub:** [HoangAnh-dz84](https://github.com/HoangAnh-dz84)
