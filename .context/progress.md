# Phase 1: Setup Supabase & Database Schema ✅

## Hoàn thành

### 1. SQL Schema ([supabase/schema.sql](supabase/schema.sql))
- Tạo bảng `profiles` (id, email, created_at, updated_at)
- Tạo bảng `transactions` (id, user_id, amount, description, category, type, created_at, updated_at)
- Thêm indexes để tối ưu performance
- Enable Row Level Security (RLS)
- Tạo policies cho profiles và transactions
- Tự động cập nhật `updated_at` với triggers

### 2. Supabase Client ([lib/supabase/](lib/supabase/))
- **client.ts**: Client-side Supabase client
- **server.ts**: Server Component Supabase client
- **middleware.ts**: Middleware để refresh sessions

### 3. TypeScript Types ([types/](types/))
- **database.ts**: Database types từ Supabase schema
- **transaction.ts**: Zod schemas cho validation (TransactionSchema, CreateTransactionSchema, UpdateTransactionSchema)

### 4. Configuration
- [.env.local.example](.env.local.example): Template cho environment variables
- [middleware.ts](middleware.ts): Next.js middleware cho auth session refresh

## Hướng dẫn Setup

1. **Tạo Supabase Project**:
   - Truy cập https://supabase.com
   - Tạo project mới
   - Copy URL và Anon Key

2. **Cấu hình Environment Variables**:
   ```bash
   cp .env.local.example .env.local
   ```
   Sau đó điền thông tin Supabase vào `.env.local`

3. **Chạy SQL Schema**:
   - Vào Supabase Dashboard > SQL Editor
   - Copy nội dung từ `supabase/schema.sql`
   - Run để tạo tables và policies

4. **Cài đặt Dependencies**:
   ```bash
   npm install @supabase/supabase-js @supabase/ssr zod
   ```

---

# Phase 2: Define Database Types & Client ✅

Đã hoàn thành trong Phase 1.

---

# Phase 3: Xây dựng UI form thêm giao dịch (ShadcnUI)

TODO: Chưa bắt đầu

---

# Phase 4: Viết logic Dashboard & Export CSV

TODO: Chưa bắt đầu
