import React, { useState, useEffect, useCallback } from 'react';
import { Unit } from '../types';
import { ChevronLeft, FlaskConical, CheckCircle, Sparkles, BookOpen, Maximize2, Minimize2 } from 'lucide-react';
import { Unit1Labs } from './labs/Unit1Labs';
import { Unit2Labs } from './labs/Unit2Labs';
import { Unit3Labs } from './labs/Unit3Labs';
import { Unit4Labs } from './labs/Unit4Labs';
import { Unit5Labs } from './labs/Unit5Labs';
import { Unit6Labs } from './labs/Unit6Labs';

// استيراد التجارب المبسطة التي تم تقسيمها في ملفات منفصلة
import { SimplifiedUnit1Lab } from './labs/simplified/SimplifiedUnit1Lab';
import { SimplifiedUnit2Lab } from './labs/simplified/SimplifiedUnit2Lab';
import { SimplifiedUnit3Lab } from './labs/simplified/SimplifiedUnit3Lab';
import { SimplifiedUnit4Lab } from './labs/simplified/SimplifiedUnit4Lab';
import { SimplifiedUnit5Lab } from './labs/simplified/SimplifiedUnit5Lab';
import { SimplifiedUnit6Lab } from './labs/simplified/SimplifiedUnit6Lab';

interface VirtualLabsProps {
  unit: Unit;
  onBack: () => void;
  onCompleteLab: (unitId: number) => void;
}

export const VirtualLabs: React.FC<VirtualLabsProps> = ({ unit, onBack, onCompleteLab }) => {
  const [selectedLessonIndex, setSelectedLessonIndex] = useState<number>(0);
  const [labMode, setLabMode] = useState<'advanced' | 'simplified'>('advanced');
  const [isFullScreen, setIsFullScreen] = useState<boolean>(false);

  // Reset selected lesson when unit changes
  useEffect(() => {
    setSelectedLessonIndex(0);
  }, [unit.id]);

  // Listen for Escape key to exit full-screen
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsFullScreen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Lock body scroll in fullscreen mode to make it immersive
  useEffect(() => {
    if (isFullScreen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isFullScreen]);

  // Mark Virtual Lab as complete for this unit
  const handleComplete = useCallback(() => {
    onCompleteLab(unit.id);
  }, [onCompleteLab, unit.id]);

  // Render the appropriate lab component based on unit.id and pass the current lessonIndex
  const renderLab = () => {
    if (labMode === 'simplified') {
      return (
        <VirtualLabManager
          unitId={unit.id}
          lessonIndex={selectedLessonIndex}
          onComplete={handleComplete}
        />
      );
    }

    switch (unit.id) {
      case 1:
        return <Unit1Labs lessonIndex={selectedLessonIndex} onComplete={handleComplete} />;
      case 2:
        return <Unit2Labs lessonIndex={selectedLessonIndex} onComplete={handleComplete} />;
      case 3:
        return <Unit3Labs lessonIndex={selectedLessonIndex} onComplete={handleComplete} />;
      case 4:
        return <Unit4Labs lessonIndex={selectedLessonIndex} onComplete={handleComplete} />;
      case 5:
        return <Unit5Labs lessonIndex={selectedLessonIndex} onComplete={handleComplete} />;
      case 6:
        return <Unit6Labs lessonIndex={selectedLessonIndex} onComplete={handleComplete} />;
      default:
        return (
          <div className="text-center p-8 text-slate-400">
            مختبر غير متوفر حالياً لهذه الوحدة.
          </div>
        );
    }
  };

  return (
    <div 
      className={`transition-all duration-300 animate-fade-in ${
        isFullScreen 
          ? 'fixed inset-0 bg-[#0F130F] z-50 overflow-y-auto p-4 sm:p-8 flex flex-col w-screen h-screen' 
          : 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8'
      }`} 
      id="labs-container"
    >
      {/* Header with Back/Fullscreen Buttons and Lab Title */}
      <div className={`flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 ${
        isFullScreen ? 'border-b border-[#4A6741]/40 pb-4' : ''
      }`}>
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <button
            onClick={onBack}
            className={`flex items-center gap-1.5 text-sm font-bold px-4 py-2 border rounded-2xl shadow-sm transition animate-fade-in ${
              isFullScreen
                ? 'bg-slate-900 border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800'
                : 'bg-white border-natural-border text-natural-text hover:text-natural-green'
            }`}
            id="labs-back-btn"
          >
            <ChevronLeft className="h-4 w-4 rotate-180" />
            <span>العودة للرئيسية</span>
          </button>

          <button
            onClick={() => setIsFullScreen(!isFullScreen)}
            className={`flex items-center gap-1.5 text-sm font-bold px-4 py-2 border rounded-2xl shadow-sm transition animate-fade-in ${
              isFullScreen
                ? 'bg-emerald-950/80 border-emerald-500/40 text-emerald-400 hover:text-emerald-300 hover:bg-emerald-900'
                : 'bg-white border-natural-border text-slate-700 hover:text-[#4A6741]'
            }`}
          >
            {isFullScreen ? (
              <>
                <Minimize2 className="h-4 w-4" />
                <span>تصغير الشاشة</span>
              </>
            ) : (
              <>
                <Maximize2 className="h-4 w-4" />
                <span>ملء الشاشة</span>
              </>
            )}
          </button>
        </div>
        <div className="text-right">
          <span className={`text-xs font-bold block ${isFullScreen ? 'text-[#E9EDC9]/80' : 'text-natural-muted'}`}>مختبر العلوم الافتراضي التفاعلي</span>
          <h3 className={`text-base sm:text-lg font-bold ${isFullScreen ? 'text-emerald-400' : 'text-natural-green'}`}>
            {unit.title} - التجارب الاستقصائية {isFullScreen && '🖥️ (ملء الشاشة)'}
          </h3>
        </div>
      </div>

      {/* Main Multi-Column Lab Layout */}
      <div className={`grid grid-cols-1 xl:grid-cols-4 gap-6 ${isFullScreen ? 'flex-grow min-h-0' : ''}`}>
        
        {/* Sidebar: Lessons selector & Mode Selector */}
        <div className={`bg-[#1F241E] border border-[#4A6741] p-4 rounded-3xl flex flex-col justify-between gap-6 ${
          isFullScreen ? 'xl:h-full overflow-y-auto' : ''
        }`}>
          <div>
            <h4 className="text-xs font-bold text-[#E9EDC9] uppercase tracking-wider mb-4 border-b border-[#4A6741] pb-2 flex items-center gap-1.5">
              <FlaskConical className="h-4 w-4 text-emerald-400" />
              <span>🧪 اختر تجربة الدرس للبدء</span>
            </h4>
            <div className="space-y-2 max-h-[300px] overflow-y-auto pr-1">
              {unit.lessons.map((lesson, idx) => (
                <button
                  key={lesson.id}
                  onClick={() => setSelectedLessonIndex(idx)}
                  className={`w-full text-right p-3 rounded-2xl text-xs font-bold flex flex-col gap-1 border transition ${
                    selectedLessonIndex === idx
                      ? 'bg-emerald-700 border-emerald-500 text-white shadow-md'
                      : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:bg-slate-800/80 hover:text-slate-200'
                  }`}
                >
                  <span className="text-[10px] text-emerald-400 font-mono">الدرس {idx + 1}</span>
                  <span className="line-clamp-1">{lesson.title}</span>
                </button>
              ))}
            </div>

            {/* Mode Selector */}
            <div className="mt-6 pt-4 border-t border-[#4A6741]/40 space-y-2">
              <span className="text-[11px] text-[#E9EDC9] font-bold block">🔬 نمط المحاكاة التفاعلية:</span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => setLabMode('advanced')}
                  className={`py-2 px-1 rounded-xl text-[10px] font-bold border transition flex flex-col items-center justify-center gap-1 ${
                    labMode === 'advanced'
                      ? 'bg-emerald-600 border-emerald-400 text-white shadow'
                      : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:bg-slate-800'
                  }`}
                >
                  <Sparkles className="h-3.5 w-3.5 text-amber-300" />
                  <span>مختبر مجهري كامل</span>
                </button>
                <button
                  onClick={() => setLabMode('simplified')}
                  className={`py-2 px-1 rounded-xl text-[10px] font-bold border transition flex flex-col items-center justify-center gap-1 ${
                    labMode === 'simplified'
                      ? 'bg-emerald-600 border-emerald-400 text-white shadow'
                      : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:bg-slate-800'
                  }`}
                >
                  <BookOpen className="h-3.5 w-3.5 text-sky-300" />
                  <span>محاكاة الكتاب السريعة</span>
                </button>
              </div>
            </div>
          </div>

          <div className="bg-[#2D332B] p-3 rounded-2xl border border-[#4A6741]/40 text-[10px] text-slate-400 leading-relaxed">
            💡 <strong>ملاحظة إرشادية:</strong> يمكنك الاختيار بين المختبر المجهري المتقدم الغني بالتفاصيل أو محاكاة أرقام وجداول كتاب الطالب ص ٩٨ / ص ٢٢ لجميع الأبواب بنقرة واحدة!
          </div>
        </div>

        {/* Main Lab Screen Area */}
        <div className={`xl:col-span-3 bg-[#2D332B] text-[#FAFAF5] rounded-3xl overflow-hidden border border-[#4A6741] shadow-md flex flex-col ${
          isFullScreen ? 'xl:h-full min-h-0' : ''
        }`}>
          {/* Top Info Strip */}
          <div className="bg-[#1F241E] px-6 py-4 border-b border-[#4A6741] flex flex-col sm:flex-row items-center justify-between gap-4 select-none">
            <div className="flex items-center gap-2">
              <span className="text-xl">🔬</span>
              <div>
                <span className="font-bold text-xs text-natural-sand block">تجربة الدرس النشط:</span>
                <span className="text-sm font-bold text-emerald-300">
                  {unit.lessons[selectedLessonIndex]?.title || 'شريحة غير مخصصة'}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="bg-natural-green-light/10 border border-natural-green-light/20 text-[#E9EDC9] px-3 py-1 rounded-full font-mono text-[10px] font-bold">
                منهج جمهورية السودان - نقلة للمناهج الالكترونية
              </span>
              <button
                onClick={() => setIsFullScreen(!isFullScreen)}
                className="flex items-center gap-1 bg-emerald-950 border border-emerald-500/40 hover:bg-emerald-900 text-emerald-400 hover:text-emerald-300 px-3 py-1.5 rounded-xl text-xs font-bold transition duration-200"
                title={isFullScreen ? 'تصغير الشاشة' : 'ملء الشاشة'}
              >
                {isFullScreen ? (
                  <>
                    <Minimize2 className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">تصغير</span>
                  </>
                ) : (
                  <>
                    <Maximize2 className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">تكبير</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Render Active Lab Experiment Component */}
          <div className="p-6 sm:p-8 flex-grow flex flex-col justify-center items-center">
            {renderLab()}
          </div>
        </div>

      </div>
    </div>
  );
};

interface VirtualLabManagerProps {
  unitId: number;
  lessonIndex: number;
  onComplete: () => void;
}

export const VirtualLabManager: React.FC<VirtualLabManagerProps> = ({ unitId, lessonIndex, onComplete }) => {
  const renderActiveLab = () => {
    switch (unitId) {
      case 1:
        return <SimplifiedUnit1Lab lessonIndex={lessonIndex} onComplete={onComplete} />;
      case 2:
        return <SimplifiedUnit2Lab lessonIndex={lessonIndex} onComplete={onComplete} />;
      case 3:
        return <SimplifiedUnit3Lab lessonIndex={lessonIndex} onComplete={onComplete} />;
      case 4:
        return <SimplifiedUnit4Lab lessonIndex={lessonIndex} onComplete={onComplete} />;
      case 5:
        return <SimplifiedUnit5Lab lessonIndex={lessonIndex} onComplete={onComplete} />;
      case 6:
        return <SimplifiedUnit6Lab lessonIndex={lessonIndex} onComplete={onComplete} />;
      default:
        return (
          <div className="text-center p-8 text-slate-400">
            مختبر غير متوفر حالياً لهذه الوحدة.
          </div>
        );
    }
  };

  return (
    <div className="w-full bg-[#222720] border border-[#4A6741] p-5 sm:p-6 rounded-2xl text-right font-sans shadow-inner">
      {renderActiveLab()}

      {/* =========================================================================
          زر التأكيد وحفظ البيانات في تقرير الطالب (مشترك لكل الأبواب)
          ========================================================================= */}
      <div className="mt-5 pt-4 border-t border-[#4A6741]/30 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="text-right">
          <span className="text-[10px] text-slate-400 block">منصة نقلة للمناهج الالكترونية التفاعلية للعلوم</span>
          <span className="text-xs text-emerald-400 font-bold">
            تجربة الدرس {lessonIndex + 1} - معتمدة للمنهج الدراسي السوداني المتوسط
          </span>
        </div>
        <button
          onClick={onComplete}
          className="bg-emerald-600 hover:bg-emerald-700 hover:scale-[1.02] text-white py-2.5 px-6 text-xs font-black rounded-xl transition shadow-lg flex items-center gap-1.5 w-full sm:w-auto justify-center"
        >
          <CheckCircle className="h-4 w-4" />
          <span>حفظ التقرير والتقدم في المنهج 📝</span>
        </button>
      </div>
    </div>
  );
};
