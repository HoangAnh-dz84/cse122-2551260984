# Bài 20: Phòng thí nghiệm hiệu ứng ảnh với CSS3 & SVG Filter

## Giới thiệu bài tập

Bài thực hành số 20 học phần **Nền tảng Phát triển Web (CSE122)** — xây dựng giao diện thử nghiệm tương tác **13 hiệu ứng ảnh** (`Gray`, `Xray`, `Invert`, `FlipH`, `FlipV`, `Glow`, `Shadow`, `Bold Shadow`, `DropShadow`, `Blur`, `Wave`, `Mask`, `Alpha`) bằng CSS3 Filter/Transform kết hợp SVG Filter.

## Minh họa giao diện

![Minh họa giao diện Bài 20](images/preview.png)

## Công nghệ sử dụng

- **HTML5 & SVG**: Thẻ ngữ nghĩa (`main`, `section`, `img`, `p`, `span`, `button`, `div`), `role="toolbar"` với `aria-pressed` và bộ lọc SVG nội tuyến (`<svg>`, `<defs>`, `<filter id="song">`, `<feTurbulence>`, `<feDisplacementMap>`) tạo hiệu ứng gợn sóng **Wave**.
- **CSS3**: Biến CSS `:root`, các hiệu ứng `filter` (`grayscale`, `invert`, `drop-shadow`, `blur`, `sepia`, `hue-rotate`, `saturate`, `opacity`, `url("#song")`) và `transform` (`scaleX(-1)`, `scaleY(-1)`), chữ gradient (`background-clip: text`), hỗ trợ `prefers-reduced-motion`, `prefers-color-scheme: light` và `@media print`.
- **JavaScript (ES6+)**: Áp dụng hiệu ứng động qua class `.fx-*`, đồng bộ trạng thái `aria-pressed` và nhãn hiển thị, đồng thời hỗ trợ điều hướng bằng bàn phím (`ArrowLeft`/`ArrowRight`/`ArrowUp`/`ArrowDown`, `Home`, `End`).

## Cấu trúc thư mục

```text
ex20/
├── index.html
├── README.md
├── css/
│   └── style.css
├── images/
│   ├── hoahong.gif
│   └── preview.png
└── js/
    └── script.js
```

## Hướng dẫn cài đặt & cách chạy

1. Clone repository về máy:
   ```bash
   git clone https://github.com/HoangAnh-dz84/cse122-2551260984.git
   cd cse122-2551260984
   ```
2. Mở trực tiếp tệp `ex20/index.html` bằng trình duyệt web, hoặc chạy HTTP server cục bộ:
   ```bash
   python -m http.server 8000
   ```
   rồi truy cập `http://localhost:8000/ex20/`.

## Thông tin sinh viên

- **Họ và tên:** Nguyễn Thế Hoàng Anh
- **Lớp:** 67TTNT2
- **MSV:** 2551260984
- **GitHub:** [HoangAnh-dz84](https://github.com/HoangAnh-dz84)
