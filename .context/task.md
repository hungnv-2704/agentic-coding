# Task: Expense Tracker MVP

## Features
- **Transactions**: CRUD thu/chi (amount, description, type: income/expense).
- **Categories**: Food, Transport, Salary, etc.
- **Dashboard**: 
  - Tổng số dư, tổng thu, tổng chi.
  - Biểu đồ hình tròn phân bổ theo Category.
- **Filter**: Theo khoảng ngày và loại giao dịch.
- **Export**: Nút bấm để tải về file CSV của danh sách hiện tại.

## Database Schema (Supabase)
- Table `profiles`: id, email.
- Table `transactions`: id, user_id, amount, category, type, created_at.