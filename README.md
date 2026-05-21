# Roborock Server

Backend API cho hệ thống quản lý bán hàng và vận hành chuỗi cửa hàng Roborock.

## Tổng Quan

Dự án được xây dựng bằng Node.js, Express, Prisma và PostgreSQL. Schema hiện tại hỗ trợ các nghiệp vụ chính:

- Quản lý người dùng, vai trò và hồ sơ khách hàng.
- Quản lý chi nhánh, nhân viên chi nhánh và ca làm việc.
- Quản lý danh mục, sản phẩm, hình ảnh sản phẩm và nhà cung cấp.
- Quản lý kho, tồn kho, nhập hàng, chuyển kho, kiểm kho và sản phẩm lỗi.
- Xử lý đơn hàng online, đơn POS, thanh toán và lịch sử trạng thái đơn.
- Ghi nhận audit log và thông báo người dùng.

## Công Nghệ

- Node.js
- Express
- Prisma ORM
- PostgreSQL
- JWT authentication
- Swagger API docs

## Chạy Dự Án

```bash
npm install
npm run dev
```

Swagger docs:

```txt
http://localhost:3000/api-docs
```
