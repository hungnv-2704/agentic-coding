import type { Transaction } from '@/types/transaction';

export function exportToCSV(transactions: Transaction[], filename: string = 'transactions.csv') {
  // Define CSV headers
  const headers = ['Date', 'Type', 'Category', 'Amount', 'Description'];

  // Convert transactions to CSV rows
  const rows = transactions.map((t) => [
    new Date(t.created_at).toLocaleString('vi-VN'),
    t.type === 'income' ? 'Thu nhập' : 'Chi tiêu',
    t.category,
    t.amount.toString(),
    t.description || '',
  ]);

  // Combine headers and rows
  const csvContent = [
    headers.join(','),
    ...rows.map((row) =>
      row.map((cell) => `"${cell.replace(/"/g, '""')}"`).join(',')
    ),
  ].join('\n');

  // Create blob and download
  const blob = new Blob(['\uFEFF' + csvContent], {
    type: 'text/csv;charset=utf-8;',
  });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);

  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
