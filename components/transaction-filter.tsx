'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Filter, X } from 'lucide-react';

export interface FilterOptions {
  type: 'all' | 'income' | 'expense';
  startDate: string;
  endDate: string;
}

interface TransactionFilterProps {
  onFilterChange: (filters: FilterOptions) => void;
  initialFilters?: FilterOptions;
}

export function TransactionFilter({
  onFilterChange,
  initialFilters,
}: TransactionFilterProps) {
  const [filters, setFilters] = useState<FilterOptions>(
    initialFilters || {
      type: 'all',
      startDate: '',
      endDate: '',
    }
  );
  const [isExpanded, setIsExpanded] = useState(false);

  const handleApply = () => {
    onFilterChange(filters);
  };

  const handleReset = () => {
    const resetFilters: FilterOptions = {
      type: 'all',
      startDate: '',
      endDate: '',
    };
    setFilters(resetFilters);
    onFilterChange(resetFilters);
  };

  const hasActiveFilters =
    filters.type !== 'all' || filters.startDate || filters.endDate;

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg flex items-center gap-2">
            <Filter className="h-5 w-5" />
            Lọc giao dịch
          </CardTitle>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsExpanded(!isExpanded)}
          >
            {isExpanded ? 'Thu gọn' : 'Mở rộng'}
          </Button>
        </div>
      </CardHeader>
      {isExpanded && (
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="filter-type">Loại giao dịch</Label>
            <Select
              value={filters.type}
              onValueChange={(value) =>
                setFilters({ ...filters, type: value as any })
              }
            >
              <SelectTrigger id="filter-type">
                <SelectValue placeholder="Chọn loại" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tất cả</SelectItem>
                <SelectItem value="income">Thu nhập</SelectItem>
                <SelectItem value="expense">Chi tiêu</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="start-date">Từ ngày</Label>
              <Input
                id="start-date"
                type="date"
                value={filters.startDate}
                onChange={(e) =>
                  setFilters({ ...filters, startDate: e.target.value })
                }
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="end-date">Đến ngày</Label>
              <Input
                id="end-date"
                type="date"
                value={filters.endDate}
                onChange={(e) =>
                  setFilters({ ...filters, endDate: e.target.value })
                }
              />
            </div>
          </div>

          <div className="flex gap-2 pt-2">
            <Button onClick={handleApply} className="flex-1">
              Áp dụng
            </Button>
            {hasActiveFilters && (
              <Button
                onClick={handleReset}
                variant="outline"
                className="flex items-center gap-2"
              >
                <X className="h-4 w-4" />
                Xóa lọc
              </Button>
            )}
          </div>

          {hasActiveFilters && (
            <div className="text-sm text-muted-foreground">
              <p>Bộ lọc đang áp dụng:</p>
              <ul className="list-disc list-inside mt-1">
                {filters.type !== 'all' && (
                  <li>
                    Loại:{' '}
                    {filters.type === 'income' ? 'Thu nhập' : 'Chi tiêu'}
                  </li>
                )}
                {filters.startDate && <li>Từ: {filters.startDate}</li>}
                {filters.endDate && <li>Đến: {filters.endDate}</li>}
              </ul>
            </div>
          )}
        </CardContent>
      )}
    </Card>
  );
}
