import "./globals.css";

export const metadata = {
  title: "Naw7a E-Learning",
  description: "Learn about states of matter",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body className="antialiased bg-[#f0f4f8] text-slate-700 flex min-h-screen">
        {/* القائمة الجانبية - Sidebar */}
        <nav className="w-64 bg-white border-l border-slate-200 flex flex-col p-6 gap-2 sticky top-0 h-screen shadow-sm">
          <div className="mb-10 text-2xl font-black text-blue-900">Reham gamal</div>
          
          <a href="/" className="flex items-center p-3 rounded-xl hover:bg-slate-100 transition-colors font-medium">
            🏠 صفحة الرئيسية
          </a>
          <a href="/unit1" className="flex items-center p-3 rounded-xl hover:bg-slate-100 transition-colors font-medium">
            📚 الوحدة الاولي
          </a>
          <a href="/exam" className="flex items-center p-3 rounded-xl hover:bg-slate-100 transition-colors font-medium">
            📝 الاختبار
          </a>
          <a href="/about" className="flex items-center p-3 rounded-xl hover:bg-slate-100 transition-colors font-medium">
            ℹ️ حول المنصة
          </a>
        </nav>

        {/* محتوى الصفحة */}
        <main className="flex-1 p-10 overflow-y-auto">
          {children}
        </main>
      </body>
    </html>
  );
}