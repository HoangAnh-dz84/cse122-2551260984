# Bài 15: Ứng dụng Máy tính bỏ túi đơn giản (Calculator)

## Giới thiệu bài tập

Bài thực hành số 15 học phần **Nền tảng Phát triển Web (CSE122)** — xây dựng ứng dụng **Máy tính bỏ túi** gồm màn hình hiển thị 2 dòng (biểu thức và kết quả) và bàn phím lưới `4 × 5` (20 nút), hỗ trợ đầy đủ phép tính cộng, trừ, nhân, chia, phần trăm, ngoặc đơn và nhập liệu từ bàn phím.

## Minh họa giao diện

![Minh họa giao diện Bài 15](images/preview.png)

## Công nghệ sử dụng

- **HTML5**: Thẻ ngữ nghĩa (`main`, `section`, `button`, `div`), sử dụng `role="group"`, `aria-live="polite"` và thuộc tính `data-action`/`data-value`.
- **CSS3**: Biến CSS `:root`, lưới bàn phím CSS Grid (`repeat(4, 1fr)`), font monospace cho màn hình LED, hiệu ứng nhấn `:active` / `:focus-visible`, responsive `@media (max-width: 360px)` và hỗ trợ giao diện sáng `@media (prefers-color-scheme: light)`.
- **JavaScript (ES6+)**: Tự viết bộ tách token (`tokenize`) và bộ phân tích cú pháp đệ quy giảm dần (`evaluateSafely`) để tính biểu thức an toàn thay cho `eval()`, bắt lỗi chia cho 0 / lỗi cú pháp, event delegation trên bàn phím và lắng nghe phím cứng (`0-9`, `+`, `-`, `*`, `/`, `%`, `(`, `)`, `Enter`, `Backspace`, `Escape`).

## Cấu trúc thư mục

```text
ex15/
├── index.html
├── README.md
├── css/
│   └── style.css
├── images/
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
2. Mở trực tiếp tệp `ex15/index.html` bằng trình duyệt web, hoặc chạy HTTP server cục bộ:
   ```bash
   python -m http.server 8000
   ```
   rồi truy cập `http://localhost:8000/ex15/`.

## Thông tin sinh viên

- **Họ và tên:** Nguyễn Thế Hoàng Anh
- **Lớp:** 67TTNT2
- **MSV:** 2551260984
- **GitHub:** [HoangAnh-dz84](https://github.com/HoangAnh-dz84)
