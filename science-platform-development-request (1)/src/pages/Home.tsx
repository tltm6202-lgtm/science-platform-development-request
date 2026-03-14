import { Link } from 'react-router-dom';
import { FlaskConical, Users, BookOpen, Award, Star, ArrowLeft, GraduationCap, Microscope, Atom } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="gradient-bg relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 right-20 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 left-20 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32 relative">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 bg-blue-500/20 border border-blue-500/30 rounded-full px-6 py-2 mb-8 animate-fadeIn">
              <Microscope className="w-5 h-5 text-cyan-400" />
              <span className="text-cyan-300 text-sm font-medium">منصة تعليمية متكاملة لمادة العلوم</span>
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white mb-6 animate-fadeIn leading-tight">
              مرحباً بكم في منصة
              <br />
              <span className="bg-gradient-to-l from-blue-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
                الأستاذ محمد محمود
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-300 mb-10 max-w-3xl mx-auto animate-fadeIn leading-relaxed">
              تعلم مادة العلوم بأسلوب مبسط وممتع مع أفضل الشروحات والامتحانات
              <br className="hidden md:block" />
              للمرحلة الإعدادية
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fadeIn">
              <Link to="/register" className="bg-gradient-to-l from-blue-600 to-cyan-500 text-white px-8 py-4 rounded-xl text-lg font-bold hover:shadow-2xl hover:shadow-blue-500/30 transition-all flex items-center gap-2 animate-pulse-glow">
                <GraduationCap className="w-6 h-6" />
                ابدأ رحلة التعلم الآن
                <ArrowLeft className="w-5 h-5" />
              </Link>
              <Link to="/about" className="border-2 border-white/20 text-white px-8 py-4 rounded-xl text-lg font-medium hover:bg-white/10 transition-all">
                تعرف على الأستاذ
              </Link>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-slate-950 to-transparent"></div>
      </section>

      {/* Stats */}
      <section className="bg-slate-950 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: Users, label: 'طالب مسجل', value: '+500', color: 'from-blue-500 to-blue-600' },
              { icon: BookOpen, label: 'درس تعليمي', value: '+100', color: 'from-cyan-500 to-cyan-600' },
              { icon: Award, label: 'نسبة النجاح', value: '98%', color: 'from-green-500 to-green-600' },
              { icon: Star, label: 'سنوات الخبرة', value: '+15', color: 'from-amber-500 to-amber-600' },
            ].map((stat, i) => (
              <div key={i} className="bg-slate-800/50 border border-slate-700/50 rounded-2xl p-6 text-center card-hover">
                <div className={`bg-gradient-to-br ${stat.color} w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg`}>
                  <stat.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-3xl font-black text-white mb-1">{stat.value}</h3>
                <p className="text-gray-400 text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Grades */}
      <section className="bg-slate-950 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black text-white mb-4">الصفوف الدراسية</h2>
            <p className="text-gray-400 text-lg">اختر صفك الدراسي وابدأ رحلة التعلم</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { grade: 'first', title: 'الصف الأول الإعدادي', icon: '🔬', desc: 'أساسيات العلوم - المادة وخواصها - التركيب الذري', color: 'from-blue-600 to-blue-700', border: 'border-blue-500/30' },
              { grade: 'second', title: 'الصف الثاني الإعدادي', icon: '🧪', desc: 'الأحياء - الغذاء والهضم - التنفس والإخراج', color: 'from-emerald-600 to-emerald-700', border: 'border-emerald-500/30' },
              { grade: 'third', title: 'الصف الثالث الإعدادي', icon: '⚛️', desc: 'الفيزياء - القوى والحركة - الطاقة وتحولاتها', color: 'from-purple-600 to-purple-700', border: 'border-purple-500/30' },
            ].map((item, i) => (
              <Link key={i} to={`/grade/${item.grade}`} className={`bg-slate-800/50 border ${item.border} rounded-2xl p-8 card-hover group cursor-pointer block`}>
                <div className="text-5xl mb-6 animate-float">{item.icon}</div>
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">{item.title}</h3>
                <p className="text-gray-400 mb-6 leading-relaxed">{item.desc}</p>
                <div className={`bg-gradient-to-l ${item.color} text-white px-6 py-3 rounded-xl text-center font-medium group-hover:shadow-lg transition-all`}>
                  عرض التفاصيل
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-slate-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black text-white mb-4">لماذا تختار منصتنا؟</h2>
            <p className="text-gray-400 text-lg">مميزات تجعل تجربة التعلم فريدة ومميزة</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: FlaskConical, title: 'شرح مبسط', desc: 'شرح المنهج بأسلوب بسيط وسهل الفهم مع أمثلة توضيحية' },
              { icon: BookOpen, title: 'امتحانات تفاعلية', desc: 'امتحانات إلكترونية تفاعلية مع نتائج فورية' },
              { icon: Atom, title: 'محتوى شامل', desc: 'تغطية كاملة لجميع أجزاء المنهج الدراسي' },
              { icon: Users, title: 'متابعة مستمرة', desc: 'متابعة مستوى الطالب وتقديم تقارير دورية' },
              { icon: Award, title: 'خبرة طويلة', desc: 'أكثر من 15 سنة خبرة في تدريس مادة العلوم' },
              { icon: Star, title: 'نتائج مضمونة', desc: 'نسبة نجاح تتجاوز 98% من طلابنا' },
            ].map((feature, i) => (
              <div key={i} className="bg-slate-800/30 border border-slate-700/50 rounded-2xl p-8 card-hover">
                <div className="bg-gradient-to-br from-blue-500 to-cyan-500 w-14 h-14 rounded-xl flex items-center justify-center mb-5 shadow-lg">
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-gray-400 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-slate-950 py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="bg-gradient-to-br from-blue-600/20 to-cyan-600/20 border border-blue-500/30 rounded-3xl p-12">
            <h2 className="text-3xl md:text-4xl font-black text-white mb-4">جاهز تبدأ رحلة التفوق؟</h2>
            <p className="text-gray-300 text-lg mb-8">سجل الآن وانضم لأكثر من 500 طالب متفوق</p>
            <Link to="/register" className="inline-flex items-center gap-2 bg-gradient-to-l from-blue-600 to-cyan-500 text-white px-10 py-4 rounded-xl text-lg font-bold hover:shadow-2xl hover:shadow-blue-500/30 transition-all">
              <GraduationCap className="w-6 h-6" />
              سجل الآن مجاناً
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 py-10">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="bg-gradient-to-br from-blue-500 to-cyan-400 p-2 rounded-xl">
              <FlaskConical className="w-5 h-5 text-white" />
            </div>
            <span className="text-white font-bold text-lg">منصة الأستاذ محمد محمود</span>
          </div>
          <p className="text-gray-500 text-sm">جميع الحقوق محفوظة © {new Date().getFullYear()} - منصة العلوم التعليمية</p>
        </div>
      </footer>
    </div>
  );
}
