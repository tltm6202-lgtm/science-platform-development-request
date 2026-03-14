import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface Student {
  id: string;
  name: string;
  email: string;
  phone: string;
  parentPhone: string;
  address: string;
  grade: string;
  password: string;
  paid: boolean;
  paymentDate?: string;
  vodafoneNumber?: string;
  transactionId?: string;
}

export interface Lesson {
  id: string;
  title: string;
  description: string;
  videoUrl: string;
  grade: string;
  order: number;
  createdAt: string;
}

export interface Exam {
  id: string;
  title: string;
  grade: string;
  questions: Question[];
  createdAt: string;
}

export interface Question {
  id: string;
  text: string;
  options: string[];
  correctAnswer: number;
}

interface AppContextType {
  students: Student[];
  lessons: Lesson[];
  exams: Exam[];
  currentUser: Student | null;
  isAdmin: boolean;
  loginStudent: (email: string, password: string) => boolean;
  loginAdmin: (username: string, password: string) => boolean;
  registerStudent: (student: Omit<Student, 'id' | 'paid'>) => boolean;
  logout: () => void;
  addLesson: (lesson: Omit<Lesson, 'id' | 'createdAt'>) => void;
  deleteLesson: (id: string) => void;
  updateLesson: (id: string, lesson: Partial<Lesson>) => void;
  addExam: (exam: Omit<Exam, 'id' | 'createdAt'>) => void;
  deleteExam: (id: string) => void;
  approvePayment: (studentId: string) => void;
  rejectPayment: (studentId: string) => void;
  processPayment: (studentId: string, vodafoneNumber: string, transactionId: string) => void;
  deleteStudent: (id: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

// Helper: extract YouTube video ID from various URL formats
export function extractYouTubeId(url: string): string | null {
  if (!url) return null;
  const patterns = [
    /(?:youtube\.com\/watch\?v=)([a-zA-Z0-9_-]{11})/,
    /(?:youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/,
    /(?:youtu\.be\/)([a-zA-Z0-9_-]{11})/,
    /(?:youtube\.com\/shorts\/)([a-zA-Z0-9_-]{11})/,
    /(?:youtube\.com\/live\/)([a-zA-Z0-9_-]{11})/,
  ];
  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match) return match[1];
  }
  return null;
}

export function getYouTubeEmbedUrl(url: string): string | null {
  const id = extractYouTubeId(url);
  if (id) return `https://www.youtube.com/embed/${id}`;
  return null;
}

export function getYouTubeThumbnail(url: string): string | null {
  const id = extractYouTubeId(url);
  if (id) return `https://img.youtube.com/vi/${id}/hqdefault.jpg`;
  return null;
}

const defaultLessons: Lesson[] = [
  { id: '1', title: 'الوحدة الأولى: المادة وخواصها', description: 'شرح تفصيلي لخواص المادة وحالاتها الثلاث - الصلبة والسائلة والغازية', videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', grade: 'first', order: 1, createdAt: new Date().toISOString() },
  { id: '2', title: 'الوحدة الثانية: التركيب الذري', description: 'مكونات الذرة والعدد الذري والعدد الكتلي', videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', grade: 'first', order: 2, createdAt: new Date().toISOString() },
  { id: '3', title: 'الوحدة الأولى: الغذاء والهضم', description: 'الجهاز الهضمي ومراحل الهضم المختلفة', videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', grade: 'second', order: 1, createdAt: new Date().toISOString() },
  { id: '4', title: 'الوحدة الثانية: التنفس والإخراج', description: 'الجهاز التنفسي وعملية التنفس والإخراج', videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', grade: 'second', order: 2, createdAt: new Date().toISOString() },
  { id: '5', title: 'الوحدة الأولى: القوى والحركة', description: 'قوانين نيوتن للحركة وتطبيقاتها', videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', grade: 'third', order: 1, createdAt: new Date().toISOString() },
  { id: '6', title: 'الوحدة الثانية: الطاقة', description: 'أشكال الطاقة وتحولاتها المختلفة', videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', grade: 'third', order: 2, createdAt: new Date().toISOString() },
];

const defaultExams: Exam[] = [
  {
    id: '1', title: 'امتحان الوحدة الأولى - الصف الأول', grade: 'first', createdAt: new Date().toISOString(),
    questions: [
      { id: '1', text: 'ما هي حالات المادة؟', options: ['حالتان', 'ثلاث حالات', 'أربع حالات', 'خمس حالات'], correctAnswer: 1 },
      { id: '2', text: 'أي مما يلي يعتبر مادة صلبة؟', options: ['الماء', 'الحديد', 'الهواء', 'البخار'], correctAnswer: 1 },
      { id: '3', text: 'ما هي وحدة قياس الكتلة؟', options: ['المتر', 'اللتر', 'الكيلوجرام', 'النيوتن'], correctAnswer: 2 },
    ]
  },
  {
    id: '2', title: 'امتحان الوحدة الأولى - الصف الثاني', grade: 'second', createdAt: new Date().toISOString(),
    questions: [
      { id: '1', text: 'أين يبدأ هضم الطعام؟', options: ['المعدة', 'الفم', 'الأمعاء', 'المريء'], correctAnswer: 1 },
      { id: '2', text: 'ما هو الإنزيم المسؤول عن هضم النشا في الفم؟', options: ['البيبسين', 'الأميليز', 'الليبيز', 'التربسين'], correctAnswer: 1 },
    ]
  },
  {
    id: '3', title: 'امتحان الوحدة الأولى - الصف الثالث', grade: 'third', createdAt: new Date().toISOString(),
    questions: [
      { id: '1', text: 'ما هو قانون نيوتن الأول؟', options: ['قانون القصور الذاتي', 'قانون التسارع', 'قانون الفعل ورد الفعل', 'قانون الجاذبية'], correctAnswer: 0 },
      { id: '2', text: 'وحدة قياس القوة هي؟', options: ['الجول', 'النيوتن', 'الواط', 'الباسكال'], correctAnswer: 1 },
    ]
  },
];

export function AppProvider({ children }: { children: ReactNode }) {
  const [students, setStudents] = useState<Student[]>(() => {
    const saved = localStorage.getItem('students');
    return saved ? JSON.parse(saved) : [];
  });

  const [lessons, setLessons] = useState<Lesson[]>(() => {
    const saved = localStorage.getItem('lessons');
    return saved ? JSON.parse(saved) : defaultLessons;
  });

  const [exams, setExams] = useState<Exam[]>(() => {
    const saved = localStorage.getItem('exams');
    return saved ? JSON.parse(saved) : defaultExams;
  });

  const [currentUser, setCurrentUser] = useState<Student | null>(() => {
    const saved = localStorage.getItem('currentUser');
    return saved ? JSON.parse(saved) : null;
  });

  const [isAdmin, setIsAdmin] = useState<boolean>(() => {
    return localStorage.getItem('isAdmin') === 'true';
  });

  useEffect(() => { localStorage.setItem('students', JSON.stringify(students)); }, [students]);
  useEffect(() => { localStorage.setItem('lessons', JSON.stringify(lessons)); }, [lessons]);
  useEffect(() => { localStorage.setItem('exams', JSON.stringify(exams)); }, [exams]);
  useEffect(() => { localStorage.setItem('currentUser', JSON.stringify(currentUser)); }, [currentUser]);
  useEffect(() => { localStorage.setItem('isAdmin', String(isAdmin)); }, [isAdmin]);

  const loginStudent = (email: string, password: string): boolean => {
    const student = students.find(s => s.email === email && s.password === password);
    if (student) {
      setCurrentUser(student);
      setIsAdmin(false);
      return true;
    }
    return false;
  };

  const loginAdmin = (username: string, password: string): boolean => {
    if (username === 'admin' && password === 'admin123') {
      setIsAdmin(true);
      setCurrentUser(null);
      return true;
    }
    return false;
  };

  const registerStudent = (student: Omit<Student, 'id' | 'paid'>): boolean => {
    const exists = students.find(s => s.email === student.email);
    if (exists) return false;
    const newStudent: Student = {
      ...student,
      id: Date.now().toString(),
      paid: false,
    };
    setStudents(prev => [...prev, newStudent]);
    setCurrentUser(newStudent);
    setIsAdmin(false);
    return true;
  };

  const logout = () => {
    setCurrentUser(null);
    setIsAdmin(false);
    localStorage.removeItem('currentUser');
    localStorage.removeItem('isAdmin');
  };

  const addLesson = (lesson: Omit<Lesson, 'id' | 'createdAt'>) => {
    const newLesson: Lesson = {
      ...lesson,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    setLessons(prev => [...prev, newLesson]);
  };

  const deleteLesson = (id: string) => {
    setLessons(prev => prev.filter(l => l.id !== id));
  };

  const updateLesson = (id: string, updates: Partial<Lesson>) => {
    setLessons(prev => prev.map(l => l.id === id ? { ...l, ...updates } : l));
  };

  const addExam = (exam: Omit<Exam, 'id' | 'createdAt'>) => {
    const newExam: Exam = {
      ...exam,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    setExams(prev => [...prev, newExam]);
  };

  const deleteExam = (id: string) => {
    setExams(prev => prev.filter(e => e.id !== id));
  };

  const approvePayment = (studentId: string) => {
    setStudents(prev => prev.map(s =>
      s.id === studentId ? { ...s, paid: true, paymentDate: new Date().toISOString() } : s
    ));
    if (currentUser?.id === studentId) {
      setCurrentUser(prev => prev ? { ...prev, paid: true, paymentDate: new Date().toISOString() } : null);
    }
  };

  const rejectPayment = (studentId: string) => {
    setStudents(prev => prev.map(s =>
      s.id === studentId ? { ...s, paid: false, transactionId: undefined, vodafoneNumber: undefined } : s
    ));
  };

  const processPayment = (studentId: string, vodafoneNumber: string, transactionId: string) => {
    setStudents(prev => prev.map(s =>
      s.id === studentId ? { ...s, vodafoneNumber, transactionId, paid: true, paymentDate: new Date().toISOString() } : s
    ));
    setCurrentUser(prev => prev ? { ...prev, vodafoneNumber, transactionId, paid: true, paymentDate: new Date().toISOString() } : null);
  };

  const deleteStudent = (id: string) => {
    setStudents(prev => prev.filter(s => s.id !== id));
  };

  return (
    <AppContext.Provider value={{
      students, lessons, exams, currentUser, isAdmin,
      loginStudent, loginAdmin, registerStudent, logout,
      addLesson, deleteLesson, updateLesson, addExam, deleteExam,
      approvePayment, rejectPayment, processPayment, deleteStudent,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
}
