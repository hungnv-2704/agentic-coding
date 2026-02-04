import type { Transaction } from '@/types/transaction';

export interface DashboardStats {
  totalIncome: number;
  totalExpense: number;
  balance: number;
  transactionCount: number;
}

export function calculateStats(transactions: Transaction[]): DashboardStats {
  const totalIncome = transactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = transactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpense;

  return {
    totalIncome,
    totalExpense,
    balance,
    transactionCount: transactions.length,
  };
}

export interface CategoryData {
  category: string;
  amount: number;
  percentage: number;
  count: number;
}

export function getCategoryBreakdown(
  transactions: Transaction[],
  type?: 'income' | 'expense'
): CategoryData[] {
  const filtered = type
    ? transactions.filter((t) => t.type === type)
    : transactions;

  const categoryMap = new Map<string, { amount: number; count: number }>();

  filtered.forEach((t) => {
    const existing = categoryMap.get(t.category) || { amount: 0, count: 0 };
    categoryMap.set(t.category, {
      amount: existing.amount + t.amount,
      count: existing.count + 1,
    });
  });

  const total = filtered.reduce((sum, t) => sum + t.amount, 0);

  return Array.from(categoryMap.entries())
    .map(([category, data]) => ({
      category,
      amount: data.amount,
      percentage: total > 0 ? (data.amount / total) * 100 : 0,
      count: data.count,
    }))
    .sort((a, b) => b.amount - a.amount);
}
