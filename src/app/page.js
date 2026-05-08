import React from 'react';

// تأكد من وجود كلمة export default بالكامل وبشكل صحيح
export default function HomePage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center space-y-12 px-4" dir="rtl">
      
      {/* قسم الترحيب الرئيسي */}
      <section className="space-y-6 max-w-2xl">
        <h1 className="text-5xl md:text-6xl font-black text-blue-900 leading-tight">
          مرحباً بك في منصة <span className="text-blue-600"></span> التعليمية
        </h1>
        <p className="text-xl text-slate-600 leading-relaxed">
          رحلتك الممتعة لاكتشاف أسرار المادة وحالاتها في الطبيعة تبدأ من هنا. تعلم، جرب، وتفوق!
        </p>
        
        <div className="flex gap-4 justify-center pt-4">
          <a
            href="/unit1"
            className="px-8 py-4 bg-blue-600 text-white rounded-full font-bold text-lg hover:bg-blue-700 transition-all shadow-lg hover:shadow-blue-200 hover:-translate-y-1"
          >
            ابدأ التعلم الآن
          </a>
          <a
            href="/about"
            className="px-8 py-4 bg-white text-blue-600 border-2 border-blue-600 rounded-full font-bold text-lg hover:bg-blue-50 transition-all"
          >
            اعرف المزيد
          </a>
        </div>
      </section>

      {/* قسم الوحدات (Unit 1 & Unit 2) */}
      <section className="grid md:grid-cols-2 gap-8 w-full max-w-5xl">
        
        {/* الوحدة الأولى */}
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow text-right">
          <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mb-6">
            <span className="text-2xl font-bold">1</span>
          </div>
          <h3 className="text-xl font-bold mb-3">الوحدة الأولى: حالات المادة</h3>
          <p className="text-slate-500 text-sm mb-4">
            استكشف الحالة الصلبة، السائلة، والغازية وفروقاتها الجوهرية.
          </p>
          <a href="/unit1" className="text-blue-600 text-sm font-bold">عرض الدروس ←</a>
        </div>

        {/* الوحدة الثانية - الدروس التي طلبتها */}
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow text-right">
          <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-2xl flex items-center justify-center mb-6">
            <span className="text-2xl font-bold">2</span>
          </div>
          <h3 className="text-xl font-bold mb-3">الوحدة الثانية: تغيرات المادة</h3>
          <div className="space-y-2">
            <a href="/unit2/lesson1" className="block p-2 bg-slate-50 rounded-lg text-sm hover:bg-orange-50 transition-colors">
              • الدرس الأول: الانصهار والتبخر
            </a>
            <a href="/unit2/lesson2" className="block p-2 bg-slate-50 rounded-lg text-sm hover:bg-orange-50 transition-colors">
              • الدرس الثاني: التكاثف والتجمد
            </a>
          </div>
        </div>

      </section>

      {/* نص تحفيزي */}
      <div className="bg-blue-50 p-6 rounded-2xl max-w-3xl border border-blue-100">
        <p className="text-blue-800 font-medium italic">
          "دراسة حالات المادة تساعدنا على فهم طبيعة المواد من حولنا وتفسير استخداماتها المختلفة."
        </p>
      </div>
    </div>
  );
}