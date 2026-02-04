'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { CategoryData } from '@/lib/dashboard';

interface CategoryChartProps {
  data: CategoryData[];
  title?: string;
}

export function CategoryChart({ data, title = 'Phân bổ theo danh mục' }: CategoryChartProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
    }).format(amount);
  };

  const colors = [
    'bg-blue-500',
    'bg-green-500',
    'bg-yellow-500',
    'bg-red-500',
    'bg-purple-500',
    'bg-pink-500',
    'bg-indigo-500',
    'bg-orange-500',
  ];

  if (data.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>{title}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-center text-muted-foreground py-8">
            Chưa có dữ liệu
          </p>
        </CardContent>
      </Card>
    );
  }

  const total = data.reduce((sum, item) => sum + item.amount, 0);

  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        {/* Pie Chart Visual Representation */}
        <div className="mb-6">
          <div className="flex h-8 w-full rounded-full overflow-hidden">
            {data.map((item, index) => (
              <div
                key={item.category}
                className={colors[index % colors.length]}
                style={{ width: `${item.percentage}%` }}
                title={`${item.category}: ${item.percentage.toFixed(1)}%`}
              />
            ))}
          </div>
        </div>

        {/* Legend */}
        <div className="space-y-3">
          {data.map((item, index) => (
            <div key={item.category} className="flex items-center justify-between">
              <div className="flex items-center gap-2 flex-1">
                <div
                  className={`w-3 h-3 rounded-full ${colors[index % colors.length]}`}
                />
                <span className="text-sm font-medium">{item.category}</span>
                <span className="text-xs text-muted-foreground">
                  ({item.count} giao dịch)
                </span>
              </div>
              <div className="text-right">
                <div className="text-sm font-semibold">
                  {formatCurrency(item.amount)}
                </div>
                <div className="text-xs text-muted-foreground">
                  {item.percentage.toFixed(1)}%
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 pt-4 border-t">
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium">Tổng cộng</span>
            <span className="text-lg font-bold">{formatCurrency(total)}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
