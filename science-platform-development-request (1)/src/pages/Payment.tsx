import { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';
import { Smartphone, CheckCircle, CreditCard, ArrowLeft } from 'lucide-react';

export default function Payment() {
  const { currentUser, processPayment } = useApp();
  const [vodafoneNumber, setVodafoneNumber] = useState('');
  const [transactionId, setTransactionId] = useState('');
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  if (!currentUser) return <Navigate to="/login" />;
  if (currentUser.paid) return <Navigate to="/dashboard" />;

  const getPrice = () => {
    switch (currentUser.grade) {
      case 'first': return '100';
      case 'second': return '120';
      case 'third': return '150';
      default: return '100';
    }
  };

  const getGradeName = () => {
    switch (currentUser.grade) {
      case 'first': return 'الأول الإعدادي';
      case 'second': return 'الثاني الإعدادي';
      case 'third': return 'الثالث الإعدادي';
      default: return '';
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (vodafoneNumber.length < 11) {
      setError('رقم فودافون كاش يجب أن يكون 11 رقم');
      return;
    }
    if (transactionId.length < 4) {
      setError('رقم العملية غير صحيح');
      return;
    }

    processPayment(currentUser.id, vodafoneNumber, transactionId);
    setSuccess(true);
    setTimeout(() => navigate('/dashboard'), 2000);
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center py-12 px-4">
      <div className="max-w-lg w-full">
        {!success ? (
          <>
            <div className="text-center mb-8 animate-fadeIn">
              <div className="bg-red-500 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                <CreditCard className="w-8 h-8 text-white" />
              </div>
              <h1 className="text-3xl font-black text-white mb-2">الدفع عبر فودافون كاش</h1>
              <p className="text-gray-400">قم بالتحويل ثم أدخل بيانات العملية</p>
            </div>

            {/* Payment Info Card */}
            <div className="bg-gradient-to-br from-red-600/20 to-red-700/20 border border-red-500/30 rounded-2xl p-6 mb-6 animate-fadeIn">
              <div className="text-center space-y-3">
                <p className="text-gray-400">قم بتحويل المبلغ على الرقم التالي</p>
                <p className="text-3xl font-black text-white tracking-wider" dir="ltr">01012345678</p>
                <p className="text-gray-400">باسم / محمد محمود</p>
                <div className="bg-slate-800/80 rounded-xl p-4 mt-4">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">الصف الدراسي:</span>
                    <span className="text-white font-bold">{getGradeName()}</span>
                  </div>
                  <div className="flex justify-between items-center mt-2">
                    <span className="text-gray-400">المبلغ المطلوب:</span>
                    <span className="text-2xl font-black text-cyan-400">{getPrice()} ج.م</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Payment Form */}
            <form onSubmit={handleSubmit} className="bg-slate-800/50 border border-slate-700/50 rounded-2xl p-8 space-y-5 animate-fadeIn">
              {error && (
                <div className="bg-red-500/10 border border-red-500/30 text-red-400 px-4 py-3 rounded-xl text-sm">{error}</div>
              )}

              <div>
                <label className="block text-gray-300 text-sm font-medium mb-2">رقم فودافون كاش المحوّل منه</label>
                <div className="relative">
                  <Smartphone className="w-5 h-5 text-gray-500 absolute right-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="tel"
                    value={vodafoneNumber}
                    onChange={(e) => setVodafoneNumber(e.target.value)}
                    placeholder="01xxxxxxxxx"
                    className="w-full bg-slate-700/50 border border-slate-600/50 text-white placeholder-gray-500 rounded-xl pr-11 pl-4 py-3 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                    required
                    dir="ltr"
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-300 text-sm font-medium mb-2">رقم العملية (Transaction ID)</label>
                <div className="relative">
                  <CreditCard className="w-5 h-5 text-gray-500 absolute right-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={transactionId}
                    onChange={(e) => setTransactionId(e.target.value)}
                    placeholder="أدخل رقم العملية"
                    className="w-full bg-slate-700/50 border border-slate-600/50 text-white placeholder-gray-500 rounded-xl pr-11 pl-4 py-3 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                    required
                    dir="ltr"
                  />
                </div>
              </div>

              <button type="submit" className="w-full bg-gradient-to-l from-green-600 to-emerald-500 text-white py-3 rounded-xl font-bold hover:shadow-lg hover:shadow-green-500/30 transition-all flex items-center justify-center gap-2">
                <CheckCircle className="w-5 h-5" />
                تأكيد الدفع
              </button>
            </form>
          </>
        ) : (
          <div className="text-center animate-fadeIn">
            <div className="bg-green-500 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 shadow-2xl shadow-green-500/30">
              <CheckCircle className="w-12 h-12 text-white" />
            </div>
            <h2 className="text-3xl font-black text-white mb-4">تم الدفع بنجاح! 🎉</h2>
            <p className="text-gray-300 text-lg mb-6">تم تأكيد دفعك وتفعيل حسابك</p>
            <p className="text-gray-400 mb-8">جاري تحويلك إلى صفحة الدروس...</p>
            <button onClick={() => navigate('/dashboard')} className="bg-gradient-to-l from-blue-600 to-cyan-500 text-white px-8 py-3 rounded-xl font-bold inline-flex items-center gap-2">
              الذهاب للدروس
              <ArrowLeft className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
