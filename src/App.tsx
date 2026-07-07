import React, { useState, useEffect, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { Dashboard } from './components/Dashboard';
import { UnitLessons } from './components/UnitLessons';
import { VirtualLabs } from './components/VirtualLabs';
import { Quizzes } from './components/Quizzes';
import { SmartSearchBot } from './components/SmartSearchBot';
import { TeacherGuide } from './components/TeacherGuide';
import { ScienceNotebook } from './components/ScienceNotebook';
import { WorksheetGenerator } from './components/WorksheetGenerator';
import { Lock, Key, X } from 'lucide-react';
import { curriculumData } from './data/curriculumData';
import { UserProgress } from './types';

const LOCAL_STORAGE_KEY = 'sudanese_science_grade2_progress';

export default function App() {
  // Initialize progress state from LocalStorage or default fallback
  const [progress, setProgress] = useState<UserProgress>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error("Failed to load progress from localStorage", e);
    }
    return {
      completedUnits: [],
      completedQuizzes: {},
      completedLabs: {},
      studentName: " مكتشف العلوم"
    };
  });

  // Navigation State
  const [currentView, setCurrentView] = useState<'dashboard' | 'lessons' | 'labs' | 'quizzes' | 'teachers' | 'notebook' | 'worksheets'>('dashboard');
  const [selectedUnitId, setSelectedUnitId] = useState<number | null>(null);
  const [selectedLessonIndex, setSelectedLessonIndex] = useState<number>(0);

  // PWA Install State & iOS Detection
  const [isInstallable, setIsInstallable] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [showIOSInstallModal, setShowIOSInstallModal] = useState(false);
  const [isIOS, setIsIOS] = useState(false);

  // Sync with browser history for mobile back button support
  useEffect(() => {
    // Detect iOS device
    const checkIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !(window as any).MSStream;
    setIsIOS(checkIOS);

    // Initialize initial state in history
    if (window.history.state === null) {
      window.history.replaceState({ view: 'dashboard', selectedUnitId: null, selectedLessonIndex: 0 }, '');
    }

    const handlePopState = (event: PopStateEvent) => {
      if (event.state && event.state.view) {
        setCurrentView(event.state.view);
        setSelectedUnitId(event.state.selectedUnitId !== undefined ? event.state.selectedUnitId : null);
        setSelectedLessonIndex(event.state.selectedLessonIndex !== undefined ? event.state.selectedLessonIndex : 0);
      } else {
        setCurrentView('dashboard');
        setSelectedUnitId(null);
        setSelectedLessonIndex(0);
      }
    };

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setIsInstallable(true);
    };

    window.addEventListener('popstate', handlePopState);
    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    // Check if running in standalone mode (already installed)
    const isStandalone = window.matchMedia('(display-mode: standalone)').matches || (window.navigator as any).standalone;
    if (isStandalone) {
      setIsInstallable(false);
      setIsIOS(false);
    }

    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  // Alert/Prompt user before actual exit/refresh of the application
  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      const msg = 'هل أنت متأكد من المغادرة؟';
      e.preventDefault();
      e.returnValue = msg;
      return msg;
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, []);

  const handleInstallClick = async () => {
    if (isIOS) {
      setShowIOSInstallModal(true);
    } else if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setIsInstallable(false);
      }
      setDeferredPrompt(null);
    } else {
      setShowIOSInstallModal(true);
    }
  };

  const handleBack = useCallback(() => {
    if (window.history.state && window.history.state.view && window.history.state.view !== 'dashboard') {
      window.history.back();
    } else {
      setCurrentView('dashboard');
      setSelectedUnitId(null);
    }
  }, []);

  // Teacher Authentication State
  const [isTeacherAuthenticated, setIsTeacherAuthenticated] = useState<boolean>(false);
  const [showPasswordModal, setShowPasswordModal] = useState<boolean>(false);
  const [passwordInput, setPasswordInput] = useState<string>('');
  const [passwordError, setPasswordError] = useState<string>('');

  const handleNavigate = (view: 'dashboard' | 'lessons' | 'labs' | 'quizzes' | 'teachers' | 'notebook' | 'worksheets') => {
    if (view === 'teachers') {
      if (isTeacherAuthenticated) {
        setCurrentView('teachers');
        window.history.pushState({ view: 'teachers', selectedUnitId: null }, '');
      } else {
        setPasswordInput('');
        setPasswordError('');
        setShowPasswordModal(true);
      }
    } else {
      setCurrentView(view);
      setSelectedUnitId(null);
      window.history.pushState({ view, selectedUnitId: null }, '');
    }
  };

  const handleToggleFavoriteLesson = useCallback((lessonId: string) => {
    setProgress((prev) => {
      const currentFavs = prev.favoriteLessons || [];
      const updatedFavs = currentFavs.includes(lessonId)
        ? currentFavs.filter((id) => id !== lessonId)
        : [...currentFavs, lessonId];
      return {
        ...prev,
        favoriteLessons: updatedFavs
      };
    });
  }, []);

  const handleVerifyPassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput === '20302060') {
      setIsTeacherAuthenticated(true);
      setShowPasswordModal(false);
      setCurrentView('teachers');
      window.history.pushState({ view: 'teachers', selectedUnitId: null }, '');
    } else {
      setPasswordError('عذراً، كلمة المرور غير صحيحة. يرجى إدخال الرمز الصحيح المخصص للمعلمين.');
    }
  };

  // Synchronize state with local storage
  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(progress));
    } catch (e) {
      console.error("Failed to save progress to localStorage", e);
    }
  }, [progress]);

  // Handle resetting progress
  const handleResetProgress = () => {
    const confirmReset = window.confirm("هل أنت متأكد من رغبتك في إعادة تصفير تقدمك الأكاديمي والدرجات والأوسمة بالكامل؟");
    if (confirmReset) {
      setProgress({
        completedUnits: [],
        completedQuizzes: {},
        completedLabs: {},
        studentName: "مكتشف العلوم"
      });
      setCurrentView('dashboard');
      setSelectedUnitId(null);
    }
  };

  // Handle student name editing
  const handleChangeName = useCallback((newName: string) => {
    setProgress((prev) => ({
      ...prev,
      studentName: newName
    }));
  }, []);

  // Choose a unit and direct tab
  const handleSelectUnit = useCallback((unitId: number, tab: 'lessons' | 'labs' | 'quizzes') => {
    setSelectedUnitId(unitId);
    setSelectedLessonIndex(0);
    setCurrentView(tab);
    window.history.pushState({ view: tab, selectedUnitId: unitId, selectedLessonIndex: 0 }, '');
  }, []);

  // Choose a unit and a specific lesson
  const handleNavigateLesson = useCallback((unitId: number, lessonIndex: number) => {
    setSelectedUnitId(unitId);
    setSelectedLessonIndex(lessonIndex);
    setCurrentView('lessons');
    window.history.pushState({ view: 'lessons', selectedUnitId: unitId, selectedLessonIndex: lessonIndex }, '');
  }, []);

  // Mark Virtual Lab as complete
  const handleCompleteLab = useCallback((unitId: number) => {
    setProgress((prev) => {
      const updatedLabs = { ...prev.completedLabs, [unitId]: true };
      
      // Determine if unit is fully complete: Lab must be done AND Quiz score must be >= 50%
      const quizScore = prev.completedQuizzes[unitId];
      const isQuizPassed = quizScore !== undefined && quizScore >= 50;
      
      let updatedCompletedUnits = [...prev.completedUnits];
      if (isQuizPassed && !updatedCompletedUnits.includes(unitId)) {
        updatedCompletedUnits.push(unitId);
      }

      return {
        ...prev,
        completedLabs: updatedLabs,
        completedUnits: updatedCompletedUnits
      };
    });
  }, []);

  // Save Quiz results
  const handleSaveScore = useCallback((unitId: number, finalScorePercentage: number) => {
    setProgress((prev) => {
      const updatedQuizzes = { ...prev.completedQuizzes, [unitId]: finalScorePercentage };
      
      // Determine if unit is fully complete: Lab must be done AND Quiz score must be >= 50%
      const isLabDone = prev.completedLabs[unitId];
      const isQuizPassed = finalScorePercentage >= 50;

      let updatedCompletedUnits = [...prev.completedUnits];
      if (isLabDone && isQuizPassed && !updatedCompletedUnits.includes(unitId)) {
        updatedCompletedUnits.push(unitId);
      }

      return {
        ...prev,
        completedQuizzes: updatedQuizzes,
        completedUnits: updatedCompletedUnits
      };
    });
  }, []);

  // Find currently active Unit object
  const activeUnit = curriculumData.find(u => u.id === selectedUnitId) || null;

  return (
    <div className="min-h-screen bg-natural-bg text-natural-text font-sans flex flex-col justify-between" dir="rtl">
      
      {/* Platform Navigation Header */}
      <Navbar
        progress={progress}
        onReset={handleResetProgress}
        onChangeName={handleChangeName}
        currentView={currentView}
        onNavigate={handleNavigate}
        isInstallable={isInstallable || isIOS}
        onInstall={handleInstallClick}
        onNavigateLesson={handleNavigateLesson}
      />

      {/* Main Application Router */}
      <main className="flex-grow">
        {currentView === 'dashboard' && (
          <Dashboard
            units={curriculumData}
            progress={progress}
            onSelectUnit={handleSelectUnit}
            onOpenNotebook={() => setCurrentView('notebook')}
          />
        )}

        {currentView === 'lessons' && activeUnit && (
          <UnitLessons
            unit={activeUnit}
            initialLessonIndex={selectedLessonIndex}
            onBack={handleBack}
            onGoToLab={() => setCurrentView('labs')}
            onGoToQuiz={() => setCurrentView('quizzes')}
            favoriteLessons={progress.favoriteLessons || []}
            onToggleFavoriteLesson={handleToggleFavoriteLesson}
          />
        )}

        {currentView === 'labs' && activeUnit && (
          <VirtualLabs
            unit={activeUnit}
            onBack={handleBack}
            onCompleteLab={handleCompleteLab}
          />
        )}

        {currentView === 'quizzes' && activeUnit && (
          <Quizzes
            unit={activeUnit}
            onBack={handleBack}
            onSaveScore={handleSaveScore}
          />
        )}

        {currentView === 'teachers' && (
          <TeacherGuide
            onBack={handleBack}
          />
        )}

        {currentView === 'notebook' && (
          <ScienceNotebook
            onBack={handleBack}
          />
        )}

        {currentView === 'worksheets' && (
          <WorksheetGenerator
            units={curriculumData}
            favoriteLessons={progress.favoriteLessons || []}
            studentName={progress.studentName}
            onBack={handleBack}
          />
        )}
      </main>

      {/* Official Footer */}
      <footer className="bg-[#2D332B] text-[#CCD5AE] py-8 border-t border-[#4A6741] text-center text-xs select-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="mb-2 font-medium">
            تم تطوير هذه المنصة التعليمية لتبسيط مادة العلوم للصف الثاني المتوسط - جمهورية السودان.
          </p>
          <p className="text-[10px] text-[#8C897E]">
            جميع الحقوق والملكية الفكرية للمحتوى محفوظة للمركز القومي للمناهج والبحث التربوي - نقلة للمناهج الالكترونية © ٢٠٢٢م - ٢٠٢٦م
          </p>
        </div>
      </footer>

      {/* Floating Smart Search Assistant */}
      <SmartSearchBot
        units={curriculumData}
        onNavigate={handleSelectUnit}
      />

      {/* Teacher Authentication Modal */}
      {showPasswordModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 text-right animate-fade-in" dir="rtl">
          <div className="bg-white border-2 border-natural-green/20 rounded-3xl p-6 sm:p-8 w-full max-w-md shadow-2xl relative animate-slide-up">
            
            {/* Close Button */}
            <button
              onClick={() => setShowPasswordModal(false)}
              className="absolute top-4 left-4 p-1 rounded-full text-natural-muted hover:text-natural-text hover:bg-natural-green-pale transition cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Lock Icon & Title */}
            <div className="flex flex-col items-center text-center mb-6">
              <div className="p-4 bg-[#FEFAE0] text-natural-brown rounded-full mb-3 shadow-xs">
                <Lock className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-black text-natural-green">بوابة المعلمين الآمنة</h3>
              <p className="text-xs text-natural-muted mt-1 leading-relaxed">
                هذا القسم مخصص لمعلمي مادة العلوم فقط للإرشادات والخطط الدرسية.
              </p>
            </div>

            {/* Password Verification Form */}
            <form onSubmit={handleVerifyPassword} className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-natural-text block">رمز الدخول المخصص للمعلم:</label>
                <div className="relative">
                  <span className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-natural-muted">
                    <Key className="h-4 w-4" />
                  </span>
                  <input
                    type="password"
                    value={passwordInput}
                    onChange={(e) => {
                      setPasswordInput(e.target.value);
                      setPasswordError('');
                    }}
                    placeholder="أدخل رمز الدخول المكون من 8 أرقام"
                    className="w-full text-xs py-3.5 pr-10 pl-4 bg-[#FAFAF5] border border-natural-border rounded-xl focus:outline-none focus:ring-1 focus:ring-natural-green font-medium tracking-widest text-center"
                    autoFocus
                    required
                  />
                </div>
                {passwordError && (
                  <p className="text-[11px] font-bold text-red-600 mt-1 leading-relaxed">
                    {passwordError}
                  </p>
                )}
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowPasswordModal(false)}
                  className="py-3 px-4 bg-[#FAFAF5] hover:bg-natural-green-pale/50 border border-natural-border text-natural-text rounded-xl text-xs font-bold transition cursor-pointer"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  className="py-3 px-4 bg-natural-green hover:bg-natural-green/90 text-white rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 shadow-sm cursor-pointer"
                >
                  تحقق ودخول
                </button>
              </div>
            </form>

            <div className="mt-6 pt-4 border-t border-natural-border/60 text-center">
              <p className="text-[10px] text-natural-khaki leading-relaxed">
                تلميح: الرمز السري تم تسليمه لإدارة المدرسة مع الكتيب التربوي.
              </p>
            </div>

          </div>
        </div>
      )}

      {/* iOS & Manual PWA Installation Instruction Modal */}
      {showIOSInstallModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 text-right animate-fade-in" dir="rtl">
          <div className="bg-white border-2 border-natural-green/20 rounded-3xl p-6 sm:p-8 w-full max-w-md shadow-2xl relative animate-slide-up">
            
            {/* Close Button */}
            <button
              onClick={() => setShowIOSInstallModal(false)}
              className="absolute top-4 left-4 p-1 rounded-full text-natural-muted hover:text-natural-text hover:bg-natural-green-pale transition cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Title */}
            <div className="flex flex-col items-center text-center mb-6">
              <div className="p-4 bg-emerald-50 text-emerald-600 rounded-full mb-3 shadow-xs">
                <span>📱</span>
              </div>
              <h3 className="text-xl font-black text-natural-green">تثبيت التطبيق على جهازك</h3>
              <p className="text-xs text-natural-muted mt-1 leading-relaxed text-center">
                استمتع بفتح المنصة وتصفحها بكامل الشاشة وبشكل أسرع وبدون إنترنت كأنها تطبيق هاتف حقيقي!
              </p>
            </div>

            {/* Steps */}
            <div className="space-y-4 text-xs font-bold text-natural-text">
              {isIOS ? (
                <>
                  <div className="flex items-start gap-3 bg-[#FAFAF5] p-3 rounded-xl border border-natural-border">
                    <span className="p-2 bg-emerald-500 text-white rounded-lg text-xs leading-none">1</span>
                    <p className="leading-relaxed">
                      اضغط على زر المشاركة <span className="inline-block px-1.5 py-0.5 bg-gray-100 border border-gray-300 rounded font-mono font-black text-blue-600">📥</span> في أسفل أو أعلى شاشة المتصفح (Safari).
                    </p>
                  </div>
                  <div className="flex items-start gap-3 bg-[#FAFAF5] p-3 rounded-xl border border-natural-border">
                    <span className="p-2 bg-emerald-500 text-white rounded-lg text-xs leading-none">2</span>
                    <p className="leading-relaxed">
                      مرر الخيارات لأسفل واضغط على خيار <strong className="text-emerald-700">«إضافة إلى الشاشة الرئيسية»</strong> (Add to Home Screen) <span className="inline-block px-1.5 py-0.5 bg-gray-100 border border-gray-300 rounded font-black text-stone-700">➕</span>.
                    </p>
                  </div>
                  <div className="flex items-start gap-3 bg-[#FAFAF5] p-3 rounded-xl border border-natural-border">
                    <span className="p-2 bg-emerald-500 text-white rounded-lg text-xs leading-none">3</span>
                    <p className="leading-relaxed">
                      اضغط على كلمة <strong className="text-emerald-700">«إضافة»</strong> (Add) في الزاوية العلوية لتأكيد تثبيت اللعبة على هاتفك!
                    </p>
                  </div>
                </>
              ) : (
                <>
                  <div className="flex items-start gap-3 bg-[#FAFAF5] p-3 rounded-xl border border-natural-border">
                    <span className="p-2 bg-emerald-500 text-white rounded-lg text-xs leading-none">1</span>
                    <p className="leading-relaxed">
                      اضغط على زر خيارات أو الثلاث نقاط <span className="inline-block font-mono">⋮</span> في أعلى المتصفح.
                    </p>
                  </div>
                  <div className="flex items-start gap-3 bg-[#FAFAF5] p-3 rounded-xl border border-natural-border">
                    <span className="p-2 bg-emerald-500 text-white rounded-lg text-xs leading-none">2</span>
                    <p className="leading-relaxed">
                      اختر <strong className="text-emerald-700">«تثبيت التطبيق»</strong> أو <strong className="text-emerald-700">«إضافة للشاشة الرئيسية»</strong> لتنزيل المنصة فوراً.
                    </p>
                  </div>
                </>
              )}
            </div>

            {/* Confirm button */}
            <button
              onClick={() => setShowIOSInstallModal(false)}
              className="w-full mt-6 py-3 bg-natural-green hover:bg-natural-green/90 text-white rounded-xl text-xs font-bold transition shadow-md cursor-pointer text-center"
            >
              حسناً، فهمت الطريقة 👍
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
