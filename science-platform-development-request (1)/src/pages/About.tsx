import { Award, BookOpen, Users, Star, GraduationCap, Heart, Target, Lightbulb } from 'lucide-react';

export default function About() {
  return (
    <div className="min-h-screen bg-slate-950">
      {/* Hero */}
      <section className="gradient-bg py-20 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-10 right-10 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 left-10 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 relative text-center">
          <h1 className="text-4xl md:text-6xl font-black text-white mb-6 animate-fadeIn">
            عن <span className="bg-gradient-to-l from-blue-400 to-cyan-400 bg-clip-text text-transparent">الأستاذ محمد محمود</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto animate-fadeIn">معلم العلوم الأول - خبرة تمتد لأكثر من 15 عاماً في تدريس مادة العلوم</p>
        </div>
      </section>

      {/* Profile */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="bg-gradient-to-br from-blue-600/20 to-cyan-600/20 border border-blue-500/30 rounded-3xl p-10 text-center">
                <div className="w-48 h-48 mx-auto bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mb-6 shadow-2xl shadow-blue-500/20">
                  <GraduationCap className="w-24 h-24 text-white" />
                </div>
                <h2 className="text-3xl font-black text-white mb-2">أ/ محمد محمود</h2>
                <p className="text-cyan-400 text-lg font-medium">معلم أول علوم</p>
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-3xl font-bold text-white mb-6">نبذة عن الأستاذ</h3>
              <p className="text-gray-300 text-lg leading-relaxed">
                الأستاذ محمد محمود، معلم أول مادة العلوم للمرحلة الإعدادية بخبرة تزيد عن 15 عاماً في مجال التعليم. 
                يتميز بأسلوبه المبسط والممتع في شرح المنهج الدراسي مما يجعل مادة العلوم سهلة وممتعة للطلاب.
              </p>
              <p className="text-gray-300 text-lg leading-relaxed">
                ساعد المئات من الطلاب على تحقيق التفوق والحصول على أعلى الدرجات في مادة العلوم.
                يؤمن بأن كل طالب يمكنه التفوق إذا وجد المعلم المناسب والأسلوب الصحيح.
              </p>

              <div className="grid grid-cols-2 gap-4 mt-8">
                {[
                  { icon: Award, text: 'حاصل على بكالوريوس العلوم والتربية' },
                  { icon: Star, text: 'أكثر من 15 سنة خبرة' },
                  { icon: Users, text: 'أكثر من 500 طالب' },
                  { icon: BookOpen, text: 'منهج شامل ومتكامل' },
                ].map((item, i) => (
                  <div key={i} className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-4 flex items-center gap-3">
                    <item.icon className="w-6 h-6 text-cyan-400 shrink-0" />
                    <span className="text-gray-300 text-sm">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-20 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-black text-white text-center mb-16">الرؤية والأهداف</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Target, title: 'الرسالة', desc: 'تقديم محتوى تعليمي عالي الجودة يساعد كل طالب على فهم مادة العلوم بسهولة ويسر', color: 'from-blue-500 to-blue-600' },
              { icon: Heart, title: 'الرؤية', desc: 'أن يكون كل طالب متفوقاً في مادة العلوم ومحباً لها ومستمتعاً بتعلمها', color: 'from-rose-500 to-rose-600' },
              { icon: Lightbulb, title: 'الهدف', desc: 'تبسيط المادة العلمية وتقديمها بأسلوب عصري يناسب احتياجات الطلاب', color: 'from-amber-500 to-amber-600' },
            ].map((item, i) => (
              <div key={i} className="bg-slate-800/50 border border-slate-700/50 rounded-2xl p-8 text-center card-hover">
                <div className={`bg-gradient-to-br ${item.color} w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg`}>
                  <item.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-4">{item.title}</h3>
                <p className="text-gray-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
