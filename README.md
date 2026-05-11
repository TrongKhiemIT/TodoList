# TodoList

Dự án TodoList là một ứng dụng quản lý công việc đơn giản, bao gồm frontend được xây dựng bằng React và Vite, cùng với backend sử dụng Node.js và Express.

## Cấu trúc dự án

- **Frontend/**: Phần giao diện người dùng, sử dụng React, Vite, Tailwind CSS.
- **Backend/**: Phần máy chủ, sử dụng Node.js, Express, và kết nối cơ sở dữ liệu.

## Công nghệ sử dụng

- **Frontend**: React, Vite, Tailwind CSS, Lucide React (cho icon)
- **Backend**: Node.js, Express, MongoDB (hoặc cơ sở dữ liệu khác nếu cấu hình)

## Cài đặt và chạy

### Yêu cầu hệ thống
- Node.js (phiên bản 16 trở lên)
- npm hoặc yarn

### Cài đặt

1. Clone repository:
   ```
   git clone <repository-url>
   cd TodoList
   ```

2. Cài đặt dependencies cho Frontend:
   ```
   cd Frontend
   npm install
   ```

3. Cài đặt dependencies cho Backend:
   ```
   cd ../Backend
   npm install
   ```

### Chạy ứng dụng

1. Khởi động Backend:
   ```
   cd Backend
   npm start
   ```

2. Khởi động Frontend (trong terminal khác):
   ```
   cd Frontend
   npm run dev
   ```

Ứng dụng sẽ chạy tại `http://localhost:5173` cho frontend và backend tại cổng được cấu hình (thường là 5000).

## Sử dụng

- Thêm, chỉnh sửa, xóa công việc.
- Lọc công việc theo trạng thái (tất cả, đang làm, hoàn thành).
- Xem thống kê công việc.

## Đóng góp

Nếu bạn muốn đóng góp, vui lòng tạo issue hoặc pull request.
