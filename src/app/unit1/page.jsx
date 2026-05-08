export default function Unit1() {
  return (
    <div className="space-y-8 py-10 text-center">
      <h1 className="text-4xl font-extrabold text-blue-800">الوحدة الأولى: حالات المادة</h1>
      <p className="text-lg text-slate-600">اكتشف كيف توجد المادة في الطبيعة وكيف تتحول من حالة إلى أخرى.</p>
      <div className="grid md:grid-cols-2 gap-6 pt-6">
        <a href="/unit1/lossan1" className="p-6 bg-white border-2 border-blue-100 rounded-2xl hover:border-blue-500 transition-colors shadow-sm">
          <h2 className="text-2xl font-bold mb-2">الدرس الأول</h2>
          <p>تعرف على حالات المادة (الصلبة، السائلة، والغازية) وأهميتها.</p>
        </a>
        <a href="/unit1/lossan2" className="p-6 bg-white border-2 border-blue-100 rounded-2xl hover:border-blue-500 transition-colors shadow-sm">
          <h2 className="text-2xl font-bold mb-2">الدرس الثاني</h2>
          <p>تعرف على تغيرات الحالة: الانصهار، التجمد، والتبخير.</p>
        </a>
      </div>
    </div>
  );
}