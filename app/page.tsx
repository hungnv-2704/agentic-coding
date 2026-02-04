'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { TransactionForm } from '@/components/transaction-form';
import { TransactionList } from '@/components/transaction-list';
import { StatsCards } from '@/components/stats-cards';
import { CategoryChart } from '@/components/category-chart';
import { TransactionFilter, type FilterOptions } from '@/components/transaction-filter';
import { ExportButton } from '@/components/export-button';
import { Button } from '@/components/ui/button';
import { calculateStats, getCategoryBreakdown } from '@/lib/dashboard';
import type { Transaction } from '@/types/transaction';
import { LogOut } from 'lucide-react';
import { supabase } from '@/lib/supabase/client';

export default function HomePage() {
  const router = useRouter();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [filteredTransactions, setFilteredTransactions] = useState<Transaction[]>([]);
  const [filters, setFilters] = useState<FilterOptions>({
    type: 'all',
    startDate: '',
    endDate: '',
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    checkAuth();
    fetchTransactions();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [transactions, filters]);

  const checkAuth = async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      router.push('/login');
    }
  };

  const fetchTransactions = async () => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from('transactions')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setTransactions((data as Transaction[]) || []);
    } catch (error) {
      console.error('Error fetching transactions:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = [...transactions];

    // Filter by type
    if (filters.type !== 'all') {
      filtered = filtered.filter((t) => t.type === filters.type);
    }

    // Filter by date range
    if (filters.startDate) {
      filtered = filtered.filter(
        (t) => new Date(t.created_at) >= new Date(filters.startDate)
      );
    }
    if (filters.endDate) {
      const endDate = new Date(filters.endDate);
      endDate.setHours(23, 59, 59, 999);
      filtered = filtered.filter((t) => new Date(t.created_at) <= endDate);
    }

    setFilteredTransactions(filtered);
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.push('/login');
    router.refresh();
  };

  const stats = calculateStats(filteredTransactions);
  const expenseBreakdown = getCategoryBreakdown(
    filteredTransactions.filter((t) => t.type === 'expense'),
    'expense'
  );
  const incomeBreakdown = getCategoryBreakdown(
    filteredTransactions.filter((t) => t.type === 'income'),
    'income'
  );

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted-foreground">Đang tải...</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-8 px-4 max-w-7xl">
      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Quản lý Thu Chi</h1>
          <p className="text-muted-foreground mt-2">
            Theo dõi và quản lý giao dịch của bạn
          </p>
        </div>
        <div className="flex gap-2">
          <ExportButton
            transactions={filteredTransactions}
            filename={`transactions_${new Date().toISOString().split('T')[0]}.csv`}
          />
          <Button
            onClick={handleSignOut}
            variant="outline"
            className="flex items-center gap-2"
          >
            <LogOut className="h-4 w-4" />
            Đăng xuất
          </Button>
        </div>
      </div>

      {/* Dashboard Stats */}
      <div className="mb-8">
        <StatsCards stats={stats} />
      </div>

      {/* Filter */}
      <div className="mb-8">
        <TransactionFilter onFilterChange={setFilters} initialFilters={filters} />
      </div>

      {/* Charts */}
      <div className="grid gap-8 md:grid-cols-2 mb-8">
        <CategoryChart data={expenseBreakdown} title="Chi tiêu theo danh mục" />
        <CategoryChart data={incomeBreakdown} title="Thu nhập theo danh mục" />
      </div>

      {/* Form and List */}
      <div className="grid gap-8 md:grid-cols-2">
        <div>
          <h2 className="text-xl font-semibold mb-4">Thêm giao dịch mới</h2>
          <TransactionForm />
        </div>
        <div>
          <h2 className="text-xl font-semibold mb-4">
            Lịch sử giao dịch ({filteredTransactions.length})
          </h2>
          <TransactionList transactions={filteredTransactions} />
        </div>
      </div>
    </div>
  );
}
