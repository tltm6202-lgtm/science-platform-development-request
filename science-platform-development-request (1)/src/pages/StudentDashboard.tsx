import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useApp, getYouTubeEmbedUrl, getYouTubeThumbnail } from '../contexts/AppContext';
import type { Lesson } from '../contexts/AppContext';
import { BookOpen, FileText, PlayCircle, CheckCircle, XCircle, Trophy, Clock, ArrowRight, X, Video } from 'lucide-react';

export default function StudentDashboard() {
  const { currentUser, lessons, exams } = useApp();
  const [activeTab, setActiveTab] = useState<'lessons' | 'exams'>('lessons');
  const [selectedExam, setSelectedExam] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [examResult, setExamResult] = useState<{ score: number; total: number } | null>(null);
  const [watchingLesson, setWatchingLesson] = useState<Lesson | null>(null);

  if (!currentUser) return <Navigate to="/login" />;
  if (!currentUser.paid) return <Navigate to="/payment" />;

  const gradeName = currentUser.grade === 'first' ? 'الأول الإعدادي' : currentUser.grade === 'second' ? 'الثاني الإعدادي' : 'الثالث الإعدادي';
  const myLessons = lessons.filter(l => l.grade === currentUser.grade).sort((a, b) => a.order - b.order);
  const myExams = exams.filter(e => e.grade === currentUser.grade);
  const currentExam = myExams.find(e => e.id === selectedExam);

  const submitExam = () => {
    if (!currentExam) return;
    let score = 0;
    currentExam.questions.forEach(q => {
      if (answers[q.id] === q.correctAnswer) score++;
    });
    setExamResult({ score, total: currentExam.questions.length });
  };

  const resetExam = () => {
    setSelectedExam(null);
    setAnswers({});
    setExamResult(null);
  };

  // Video Player Modal
  if (watchingLesson) {
    const embedUrl = getYouTubeEmbedUrl(watchingLesson.videoUrl);
    return (
      <div className="min-h-screen bg-slate-950">
        {/* Video Player Header */}
        <div className="bg-slate-900 border-b border-slate-800 py-4 px-4">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <button
              onClick={() => setWatchingLesson(null)}
              className="flex items-center gap-2 text-gray-400 hover:text-white transition-all bg-slate-800 px-4 py-2 rounded-xl"
            >
              <ArrowRight className="w-5 h-5" />
              <span className="font-medium">العودة للدروس</span>
            </button>
            <div className="text-center flex-1 mx-4">
              <h2 className="text-white font-bold text-lg truncate">{watchingLesson.title}</h2>
              <p className="text-gray-500 text-sm">الصف {gradeName}</p>
            </div>
            <button
              onClick={() => setWatchingLesson(null)}
              className="text-gray-400 hover:text-white p-2 hover:bg-slate-800 rounded-lg transition-all"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Video Player */}
        <div className="max-w-6xl mx-auto px-4 py-6">
          {embedUrl ? (
            <div className="relative w-full rounded-2xl overflow-hidden shadow-2xl shadow-blue-500/10 border border-slate-800" style={{ paddingBottom: '56.25%' }}>
              <iframe
                src={embedUrl}
                className="absolute top-0 left-0 w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                title={watchingLesson.title}
              />
            </div>
          ) : watchingLesson.videoUrl && watchingLesson.videoUrl !== '#' ? (
            <div className="relative w-full rounded-2xl overflow-hidden shadow-2xl border border-slate-800" style={{ paddingBottom: '56.25%' }}>
              <video
                src={watchingLesson.videoUrl}
                className="absolute top-0 left-0 w-full h-full"
                controls
                controlsList="nodownload"
              >
                المتصفح لا يدعم تشغيل الفيديو
              </video>
            </div>
          ) : (
            <div className="bg-slate-800/50 border border-slate-700/50 rounded-2xl p-20 text-center">
              <Video className="w-20 h-20 text-gray-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-400 mb-2">لم يتم إضافة فيديو لهذا الدرس بعد</h3>
              <p className="text-gray-500">سيتم رفع الفيديو قريباً إن شاء الله</p>
            </div>
          )}

          {/* Lesson Info */}
          <div className="mt-6 bg-slate-800/50 border border-slate-700/50 rounded-2xl p-6">
            <div className="flex items-start gap-4">
              <div className="bg-gradient-to-br from-blue-500 to-cyan-500 w-14 h-14 rounded-xl flex items-center justify-center shrink-0 shadow-lg">
                <PlayCircle className="w-7 h-7 text-white" />
              </div>
              <div className="flex-1">
                <span className="text-cyan-400 text-sm font-medium">الدرس {watchingLesson.order}</span>
                <h3 className="text-xl font-bold text-white mt-1">{watchingLesson.title}</h3>
                <p className="text-gray-400 mt-2 leading-relaxed">{watchingLesson.description}</p>
              </div>
            </div>
          </div>

          {/* Other Lessons */}
          <div className="mt-8">
            <h3 className="text-lg font-bold text-white mb-4">باقي الدروس</h3>
            <div className="grid gap-3">
              {myLessons.filter(l => l.id !== watchingLesson.id).map(lesson => {
                const thumb = getYouTubeThumbnail(lesson.videoUrl);
                return (
                  <button
                    key={lesson.id}
                    onClick={() => setWatchingLesson(lesson)}
                    className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-4 flex items-center gap-4 hover:bg-slate-700/50 transition-all text-right w-full"
                  >
                    {thumb ? (
                      <img src={thumb} alt="" className="w-24 h-16 rounded-lg object-cover shrink-0" />
                    ) : (
                      <div className="w-24 h-16 rounded-lg bg-slate-700 flex items-center justify-center shrink-0">
                        <PlayCircle className="w-8 h-8 text-gray-500" />
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <h4 className="text-white font-medium truncate">{lesson.title}</h4>
                      <p className="text-gray-500 text-sm truncate">{lesson.description}</p>
                    </div>
                    <PlayCircle className="w-6 h-6 text-cyan-400 shrink-0" />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Header */}
      <section className="gradient-bg py-10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-black text-white mb-1">مرحباً {currentUser.name} 👋</h1>
              <p className="text-gray-300">الصف {gradeName} - مادة العلوم</p>
            </div>
            <div className="bg-green-500/20 border border-green-500/30 px-6 py-2 rounded-xl flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-400" />
              <span className="text-green-400 font-medium">حساب مفعّل</span>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex gap-2 mb-8 bg-slate-800/50 p-1 rounded-xl inline-flex">
          <button
            onClick={() => { setActiveTab('lessons'); resetExam(); }}
            className={`px-6 py-3 rounded-lg font-medium transition-all flex items-center gap-2 ${
              activeTab === 'lessons' ? 'bg-blue-600 text-white shadow-lg' : 'text-gray-400 hover:text-white'
            }`}
          >
            <BookOpen className="w-5 h-5" /> الدروس ({myLessons.length})
          </button>
          <button
            onClick={() => { setActiveTab('exams'); resetExam(); }}
            className={`px-6 py-3 rounded-lg font-medium transition-all flex items-center gap-2 ${
              activeTab === 'exams' ? 'bg-blue-600 text-white shadow-lg' : 'text-gray-400 hover:text-white'
            }`}
          >
            <FileText className="w-5 h-5" /> الامتحانات ({myExams.length})
          </button>
        </div>

        {/* Lessons Tab */}
        {activeTab === 'lessons' && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fadeIn">
            {myLessons.length === 0 ? (
              <div className="col-span-full text-center py-20">
                <Clock className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-400">لا توجد دروس حالياً</h3>
                <p className="text-gray-500">سيتم إضافة الدروس قريباً</p>
              </div>
            ) : (
              myLessons.map((lesson, i) => {
                const thumbnail = getYouTubeThumbnail(lesson.videoUrl);
                return (
                  <div
                    key={lesson.id}
                    className="bg-slate-800/50 border border-slate-700/50 rounded-2xl overflow-hidden card-hover animate-fadeIn group cursor-pointer"
                    style={{ animationDelay: `${i * 0.1}s` }}
                    onClick={() => setWatchingLesson(lesson)}
                  >
                    {/* Video Thumbnail */}
                    <div className="relative h-44 bg-slate-700 overflow-hidden">
                      {thumbnail ? (
                        <img src={thumbnail} alt={lesson.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-700 to-slate-800">
                          <Video className="w-16 h-16 text-gray-500" />
                        </div>
                      )}
                      {/* Play Overlay */}
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="bg-blue-600 w-16 h-16 rounded-full flex items-center justify-center shadow-2xl transform group-hover:scale-110 transition-transform">
                          <PlayCircle className="w-10 h-10 text-white" />
                        </div>
                      </div>
                      {/* Lesson Number Badge */}
                      <div className="absolute top-3 right-3 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-lg shadow-lg">
                        الدرس {lesson.order}
                      </div>
                    </div>

                    {/* Lesson Info */}
                    <div className="p-5">
                      <h3 className="text-lg font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">{lesson.title}</h3>
                      <p className="text-gray-400 text-sm line-clamp-2">{lesson.description}</p>
                      <div className="mt-4 flex items-center gap-2 text-cyan-400 font-medium text-sm">
                        <PlayCircle className="w-4 h-4" />
                        <span>اضغط لمشاهدة الدرس</span>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}

        {/* Exams Tab */}
        {activeTab === 'exams' && !selectedExam && (
          <div className="grid md:grid-cols-2 gap-6 animate-fadeIn">
            {myExams.length === 0 ? (
              <div className="col-span-2 text-center py-20">
                <Clock className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-400">لا توجد امتحانات حالياً</h3>
                <p className="text-gray-500">سيتم إضافة الامتحانات قريباً</p>
              </div>
            ) : (
              myExams.map((exam, i) => (
                <div key={exam.id} className="bg-slate-800/50 border border-slate-700/50 rounded-2xl p-6 card-hover animate-fadeIn" style={{ animationDelay: `${i * 0.1}s` }}>
                  <div className="flex items-center gap-4">
                    <div className="bg-gradient-to-br from-amber-500 to-amber-600 w-14 h-14 rounded-xl flex items-center justify-center shrink-0 shadow-lg">
                      <FileText className="w-7 h-7 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-white">{exam.title}</h3>
                      <p className="text-gray-400 mt-1">{exam.questions.length} سؤال</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedExam(exam.id)}
                    className="mt-4 w-full bg-gradient-to-l from-amber-500 to-amber-600 text-white py-3 rounded-xl font-bold hover:shadow-lg transition-all"
                  >
                    ابدأ الامتحان
                  </button>
                </div>
              ))
            )}
          </div>
        )}

        {/* Active Exam */}
        {selectedExam && currentExam && !examResult && (
          <div className="max-w-3xl mx-auto animate-fadeIn">
            <div className="bg-slate-800/50 border border-slate-700/50 rounded-2xl p-8">
              <h2 className="text-2xl font-bold text-white mb-8">{currentExam.title}</h2>
              <div className="space-y-8">
                {currentExam.questions.map((q, qi) => (
                  <div key={q.id} className="bg-slate-700/30 rounded-xl p-6">
                    <h3 className="text-lg font-bold text-white mb-4">
                      <span className="text-cyan-400">س{qi + 1}:</span> {q.text}
                    </h3>
                    <div className="space-y-3">
                      {q.options.map((opt, oi) => (
                        <label
                          key={oi}
                          className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all ${
                            answers[q.id] === oi
                              ? 'bg-blue-600/20 border border-blue-500/50'
                              : 'bg-slate-600/20 border border-slate-600/30 hover:border-slate-500/50'
                          }`}
                        >
                          <input
                            type="radio"
                            name={q.id}
                            checked={answers[q.id] === oi}
                            onChange={() => setAnswers(prev => ({ ...prev, [q.id]: oi }))}
                            className="accent-blue-500"
                          />
                          <span className="text-gray-300">{opt}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex gap-4 mt-8">
                <button
                  onClick={submitExam}
                  disabled={Object.keys(answers).length !== currentExam.questions.length}
                  className="flex-1 bg-gradient-to-l from-green-600 to-emerald-500 text-white py-3 rounded-xl font-bold hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  تسليم الامتحان
                </button>
                <button onClick={resetExam} className="px-6 py-3 border border-slate-600 text-gray-400 rounded-xl hover:bg-slate-700/50 transition-all">
                  إلغاء
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Exam Result */}
        {examResult && (
          <div className="max-w-md mx-auto text-center animate-fadeIn">
            <div className="bg-slate-800/50 border border-slate-700/50 rounded-2xl p-10">
              <div className={`w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 ${
                examResult.score >= examResult.total / 2 ? 'bg-green-500' : 'bg-red-500'
              } shadow-2xl`}>
                {examResult.score >= examResult.total / 2 ? (
                  <Trophy className="w-12 h-12 text-white" />
                ) : (
                  <XCircle className="w-12 h-12 text-white" />
                )}
              </div>
              <h2 className="text-3xl font-black text-white mb-2">
                {examResult.score >= examResult.total / 2 ? 'ممتاز! 🎉' : 'حاول مرة أخرى 💪'}
              </h2>
              <p className="text-gray-400 text-lg mb-4">نتيجتك</p>
              <div className="text-5xl font-black text-cyan-400 mb-6">
                {examResult.score} / {examResult.total}
              </div>
              <div className="text-lg text-gray-300 mb-8">
                النسبة: {Math.round((examResult.score / examResult.total) * 100)}%
              </div>
              <button onClick={resetExam} className="bg-gradient-to-l from-blue-600 to-cyan-500 text-white px-8 py-3 rounded-xl font-bold hover:shadow-lg transition-all">
                العودة للامتحانات
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
