import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './contexts/AppContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import HowToSubscribe from './pages/HowToSubscribe';
import Login from './pages/Login';
import Register from './pages/Register';
import Payment from './pages/Payment';
import StudentDashboard from './pages/StudentDashboard';
import AdminDashboard from './pages/AdminDashboard';
import GradePage from './pages/GradePage';

function ScrollToTop() {
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <div className="min-h-screen bg-slate-950 text-white" dir="rtl">
          <Navbar />
          <ScrollToTop />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/subscribe" element={<HowToSubscribe />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/payment" element={<Payment />} />
            <Route path="/dashboard" element={<StudentDashboard />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/grade/:gradeId" element={<GradePage />} />
          </Routes>
        </div>
      </AppProvider>
    </BrowserRouter>
  );
}
