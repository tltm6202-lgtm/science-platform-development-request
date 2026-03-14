import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';
import { User, Mail, Phone, MapPin, Lock, GraduationCap, Eye, EyeOff, UserPlus } from 'lucide-react';

export default function Register() {
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', parentPhone: '', address: '', grade: '', password: '', confirmPassword: ''
  });
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const { registerStudent } = useApp();
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('كلمة المرور غير متطابقة');
      return;
    }
    if (formData.password.length < 6) {
      setError('كلمة المرور يجب أن تكون 6 أحرف على الأقل');
      return;
    }
    if (!formData.grade) {
      setError('يرجى اختيار الصف الدراسي');
      return;
    }

    const success = registerStudent({
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      parentPhone: formData.parentPhone,
      address: formData.address,
      grade: formData.grade,
      password: formData.password,
    });

    if (success) {
      navigate('/payment');
    } else {
      setError('البريد الإلكتروني مسجل بالفعل');
    }
  };

  const inputClass = "w-full bg-slate-700/50 border border-slate-600/50 text-white placeholder-gray-500 rounded-xl pr-11 pl-4 py-3 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all";

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center py-12 px-4">
      <div className="max-w-lg w-full">
        <div className="text-center mb-8 animate-fadeIn">
          <div className="bg-gradient-to-br from-blue-500 to-cyan-500 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
            <UserPlus className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-black text-white mb-2">إنشاء حساب جديد</h1>
          <p className="text-gray-400">أدخل بياناتك للتسجيل في المنصة</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-slate-800/50 border border-slate-700/50 rounded-2xl p-8 space-y-4 animate-fadeIn">
          {error && (
            <div className="bg-red-500/10 border border-red-500/30 text-red-400 px-4 py-3 rounded-xl text-sm">{error}</div>
          )}

          <div>
            <label className="block text-gray-300 text-sm font-medium mb-2">الاسم الكامل</label>
            <div className="relative">
              <User className="w-5 h-5 text-gray-500 absolute right-3 top-1/2 -translate-y-1/2" />
              <input name="name" value={formData.name} onChange={handleChange} placeholder="أدخل اسمك الكامل" className={inputClass} required />
            </div>
          </div>

          <div>
            <label className="block text-gray-300 text-sm font-medium mb-2">البريد الإلكتروني</label>
            <div className="relative">
              <Mail className="w-5 h-5 text-gray-500 absolute right-3 top-1/2 -translate-y-1/2" />
              <input name="email" type="email" value={formData.email} onChange={handleChange} placeholder="example@email.com" className={inputClass} required dir="ltr" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-300 text-sm font-medium mb-2">رقم الطالب</label>
              <div className="relative">
                <Phone className="w-5 h-5 text-gray-500 absolute right-3 top-1/2 -translate-y-1/2" />
                <input name="phone" type="tel" value={formData.phone} onChange={handleChange} placeholder="01xxxxxxxxx" className={inputClass} required dir="ltr" />
              </div>
            </div>
            <div>
              <label className="block text-gray-300 text-sm font-medium mb-2">رقم ولي الأمر</label>
              <div className="relative">
                <Phone className="w-5 h-5 text-gray-500 absolute right-3 top-1/2 -translate-y-1/2" />
                <input name="parentPhone" type="tel" value={formData.parentPhone} onChange={handleChange} placeholder="01xxxxxxxxx" className={inputClass} required dir="ltr" />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-gray-300 text-sm font-medium mb-2">العنوان</label>
            <div className="relative">
              <MapPin className="w-5 h-5 text-gray-500 absolute right-3 top-1/2 -translate-y-1/2" />
              <input name="address" value={formData.address} onChange={handleChange} placeholder="المحافظة - المدينة - الشارع" className={inputClass} required />
            </div>
          </div>

          <div>
            <label className="block text-gray-300 text-sm font-medium mb-2">الصف الدراسي</label>
            <div className="relative">
              <GraduationCap className="w-5 h-5 text-gray-500 absolute right-3 top-1/2 -translate-y-1/2" />
              <select name="grade" value={formData.grade} onChange={handleChange} className={`${inputClass} appearance-none`} required>
                <option value="">اختر الصف الدراسي</option>
                <option value="first">الصف الأول الإعدادي</option>
                <option value="second">الصف الثاني الإعدادي</option>
                <option value="third">الصف الثالث الإعدادي</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-gray-300 text-sm font-medium mb-2">كلمة المرور</label>
            <div className="relative">
              <Lock className="w-5 h-5 text-gray-500 absolute right-3 top-1/2 -translate-y-1/2" />
              <input name="password" type={showPass ? 'text' : 'password'} value={formData.password} onChange={handleChange} placeholder="6 أحرف على الأقل" className={`${inputClass} pl-11`} required />
              <button type="button" onClick={() => setShowPass(!showPass)} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300">
                {showPass ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          <div>
            <label className="block text-gray-300 text-sm font-medium mb-2">تأكيد كلمة المرور</label>
            <div className="relative">
              <Lock className="w-5 h-5 text-gray-500 absolute right-3 top-1/2 -translate-y-1/2" />
              <input name="confirmPassword" type={showPass ? 'text' : 'password'} value={formData.confirmPassword} onChange={handleChange} placeholder="أعد كتابة كلمة المرور" className={inputClass} required />
            </div>
          </div>

          <button type="submit" className="w-full bg-gradient-to-l from-blue-600 to-cyan-500 text-white py-3 rounded-xl font-bold hover:shadow-lg hover:shadow-blue-500/30 transition-all mt-2">
            إنشاء الحساب
          </button>

          <p className="text-center text-gray-400 text-sm">
            لديك حساب بالفعل؟{' '}
            <Link to="/login" className="text-cyan-400 hover:text-cyan-300 font-medium">سجل دخول</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
