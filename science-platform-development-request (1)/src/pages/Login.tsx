import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';
import { User, Lock, Shield, GraduationCap, Eye, EyeOff } from 'lucide-react';

export default function Login() {
  const [tab, setTab] = useState<'student' | 'admin'>('student');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const { loginStudent, loginAdmin } = useApp();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (tab === 'student') {
      if (loginStudent(email, password)) {
        navigate('/payment');
      } else {
        setError('البريد الإلكتروني أو كلمة المرور غير صحيحة');
      }
    } else {
      if (loginAdmin(email, password)) {
        navigate('/admin');
      } else {
        setError('بيانات الدخول غير صحيحة');
      }
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center py-12 px-4">
      <div className="max-w-md w-full">
        <div className="text-center mb-8 animate-fadeIn">
          <h1 className="text-3xl font-black text-white mb-2">تسجيل الدخول</h1>
          <p className="text-gray-400">أدخل بياناتك للدخول إلى المنصة</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-8 bg-slate-800/50 p-1 rounded-xl animate-fadeIn">
          <button
            onClick={() => { setTab('student'); setError(''); }}
            className={`flex-1 py-3 rounded-lg font-medium transition-all flex items-center justify-center gap-2 ${
              tab === 'student' ? 'bg-blue-600 text-white shadow-lg' : 'text-gray-400 hover:text-white'
            }`}
          >
            <GraduationCap className="w-5 h-5" /> تسجيل طالب
          </button>
          <button
            onClick={() => { setTab('admin'); setError(''); }}
            className={`flex-1 py-3 rounded-lg font-medium transition-all flex items-center justify-center gap-2 ${
              tab === 'admin' ? 'bg-blue-600 text-white shadow-lg' : 'text-gray-400 hover:text-white'
            }`}
          >
            <Shield className="w-5 h-5" /> دخول المالك
          </button>
        </div>

        <form onSubmit={handleSubmit} className="bg-slate-800/50 border border-slate-700/50 rounded-2xl p-8 space-y-5 animate-fadeIn">
          {error && (
            <div className="bg-red-500/10 border border-red-500/30 text-red-400 px-4 py-3 rounded-xl text-sm">
              {error}
            </div>
          )}

          <div>
            <label className="block text-gray-300 text-sm font-medium mb-2">
              {tab === 'student' ? 'البريد الإلكتروني' : 'اسم المستخدم'}
            </label>
            <div className="relative">
              <User className="w-5 h-5 text-gray-500 absolute right-3 top-1/2 -translate-y-1/2" />
              <input
                type={tab === 'student' ? 'email' : 'text'}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={tab === 'student' ? 'أدخل بريدك الإلكتروني' : 'أدخل اسم المستخدم'}
                className="w-full bg-slate-700/50 border border-slate-600/50 text-white placeholder-gray-500 rounded-xl pr-11 pl-4 py-3 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-gray-300 text-sm font-medium mb-2">كلمة المرور</label>
            <div className="relative">
              <Lock className="w-5 h-5 text-gray-500 absolute right-3 top-1/2 -translate-y-1/2" />
              <input
                type={showPass ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="أدخل كلمة المرور"
                className="w-full bg-slate-700/50 border border-slate-600/50 text-white placeholder-gray-500 rounded-xl pr-11 pl-11 py-3 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                required
              />
              <button type="button" onClick={() => setShowPass(!showPass)} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300">
                {showPass ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          <button type="submit" className="w-full bg-gradient-to-l from-blue-600 to-cyan-500 text-white py-3 rounded-xl font-bold hover:shadow-lg hover:shadow-blue-500/30 transition-all">
            {tab === 'student' ? 'دخول الطالب' : 'دخول لوحة التحكم'}
          </button>

          {tab === 'student' && (
            <p className="text-center text-gray-400 text-sm">
              ليس لديك حساب؟{' '}
              <Link to="/register" className="text-cyan-400 hover:text-cyan-300 font-medium">سجل الآن</Link>
            </p>
          )}

          {tab === 'admin' && (
            <div className="bg-slate-700/30 rounded-xl p-4">
              <p className="text-gray-500 text-xs text-center">
                بيانات الدخول التجريبية: admin / admin123
              </p>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
