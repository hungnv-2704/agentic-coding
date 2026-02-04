'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSignUp, setIsSignUp] = useState(false);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      if (isSignUp) {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: `${window.location.origin}/`,
          },
        });

        if (error) throw error;

        // Check if email confirmation is required
        if (data.user && !data.session) {
          alert(
            '✅ Đăng ký thành công!\n\n' +
            '📧 Vui lòng kiểm tra email để xác nhận tài khoản.\n\n' +
            '💡 Mẹo: Nếu đang phát triển, bạn có thể tắt "Email Confirmation" trong Supabase Dashboard:\n' +
            'Authentication → Providers → Email → Tắt "Confirm email"'
          );
        } else if (data.session) {
          alert('✅ Đăng ký thành công! Đang chuyển hướng...');
          router.push('/');
          router.refresh();
        }
      } else {
        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (error) {
          if (error.message.includes('Invalid login credentials')) {
            throw new Error(
              '❌ Email hoặc mật khẩu không đúng.\n\n' +
              'Vui lòng kiểm tra lại hoặc:\n' +
              '• Đăng ký tài khoản mới nếu chưa có\n' +
              '• Xác nhận email nếu đã đăng ký'
            );
          }
          throw error;
        }

        router.push('/');
        router.refresh();
      }
    } catch (err: any) {
      setError(err.message || 'Đã xảy ra lỗi');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>{isSignUp ? 'Đăng ký' : 'Đăng nhập'}</CardTitle>
          <CardDescription>
            {isSignUp
              ? 'Tạo tài khoản mới để bắt đầu quản lý thu chi'
              : 'Đăng nhập vào tài khoản của bạn'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleAuth} className="space-y-4">
            {error && (
              <div className="rounded-md bg-destructive/15 p-3 text-sm text-destructive">
                {error}
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Mật khẩu</Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading
                ? 'Đang xử lý...'
                : isSignUp
                ? 'Đăng ký'
                : 'Đăng nhập'}
            </Button>

            <div className="text-center text-sm">
              <button
                type="button"
                onClick={() => {
                  setIsSignUp(!isSignUp);
                  setError(null);
                }}
                className="text-primary hover:underline"
              >
                {isSignUp
                  ? 'Đã có tài khoản? Đăng nhập'
                  : 'Chưa có tài khoản? Đăng ký'}
              </button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
