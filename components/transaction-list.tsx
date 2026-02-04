'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import type { Transaction } from '@/types/transaction';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Trash2 } from 'lucide-react';

interface TransactionListProps {
  transactions: Transaction[];
}

export function TransactionList({ transactions }: TransactionListProps) {
  const router = useRouter();
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const handleDelete = async (id: string) => {
    if (!confirm('Bạn có chắc muốn xóa giao dịch này?')) return;

    setDeletingId(id);
    try {
      const response = await fetch(`/api/transactions/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Failed to delete transaction');
      }

      // Reload the page to refresh data
      window.location.reload();
    } catch (error) {
      console.error('Error deleting transaction:', error);
      alert('Không thể xóa giao dịch');
    } finally {
      setDeletingId(null);
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
    }).format(amount);
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('vi-VN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (transactions.length === 0) {
    return (
      <Card>
        <CardContent className="pt-6">
          <p className="text-center text-muted-foreground">
            Chưa có giao dịch nào. Hãy thêm giao dịch đầu tiên!
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-3">
      {transactions.map((transaction) => (
        <Card key={transaction.id}>
          <CardContent className="flex items-center justify-between p-4">
            <div className="flex-1">
              <div className="flex items-center gap-3">
                <div
                  className={`rounded-full px-2 py-1 text-xs font-medium ${
                    transaction.type === 'income'
                      ? 'bg-green-100 text-green-700'
                      : 'bg-red-100 text-red-700'
                  }`}
                >
                  {transaction.type === 'income' ? 'Thu' : 'Chi'}
                </div>
                <span className="font-medium">{transaction.category}</span>
              </div>
              {transaction.description && (
                <p className="mt-1 text-sm text-muted-foreground">
                  {transaction.description}
                </p>
              )}
              <p className="mt-1 text-xs text-muted-foreground">
                {formatDate(transaction.created_at)}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span
                className={`text-lg font-semibold ${
                  transaction.type === 'income' ? 'text-green-600' : 'text-red-600'
                }`}
              >
                {transaction.type === 'income' ? '+' : '-'}
                {formatCurrency(transaction.amount)}
              </span>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => handleDelete(transaction.id!)}
                disabled={deletingId === transaction.id}
              >
                <Trash2 className="h-4 w-4 text-destructive" />
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
