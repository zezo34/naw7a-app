export default function Lesson2() {
  const changes = [
    { name: "الانصهار", from: "صلبة", to: "سائلة", cause: "اكتساب حرارة", ex: "ذوبان الثلج أو الزبدة", color: "border-orange-400", icon: "🔥" },
    { name: "التبخير", from: "سائلة", to: "غازية", cause: "اكتساب حرارة", ex: "غليان الماء وتحوله لبخار", color: "border-red-400", icon: "♨️" },
    { name: "التجمد", from: "سائلة", to: "صلبة", cause: "فقدان حرارة", ex: "تحول الماء إلى جليد", color: "border-blue-400", icon: "❄️" },
    { name: "التكاثف", from: "غازية", to: "سائلة", cause: "فقدان حرارة", ex: "ظهور قطرات الندى على الزجاج", color: "border-cyan-400", icon: "💧" },
    { name: "التسامي", from: "صلبة", to: "غازية", cause: "حرارة عالية", ex: "تبخر الجليد الجاف (CO2)", color: "border-purple-400", icon: "✨" },
    { name: "الترسيب", from: "غازية", to: "صلبة", cause: "تبريد شديد", ex: "تكون الصقيع على أوراق الشجر", color: "border-indigo-400", icon: "🌬️" },
  ];

  return (
    <div className="space-y-12 max-w-6xl mx-auto py-10 px-4" dir="rtl">
      {/* رأس الصفحة */}
      <header className="text-center space-y-4">
        <div className="inline-block px-4 py-1 bg-orange-100 text-orange-700 rounded-full text-sm font-bold">تحولات الطاقة والمادة</div>
        <h1 className="text-4xl font-black text-slate-800">الدرس الثاني: تغيرات الحالة</h1>
        <p className="text-slate-600 max-w-2xl mx-auto text-lg leading-relaxed">
          المادة ليست ثابتة، بل هي في رحلة تحول مستمرة! الحرارة هي "المحرك" الرئيسي الذي يغير شكل المادة.
        </p>
      </header>

      {/* خريطة التدفق (Visual Flow) */}
      <div className="hidden md:flex justify-around items-center bg-slate-50 p-8 rounded-[3rem] border border-slate-100 shadow-inner">
        <div className="text-center">
          <div className="w-20 h-20 bg-red-100 rounded-2xl flex items-center justify-center text-3xl mb-2 mx-auto">🧊</div>
          <span className="font-bold">صلبة</span>
        </div>
        <div className="flex-1 h-1 bg-gradient-to-l from-blue-400 to-red-400 mx-4 relative">
            <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-bold text-slate-400">انصهار ⬅️ / تجمد ➡️</span>
        </div>
        <div className="text-center">
          <div className="w-20 h-20 bg-blue-100 rounded-2xl flex items-center justify-center text-3xl mb-2 mx-auto">💧</div>
          <span className="font-bold">سائلة</span>
        </div>
        <div className="flex-1 h-1 bg-gradient-to-l from-gray-400 to-blue-400 mx-4 relative">
            <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-bold text-slate-400">تبخير ⬅️ / تكاثف ➡️</span>
        </div>
        <div className="text-center">
          <div className="w-20 h-20 bg-gray-100 rounded-2xl flex items-center justify-center text-3xl mb-2 mx-auto">☁️</div>
          <span className="font-bold">غازية</span>
        </div>
      </div>

      {/* كروت التغيرات الستة */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {changes.map((item, idx) => (
          <div key={idx} className={`bg-white p-6 rounded-3xl shadow-sm border-t-8 ${item.color} hover:shadow-xl hover:-translate-y-2 transition-all duration-300`}>
            <div className="text-4xl mb-4">{item.icon}</div>
            <h3 className="text-2xl font-black text-slate-800 mb-2">{item.name}</h3>
            <p className="text-slate-600 text-sm mb-4 leading-relaxed">
              تحول من <span className="font-bold text-slate-900">{item.from}</span> إلى <span className="font-bold text-slate-900">{item.to}</span> نتيجة <span className="text-blue-600 font-bold">{item.cause}</span>.
            </p>
            <div className="bg-slate-50 p-4 rounded-2xl text-sm border border-slate-100 italic">
              <span className="font-bold text-slate-800 not-italic">مثال واقعي:</span> {item.ex}
            </div>
          </div>
        ))}
      </div>

      {/* قسم التجربة العلمية (لزيادة التفاعل) */}
      <section className="bg-gradient-to-br from-blue-600 to-indigo-700 p-8 rounded-[2.5rem] text-white shadow-2xl relative overflow-hidden">
        <div className="relative z-10">
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
            <span>🔬</span> مختبرك المنزلي: تجربة التكاثف
          </h2>
          <p className="mb-6 text-blue-100 leading-relaxed">
            أحضر كوباً من الماء البارد وضعه في غرفة دافئة. بعد دقائق ستلاحظ ظهور قطرات ماء على السطح الخارجي للكوب.
          </p>
          <div className="bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/20">
            <span className="font-bold text-yellow-300">التفسير:</span> بخار الماء الموجود في الهواء فقد حرارته عند ملامسة سطح الكوب البارد، فتحول من غاز إلى سائل (تكاثف).
          </div>
        </div>
        {/* لمسة جمالية خلفية */}
        <div className="absolute top-0 left-0 w-32 h-32 bg-white/5 rounded-full -translate-x-10 -translate-y-10"></div>
      </section>

      {/* تذييل الصفحة للمراجعة */}
      <footer className="text-center text-slate-400 text-sm">
        تذكر دائماً: الحرارة لا تفنى، هي فقط تنتقل لتغير حال المادة من حولنا.
      </footer>
    </div>
  );
}