# Expense Tracker MVP

Ứng dụng quản lý thu chi cá nhân được xây dựng với Next.js 14, TypeScript, Supabase và ShadcnUI.

## Tính năng

- ✅ Đăng ký/Đăng nhập với Supabase Auth
- ✅ Thêm/Xóa giao dịch thu/chi
- ✅ Phân loại theo danh mục (Food, Transport, Salary, v.v.)
- ✅ Dashboard với thống kê tổng thu/chi/số dư
- ✅ Biểu đồ phân bổ theo danh mục (chi tiêu & thu nhập)
- ✅ Lọc giao dịch theo loại và khoảng thời gian
- ✅ Xuất dữ liệu ra file CSV
- ✅ Hiển thị danh sách giao dịch theo thời gian
- ✅ Row Level Security (RLS) để bảo mật dữ liệu

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript (Strict mode)
- **Database/Auth**: Supabase
- **UI**: Tailwind CSS + ShadcnUI
- **Validation**: Zod
- **Form**: React Hook Form

## Cấu trúc Project

```
├── app/
│   ├── api/
│   │   └── transactions/
│   │       ├── route.ts           # GET, POST transactions
│   │       └── [id]/route.ts      # DELETE, PATCH transaction
│   ├── login/
│   │   └── page.tsx               # Đăng nhập/Đăng ký
│   ├── layout.tsx
│   ├── page.tsx                   # Trang chính
│   ├── transaction-list.tsx       # Danh sách giao dịch
│   ├── stats-cards.tsx            # Thẻ thống kê
│   ├── category-chart.tsx         # Biểu đồ phân bổ
│   ├── transaction-filter.tsx     # Bộ lọc
│   └── export-button.tsx          # Nút xuất CSV
├── components/
│   ├── ui/                        # ShadcnUI components
│   ├── transaction-form.tsx       # Form thêm giao dịch
│   └── transaction-list.tsx       # Danh sách giao dịch
├── lib/
│   ├── dashboard.ts              # Dashboard calculations
│   ├── csv-export.ts             # CSV export utility
│   ├── supabase/
│   │   ├── client.ts             # Client-side
│   │   ├── server.ts             # Server-side
│   │   └── middleware.ts         # Session refresh
│   └── utils.ts
├── types/
│   ├── database.ts               # Database types
│   └── transaction.ts            # Zod schemas
├── supabase/
│   └── schema.sql                # Database schema
└── middleware.ts                 # Next.js middleware
```

## Setup

### 1. Cài đặt Dependencies

```bash
npm install
```

### 2. Cấu hình Supabase

1. Tạo project tại https://supabase.com
2. Copy URL và Anon Key
3. Tạo file `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

### 3. Chạy SQL Schema

Trong Supabase Dashboard > SQL Editor, chạy nội dung từ `supabase/schema.sql`

### 4. Chạy Development Server

```bash
npm run dev
```

Mở http://localhost:3000

## API Routes

### GET /api/transactions
Lấy danh sách giao dịch (có thể filter theo type, startDate, endDate)

### POST /api/transactions
Tạo giao dịch mới

### DELETE /api/transactions/[id]
Xóa giao dịch

### PATCH /api/transactions/[id]
Cập nhật giao dịch
✅ Phase 4: Dashboard & Export CSV

## Các tính năng Phase 4

### Dashboard Statistics
- Tổng thu nhập, chi tiêu, và số dư
- Số lượng giao dịch
- Hiển thị với màu sắc phân biệt

### Category Charts
- Biểu đồ thanh ngang với phân trăm
- Phân tích chi tiết từng danh mục
- Hiển thị số lượng giao dịch và tổng tiền

### Transaction Filter
- Lọc theo loại (thu/chi/tất cả)
- Lọc theo khoảng thời gian (từ ngày - đến ngày)
- Hiển thị bộ lọc đang áp dụng
- Nút reset bộ lọc

### CSV Export
- Xuất toàn bộ giao dịch ra file CSV
- Bao gồm: Ngày, Loại, Danh mục, Số tiền, Mô tả
- Hỗ trợ tiếng Việt (UTF-8 BOM)
- Tên file tự động theo ngày

Phase 4 sẽ thêm:
- Dashboard với thống kê tổng thu/chi/số dư
- Biểu đồ phân bổ theo category
- Filter theo khoảng ngày và loại giao dịch
- Export CSV
