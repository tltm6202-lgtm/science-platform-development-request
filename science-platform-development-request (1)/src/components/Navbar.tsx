import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';
import { Menu, X, FlaskConical, LogOut, User, LayoutDashboard } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { currentUser, isAdmin, logout } = useApp();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  const linkClass = (path: string) =>
    `px-4 py-2 rounded-lg transition-all duration-300 ${
      isActive(path)
        ? 'bg-blue-600 text-white shadow-lg'
        : 'text-gray-300 hover:text-white hover:bg-white/10'
    }`;

  return (
    <nav className="bg-slate-900/95 backdrop-blur-md border-b border-slate-700/50 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="bg-gradient-to-br from-blue-500 to-cyan-400 p-2 rounded-xl shadow-lg group-hover:shadow-blue-500/30 transition-all">
              <FlaskConical className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-white font-bold text-lg leading-tight">أ/ محمد محمود</h1>
              <p className="text-cyan-400 text-xs">منصة العلوم التعليمية</p>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            <Link to="/" className={linkClass('/')}>الرئيسية</Link>
            <Link to="/about" className={linkClass('/about')}>عن الأستاذ</Link>
            <Link to="/subscribe" className={linkClass('/subscribe')}>كيفية الاشتراك</Link>

            {!currentUser && !isAdmin && (
              <>
                <Link to="/login" className={linkClass('/login')}>تسجيل الدخول</Link>
                <Link to="/register" className="bg-gradient-to-l from-blue-600 to-cyan-500 text-white px-5 py-2 rounded-lg hover:shadow-lg hover:shadow-blue-500/30 transition-all font-medium">
                  سجل الآن
                </Link>
              </>
            )}

            {currentUser && (
              <>
                {currentUser.paid ? (
                  <Link to="/dashboard" className={linkClass('/dashboard')}>
                    <span className="flex items-center gap-1"><LayoutDashboard className="w-4 h-4" /> دروسي</span>
                  </Link>
                ) : (
                  <Link to="/payment" className={linkClass('/payment')}>الدفع</Link>
                )}
                <div className="flex items-center gap-2 mr-2">
                  <span className="text-cyan-400 text-sm flex items-center gap-1">
                    <User className="w-4 h-4" /> {currentUser.name}
                  </span>
                  <button onClick={logout} className="text-red-400 hover:text-red-300 p-2 rounded-lg hover:bg-red-400/10 transition-all">
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              </>
            )}

            {isAdmin && (
              <>
                <Link to="/admin" className={linkClass('/admin')}>
                  <span className="flex items-center gap-1"><LayoutDashboard className="w-4 h-4" /> لوحة التحكم</span>
                </Link>
                <button onClick={logout} className="text-red-400 hover:text-red-300 p-2 rounded-lg hover:bg-red-400/10 transition-all flex items-center gap-1">
                  <LogOut className="w-4 h-4" /> خروج
                </button>
              </>
            )}
          </div>

          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-white p-2 rounded-lg hover:bg-white/10 transition-all">
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-slate-800/95 backdrop-blur-md border-t border-slate-700/50 animate-fadeIn">
          <div className="px-4 py-3 space-y-2">
            <Link to="/" onClick={() => setIsOpen(false)} className="block px-4 py-3 rounded-lg text-gray-300 hover:text-white hover:bg-white/10">الرئيسية</Link>
            <Link to="/about" onClick={() => setIsOpen(false)} className="block px-4 py-3 rounded-lg text-gray-300 hover:text-white hover:bg-white/10">عن الأستاذ</Link>
            <Link to="/subscribe" onClick={() => setIsOpen(false)} className="block px-4 py-3 rounded-lg text-gray-300 hover:text-white hover:bg-white/10">كيفية الاشتراك</Link>
            {!currentUser && !isAdmin && (
              <>
                <Link to="/login" onClick={() => setIsOpen(false)} className="block px-4 py-3 rounded-lg text-gray-300 hover:text-white hover:bg-white/10">تسجيل الدخول</Link>
                <Link to="/register" onClick={() => setIsOpen(false)} className="block px-4 py-3 rounded-lg bg-blue-600 text-white text-center">سجل الآن</Link>
              </>
            )}
            {currentUser && (
              <>
                {currentUser.paid ? (
                  <Link to="/dashboard" onClick={() => setIsOpen(false)} className="block px-4 py-3 rounded-lg text-gray-300 hover:text-white hover:bg-white/10">دروسي</Link>
                ) : (
                  <Link to="/payment" onClick={() => setIsOpen(false)} className="block px-4 py-3 rounded-lg text-gray-300 hover:text-white hover:bg-white/10">الدفع</Link>
                )}
                <button onClick={() => { logout(); setIsOpen(false); }} className="block w-full text-right px-4 py-3 rounded-lg text-red-400 hover:bg-red-400/10">تسجيل الخروج</button>
              </>
            )}
            {isAdmin && (
              <>
                <Link to="/admin" onClick={() => setIsOpen(false)} className="block px-4 py-3 rounded-lg text-gray-300 hover:text-white hover:bg-white/10">لوحة التحكم</Link>
                <button onClick={() => { logout(); setIsOpen(false); }} className="block w-full text-right px-4 py-3 rounded-lg text-red-400 hover:bg-red-400/10">تسجيل الخروج</button>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
