import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useApp, getYouTubeThumbnail, extractYouTubeId } from '../contexts/AppContext';
import {
  Users, BookOpen, FileText, LayoutDashboard, Plus, Trash2, CheckCircle, XCircle,
  GraduationCap, Phone, MapPin, Mail, CreditCard, Eye, ChevronDown, ChevronUp,
  HelpCircle, Video, Link, Upload, AlertCircle, Edit3, ExternalLink, Copy, Check
} from 'lucide-react';

export default function AdminDashboard() {
  const { isAdmin, students, lessons, exams, addLesson, deleteLesson, updateLesson, addExam, deleteExam, approvePayment, rejectPayment, deleteStudent } = useApp();
  const [activeTab, setActiveTab] = useState<'overview' | 'students' | 'lessons' | 'exams' | 'guide'>('overview');
  const [showAddLesson, setShowAddLesson] = useState(false);
  const [showAddExam, setShowAddExam] = useState(false);
  const [expandedStudent, setExpandedStudent] = useState<string | null>(null);
  const [filterGrade, setFilterGrade] = useState<string>('all');
  const [editingLesson, setEditingLesson] = useState<string | null>(null);
  const [editVideoUrl, setEditVideoUrl] = useState('');
  const [copiedText, setCopiedText] = useState('');

  // Lesson form
  const [lessonForm, setLessonForm] = useState({ title: '', description: '', videoUrl: '', grade: 'first', order: 1 });
  // Exam form
  const [examForm, setExamForm] = useState({ title: '', grade: 'first' });
  const [examQuestions, setExamQuestions] = useState([{ text: '', options: ['', '', '', ''], correctAnswer: 0 }]);

  if (!isAdmin) return <Navigate to="/login" />;

  const gradeFullName = (g: string) => g === 'first' ? 'الأول الإعدادي' : g === 'second' ? 'الثاني الإعدادي' : 'الثالث الإعدادي';

  const filteredStudents = filterGrade === 'all' ? students : students.filter(s => s.grade === filterGrade);
  const paidStudents = students.filter(s => s.paid).length;
  const unpaidStudents = students.filter(s => !s.paid).length;

  const handleAddLesson = (e: React.FormEvent) => {
    e.preventDefault();
    addLesson(lessonForm);
    setLessonForm({ title: '', description: '', videoUrl: '', grade: 'first', order: 1 });
    setShowAddLesson(false);
  };

  const handleUpdateVideoUrl = (lessonId: string) => {
    updateLesson(lessonId, { videoUrl: editVideoUrl });
    setEditingLesson(null);
    setEditVideoUrl('');
  };

  const handleAddExam = (e: React.FormEvent) => {
    e.preventDefault();
    addExam({
      title: examForm.title,
      grade: examForm.grade,
      questions: examQuestions.map((q, i) => ({ id: String(i), ...q })),
    });
    setExamForm({ title: '', grade: 'first' });
    setExamQuestions([{ text: '', options: ['', '', '', ''], correctAnswer: 0 }]);
    setShowAddExam(false);
  };

  const addQuestion = () => {
    setExamQuestions(prev => [...prev, { text: '', options: ['', '', '', ''], correctAnswer: 0 }]);
  };

  const updateQuestion = (index: number, field: string, value: string | number) => {
    setExamQuestions(prev => prev.map((q, i) => i === index ? { ...q, [field]: value } : q));
  };

  const updateOption = (qIndex: number, oIndex: number, value: string) => {
    setExamQuestions(prev => prev.map((q, i) => i === qIndex ? { ...q, options: q.options.map((o, j) => j === oIndex ? value : o) } : q));
  };

  const removeQuestion = (index: number) => {
    if (examQuestions.length > 1) {
      setExamQuestions(prev => prev.filter((_, i) => i !== index));
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text).catch(() => {});
    setCopiedText(text);
    setTimeout(() => setCopiedText(''), 2000);
  };

  const tabClass = (tab: string) =>
    `flex items-center gap-2 px-4 py-3 rounded-xl font-medium transition-all cursor-pointer ${
      activeTab === tab ? 'bg-blue-600 text-white shadow-lg' : 'text-gray-400 hover:text-white hover:bg-slate-700/50'
    }`;

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Header */}
      <section className="gradient-bg py-8">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-3xl font-black text-white flex items-center gap-3">
            <LayoutDashboard className="w-8 h-8 text-cyan-400" /> لوحة التحكم
          </h1>
          <p className="text-gray-400 mt-1">إدارة المنصة التعليمية - أ/ محمد محمود</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Nav */}
        <div className="flex flex-wrap gap-2 mb-8 bg-slate-800/50 p-2 rounded-xl">
          <button onClick={() => setActiveTab('overview')} className={tabClass('overview')}>
            <LayoutDashboard className="w-5 h-5" /> نظرة عامة
          </button>
          <button onClick={() => setActiveTab('students')} className={tabClass('students')}>
            <Users className="w-5 h-5" /> الطلاب ({students.length})
          </button>
          <button onClick={() => setActiveTab('lessons')} className={tabClass('lessons')}>
            <BookOpen className="w-5 h-5" /> الدروس ({lessons.length})
          </button>
          <button onClick={() => setActiveTab('exams')} className={tabClass('exams')}>
            <FileText className="w-5 h-5" /> الامتحانات ({exams.length})
          </button>
          <button onClick={() => setActiveTab('guide')} className={tabClass('guide')}>
            <HelpCircle className="w-5 h-5" /> دليل الاستخدام
          </button>
        </div>

        {/* ==================== GUIDE TAB ==================== */}
        {activeTab === 'guide' && (
          <div className="animate-fadeIn space-y-8">
            {/* How to Upload Videos */}
            <div className="bg-gradient-to-br from-blue-900/40 to-blue-800/20 border border-blue-500/30 rounded-2xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-blue-600 w-12 h-12 rounded-xl flex items-center justify-center">
                  <Video className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-black text-white">📹 كيفية رفع الفيديوهات</h2>
                  <p className="text-blue-300 text-sm">خطوات سهلة لإضافة فيديوهات الشرح</p>
                </div>
              </div>

              <div className="space-y-6">
                <div className="bg-slate-800/50 rounded-xl p-6">
                  <h3 className="text-lg font-bold text-cyan-400 mb-4">الطريقة الأولى: رفع الفيديو على يوتيوب (الأفضل ✅)</h3>
                  <div className="space-y-4">
                    {[
                      { step: 1, title: 'ارفع الفيديو على يوتيوب', desc: 'افتح YouTube Studio وارفع فيديو الشرح. ممكن تخلي الفيديو "غير مدرج" (Unlisted) عشان ميظهرش في البحث ومحدش يشوفه غير طلابك.' },
                      { step: 2, title: 'انسخ رابط الفيديو', desc: 'بعد ما الفيديو يترفع، اضغط "مشاركة" وانسخ الرابط. الرابط هيكون شكله كده:' },
                      { step: 3, title: 'الصق الرابط في المنصة', desc: 'روح لتاب "الدروس" > اضغط "إضافة درس" > الصق رابط اليوتيوب في خانة "رابط الفيديو"' },
                      { step: 4, title: 'خلاص! 🎉', desc: 'الفيديو هيظهر للطلاب تلقائي مع صورة مصغرة من يوتيوب ومشغل فيديو مدمج' },
                    ].map(s => (
                      <div key={s.step} className="flex gap-4">
                        <div className="bg-blue-600 w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-white font-bold text-sm">
                          {s.step}
                        </div>
                        <div>
                          <h4 className="text-white font-bold">{s.title}</h4>
                          <p className="text-gray-400 text-sm mt-1">{s.desc}</p>
                          {s.step === 2 && (
                            <div className="mt-2 space-y-2">
                              {[
                                'https://www.youtube.com/watch?v=XXXXXXXXXXX',
                                'https://youtu.be/XXXXXXXXXXX',
                              ].map(url => (
                                <div key={url} className="flex items-center gap-2 bg-slate-900 rounded-lg p-2">
                                  <code className="text-green-400 text-xs flex-1" dir="ltr">{url}</code>
                                  <button
                                    onClick={() => copyToClipboard(url)}
                                    className="text-gray-400 hover:text-white p-1"
                                  >
                                    {copiedText === url ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                                  </button>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-slate-800/50 rounded-xl p-6">
                  <h3 className="text-lg font-bold text-cyan-400 mb-4">الطريقة الثانية: رابط فيديو مباشر</h3>
                  <p className="text-gray-400 mb-3">
                    لو عندك الفيديو مرفوع على أي موقع تاني (Google Drive, Vimeo, أي سيرفر)، 
                    حط رابط الفيديو المباشر وهيشتغل كمان.
                  </p>
                  <div className="bg-amber-500/10 border border-amber-500/30 rounded-lg p-4 flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                    <p className="text-amber-300 text-sm">
                      <strong>نصيحة:</strong> يوتيوب هو الأفضل لأنه مجاني وبيشتغل على كل الأجهزة والسرعات. 
                      كمان ممكن تخلي الفيديو "غير مدرج" عشان محدش يوصله غير من خلال المنصة.
                    </p>
                  </div>
                </div>

                <div className="bg-slate-800/50 rounded-xl p-6">
                  <h3 className="text-lg font-bold text-cyan-400 mb-4">تعديل رابط فيديو لدرس موجود</h3>
                  <p className="text-gray-400">
                    روح لتاب "الدروس" وهتلاقي زرار تعديل (🖊️) جنب كل درس. اضغط عليه والصق الرابط الجديد.
                  </p>
                </div>
              </div>
            </div>

            {/* How to Add Exams */}
            <div className="bg-gradient-to-br from-amber-900/40 to-amber-800/20 border border-amber-500/30 rounded-2xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-amber-600 w-12 h-12 rounded-xl flex items-center justify-center">
                  <FileText className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-black text-white">📝 كيفية إضافة الامتحانات</h2>
                  <p className="text-amber-300 text-sm">خطوات إنشاء امتحان جديد</p>
                </div>
              </div>

              <div className="space-y-4">
                {[
                  { step: 1, title: 'اضغط على تاب "الامتحانات"', desc: 'هتلاقيه في شريط التنقل أعلاه' },
                  { step: 2, title: 'اضغط "إضافة امتحان"', desc: 'هيظهرلك نموذج لإنشاء امتحان جديد' },
                  { step: 3, title: 'اكتب عنوان الامتحان', desc: 'مثلاً: "امتحان الوحدة الأولى" أو "مراجعة نهائية"' },
                  { step: 4, title: 'اختار الصف الدراسي', desc: 'الأول أو الثاني أو الثالث الإعدادي' },
                  { step: 5, title: 'أضف الأسئلة', desc: 'اكتب السؤال + 4 اختيارات + حدد الإجابة الصحيحة بالضغط على الدائرة الخضراء جنبها' },
                  { step: 6, title: 'أضف أسئلة أكتر', desc: 'اضغط "إضافة سؤال" لإضافة سؤال جديد. ممكن تضيف أسئلة بلا حدود!' },
                  { step: 7, title: 'احفظ الامتحان', desc: 'اضغط "حفظ الامتحان" وهيظهر للطلاب تلقائياً' },
                ].map(s => (
                  <div key={s.step} className="flex gap-4 bg-slate-800/50 rounded-xl p-4">
                    <div className="bg-amber-600 w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-white font-bold text-sm">
                      {s.step}
                    </div>
                    <div>
                      <h4 className="text-white font-bold">{s.title}</h4>
                      <p className="text-gray-400 text-sm mt-1">{s.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Admin Login Info */}
            <div className="bg-gradient-to-br from-purple-900/40 to-purple-800/20 border border-purple-500/30 rounded-2xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-purple-600 w-12 h-12 rounded-xl flex items-center justify-center">
                  <Eye className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-black text-white">🔐 بيانات تسجيل دخول المالك</h2>
                  <p className="text-purple-300 text-sm">احتفظ بهذه البيانات في مكان آمن</p>
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-slate-800/50 rounded-xl p-4">
                  <p className="text-gray-400 text-sm mb-1">اسم المستخدم</p>
                  <div className="flex items-center gap-2">
                    <code className="text-green-400 text-lg font-bold" dir="ltr">admin</code>
                    <button onClick={() => copyToClipboard('admin')} className="text-gray-400 hover:text-white">
                      {copiedText === 'admin' ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
                <div className="bg-slate-800/50 rounded-xl p-4">
                  <p className="text-gray-400 text-sm mb-1">كلمة المرور</p>
                  <div className="flex items-center gap-2">
                    <code className="text-green-400 text-lg font-bold" dir="ltr">admin123</code>
                    <button onClick={() => copyToClipboard('admin123')} className="text-gray-400 hover:text-white">
                      {copiedText === 'admin123' ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Summary */}
            <div className="bg-gradient-to-br from-green-900/40 to-green-800/20 border border-green-500/30 rounded-2xl p-8">
              <h2 className="text-2xl font-black text-white mb-6">📋 ملخص سريع</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {[
                  { icon: Upload, title: 'رفع فيديو', desc: 'ارفع على يوتيوب → انسخ الرابط → الصقه في "إضافة درس"', color: 'text-blue-400' },
                  { icon: Edit3, title: 'تعديل فيديو', desc: 'تاب الدروس → زرار التعديل → الصق الرابط الجديد', color: 'text-cyan-400' },
                  { icon: FileText, title: 'إضافة امتحان', desc: 'تاب الامتحانات → إضافة امتحان → أضف الأسئلة والاختيارات', color: 'text-amber-400' },
                  { icon: Users, title: 'إدارة الطلاب', desc: 'تاب الطلاب → تفعيل/إلغاء/حذف الحسابات', color: 'text-green-400' },
                ].map((item, i) => (
                  <div key={i} className="bg-slate-800/50 rounded-xl p-4 flex items-start gap-3">
                    <item.icon className={`w-6 h-6 ${item.color} shrink-0 mt-1`} />
                    <div>
                      <h4 className="text-white font-bold">{item.title}</h4>
                      <p className="text-gray-400 text-sm mt-1">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ==================== OVERVIEW TAB ==================== */}
        {activeTab === 'overview' && (
          <div className="animate-fadeIn space-y-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: 'إجمالي الطلاب', value: students.length, icon: Users, color: 'from-blue-500 to-blue-600' },
                { label: 'طلاب مفعّلين', value: paidStudents, icon: CheckCircle, color: 'from-green-500 to-green-600' },
                { label: 'في انتظار الدفع', value: unpaidStudents, icon: CreditCard, color: 'from-amber-500 to-amber-600' },
                { label: 'إجمالي الدروس', value: lessons.length, icon: BookOpen, color: 'from-purple-500 to-purple-600' },
              ].map((s, i) => (
                <div key={i} className="bg-slate-800/50 border border-slate-700/50 rounded-2xl p-6 card-hover">
                  <div className={`bg-gradient-to-br ${s.color} w-12 h-12 rounded-xl flex items-center justify-center mb-4`}>
                    <s.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-3xl font-black text-white">{s.value}</h3>
                  <p className="text-gray-400 text-sm mt-1">{s.label}</p>
                </div>
              ))}
            </div>

            {/* Grade Stats */}
            <div className="grid md:grid-cols-3 gap-4">
              {['first', 'second', 'third'].map(g => {
                const count = students.filter(s => s.grade === g).length;
                const paid = students.filter(s => s.grade === g && s.paid).length;
                const lessonCount = lessons.filter(l => l.grade === g).length;
                const examCount = exams.filter(e => e.grade === g).length;
                return (
                  <div key={g} className="bg-slate-800/50 border border-slate-700/50 rounded-2xl p-6">
                    <h3 className="text-lg font-bold text-white mb-4">الصف {gradeFullName(g)}</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between"><span className="text-gray-400">الطلاب:</span><span className="text-white font-bold">{count}</span></div>
                      <div className="flex justify-between"><span className="text-gray-400">مفعّلين:</span><span className="text-green-400 font-bold">{paid}</span></div>
                      <div className="flex justify-between"><span className="text-gray-400">الدروس:</span><span className="text-cyan-400 font-bold">{lessonCount}</span></div>
                      <div className="flex justify-between"><span className="text-gray-400">الامتحانات:</span><span className="text-amber-400 font-bold">{examCount}</span></div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Recent Students */}
            <div className="bg-slate-800/50 border border-slate-700/50 rounded-2xl p-6">
              <h3 className="text-lg font-bold text-white mb-4">آخر الطلاب المسجلين</h3>
              {students.length === 0 ? (
                <p className="text-gray-500 text-center py-8">لا يوجد طلاب بعد</p>
              ) : (
                <div className="space-y-3">
                  {students.slice(-5).reverse().map(s => (
                    <div key={s.id} className="flex items-center justify-between bg-slate-700/30 rounded-xl p-4">
                      <div className="flex items-center gap-3">
                        <div className="bg-blue-500/20 w-10 h-10 rounded-lg flex items-center justify-center">
                          <GraduationCap className="w-5 h-5 text-blue-400" />
                        </div>
                        <div>
                          <p className="text-white font-medium">{s.name}</p>
                          <p className="text-gray-500 text-xs">الصف {gradeFullName(s.grade)}</p>
                        </div>
                      </div>
                      <span className={`text-xs px-3 py-1 rounded-lg font-medium ${s.paid ? 'bg-green-500/20 text-green-400' : 'bg-amber-500/20 text-amber-400'}`}>
                        {s.paid ? 'مفعّل' : 'غير مفعّل'}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ==================== STUDENTS TAB ==================== */}
        {activeTab === 'students' && (
          <div className="animate-fadeIn">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <h2 className="text-xl font-bold text-white">إدارة الطلاب</h2>
              <select
                value={filterGrade}
                onChange={e => setFilterGrade(e.target.value)}
                className="bg-slate-800 border border-slate-700 text-white rounded-xl px-4 py-2 focus:outline-none focus:border-blue-500"
              >
                <option value="all">جميع الصفوف</option>
                <option value="first">الأول الإعدادي</option>
                <option value="second">الثاني الإعدادي</option>
                <option value="third">الثالث الإعدادي</option>
              </select>
            </div>

            {filteredStudents.length === 0 ? (
              <div className="text-center py-20 bg-slate-800/30 rounded-2xl">
                <Users className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                <p className="text-gray-400 text-lg">لا يوجد طلاب</p>
              </div>
            ) : (
              <div className="space-y-3">
                {filteredStudents.map(s => (
                  <div key={s.id} className="bg-slate-800/50 border border-slate-700/50 rounded-2xl overflow-hidden">
                    <div
                      className="p-5 flex items-center justify-between cursor-pointer hover:bg-slate-700/30 transition-all"
                      onClick={() => setExpandedStudent(expandedStudent === s.id ? null : s.id)}
                    >
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${s.paid ? 'bg-green-500/20' : 'bg-amber-500/20'}`}>
                          <GraduationCap className={`w-6 h-6 ${s.paid ? 'text-green-400' : 'text-amber-400'}`} />
                        </div>
                        <div>
                          <h3 className="text-white font-bold">{s.name}</h3>
                          <p className="text-gray-400 text-sm">الصف {gradeFullName(s.grade)}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className={`text-xs px-3 py-1 rounded-lg font-medium ${s.paid ? 'bg-green-500/20 text-green-400' : 'bg-amber-500/20 text-amber-400'}`}>
                          {s.paid ? 'مفعّل' : 'غير مفعّل'}
                        </span>
                        {expandedStudent === s.id ? <ChevronUp className="w-5 h-5 text-gray-400" /> : <ChevronDown className="w-5 h-5 text-gray-400" />}
                      </div>
                    </div>

                    {expandedStudent === s.id && (
                      <div className="px-5 pb-5 border-t border-slate-700/50 pt-4 animate-fadeIn">
                        <div className="grid md:grid-cols-2 gap-4 mb-4">
                          <div className="flex items-center gap-2 text-gray-300">
                            <Mail className="w-4 h-4 text-cyan-400" /> {s.email}
                          </div>
                          <div className="flex items-center gap-2 text-gray-300">
                            <Phone className="w-4 h-4 text-cyan-400" /> {s.phone}
                          </div>
                          <div className="flex items-center gap-2 text-gray-300">
                            <Phone className="w-4 h-4 text-green-400" /> ولي الأمر: {s.parentPhone}
                          </div>
                          <div className="flex items-center gap-2 text-gray-300">
                            <MapPin className="w-4 h-4 text-cyan-400" /> {s.address}
                          </div>
                          {s.vodafoneNumber && (
                            <div className="flex items-center gap-2 text-gray-300">
                              <CreditCard className="w-4 h-4 text-red-400" /> فودافون: {s.vodafoneNumber}
                            </div>
                          )}
                          {s.transactionId && (
                            <div className="flex items-center gap-2 text-gray-300">
                              <Eye className="w-4 h-4 text-amber-400" /> رقم العملية: {s.transactionId}
                            </div>
                          )}
                        </div>

                        <div className="flex gap-2 flex-wrap">
                          {!s.paid && (
                            <button
                              onClick={() => approvePayment(s.id)}
                              className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-1 transition-all"
                            >
                              <CheckCircle className="w-4 h-4" /> تفعيل الحساب
                            </button>
                          )}
                          {s.paid && (
                            <button
                              onClick={() => rejectPayment(s.id)}
                              className="bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-1 transition-all"
                            >
                              <XCircle className="w-4 h-4" /> إلغاء التفعيل
                            </button>
                          )}
                          <button
                            onClick={() => { if (confirm('هل أنت متأكد من حذف هذا الطالب؟')) deleteStudent(s.id); }}
                            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-1 transition-all"
                          >
                            <Trash2 className="w-4 h-4" /> حذف
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ==================== LESSONS TAB ==================== */}
        {activeTab === 'lessons' && (
          <div className="animate-fadeIn">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <h2 className="text-xl font-bold text-white">إدارة الدروس والفيديوهات</h2>
              <button
                onClick={() => setShowAddLesson(!showAddLesson)}
                className="bg-gradient-to-l from-blue-600 to-cyan-500 text-white px-5 py-2 rounded-xl font-medium flex items-center gap-2 hover:shadow-lg transition-all"
              >
                <Plus className="w-5 h-5" /> إضافة درس جديد
              </button>
            </div>

            {/* Instructions Banner */}
            <div className="bg-blue-500/10 border border-blue-500/30 rounded-xl p-4 mb-6 flex items-start gap-3">
              <Link className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
              <div>
                <p className="text-blue-300 text-sm font-medium">لإضافة فيديو: ارفع الفيديو على يوتيوب ← انسخ الرابط ← الصقه هنا</p>
                <p className="text-blue-400/60 text-xs mt-1">الروابط المدعومة: youtube.com/watch?v=... أو youtu.be/... أو youtube.com/embed/...</p>
              </div>
            </div>

            {showAddLesson && (
              <form onSubmit={handleAddLesson} className="bg-slate-800/50 border border-blue-500/30 rounded-2xl p-6 mb-6 space-y-4 animate-fadeIn">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <Plus className="w-5 h-5 text-cyan-400" /> إضافة درس جديد
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <input
                    value={lessonForm.title}
                    onChange={e => setLessonForm(prev => ({ ...prev, title: e.target.value }))}
                    placeholder="عنوان الدرس (مثال: الوحدة الأولى - المادة وخواصها)"
                    className="bg-slate-700/50 border border-slate-600/50 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 placeholder-gray-500"
                    required
                  />
                  <select
                    value={lessonForm.grade}
                    onChange={e => setLessonForm(prev => ({ ...prev, grade: e.target.value }))}
                    className="bg-slate-700/50 border border-slate-600/50 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500"
                  >
                    <option value="first">الأول الإعدادي</option>
                    <option value="second">الثاني الإعدادي</option>
                    <option value="third">الثالث الإعدادي</option>
                  </select>
                </div>
                <input
                  value={lessonForm.description}
                  onChange={e => setLessonForm(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="وصف الدرس (مثال: شرح تفصيلي لخواص المادة وحالاتها الثلاث)"
                  className="w-full bg-slate-700/50 border border-slate-600/50 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 placeholder-gray-500"
                  required
                />
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-gray-400 text-sm mb-1 block flex items-center gap-1">
                      <Video className="w-4 h-4" /> رابط الفيديو (يوتيوب أو رابط مباشر)
                    </label>
                    <input
                      value={lessonForm.videoUrl}
                      onChange={e => setLessonForm(prev => ({ ...prev, videoUrl: e.target.value }))}
                      placeholder="https://www.youtube.com/watch?v=..."
                      className="w-full bg-slate-700/50 border border-slate-600/50 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 placeholder-gray-500"
                      dir="ltr"
                    />
                    {lessonForm.videoUrl && extractYouTubeId(lessonForm.videoUrl) && (
                      <div className="mt-2 flex items-center gap-2 text-green-400 text-sm">
                        <CheckCircle className="w-4 h-4" />
                        <span>تم التعرف على فيديو يوتيوب ✓</span>
                      </div>
                    )}
                    {lessonForm.videoUrl && !extractYouTubeId(lessonForm.videoUrl) && lessonForm.videoUrl !== '' && (
                      <div className="mt-2 flex items-center gap-2 text-amber-400 text-sm">
                        <AlertCircle className="w-4 h-4" />
                        <span>سيتم تشغيله كفيديو مباشر</span>
                      </div>
                    )}
                  </div>
                  <div>
                    <label className="text-gray-400 text-sm mb-1 block">ترتيب الدرس</label>
                    <input
                      type="number"
                      value={lessonForm.order}
                      onChange={e => setLessonForm(prev => ({ ...prev, order: Number(e.target.value) }))}
                      placeholder="1"
                      className="w-full bg-slate-700/50 border border-slate-600/50 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500"
                      min="1"
                    />
                  </div>
                </div>

                {/* Preview */}
                {lessonForm.videoUrl && getYouTubeThumbnail(lessonForm.videoUrl) && (
                  <div className="bg-slate-700/30 rounded-xl p-4">
                    <p className="text-gray-400 text-sm mb-2">معاينة الفيديو:</p>
                    <div className="flex items-center gap-4">
                      <img src={getYouTubeThumbnail(lessonForm.videoUrl)!} alt="preview" className="w-32 h-20 rounded-lg object-cover" />
                      <div>
                        <p className="text-white font-medium">{lessonForm.title || 'عنوان الدرس'}</p>
                        <p className="text-gray-500 text-sm">{lessonForm.description || 'وصف الدرس'}</p>
                        <a href={lessonForm.videoUrl} target="_blank" rel="noopener noreferrer" className="text-cyan-400 text-xs flex items-center gap-1 mt-1 hover:underline">
                          <ExternalLink className="w-3 h-3" /> فتح في يوتيوب
                        </a>
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex gap-2">
                  <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded-xl font-medium hover:bg-blue-700 transition-all flex items-center gap-2">
                    <CheckCircle className="w-4 h-4" /> حفظ الدرس
                  </button>
                  <button type="button" onClick={() => setShowAddLesson(false)} className="border border-slate-600 text-gray-400 px-6 py-2 rounded-xl hover:bg-slate-700/50 transition-all">إلغاء</button>
                </div>
              </form>
            )}

            {['first', 'second', 'third'].map(g => {
              const gl = lessons.filter(l => l.grade === g).sort((a, b) => a.order - b.order);
              if (gl.length === 0) return null;
              return (
                <div key={g} className="mb-8">
                  <h3 className="text-lg font-bold text-cyan-400 mb-4">الصف {gradeFullName(g)} ({gl.length} درس)</h3>
                  <div className="space-y-3">
                    {gl.map(l => {
                      const thumb = getYouTubeThumbnail(l.videoUrl);
                      const hasVideo = l.videoUrl && l.videoUrl !== '#';
                      return (
                        <div key={l.id} className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-4">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4 flex-1 min-w-0">
                              {thumb ? (
                                <img src={thumb} alt="" className="w-20 h-14 rounded-lg object-cover shrink-0" />
                              ) : (
                                <div className="w-20 h-14 rounded-lg bg-slate-700 flex items-center justify-center shrink-0">
                                  <Video className="w-8 h-8 text-gray-500" />
                                </div>
                              )}
                              <div className="min-w-0 flex-1">
                                <h4 className="text-white font-medium truncate">الدرس {l.order}: {l.title}</h4>
                                <p className="text-gray-500 text-sm truncate">{l.description}</p>
                                <div className="flex items-center gap-2 mt-1">
                                  {hasVideo ? (
                                    <span className="text-green-400 text-xs flex items-center gap-1">
                                      <CheckCircle className="w-3 h-3" /> فيديو مرفوع
                                    </span>
                                  ) : (
                                    <span className="text-amber-400 text-xs flex items-center gap-1">
                                      <AlertCircle className="w-3 h-3" /> لا يوجد فيديو
                                    </span>
                                  )}
                                  {hasVideo && (
                                    <a href={l.videoUrl} target="_blank" rel="noopener noreferrer" className="text-cyan-400 text-xs flex items-center gap-1 hover:underline">
                                      <ExternalLink className="w-3 h-3" /> فتح الرابط
                                    </a>
                                  )}
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center gap-2 shrink-0 mr-4">
                              <button
                                onClick={() => {
                                  setEditingLesson(editingLesson === l.id ? null : l.id);
                                  setEditVideoUrl(l.videoUrl || '');
                                }}
                                className="text-cyan-400 hover:text-cyan-300 p-2 hover:bg-cyan-400/10 rounded-lg transition-all"
                                title="تعديل رابط الفيديو"
                              >
                                <Edit3 className="w-5 h-5" />
                              </button>
                              <button
                                onClick={() => { if (confirm('هل أنت متأكد من حذف هذا الدرس؟')) deleteLesson(l.id); }}
                                className="text-red-400 hover:text-red-300 p-2 hover:bg-red-400/10 rounded-lg transition-all"
                                title="حذف الدرس"
                              >
                                <Trash2 className="w-5 h-5" />
                              </button>
                            </div>
                          </div>

                          {/* Edit Video URL */}
                          {editingLesson === l.id && (
                            <div className="mt-4 bg-slate-700/30 rounded-xl p-4 animate-fadeIn border border-cyan-500/30">
                              <label className="text-gray-400 text-sm mb-2 block">تعديل رابط الفيديو:</label>
                              <div className="flex gap-2">
                                <input
                                  value={editVideoUrl}
                                  onChange={e => setEditVideoUrl(e.target.value)}
                                  placeholder="https://www.youtube.com/watch?v=..."
                                  className="flex-1 bg-slate-600/50 border border-slate-500/50 text-white rounded-lg px-4 py-2 focus:outline-none focus:border-cyan-500 text-sm"
                                  dir="ltr"
                                />
                                <button
                                  onClick={() => handleUpdateVideoUrl(l.id)}
                                  className="bg-cyan-600 hover:bg-cyan-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all"
                                >
                                  حفظ
                                </button>
                                <button
                                  onClick={() => setEditingLesson(null)}
                                  className="border border-slate-600 text-gray-400 px-4 py-2 rounded-lg text-sm transition-all hover:bg-slate-600/50"
                                >
                                  إلغاء
                                </button>
                              </div>
                              {editVideoUrl && extractYouTubeId(editVideoUrl) && (
                                <p className="text-green-400 text-xs mt-2 flex items-center gap-1">
                                  <CheckCircle className="w-3 h-3" /> تم التعرف على فيديو يوتيوب
                                </p>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}

            {lessons.length === 0 && (
              <div className="text-center py-20 bg-slate-800/30 rounded-2xl">
                <BookOpen className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                <p className="text-gray-400 text-lg mb-2">لا توجد دروس بعد</p>
                <p className="text-gray-500 text-sm">اضغط "إضافة درس جديد" لبدء إضافة المحتوى</p>
              </div>
            )}
          </div>
        )}

        {/* ==================== EXAMS TAB ==================== */}
        {activeTab === 'exams' && (
          <div className="animate-fadeIn">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <h2 className="text-xl font-bold text-white">إدارة الامتحانات</h2>
              <button
                onClick={() => setShowAddExam(!showAddExam)}
                className="bg-gradient-to-l from-amber-500 to-amber-600 text-white px-5 py-2 rounded-xl font-medium flex items-center gap-2 hover:shadow-lg transition-all"
              >
                <Plus className="w-5 h-5" /> إضافة امتحان جديد
              </button>
            </div>

            {/* Instructions Banner */}
            <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-4 mb-6 flex items-start gap-3">
              <FileText className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <p className="text-amber-300 text-sm font-medium">لإضافة امتحان: اضغط "إضافة امتحان" ← اكتب الأسئلة والاختيارات ← حدد الإجابة الصحيحة ← احفظ</p>
                <p className="text-amber-400/60 text-xs mt-1">الطلاب هيشوفوا الامتحان فوراً بعد الحفظ ويقدروا يحلوه ويشوفوا النتيجة</p>
              </div>
            </div>

            {showAddExam && (
              <form onSubmit={handleAddExam} className="bg-slate-800/50 border border-amber-500/30 rounded-2xl p-6 mb-6 space-y-4 animate-fadeIn">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <Plus className="w-5 h-5 text-amber-400" /> إضافة امتحان جديد
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <input
                    value={examForm.title}
                    onChange={e => setExamForm(prev => ({ ...prev, title: e.target.value }))}
                    placeholder="عنوان الامتحان (مثال: امتحان الوحدة الأولى)"
                    className="bg-slate-700/50 border border-slate-600/50 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-amber-500 placeholder-gray-500"
                    required
                  />
                  <select
                    value={examForm.grade}
                    onChange={e => setExamForm(prev => ({ ...prev, grade: e.target.value }))}
                    className="bg-slate-700/50 border border-slate-600/50 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-amber-500"
                  >
                    <option value="first">الأول الإعدادي</option>
                    <option value="second">الثاني الإعدادي</option>
                    <option value="third">الثالث الإعدادي</option>
                  </select>
                </div>

                <div className="bg-slate-700/20 rounded-xl p-4">
                  <h4 className="text-sm font-bold text-gray-400 mb-3">
                    الأسئلة ({examQuestions.length} سؤال) — اضغط على الدائرة 🟢 بجانب الإجابة الصحيحة
                  </h4>

                  {examQuestions.map((q, qi) => (
                    <div key={qi} className="bg-slate-700/30 rounded-xl p-4 space-y-3 mb-3">
                      <div className="flex items-center justify-between">
                        <span className="text-cyan-400 font-bold">السؤال {qi + 1}</span>
                        {examQuestions.length > 1 && (
                          <button type="button" onClick={() => removeQuestion(qi)} className="text-red-400 hover:text-red-300 text-sm flex items-center gap-1">
                            <Trash2 className="w-3 h-3" /> حذف السؤال
                          </button>
                        )}
                      </div>
                      <input
                        value={q.text}
                        onChange={e => updateQuestion(qi, 'text', e.target.value)}
                        placeholder="اكتب نص السؤال هنا..."
                        className="w-full bg-slate-600/50 border border-slate-500/50 text-white rounded-lg px-4 py-2 focus:outline-none focus:border-amber-500 text-sm placeholder-gray-500"
                        required
                      />
                      <p className="text-gray-500 text-xs">اكتب 4 اختيارات واضغط على الدائرة بجانب الإجابة الصحيحة:</p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {q.options.map((opt, oi) => (
                          <div key={oi} className={`flex items-center gap-2 p-2 rounded-lg ${q.correctAnswer === oi ? 'bg-green-500/10 border border-green-500/30' : 'bg-slate-600/20'}`}>
                            <input
                              type="radio"
                              name={`correct-${qi}`}
                              checked={q.correctAnswer === oi}
                              onChange={() => updateQuestion(qi, 'correctAnswer', oi)}
                              className="accent-green-500 w-4 h-4"
                            />
                            <input
                              value={opt}
                              onChange={e => updateOption(qi, oi, e.target.value)}
                              placeholder={`الاختيار ${oi + 1}`}
                              className="flex-1 bg-transparent border-none text-white focus:outline-none text-sm placeholder-gray-500"
                              required
                            />
                            {q.correctAnswer === oi && (
                              <span className="text-green-400 text-xs">✓ صحيح</span>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}

                  <button type="button" onClick={addQuestion} className="text-cyan-400 hover:text-cyan-300 text-sm font-medium flex items-center gap-1 mt-2">
                    <Plus className="w-4 h-4" /> إضافة سؤال جديد
                  </button>
                </div>

                <div className="flex gap-2">
                  <button type="submit" className="bg-amber-600 text-white px-6 py-2 rounded-xl font-medium hover:bg-amber-700 transition-all flex items-center gap-2">
                    <CheckCircle className="w-4 h-4" /> حفظ الامتحان
                  </button>
                  <button type="button" onClick={() => setShowAddExam(false)} className="border border-slate-600 text-gray-400 px-6 py-2 rounded-xl hover:bg-slate-700/50 transition-all">إلغاء</button>
                </div>
              </form>
            )}

            {['first', 'second', 'third'].map(g => {
              const ge = exams.filter(e => e.grade === g);
              if (ge.length === 0) return null;
              return (
                <div key={g} className="mb-8">
                  <h3 className="text-lg font-bold text-cyan-400 mb-4">الصف {gradeFullName(g)} ({ge.length} امتحان)</h3>
                  <div className="space-y-3">
                    {ge.map(ex => (
                      <div key={ex.id} className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-4 flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="bg-amber-500/20 w-10 h-10 rounded-lg flex items-center justify-center">
                            <FileText className="w-5 h-5 text-amber-400" />
                          </div>
                          <div>
                            <h4 className="text-white font-medium">{ex.title}</h4>
                            <p className="text-gray-500 text-sm">{ex.questions.length} سؤال</p>
                          </div>
                        </div>
                        <button
                          onClick={() => { if (confirm('هل أنت متأكد من حذف هذا الامتحان؟')) deleteExam(ex.id); }}
                          className="text-red-400 hover:text-red-300 p-2 hover:bg-red-400/10 rounded-lg transition-all"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}

            {exams.length === 0 && (
              <div className="text-center py-20 bg-slate-800/30 rounded-2xl">
                <FileText className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                <p className="text-gray-400 text-lg mb-2">لا توجد امتحانات بعد</p>
                <p className="text-gray-500 text-sm">اضغط "إضافة امتحان جديد" لبدء إنشاء الامتحانات</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
