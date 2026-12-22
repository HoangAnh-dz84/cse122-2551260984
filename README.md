# Bài tập thực hành Nền tảng Phát triển Web (CSE122)

Kho lưu trữ đầy đủ 30 bài thực hành học phần **Nền tảng Phát triển Web (CSE122)** của sinh viên Trường Đại học Thủy Lợi, bao gồm các bài tập xây dựng giao diện bằng HTML5, CSS3, SVG Filter, JavaScript (ES6+), Bootstrap 5.3 và Bootstrap 6.0 alpha 2.

## Công nghệ chính

- **HTML5 & SVG:** Thẻ ngữ nghĩa (`main`, `article`, `section`, `header`, `nav`, `aside`, `footer`, `figure`/`figcaption`, `dialog`, `details`/`summary`), bảng dữ liệu, biểu mẫu và bộ lọc SVG nội tuyến (`ex20`).
- **CSS3:** Biến CSS (`:root`), Flexbox, CSS Grid & `grid-template-areas`, CSS Multi-column, Float + Clearfix, `filter`/`transform`, pseudo-element `::first-letter`, responsive `@media` query, chế độ tối `prefers-color-scheme: dark`, hỗ trợ `prefers-reduced-motion` và `@media print`.
- **JavaScript (ES6+):** Thao tác DOM an toàn (`createElement`, `textContent`, `DocumentFragment`), bộ phân tích biểu thức toán học (`ex15`), xử lý sự kiện & event delegation, kiểm tra tính hợp lệ biểu mẫu phía client, `localStorage`, `Intl.DateTimeFormat`, chống XSS khi chèn HTML.
- **Bootstrap:** Bootstrap 5.3.3 (`ex25`, `ex26`) và Bootstrap 6.0.0-alpha.2 (`ex27`–`ex30`) qua CDN.

## Danh sách bài tập hiện có

| Thư mục | Tên bài | Kỹ thuật nổi bật |
| :--- | :--- | :--- |
| [ex01](ex01/) | Trang thơ "Bốn mùa" | Biến CSS, Flexbox căn giữa, font serif, kẻ ngang `<hr>` |
| [ex02](ex02/) | Quảng cáo tour du lịch "Hành trình Trung Hoa" | Gradient nền, `float` ảnh + clearfix, responsive |
| [ex03](ex03/) | Vịnh Hạ Long – Kỳ quan thiên nhiên thế giới | Hộp sapo, drop cap (`::first-letter`), `float` ảnh |
| [ex04](ex04/) | Đà Nẵng – Thành phố đáng sống | Ảnh banner `object-fit: cover`, drop cap, heading nhấn |
| [ex05](ex05/) | Công ty Hoa tươi Nhân Ái | CSS Grid 2 cột, `list-style-type` (`square`, `circle`) |
| [ex06](ex06/) | Các món ngon Hà Nội | Bảng `thead`/`tbody`, tô màu xen kẽ `nth-child(even)` |
| [ex07](ex07/) | Khuyến mãi dầu gội Double Rich | Grid 3 cột có vạch ngăn, `float` sản phẩm, 2 breakpoint |
| [ex08](ex08/) | Trang tin "Ai? Cái gì? Ở đâu?" | Menu neo nội bộ, `scroll-behavior: smooth`, reduced motion |
| [ex09](ex09/) | CV Online – Nguyễn Văn An | Bố cục 2 cột, avatar tròn, danh sách kỹ năng dạng pill |
| [ex10](ex10/) | Biểu mẫu "Liên hệ với chúng tôi" | Form HTML5 (`required`, `email`, `tel`, `select`, `textarea`) |
| [ex11](ex11/) | Thư viện ảnh Việt Nam | Lưới 3→2→1 cột, thẻ `<figure>` & `<figcaption>` |
| [ex12](ex12/) | Ứng dụng In lịch tờ theo Ngày – Tháng – Năm | JS `Date` & `Intl.DateTimeFormat`, kiểm tra ngày hợp lệ, dark mode |
| [ex13](ex13/) | Đồng hồ số điện tử thời gian thực | Ảnh GIF chữ số, `setInterval`, `@keyframes blink`, `pixelated` |
| [ex14](ex14/) | 6 kỳ quan thiên nhiên Việt Nam | Render DOM từ dữ liệu JS, `DocumentFragment`, `<noscript>` |
| [ex15](ex15/) | Máy tính bỏ túi đơn giản (Calculator) | Parser biểu thức an toàn (không dùng `eval`), phím cứng, Grid 4×5 |
| [ex16](ex16/) | Quản lý danh sách việc cần làm (To-do List) | Quản lý state JS, event delegation, đếm việc còn lại động |
| [ex17](ex17/) | Kiểm tra dữ liệu biểu mẫu bằng JavaScript | Form `novalidate`, regex email, phản hồi realtime & ARIA |
| [ex18](ex18/) | Bông điên điển – Món ngon mùa nước nổi | Grid 2 cột, drop cap, `<aside>` multi-column, `@media print` |
| [ex19](ex19/) | Mũi Né – Huyền bí và quyến rũ | Grid 2 cột, `text-shadow` đa lớp, khung viền nét đứt |
| [ex20](ex20/) | Phòng thí nghiệm hiệu ứng ảnh CSS3 & SVG Filter | 13 hiệu ứng `filter`/`transform` + SVG `<feTurbulence>`, phím mũi tên |
| [ex21](ex21/) | Hệ thống bài tập Lập trình Web | CSS Grid Areas 4 vùng, menu gradient, responsive & in ấn |
| [ex22](ex22/) | Chuyển đổi giao diện Sáng / Tối | CSS Variables + `.toi`, `role="switch"`, lưu `localStorage` |
| [ex23](ex23/) | Thư viện ảnh — Hiệu ứng Hover | Hover zoom (`scale(1.12)`), lớp phủ gradient, focus bàn phím |
| [ex24](ex24/) | Bảng giá khoá học (Pricing Table) | Grid 3 cột + Flexbox căn đáy, gói nổi bật `.hot`, `tabular-nums` |
| [ex25](ex25/) | Trang du lịch CSE.TLU Travel | Bootstrap 5.3 Navbar co giãn, Grid 12 cột, Card đều chiều cao |
| [ex26](ex26/) | Form đăng ký CLB Lập trình Web | Bootstrap 5.3 Validation + JS `escapeHtml`, dark mode |
| [ex27](ex27/) | Danh lam thắng cảnh | Bootstrap 6 alpha 2 Card, Accordion (`<details>`), `<dialog>` |
| [ex28](ex28/) | Khám phá điểm đến | Bootstrap 6 alpha 2 Carousel tự chạy & Nav Pills/Tabs |
| [ex29](ex29/) | Bảng kết quả học tập | Bootstrap 6 alpha 2 Table responsive, Badge & Pagination JS |
| [ex30](ex30/) | Bảng điều khiển CSE.TLU Admin | Bootstrap 6 alpha 2 Sidebar, KPI Cards, Progress bar |

## Cách tổ chức từng bài

```text
cse122-2551260984/
├── .gitattributes
├── .gitignore
├── README.md
├── Anh/            # Tài nguyên hình ảnh chung
├── assets/         # Ảnh demo các bài Bootstrap (ex26–ex30)
├── bai02/          # Tài liệu/bài tập bổ sung
└── ex01/ ... ex30/
    ├── index.html      # Trang chính của bài tập
    ├── css/
    │   └── style.css   # Định dạng CSS riêng
    ├── js/
    │   └── script.js   # Mã JavaScript (nếu có)
    ├── images/         # Hình ảnh minh họa & ảnh preview (nếu có)
    └── README.md       # Mô tả và hướng dẫn chạy từng bài
```

## Cách chạy bài tập

1. Clone repository về máy:
   ```bash
   git clone https://github.com/HoangAnh-dz84/cse122-2551260984.git
   cd cse122-2551260984
   ```
2. Mở trực tiếp tệp `exNN/index.html` bằng trình duyệt, dùng tiện ích **Live Server** trên VS Code, hoặc chạy máy chủ tĩnh bằng Python:
   ```bash
   python -m http.server 8000
   ```
   Sau đó truy cập `http://localhost:8000/ex01/` (thay `ex01` bằng thư mục bài muốn xem).

> Lưu ý: Các bài `ex25`–`ex30` tải Bootstrap qua CDN nên cần kết nối Internet khi mở.

## Ảnh demo

### Bài 30 — Bảng điều khiển quản trị Admin Dashboard
![Demo Bài 30 - Bảng điều khiển quản trị Admin Dashboard](assets/ex30-demo.png)

### Bài 29 — Bảng dữ liệu sinh viên & Phân trang
![Demo Bài 29 - Bảng dữ liệu sinh viên và Phân trang](assets/ex29-demo.png)

### Bài 28 — Trình chiếu ảnh Carousel & Tabs
![Demo Bài 28 - Trình chiếu ảnh Carousel & Tabs](assets/ex28-demo.png)

### Bài 27 — Danh lam thắng cảnh
![Demo Bài 27 - Danh lam thắng cảnh](assets/ex27-demo.png)

### Bài 26 — Biểu mẫu đăng ký CLB Lập trình Web
![Demo Bài 26 - Biểu mẫu đăng ký CLB Lập trình Web](assets/ex26-demo.png)

## Thông tin sinh viên

- **Họ và tên:** Nguyễn Thế Hoàng Anh
- **Lớp:** 67TTNT2 (`CSE122-67TTNT02`)
- **MSV:** 2551260984
- **Email:** nguyenthehoanganh0804@gmail.com
- **GitHub:** [HoangAnh-dz84](https://github.com/HoangAnh-dz84)
