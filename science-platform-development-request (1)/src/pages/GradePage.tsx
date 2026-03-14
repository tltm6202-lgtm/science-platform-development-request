import { useParams, Link } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';
import { BookOpen, FileText, GraduationCap, ArrowLeft, Lock } from 'lucide-react';

const gradeInfo: Record<string, { name: string; emoji: string; color: string; description: string; topics: string[] }> = {
  first: {
    name: 'الصف الأول الإعدادي',
    emoji: '🔬',
    color: 'from-blue-600 to-blue-700',
    description: 'في الصف الأول الإعدادي يدرس الطالب أساسيات العلوم من خواص المادة والتركيب الذري والعناصر والمركبات',
    topics: ['المادة وخواصها', 'حالات المادة', 'التركيب الذري', 'العناصر والمركبات', 'التفاعلات الكيميائية', 'الطاقة الحرارية'],
  },
  second: {
    name: 'الصف الثاني الإعدادي',
    emoji: '🧪',
    color: 'from-emerald-600 to-emerald-700',
    description: 'في الصف الثاني الإعدادي يدرس الطالب الأحياء والكيمياء من الغذاء والهضم والتنفس والإخراج',
    topics: ['الغذاء والهضم', 'التنفس والإخراج', 'الحركة والدعامة', 'التكاثر', 'الأحماض والقواعد', 'التفاعلات الكيميائية'],
  },
  third: {
    name: 'الصف الثالث الإعدادي',
    emoji: '⚛️',
    color: 'from-purple-600 to-purple-700',
    description: 'في الصف الثالث الإعدادي يدرس الطالب الفيزياء من القوى والحركة والطاقة والكهرباء',
    topics: ['القوى والحركة', 'قوانين نيوتن', 'الطاقة وتحولاتها', 'الكهرباء', 'المغناطيسية', 'الموجات والصوت'],
  },
};

export default function GradePage() {
  const { gradeId } = useParams<{ gradeId: string }>();
  const { lessons, exams } = useApp();

  const grade = gradeInfo[gradeId || ''];
  if (!grade) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-black text-white mb-4">الصفحة غير موجودة</h1>
          <Link to="/" className="text-cyan-400 hover:text-cyan-300">العودة للرئيسية</Link>
        </div>
      </div>
    );
  }

  const gradeLessons = lessons.filter(l => l.grade === gradeId);
  const gradeExams = exams.filter(e => e.grade === gradeId);

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Hero */}
      <section className="gradient-bg py-20 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-10 right-10 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 relative text-center">
          <div className="text-6xl mb-6 animate-float">{grade.emoji}</div>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-4 animate-fadeIn">{grade.name}</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto animate-fadeIn">{grade.description}</p>
        </div>
      </section>

      {/* Topics */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-white mb-8 flex items-center gap-2">
            <GraduationCap className="w-6 h-6 text-cyan-400" /> محتوى المنهج
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {grade.topics.map((topic, i) => (
              <div key={i} className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-5 card-hover">
                <div className="text-cyan-400 font-bold text-lg mb-1">الوحدة {i + 1}</div>
                <p className="text-gray-300">{topic}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Available Lessons Preview */}
      <section className="py-16 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-white mb-8 flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-cyan-400" /> الدروس المتاحة ({gradeLessons.length} درس)
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {gradeLessons.map((lesson, i) => (
              <div key={i} className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-5 flex items-center gap-4">
                <div className={`bg-gradient-to-br ${grade.color} w-12 h-12 rounded-xl flex items-center justify-center shrink-0`}>
                  <BookOpen className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-white font-bold">{lesson.title}</h3>
                  <p className="text-gray-400 text-sm">{lesson.description}</p>
                </div>
                <Lock className="w-5 h-5 text-gray-600" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Exams Preview */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-white mb-8 flex items-center gap-2">
            <FileText className="w-6 h-6 text-cyan-400" /> الامتحانات المتاحة ({gradeExams.length} امتحان)
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {gradeExams.map((exam, i) => (
              <div key={i} className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-5 flex items-center gap-4">
                <div className="bg-gradient-to-br from-amber-500 to-amber-600 w-12 h-12 rounded-xl flex items-center justify-center shrink-0">
                  <FileText className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-white font-bold">{exam.title}</h3>
                  <p className="text-gray-400 text-sm">{exam.questions.length} سؤال</p>
                </div>
                <Lock className="w-5 h-5 text-gray-600" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-slate-900">
        <div className="text-center">
          <h3 className="text-2xl font-bold text-white mb-4">سجل الآن للوصول للدروس والامتحانات</h3>
          <Link to="/register" className="inline-flex items-center gap-2 bg-gradient-to-l from-blue-600 to-cyan-500 text-white px-8 py-3 rounded-xl font-bold hover:shadow-lg transition-all">
            سجل الآن
            <ArrowLeft className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
