import React, { useState } from 'react';
import { Award, Trophy, GraduationCap, RefreshCw, Menu, X, ChevronDown, ChevronUp, Download, Smartphone } from 'lucide-react';
import { UserProgress } from '../types';
import { curriculumData } from '../data/curriculumData';

interface NavbarProps {
  progress: UserProgress;
  onReset: () => void;
  onChangeName: (name: string) => void;
  currentView: 'dashboard' | 'lessons' | 'labs' | 'quizzes' | 'teachers' | 'notebook' | 'worksheets';
  onNavigate: (view: 'dashboard' | 'lessons' | 'labs' | 'quizzes' | 'teachers' | 'notebook' | 'worksheets') => void;
  isInstallable: boolean;
  onInstall: () => void;
  onNavigateLesson?: (unitId: number, lessonIndex: number) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ progress, onReset, onChangeName, currentView, onNavigate, isInstallable, onInstall, onNavigateLesson }) => {
  const [isEditingName, setIsEditingName] = useState(false);
  const [tempName, setTempName] = useState(progress.studentName);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showBadges, setShowBadges] = useState(false);
  const [isOnline, setIsOnline] = useState<boolean>(typeof navigator !== 'undefined' ? navigator.onLine : true);
  const [isCurriculumOpen, setIsCurriculumOpen] = useState(false);
  const [isMobileCurriculumOpen, setIsMobileCurriculumOpen] = useState(false);
  const [expandedMobileUnit, setExpandedMobileUnit] = useState<number | null>(null);

  React.useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const handleSaveName = () => {
    if (tempName.trim()) {
      onChangeName(tempName);
      setIsEditingName(false);
    }
  };

  const badgeIcons = [
    { id: 1, label: "مستكشف نقلة للمناهج الالكترونية", icon: "🔬", color: "bg-natural-green-light text-natural-green border-natural-green" },
    { id: 2, label: "ميكانيكي متميز", icon: "⚙️", color: "bg-natural-yellow text-natural-brown border-natural-brown" },
    { id: 3, label: "كيميائي عبقري", icon: "⚛️", color: "bg-natural-green-pale text-natural-text border-natural-muted" },
    { id: 4, label: "عالم أحياء", icon: "🦁", color: "bg-natural-green-light text-natural-green border-natural-muted" },
    { id: 5, label: "مستزرع خبير", icon: "🌱", color: "bg-natural-yellow text-natural-brown border-natural-sand" },
    { id: 6, label: "حامي البيئة", icon: "🌍", color: "bg-natural-green-pale text-natural-green border-natural-border" },
  ];

  const earnedCount = progress.completedUnits.length;

  const handleMobileNavigate = (view: 'dashboard' | 'lessons' | 'labs' | 'quizzes' | 'teachers' | 'notebook' | 'worksheets') => {
    onNavigate(view);
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="bg-white border-b border-natural-border shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-4">
          
          {/* Logo & Branding */}
          <div className="flex items-center gap-3 cursor-pointer select-none" onClick={() => handleMobileNavigate('dashboard')}>
            <div className="p-2 sm:p-3 bg-natural-green rounded-2xl text-white shadow-sm">
              <GraduationCap className="h-6 w-6 sm:h-8 sm:w-8" id="nav-grad-icon" />
            </div>
            <div className="text-right">
              <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap">
                <h1 className="text-base sm:text-xl font-bold text-natural-green tracking-tight" id="main-title">
                  مادة العلوم الطبيعية
                </h1>
                <div className={`px-2 py-0.5 rounded-full text-[9px] font-bold flex items-center gap-1 border select-none ${
                  isOnline 
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200' 
                    : 'bg-amber-50 text-amber-700 border-amber-200 animate-pulse font-extrabold'
                }`} style={{ width: '0px', height: '0px', padding: 0, border: 0, overflow: 'hidden' }} id="offline-chip">
                  <span className={`h-1 w-1 rounded-full ${isOnline ? 'bg-emerald-500' : 'bg-amber-500'}`}></span>
                  <span>{isOnline ? 'متصل 🟢' : 'بدون اتصال 🌐'}</span>
                </div>
              </div>
              <p className="text-[10px] sm:text-xs font-medium text-natural-muted" id="sub-title">
               نقلة للمناهج الالكترونية • الصف الثاني المتوسط
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-4">
            {/* Curriculum Dropdown (المنهج الدراسي) */}
            <div className="relative" id="curriculum-nav-dropdown">
              <button
                onClick={() => setIsCurriculumOpen(!isCurriculumOpen)}
                style={{ width: '100px', height: '50px' }}
                className={`px-2 py-1 rounded-xl text-[10px] sm:text-xs font-bold flex flex-col justify-center items-center gap-0.5 border transition cursor-pointer ${
                  currentView === 'lessons'
                    ? 'bg-[#E9EDC9] text-[#4A6741] border-[#4A6741] shadow-xs'
                    : 'bg-white hover:bg-natural-green-pale/50 text-[#4A6741] border-natural-border'
                }`}
              >
                <span>📖</span>
                <span>المنهج الدراسي</span>
                <ChevronDown className={`h-3 w-3 text-[#4A6741] transition-transform duration-200 ${isCurriculumOpen ? 'rotate-180' : ''}`} />
              </button>

              {isCurriculumOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setIsCurriculumOpen(false)} />
                  <div className="absolute right-0 mt-2 w-80 bg-white border border-natural-border rounded-2xl shadow-xl z-50 p-2 text-right animate-fade-in max-h-[480px] overflow-y-auto custom-scrollbar">
                    <div className="p-2 border-b border-natural-border mb-2 text-[10px] font-black text-natural-muted">
                      اختر الوحدة ثم الدرس للانتقال السريع:
                    </div>
                    
                    <div className="space-y-2">
                      {curriculumData.map((unit) => (
                        <div key={unit.id} className="border border-natural-border/30 rounded-xl overflow-hidden bg-[#FAFAF7]">
                          {/* Unit Title Header */}
                          <div className="w-full text-right p-2 bg-[#F2F5EB] flex items-center justify-between border-b border-natural-border/40 select-none">
                            <span className="text-[11px] font-black text-emerald-800 truncate max-w-[210px]" title={unit.title}>
                              {unit.title}
                            </span>
                            <span className="text-[9px] bg-emerald-50 text-emerald-700 border border-emerald-100 px-1.5 py-0.5 rounded-full font-bold">
                              {unit.lessons.length} دروس
                            </span>
                          </div>

                          {/* Lessons sub list */}
                          <div className="p-1 bg-white divide-y divide-gray-50">
                            {unit.lessons.map((lesson, lessonIdx) => (
                              <button
                                key={lesson.id}
                                onClick={() => {
                                  setIsCurriculumOpen(false);
                                  if (onNavigateLesson) {
                                    onNavigateLesson(unit.id, lessonIdx);
                                  }
                                }}
                                className="w-full text-right px-3 py-1.5 text-[11px] font-bold text-gray-600 hover:text-emerald-700 hover:bg-natural-green-pale/60 transition flex items-center justify-between gap-1 group cursor-pointer"
                              >
                                <span className="truncate group-hover:translate-x-[-2px] transition-transform">{lesson.title}</span>
                                <span className="text-[9px] text-gray-400 font-mono group-hover:text-emerald-600 font-bold shrink-0">
                                  #{lessonIdx + 1}
                                </span>
                              </button>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Interactive Notebook Button */}
            <button
              onClick={() => onNavigate(currentView === 'notebook' ? 'dashboard' : 'notebook')}
              style={{ width: '100px', height: '50px' }}
              className={`px-2 py-1 rounded-xl text-[10px] sm:text-xs font-bold flex flex-col justify-center items-center gap-0.5 border transition cursor-pointer ${
                currentView === 'notebook'
                  ? 'bg-natural-green text-white border-natural-green shadow-sm'
                  : 'bg-white hover:bg-natural-green-pale/50 text-natural-green border-natural-border'
              }`}
              id="science-notebook-nav-btn"
            >
              <span>📚</span>
              <span>مذكرة </span>
            </button>

            {/* Teacher's Corner Button */}
            <button
              onClick={() => onNavigate(currentView === 'teachers' ? 'dashboard' : 'teachers')}
              style={{ width: '100px', height: '50px' }}
              className={`px-2 py-1 rounded-xl text-[10px] sm:text-xs font-bold flex flex-col justify-center items-center gap-0.5 border transition cursor-pointer ${
                currentView === 'teachers'
                  ? 'bg-natural-brown text-white border-natural-brown shadow-sm'
                  : 'bg-white hover:bg-natural-yellow/40 text-natural-brown border-natural-border'
              }`}
              id="teacher-guide-nav-btn"
            >
              <span>👨‍🏫</span>
              <span> للمعلم</span>
            </button>

            {/* Worksheet Generator Button */}
            <button
              onClick={() => onNavigate(currentView === 'worksheets' ? 'dashboard' : 'worksheets')}
              style={{ width: '100px', height: '50px' }}
              className={`px-2 py-1 rounded-xl text-[10px] sm:text-xs font-bold flex flex-col justify-center items-center gap-0.5 border transition cursor-pointer ${
                currentView === 'worksheets'
                  ? 'bg-natural-green text-white border-natural-green shadow-sm'
                  : 'bg-white hover:bg-[#E9EDC9] text-[#4A6741] border-natural-border'
              }`}
              id="worksheet-generator-nav-btn"
            >
              <span>📄</span>
              <span> أوراق العمل</span>
            </button>

            <div className="bg-natural-green-pale border border-natural-border rounded-xl px-4 py-2 flex items-center gap-3 text-right">
              <div className="text-xs text-natural-muted font-mono">طالب العلم:</div>
              {isEditingName ? (
                <div className="flex items-center gap-1">
                  <input
                    type="text"
                    value={tempName}
                    onChange={(e) => setTempName(e.target.value)}
                    className="border border-natural-border bg-white px-2 py-0.5 rounded text-sm max-w-[120px] focus:outline-none focus:ring-1 focus:ring-natural-green"
                    autoFocus
                  />
                  <button
                    onClick={handleSaveName}
                    className="bg-natural-green text-white px-2.5 py-0.5 rounded text-xs hover:bg-natural-green/90"
                  >
                    حفظ
                  </button>
                </div>
              ) : (
                <div
                  onClick={() => setIsEditingName(true)}
                  className="text-sm font-semibold text-natural-text cursor-pointer hover:text-natural-green transition"
                  title="اضغط لتغيير الاسم"
                >
                  {progress.studentName} ✏️
                </div>
              )}
            </div>

            {/* Achievement counters */}
            <div className="flex items-center gap-3 bg-natural-yellow border border-natural-border rounded-xl px-4 py-2">
              <div className="flex items-center gap-1 text-natural-green font-bold" id="badge-counter">
                <Award className="h-5 w-5 text-natural-green" />
                <span>{earnedCount}</span>
                <span className="text-xs text-natural-muted font-normal">أوسمة</span>
              </div>
              <div className="h-4 w-px bg-natural-border"></div>
              <div className="flex items-center gap-1 text-natural-brown font-bold" id="quiz-counter">
                <Trophy className="h-5 w-5 text-natural-brown" />
                <span>{Object.keys(progress.completedQuizzes).length}</span>
                <span className="text-xs text-natural-muted font-normal font-sans">اختبارات</span>
              </div>
            </div>

            {/* Install App Button */}
            {isInstallable && (
              <button
                onClick={onInstall}
                className="px-3.5 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition cursor-pointer shadow-xs border border-emerald-400"
                title="تثبيت المنصة كتطبيق على هاتف المحمول"
              >
                <Smartphone className="h-4 w-4" />
                <span>تثبيت التطبيق 📱</span>
              </button>
            )}

            {/* Reset Button */}
            <button
              onClick={onReset}
              className="p-2 text-natural-muted hover:text-red-600 hover:bg-red-50/50 rounded-lg transition"
              title="إعادة ضبط التقدم بالكامل"
              id="reset-progress-btn"
            >
              <RefreshCw className="h-4 w-4" />
            </button>
          </div>

          {/* Mobile Menu Toggle Button (Circular with Three Lines) */}
          <div className="flex lg:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-3 bg-natural-green-pale border border-natural-border hover:bg-natural-green-light text-natural-green rounded-full shadow-sm focus:outline-none transition active:scale-95"
              aria-label="القائمة البديلة"
              id="mobile-menu-toggle-btn"
            >
              {isMobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>

        </div>

        {/* Mobile Dropdown Menu Container */}
        {isMobileMenuOpen && (
          <div className="lg:hidden animate-slide-up border-t border-natural-border pb-6 pt-4 space-y-4 text-right">
            {/* Primary Action Buttons */}
            <div className="grid grid-cols-1 gap-2.5">
              {isInstallable && (
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onInstall();
                  }}
                  className="w-full px-4 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-2xl text-sm font-black flex items-center justify-between shadow-md border border-emerald-500 animate-pulse transition-all duration-300"
                >
                  <span>تثبيت المنصة كطالب علم 📱</span>
                  <Smartphone className="h-5 w-5" />
                </button>
              )}

              {/* Mobile Curriculum Collapsible */}
              <div className="w-full bg-white border border-natural-border rounded-2xl overflow-hidden shadow-xs">
                <button
                  onClick={() => setIsMobileCurriculumOpen(!isMobileCurriculumOpen)}
                  className="w-full px-4 py-3 text-sm font-bold flex items-center justify-between text-[#4A6741] bg-[#E9EDC9]/10 cursor-pointer"
                >
                  <div className="flex items-center gap-2">
                    <span>📖</span>
                    <span>المنهج الدراسي</span>
                  </div>
                  <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${isMobileCurriculumOpen ? 'rotate-180' : ''}`} />
                </button>

                {isMobileCurriculumOpen && (
                  <div className="p-2 bg-gray-50 border-t border-natural-border/40 space-y-2 max-h-72 overflow-y-auto custom-scrollbar">
                    {curriculumData.map((unit) => {
                      const isExpanded = expandedMobileUnit === unit.id;
                      return (
                        <div key={unit.id} className="bg-white border border-natural-border/20 rounded-xl overflow-hidden shadow-xs">
                          <button
                            onClick={() => setExpandedMobileUnit(isExpanded ? null : unit.id)}
                            className="w-full text-right p-2.5 bg-[#F2F5EB] flex items-center justify-between border-b border-natural-border/30 cursor-pointer"
                          >
                            <span className="text-xs font-black text-emerald-800 truncate max-w-[200px]">
                              {unit.title}
                            </span>
                            <ChevronDown className={`h-3.5 w-3.5 text-emerald-800 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`} />
                          </button>

                          {isExpanded && (
                            <div className="p-1 divide-y divide-gray-50">
                              {unit.lessons.map((lesson, lessonIdx) => (
                                <button
                                  key={lesson.id}
                                  onClick={() => {
                                    setIsMobileMenuOpen(false);
                                    setIsMobileCurriculumOpen(false);
                                    if (onNavigateLesson) {
                                      onNavigateLesson(unit.id, lessonIdx);
                                    }
                                  }}
                                  className="w-full text-right px-3 py-2 text-[11px] font-bold text-gray-600 hover:bg-natural-green-pale/50 flex items-center justify-between cursor-pointer"
                                >
                                  <span className="truncate">{lesson.title}</span>
                                  <span className="text-[9px] text-gray-400 font-mono font-bold">
                                    #{lessonIdx + 1}
                                  </span>
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              <button
                onClick={() => handleMobileNavigate('notebook')}
                className={`w-full px-4 py-3 rounded-2xl text-sm font-bold flex items-center justify-between border transition ${
                  currentView === 'notebook'
                    ? 'bg-natural-green text-white border-natural-green'
                    : 'bg-white text-natural-green border-natural-border'
                }`}
              >
                <span>مذكرة </span>
                <span>📚</span>
              </button>

              <button
                onClick={() => handleMobileNavigate('teachers')}
                className={`w-full px-4 py-3 rounded-2xl text-sm font-bold flex items-center justify-between border transition ${
                  currentView === 'teachers'
                    ? 'bg-natural-brown text-white border-natural-brown'
                    : 'bg-white text-natural-brown border-natural-border'
                }`}
              >
                <span> للمعلمين</span>
                <span>👨‍🏫</span>
              </button>

              <button
                onClick={() => handleMobileNavigate('worksheets')}
                className={`w-full px-4 py-3 rounded-2xl text-sm font-bold flex items-center justify-between border transition ${
                  currentView === 'worksheets'
                    ? 'bg-natural-green text-white border-natural-green'
                    : 'bg-white text-[#4A6741] border-natural-border'
                }`}
              >
                <span> أوراق العمل</span>
                <span>📄</span>
              </button>
            </div>

            {/* Profile Editing Section */}
            <div className="bg-natural-green-pale border border-natural-border rounded-2xl px-4 py-3">
              <div className="text-xs text-natural-muted font-mono mb-1.5">طالب العلم:</div>
              {isEditingName ? (
                <div className="flex items-center gap-1.5">
                  <input
                    type="text"
                    value={tempName}
                    onChange={(e) => setTempName(e.target.value)}
                    className="border border-natural-border bg-white px-2.5 py-1.5 rounded-xl text-sm w-full focus:outline-none focus:ring-1 focus:ring-natural-green"
                    autoFocus
                  />
                  <button
                    onClick={handleSaveName}
                    className="bg-natural-green text-white px-3.5 py-1.5 rounded-xl text-xs hover:bg-natural-green/90 font-bold shrink-0"
                  >
                    حفظ
                  </button>
                </div>
              ) : (
                <div
                  onClick={() => setIsEditingName(true)}
                  className="text-sm font-bold text-natural-text cursor-pointer hover:text-natural-green transition flex items-center justify-between"
                  title="اضغط لتغيير الاسم"
                >
                  <span>{progress.studentName}</span>
                  <span>✏️</span>
                </div>
              )}
            </div>

            {/* Statistics & Achievement details */}
            <div className="grid grid-cols-2 gap-2.5">
              <div className="flex flex-col items-center justify-center p-3 bg-natural-yellow border border-natural-border rounded-2xl">
                <Award className="h-5 w-5 text-natural-green mb-1" />
                <span className="text-sm font-bold text-natural-green">{earnedCount}</span>
                <span className="text-[10px] text-natural-muted">أوسمة أكاديمية</span>
              </div>
              
              <div className="flex flex-col items-center justify-center p-3 bg-natural-yellow border border-natural-border rounded-2xl">
                <Trophy className="h-5 w-5 text-natural-brown mb-1" />
                <span className="text-sm font-bold text-natural-brown">{Object.keys(progress.completedQuizzes).length}</span>
                <span className="text-[10px] text-natural-muted">اختبارات مجتازة</span>
              </div>
            </div>

            {/* Progress Reset Button */}
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onReset();
              }}
              className="w-full py-3 border border-red-200 hover:bg-red-50 text-red-600 rounded-2xl text-xs font-bold transition flex items-center justify-center gap-2"
            >
              <RefreshCw className="h-4 w-4" />
              <span>إعادة تصفير التقدم الأكاديمي</span>
            </button>
          </div>
        )}

        {/* Badges Drawer */}
        <div className="border-t border-natural-border py-3 flex flex-col gap-2">
          <button
            onClick={() => setShowBadges(!showBadges)}
            className="flex items-center justify-between w-full text-xs font-bold text-natural-muted hover:text-natural-green transition focus:outline-none select-none cursor-pointer"
            id="badges-toggle-btn"
          >
            <div className="flex items-center gap-1.5">
              <span>🏅 الأوسمة الأكاديمية والجوائز المنجزة</span>
              <span className="text-[10px] font-bold bg-natural-green-pale text-natural-green px-2.5 py-0.5 rounded-full">
                {earnedCount} من {badgeIcons.length}
              </span>
            </div>
            <div className="flex items-center gap-1 text-[10px] text-natural-muted font-bold">
              <span>{showBadges ? "اضغط للإخفاء 👁️‍🗨️" : "اضغط لعرض الأوسمة 👁️"}</span>
              {showBadges ? <ChevronUp className="h-4 w-4 text-natural-green" /> : <ChevronDown className="h-4 w-4" />}
            </div>
          </button>

          {showBadges && (
            <div className="flex flex-wrap gap-2 items-center justify-start overflow-x-auto pt-2 animate-slide-up">
              {badgeIcons.map((badge) => {
                const isEarned = progress.completedUnits.includes(badge.id);
                return (
                  <div
                    key={badge.id}
                    className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border transition duration-300 ${
                      isEarned
                        ? `${badge.color} scale-100 shadow-sm`
                        : 'bg-natural-bg text-natural-muted/40 border-natural-border/60 opacity-60'
                    }`}
                    title={isEarned ? `لقد فزت بـ ${badge.label}!` : `أكمل الوحدة ${badge.id} للحصول على هذا الوسام`}
                    id={`badge-item-${badge.id}`}
                  >
                    <span>{badge.icon}</span>
                    <span>{badge.label}</span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
