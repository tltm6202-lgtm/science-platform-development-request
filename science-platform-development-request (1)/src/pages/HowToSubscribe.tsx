import { Link } from 'react-router-dom';
import { UserPlus, CreditCard, BookOpen, CheckCircle, Smartphone, ArrowLeft } from 'lucide-react';

export default function HowToSubscribe() {
  return (
    <div className="min-h-screen bg-slate-950">
      {/* Hero */}
      <section className="gradient-bg py-20 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-10 right-10 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 relative text-center">
          <h1 className="text-4xl md:text-6xl font-black text-white mb-6 animate-fadeIn">
            كيفية <span className="bg-gradient-to-l from-blue-400 to-cyan-400 bg-clip-text text-transparent">الاشتراك</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">اشترك في المنصة بخطوات بسيطة وسهلة</p>
        </div>
      </section>

      {/* Steps */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4">
          <div className="space-y-8">
            {[
              { step: 1, icon: UserPlus, title: 'إنشاء حساب', desc: 'قم بتسجيل حساب جديد وأدخل بياناتك الشخصية (الاسم - رقم الهاتف - العنوان - الصف الدراسي)', color: 'from-blue-500 to-blue-600' },
              { step: 2, icon: Smartphone, title: 'الدفع عبر فودافون كاش', desc: 'قم بتحويل رسوم الاشتراك عبر فودافون كاش على الرقم المحدد ثم أدخل رقم العملية', color: 'from-red-500 to-red-600' },
              { step: 3, icon: CheckCircle, title: 'تأكيد الدفع', desc: 'بعد التحويل، أدخل رقم فودافون كاش ورقم العملية للتأكيد', color: 'from-green-500 to-green-600' },
              { step: 4, icon: BookOpen, title: 'ابدأ التعلم', desc: 'بعد تأكيد الدفع، ستتمكن من الوصول لجميع الدروس والامتحانات الخاصة بصفك الدراسي', color: 'from-purple-500 to-purple-600' },
            ].map((item, i) => (
              <div key={i} className="flex gap-6 items-start animate-fadeIn" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className={`bg-gradient-to-br ${item.color} w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg shrink-0`}>
                  <item.icon className="w-8 h-8 text-white" />
                </div>
                <div className="bg-slate-800/50 border border-slate-700/50 rounded-2xl p-6 flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="bg-white/10 text-cyan-400 text-sm font-bold px-3 py-1 rounded-lg">الخطوة {item.step}</span>
                    <h3 className="text-xl font-bold text-white">{item.title}</h3>
                  </div>
                  <p className="text-gray-400 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Payment Info */}
      <section className="py-20 bg-slate-900">
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-gradient-to-br from-red-600/20 to-red-700/20 border border-red-500/30 rounded-3xl p-10 text-center">
            <div className="bg-red-500 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
              <CreditCard className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-3xl font-black text-white mb-4">طريقة الدفع</h2>
            <h3 className="text-2xl font-bold text-red-400 mb-6">فودافون كاش</h3>

            <div className="bg-slate-800/80 rounded-2xl p-6 max-w-md mx-auto mb-8">
              <p className="text-gray-400 mb-2">رقم التحويل</p>
              <p className="text-3xl font-black text-white tracking-wider" dir="ltr">01012345678</p>
              <p className="text-gray-400 mt-2">باسم / محمد محمود</p>
            </div>

            <div className="bg-slate-800/50 rounded-2xl p-6 max-w-lg mx-auto">
              <h4 className="text-lg font-bold text-white mb-4">الرسوم الشهرية</h4>
              <div className="grid grid-cols-3 gap-4">
                {[
                  { grade: 'الأول الإعدادي', price: '100' },
                  { grade: 'الثاني الإعدادي', price: '120' },
                  { grade: 'الثالث الإعدادي', price: '150' },
                ].map((item, i) => (
                  <div key={i} className="bg-slate-700/50 rounded-xl p-4">
                    <p className="text-gray-400 text-sm mb-1">{item.grade}</p>
                    <p className="text-2xl font-black text-cyan-400">{item.price}<span className="text-sm text-gray-400 mr-1">ج.م</span></p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-slate-950">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <Link to="/register" className="inline-flex items-center gap-2 bg-gradient-to-l from-blue-600 to-cyan-500 text-white px-10 py-4 rounded-xl text-lg font-bold hover:shadow-2xl hover:shadow-blue-500/30 transition-all">
            سجل الآن وابدأ التعلم
            <ArrowLeft className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
