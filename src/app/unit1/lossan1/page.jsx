const StateCard = ({ title, desc, examples, color, particles }) => (
  <div className={`p-6 rounded-xl border-r-4 ${color} bg-white shadow-sm hover:shadow-md transition-shadow`}>
    <h3 className="text-xl font-bold mb-2">{title}</h3>
    <p className="mb-3 text-slate-700 leading-relaxed">{desc}</p>
    {/* إضافة شرح لحركة الجزيئات */}
    <div className="bg-slate-50 p-3 rounded-lg mb-4 text-xs text-slate-600 border border-slate-100">
      <strong>حركة الجزيئات:</strong> {particles}
    </div>
    <div className="text-sm font-medium text-slate-500">أمثلة: {examples}</div>
  </div>
);

export default function Lesson1() {
  return (
    <div className="space-y-12 max-w-5xl mx-auto py-8 px-4" dir="rtl">
      {/* رأس الصفحة مع شريط تقدم وهمي */}
      <header className="border-b pb-6">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-4xl font-black text-slate-800">الدرس الأول: حالات المادة</h1>
          <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-bold">الوحدة الأولى</span>
        </div>
        <p className="text-blue-600 font-medium">الهدف التعليمي: فهم الخصائص الفيزيائية للمادة وسلوك جزيئاتها.</p>
      </header>

      {/* قسم المقدمة العلمية */}
      <section className="prose prose-slate max-w-none">
        <h2 className="text-2xl font-bold text-slate-800">مقدمة: ما هي المادة؟</h2>
        <p className="text-lg text-slate-600 leading-relaxed">
          كل ما يحيط بنا في الكون يسمى "مادة"، والمادة تتكون من جسيمات صغيرة جداً تسمى <strong>الجزيئات</strong>. 
          ما يحدد حالة المادة (صلبة، سائلة، غازية) هو مدى قرب هذه الجزيئات من بعضها وقوة التجاذب بينها.
        </p>
      </section>

      {/* عرض الحالات الثلاث مع تفاصيل إضافية */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-800">التفصيل العلمي للحالات</h2>
        <div className="grid gap-6 md:grid-cols-3">
          <StateCard 
            title="الحالة الصلبة" 
            desc="تتميز بشكل ثابت وحجم ثابت لا يتغير بتغير الوعاء."
            particles="الجزيئات متراصة جداً وتهتز في مكانها فقط (حركة اهتزازية)."
            examples="الحديد، الجليد، الخشب"
            color="border-red-500"
          />
          <StateCard 
            title="الحالة السائلة" 
            desc="تأخذ شكل الوعاء الذي توضع فيه لكن حجمها يظل ثابتاً."
            particles="الجزيئات لديها مسافات بسيطة وتتحرك فوق بعضها البعض."
            examples="الماء، الزيت، الزئبق"
            color="border-blue-500"
          />
          <StateCard 
            title="الحالة الغازية" 
            desc="تملاً أي فراغ توضع فيه، فليس لها شكل ولا حجم محدد."
            particles="الجزيئات متباعدة جداً وتتحرك بسرعة كبيرة في جميع الاتجاهات."
            examples="الأكسجين، بخار الماء، الهواء"
            color="border-green-500"
          />
        </div>
      </section>

      {/* قسم المقارنة (جدول ملخص) - إضافة ممتازة للشرح */}
      <section className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
        <div className="bg-slate-800 p-4">
          <h2 className="text-xl font-bold text-white text-center">جدول مقارنة سريع</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-right">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="p-4">الخاصية</th>
                <th className="p-4">الصلبة</th>
                <th className="p-4">السائلة</th>
                <th className="p-4">الغازية</th>
              </tr>
            </thead>
            <tbody className="text-slate-700">
              <tr className="border-b">
                <td className="p-4 font-bold bg-slate-50/50">الشكل</td>
                <td className="p-4 text-red-600">ثابت</td>
                <td className="p-4">متغير</td>
                <td className="p-4">متغير</td>
              </tr>
              <tr className="border-b">
                <td className="p-4 font-bold bg-slate-50/50">الحجم</td>
                <td className="p-4 text-red-600">ثابت</td>
                <td className="p-4 text-blue-600">ثابت</td>
                <td className="p-4">متغير</td>
              </tr>
              <tr>
                <td className="p-4 font-bold bg-slate-50/50">الانضغاط</td>
                <td className="p-4">غير قابلة</td>
                <td className="p-4">صعبة جداً</td>
                <td className="p-4 text-green-600">سهلة جداً</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* ملاحظة علمية متقدمة */}
      <div className="bg-amber-50 border-r-4 border-amber-400 p-6 rounded-l-xl">
        <h3 className="text-lg font-bold text-amber-900 mb-2">💡 معلومة إضافية (حالة البلازما)</h3>
        <p className="text-amber-800 leading-relaxed">
          هل تعلم أن هناك حالة رابعة للمادة تسمى "البلازما"؟ توجد في درجات الحرارة العالية جداً مثل النجوم والبرق ولمبات النيون.
        </p>
      </div>
    </div>
  );
}
