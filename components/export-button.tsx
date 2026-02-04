'use client';

import { Button } from '@/components/ui/button';
import { Download } from 'lucide-react';
import { exportToCSV } from '@/lib/csv-export';
import type { Transaction } from '@/types/transaction';

interface ExportButtonProps {
  transactions: Transaction[];
  filename?: string;
}

export function ExportButton({
  transactions,
  filename = 'transactions.csv',
}: ExportButtonProps) {
  const handleExport = () => {
    if (transactions.length === 0) {
      alert('Không có giao dịch để xuất');
      return;
    }
    exportToCSV(transactions, filename);
  };

  return (
    <Button
      onClick={handleExport}
      variant="outline"
      className="flex items-center gap-2"
      disabled={transactions.length === 0}
    >
      <Download className="h-4 w-4" />
      Xuất CSV ({transactions.length})
    </Button>
  );
}
