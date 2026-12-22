# Bài 10: Biểu mẫu "Liên hệ với chúng tôi"

## Giới thiệu bài tập

Bài thực hành số 10 học phần **Nền tảng Phát triển Web (CSE122)** — xây dựng biểu mẫu liên hệ hiện đại với nhiều loại trường nhập liệu, nhãn gắn đúng `for`/`id`, ràng buộc cơ bản bằng HTML5 và trạng thái focus rõ ràng.

## Công nghệ sử dụng

- **HTML5**: Biểu mẫu và thẻ ngữ nghĩa (`article`, `header`, `form`, `label`, `input` các kiểu `text`, `email`, `tel`, `checkbox`, `select`/`option`, `textarea`, `button` `submit`/`reset`, `h1`, `p`, `div`), sử dụng `required` và `placeholder`.
- **CSS3**: Ghép cặp trường nhập theo hàng 2 cột bằng CSS Grid (`1fr 1fr`) gộp 1 cột dưới `600px`, hiệu ứng vòng sáng khi focus (giữ `outline: 2px solid transparent` cho chế độ tương phản cao) và tùy biến màu checkbox bằng `accent-color: #0f766e`.

## Cấu trúc thư mục

```text
ex10/
├── index.html
├── README.md
└── css/
    └── style.css
```

## Hướng dẫn cài đặt & cách chạy

1. Clone repository về máy:
   ```bash
   git clone https://github.com/HoangAnh-dz84/cse122-2551260984.git
   cd cse122-2551260984
   ```
2. Mở trực tiếp tệp `ex10/index.html` bằng trình duyệt web, hoặc chạy HTTP server cục bộ:
   ```bash
   python -m http.server 8000
   ```
   rồi truy cập `http://localhost:8000/ex10/`.

## Thông tin sinh viên

- **Họ và tên:** Nguyễn Thế Hoàng Anh
- **Lớp:** 67TTNT2
- **MSV:** 2551260984
- **GitHub:** [HoangAnh-dz84](https://github.com/HoangAnh-dz84)
