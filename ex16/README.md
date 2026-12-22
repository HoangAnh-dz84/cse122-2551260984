# Bài 16: Ứng dụng Quản lý danh sách việc cần làm (To-do List)

## Giới thiệu bài tập

Bài thực hành số 16 học phần **Nền tảng Phát triển Web (CSE122)** — xây dựng ứng dụng **To-do List** cho phép thêm công việc mới, đánh dấu hoàn thành, xoá từng việc, đếm số việc còn lại theo thời gian thực và xoá nhanh toàn bộ việc đã hoàn thành.

## Minh họa giao diện

![Minh họa giao diện Bài 16](images/preview.png)

## Công nghệ sử dụng

- **HTML5**: Thẻ ngữ nghĩa (`main`, `header`, `form`, `label`, `input`, `button`, `ul`, `footer`, `h1`, `p`, `span`), nhãn `.sr-only` cho input và vùng thông báo `aria-live="polite"`.
- **CSS3**: Biến CSS `:root`, bố cục Flexbox, tùy biến màu checkbox bằng `accent-color`, gạch ngang chữ khi hoàn thành (`.is-completed`), responsive `@media (max-width: 480px)` và hỗ trợ chế độ tối `@media (prefers-color-scheme: dark)`.
- **JavaScript (ES6+)**: Quản lý mảng trạng thái `tasks`, dựng DOM an toàn với `createElement` + `textContent` và `DocumentFragment`, sử dụng event delegation cho `change`/`click` và gán `aria-label` động cho từng nút xoá.

## Cấu trúc thư mục

```text
ex16/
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
2. Mở trực tiếp tệp `ex16/index.html` bằng trình duyệt web, hoặc chạy HTTP server cục bộ:
   ```bash
   python -m http.server 8000
   ```
   rồi truy cập `http://localhost:8000/ex16/`.

## Thông tin sinh viên

- **Họ và tên:** Nguyễn Thế Hoàng Anh
- **Lớp:** 67TTNT2
- **MSV:** 2551260984
- **GitHub:** [HoangAnh-dz84](https://github.com/HoangAnh-dz84)
