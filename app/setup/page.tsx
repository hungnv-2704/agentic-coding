export default function SetupPage() {
  return (
    <div className="min-h-screen bg-gray-50 px-4 py-12">
      <div className="mx-auto max-w-3xl">
        <div className="rounded-lg bg-white p-8 shadow-lg">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">
            🚀 Cấu hình Supabase
          </h1>
          
          <div className="space-y-6">
            <div className="rounded-md bg-yellow-50 border border-yellow-200 p-4">
              <p className="text-sm text-yellow-800">
                <strong>⚠️ Cần cấu hình:</strong> Ứng dụng cần Supabase để hoạt động. 
                Hãy làm theo các bước dưới đây.
              </p>
            </div>

            <div className="space-y-4">
              <div className="border-l-4 border-blue-500 pl-4">
                <h2 className="text-xl font-semibold text-gray-900 mb-2">
                  Bước 1: Tạo Supabase Project
                </h2>
                <ol className="list-decimal list-inside space-y-2 text-gray-700">
                  <li>
                    Truy cập{' '}
                    <a
                      href="https://supabase.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:underline"
                    >
                      https://supabase.com
                    </a>
                  </li>
                  <li>Đăng ký/Đăng nhập tài khoản</li>
                  <li>Tạo project mới (New Project)</li>
                  <li>Đặt tên project và chọn region gần nhất</li>
                  <li>Chờ project khởi tạo (1-2 phút)</li>
                </ol>
              </div>

              <div className="border-l-4 border-green-500 pl-4">
                <h2 className="text-xl font-semibold text-gray-900 mb-2">
                  Bước 2: Lấy API Credentials
                </h2>
                <ol className="list-decimal list-inside space-y-2 text-gray-700">
                  <li>Vào project vừa tạo</li>
                  <li>
                    Vào <strong>Settings</strong> → <strong>API</strong>
                  </li>
                  <li>
                    Copy <strong>Project URL</strong>
                  </li>
                  <li>
                    Copy <strong>anon/public key</strong> (trong phần Project API keys)
                  </li>
                </ol>
              </div>

              <div className="border-l-4 border-purple-500 pl-4">
                <h2 className="text-xl font-semibold text-gray-900 mb-2">
                  Bước 3: Cấu hình Environment Variables
                </h2>
                <p className="text-gray-700 mb-3">
                  Mở file <code className="bg-gray-100 px-2 py-1 rounded">.env.local</code> và điền:
                </p>
                <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto">
{`NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here`}
                </pre>
              </div>

              <div className="border-l-4 border-orange-500 pl-4">
                <h2 className="text-xl font-semibold text-gray-900 mb-2">
                  Bước 4: Chạy SQL Schema
                </h2>
                <ol className="list-decimal list-inside space-y-2 text-gray-700">
                  <li>
                    Trong Supabase Dashboard, vào <strong>SQL Editor</strong>
                  </li>
                  <li>
                    Mở file <code className="bg-gray-100 px-2 py-1 rounded">supabase/schema.sql</code> trong project
                  </li>
                  <li>Copy toàn bộ nội dung</li>
                  <li>Paste vào SQL Editor và click <strong>Run</strong></li>
                  <li>Đợi SQL chạy xong (tạo tables, policies, etc.)</li>
                </ol>
              </div>

              <div className="border-l-4 border-red-500 pl-4">
                <h2 className="text-xl font-semibold text-gray-900 mb-2">
                  Bước 5: Restart Dev Server
                </h2>
                <ol className="list-decimal list-inside space-y-2 text-gray-700">
                  <li>
                    Stop dev server hiện tại (Ctrl+C trong terminal)
                  </li>
                  <li>
                    Chạy lại: <code className="bg-gray-100 px-2 py-1 rounded">npm run dev</code>
                  </li>
                  <li>Truy cập lại http://localhost:3000</li>
                </ol>
              </div>
            </div>

            <div className="rounded-md bg-blue-50 border border-blue-200 p-4 mt-6">
              <p className="text-sm text-blue-800">
                <strong>💡 Mẹo:</strong> File <code>.env.local.example</code> chứa template. 
                Tất cả hướng dẫn chi tiết có trong <code>README.md</code>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
