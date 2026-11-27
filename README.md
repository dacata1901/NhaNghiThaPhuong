# 🏨 Website Nhà Nghỉ Tha Phương

Hệ thống website giới thiệu, đặt phòng trực tuyến và quản trị nội bộ dành cho **Nhà Nghỉ Tha Phương** — thiết kế hiện đại, tối ưu trải nghiệm trên cả máy tính, máy tính bảng và điện thoại.

- **Hotline đặt phòng & tư vấn 24/7:** `0815325532`
- **Email nhận thông báo chính:** `Nhanghithaphuongsongdoc@gmail.com`

---

## ✨ Tính năng nổi bật

### 1. Giao diện Khách hàng
- **Trang chủ:** Hero Banner, giới thiệu nhanh các hạng phòng theo đúng thứ tự (**Phòng 1 Giường**, **Phòng 2 Giường**, **Phòng 3 Giường**), mục **Ưu Đãi Đặc Biệt**, mục Giới thiệu & Tiện nghi nổi bật.
- **Danh sách & Chi tiết phòng:** Lọc theo loại phòng, xem bộ ảnh thực tế, thông số số giường, sức chứa tối đa (người lớn & trẻ em), giới thiệu phòng, lưu ý nhận phòng và danh sách tiện nghi chi tiết trong từng phòng.
- **Đặt phòng trực tuyến nhanh gọn:** Chọn loại phòng, ngày lưu trú, giờ nhận phòng theo định dạng 24h linh hoạt, nhập họ tên & số điện thoại — tự động gửi thông báo về email chủ nhà qua **Resend**.
- **Tra cứu đặt phòng (`/booking-lookup`):** Khách hàng kiểm tra trạng thái đơn đặt phòng bằng mã đơn và số điện thoại.
- **Trang Liên hệ & Giới thiệu:** Gửi tin nhắn trực tiếp cho lễ tân (đồng bộ về Admin & gửi email thông báo), gọi điện nhanh 1 chạm.
- **Tối ưu SEO:** Tích hợp `react-helmet-async`, `sitemap.xml` và `robots.txt`.

### 2. Hệ thống Quản trị Admin (`/admin`)
- **Tổng quan (Dashboard):** Thống kê nhanh đơn mới, danh sách đặt phòng gần đây, thao tác gọi điện / nhắn SMS trực tiếp.
- **Quản lý đặt phòng:** Xác nhận / hủy / xóa đơn, xem chi tiết, in phiếu đặt phòng, tìm kiếm & xuất danh sách ra file Excel (`.xlsx`).
- **Quản lý phòng:** Thêm, sửa, ẩn/hiện từng phòng; tùy chỉnh số giường, số người lớn/trẻ em tối đa, mô tả ngắn, giới thiệu chi tiết, lưu ý nhận phòng, tải ảnh phòng và tùy chỉnh trực tiếp mục **"Trong phòng có gì?"** (tiện nghi từng phòng).
- **Chỉnh sửa nội dung trang khách hàng:** Tùy chỉnh trực tiếp dòng giới thiệu, tiêu đề lớn, ảnh nền Hero Banner, nội dung Giới thiệu và danh sách Điểm nổi bật hiển thị trên Trang Chủ & Trang Giới Thiệu.
- **Quản lý khách hàng, tin nhắn liên hệ, SEO & cài đặt chung:** Quản lý tập trung, hỗ trợ chuông báo đơn mới theo thời gian thực khi kết nối Supabase.

---

## 🛠 Công nghệ sử dụng

- **Frontend:** React 18, TypeScript, Vite 6
- **UI & Styling:** Tailwind CSS 3, Lucide React Icons, Google Fonts (`Be Vietnam Pro`)
- **Form & Validation:** React Hook Form, Zod, Day.js
- **Backend / Database / Realtime:** Supabase (`@supabase/supabase-js`)
- **Gửi Email thông báo:** Resend API thông qua Vercel Serverless Function (`api/resend/emails.js`)
- **Xuất báo cáo:** SheetJS (`xlsx`)
- **Hosting / Deploy:** Vercel

---

## 📂 Cấu trúc thư mục

```text
NhaNghiThaPhuong/
├── api/
│   └── resend/
│       └── emails.js          # Serverless Function chuyển tiếp gửi email qua Resend
├── public/
│   ├── images/                # Logo, banner ưu đãi và hình ảnh các phòng
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/            # UI components dùng chung (Header, Footer, Logo, RoomCard, ...)
│   ├── constants/             # Dữ liệu khởi tạo mặc định (seedData.ts)
│   ├── context/               # HotelDataContext & AdminAuthContext
│   ├── layouts/               # PublicLayout & AdminLayout
│   ├── lib/                   # Cấu hình Supabase client & hàm tiện ích
│   ├── pages/
│   │   ├── public/            # Home, Rooms, RoomDetail, Booking, BookingLookup, About, Contact
│   │   └── admin/             # Dashboard, Bookings, Rooms, Content, Customers, Messages, SEO, Settings
│   ├── services/              # emailService.ts & supabaseService.ts
│   ├── styles/                # index.css (Tailwind & Typography)
│   └── types/                 # Định nghĩa kiểu dữ liệu TypeScript
├── supabase/
│   ├── FULL_SETUP_NHA_NGHI_THA_PHUONG.sql
│   └── migrations/
├── .env.example
├── index.html
├── tailwind.config.js
├── vercel.json
└── vite.config.ts
```

---

## 🚀 Hướng dẫn cài đặt & chạy trên máy (Local)

### Yêu cầu
- Node.js từ phiên bản **18+**
- npm

### Các bước thực hiện

1. **Clone dự án:**
   ```bash
   git clone https://github.com/dacata1901/NhaNghiThaPhuong.git
   cd NhaNghiThaPhuong
   ```

2. **Cài đặt thư viện:**
   ```bash
   npm install
   ```

3. **Cấu hình biến môi trường (tùy chọn):**
   Sao chép file `.env.example` thành `.env` và điền thông tin của bạn:
   ```env
   VITE_SUPABASE_URL=https://your-project-id.supabase.co
   VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
   VITE_RESEND_API_KEY=re_xxxxxxxxxxxx
   ```
   > Nếu chưa cấu hình Supabase, website vẫn hoạt động ở chế độ lưu dữ liệu cục bộ (`localStorage`) để kiểm thử giao diện và quy trình.

4. **Chạy môi trường phát triển (Development):**
   ```bash
   npm run dev
   ```
   - Trang khách hàng: `http://localhost:5173/`
   - Trang quản trị Admin: `http://localhost:5173/admin`

5. **Build bản sản phẩm (Production):**
   ```bash
   npm run build
   npm run preview
   ```

---

## ☁️ Hướng dẫn Deploy lên Vercel & Supabase

### 1. Thiết lập Cơ sở dữ liệu Supabase
1. Tạo project mới trên [Supabase](https://supabase.com/).
2. Mở **SQL Editor** và chạy toàn bộ script trong file `supabase/FULL_SETUP_NHA_NGHI_THA_PHUONG.sql`.
3. Lấy `Project URL` và `anon public key` tại **Settings → API**.

### 2. Deploy trên Vercel
1. Kết nối repository GitHub `dacata1901/NhaNghiThaPhuong` trên [Vercel](https://vercel.com/).
2. Trong **Project Settings → Environment Variables**, thêm các biến sau:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
   - `VITE_RESEND_API_KEY` (API key từ tài khoản [Resend](https://resend.com/))
3. Bấm **Deploy**. Mỗi khi có commit mới được đẩy lên nhánh `main`, Vercel sẽ tự động build và cập nhật website.

### 3. Gắn tên miền riêng (Custom Domain)
- Thêm tên miền vào **Vercel → Settings → Domains** và trỏ bản ghi DNS theo hướng dẫn.
- (Khuyên dùng) Xác thực tên miền trên **Resend** để gửi email thông báo trực tiếp từ địa chỉ mang tên miền riêng.

---

## 📜 Các lệnh npm có sẵn

| Lệnh | Mô tả |
| :--- | :--- |
| `npm run dev` | Chạy máy chủ phát triển cục bộ (Vite) |
| `npm run build` | Kiểm tra TypeScript (`tsc -b`) và đóng gói bản Production |
| `npm run preview` | Xem trước bản Production đã build |
| `npm run lint` | Kiểm tra chuẩn mã nguồn với ESLint |

---

© **Nhà Nghỉ Tha Phương** — Sạch sẽ • Riêng tư • Phục vụ 24/7
