import React from 'react';

export default function AboutPage() {
  return (
    <div className="relative min-h-screen bg-slate-50 py-20 px-6 overflow-hidden" dir="rtl">
      
      {/* خلفية جمالية هادئة */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-blue-50/50 rounded-full blur-3xl -z-10"></div>

      <div className="relative max-w-5xl mx-auto">
        {/* رأس الصفحة */}
        <div className="text-center mb-20">
          <h1 className="text-5xl md:text-6xl font-black text-slate-900 mb-6">
            حول منصة <span className="text-blue-600"></span>
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
            مساحة تعليمية مبتكرة تهدف إلى تبسيط العلوم وجعلها مادة ممتعة وقريبة من ذهن الطلاب.
          </p>
        </div>

        {/* قسم الرؤية والأهداف بتصميم نظيف */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <div className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-slate-100">
            <h3 className="text-2xl font-bold text-blue-600 mb-4">رؤيتنا 🚀</h3>
            <p className="text-slate-600 leading-relaxed">
              تطوير المحتوى التعليمي العربي بأساليب تفاعلية حديثة، بعيداً عن الحفظ التقليدي، لنفتح آفاق التفكير العلمي لدى الطلاب.
            </p>
          </div>

          <div className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-slate-100">
            <h3 className="text-2xl font-bold text-blue-600 mb-4">رسالتنا 🎯</h3>
            <p className="text-slate-600 leading-relaxed">
              توفير محتوى عالي الجودة يجمع بين البساطة والدقة، مما يساعد الطالب على فهم حالات المادة وتغيراتها بوضوح تام.
            </p>
          </div>
        </div>

        {/* قسم مميزات التجربة - بدلاً من الأرقام */}
        <div className="bg-blue-600 rounded-[3rem] p-10 text-white shadow-xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-3xl">📱</div>
              <div className="text-lg font-bold">سهولة الوصول</div>
              <p className="text-blue-100 text-sm">تصفح الدروس من أي جهاز وفي أي وقت.</p>
            </div>
            
            <div className="space-y-2">
              <div className="text-3xl">🎨</div>
              <div className="text-lg font-bold">تعلم بصري</div>
              <p className="text-blue-100 text-sm">شرح يعتمد على الرسوم والتبسيط البصري.</p>
            </div>

            <div className="space-y-2">
              <div className="text-3xl">⚡</div>
              <div className="text-lg font-bold">محتوى متجدد</div>
              <p className="text-blue-100 text-sm">نعمل دائماً على إضافة دروس وتجارب جديدة.</p>
            </div>
          </div>
        </div>

        {/* دعوة للعمل (Call to Action) */}
        <div className="mt-20 text-center">
          <p className="text-slate-500 mb-6 font-medium">هل أنت مستعد لبدء رحلتك العلمية؟</p>
          <a 
            href="/" 
            className="px-10 py-4 bg-slate-900 text-white rounded-full font-bold hover:bg-blue-600 transition-colors shadow-lg"
          >
            العودة للرئيسية
          </a>
        </div>
      </div>
    </div>
  );
}