# Bài 12: Ứng dụng In lịch tờ theo Ngày – Tháng – Năm

## Giới thiệu bài tập

Bài thực hành số 12 học phần **Nền tảng Phát triển Web (CSE122)** — xây dựng ứng dụng **In lịch tờ (bloc)** cho phép nhập Ngày/Tháng/Năm, kiểm tra tính hợp lệ của ngày trên lịch, hiển thị đúng thứ trong tuần bằng tiếng Việt và lời chào theo giờ hệ thống.

## Minh họa giao diện

![Minh họa giao diện Bài 12](images/preview.png)

## Công nghệ sử dụng

- **HTML5**: Thẻ ngữ nghĩa và biểu mẫu (`main`, `section`, `form`, `label`, `input`, `button`, `p`, `div`), hỗ trợ trợ năng với `aria-live="polite"`, `aria-label` và `role="alert"`.
- **CSS3**: Biến CSS trong `:root`, ảnh nền lặp (`Nen.gif`), bố cục Flexbox căn giữa, trạng thái `:focus-visible`, responsive `@media (max-width: 440px)` và tự động hỗ trợ giao diện tối `@media (prefers-color-scheme: dark)`.
- **JavaScript (ES6+)**: Sử dụng `Intl.DateTimeFormat("vi-VN", { weekday: "long" })` để định dạng thứ tiếng Việt, kiểm tra ngày hợp lệ (năm nhuận, số ngày trong tháng), cập nhật lời chào định kỳ mỗi 60 giây (`setInterval`) và xử lý sự kiện `submit` biểu mẫu.

## Cấu trúc thư mục

```text
ex12/
├── index.html
├── README.md
├── css/
│   └── style.css
├── images/
│   ├── Nen.gif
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
2. Mở trực tiếp tệp `ex12/index.html` bằng trình duyệt web, hoặc chạy HTTP server cục bộ:
   ```bash
   python -m http.server 8000
   ```
   rồi truy cập `http://localhost:8000/ex12/`.

## Thông tin sinh viên

- **Họ và tên:** Nguyễn Thế Hoàng Anh
- **Lớp:** 67TTNT2
- **MSV:** 2551260984
- **GitHub:** [HoangAnh-dz84](https://github.com/HoangAnh-dz84)
