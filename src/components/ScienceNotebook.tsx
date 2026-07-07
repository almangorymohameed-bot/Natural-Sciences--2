import React, { useState, useEffect } from 'react';
import { BookOpen, Compass, Settings, Atom, Leaf, Globe, ChevronRight, ChevronLeft, Volume2, User, ArrowLeft, X, Maximize2, Minimize2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { notebookLmDataMap } from '../data/notebookLmData';
import { NotebookSlideRenderer } from './NotebookSlideRenderer';

interface ScienceNotebookProps {
  onBack: () => void;
}

export const ScienceNotebook: React.FC<ScienceNotebookProps> = ({ onBack }) => {
  const [selectedUnit, setSelectedUnit] = useState<number>(1);
  const [activeSlideIndex, setActiveSlideIndex] = useState<number>(0);
  const [activeTab, setActiveTab] = useState<'content' | 'qa'>('content');
  const [isFlipBookMode, setIsFlipBookMode] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [isDesktop, setIsDesktop] = useState<boolean>(typeof window !== 'undefined' ? window.innerWidth >= 1024 : true);
  const [scale, setScale] = useState<number>(1);

  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Sync fullscreen state with native fullscreen
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  // Dynamic scaling for flipbook mode to fit any screen perfectly
  useEffect(() => {
    if (!isFlipBookMode) return;
    const updateScale = () => {
      const isLargeScreen = window.innerWidth >= 1024;
      const topBarHeight = 80;
      const bottomBarHeight = 80;
      const horizontalPadding = isLargeScreen ? 180 : 30; // space for navigation arrows and margins
      const verticalPadding = 20;

      const availWidth = window.innerWidth - horizontalPadding;
      const availHeight = window.innerHeight - topBarHeight - bottomBarHeight - verticalPadding;

      const baseWidth = (activeSlideIndex === 0 || !isLargeScreen) ? 450 : 960;
      const baseHeight = 600;

      const scaleX = availWidth / baseWidth;
      const scaleY = availHeight / baseHeight;
      let newScale = Math.min(scaleX, scaleY);
      
      if (newScale > 1.1) newScale = 1.1;
      if (newScale < 0.35) newScale = 0.35;
      setScale(newScale);
    };

    updateScale();
    window.addEventListener('resize', updateScale);
    window.addEventListener('orientationchange', updateScale);
    return () => {
      window.removeEventListener('resize', updateScale);
      window.removeEventListener('orientationchange', updateScale);
    };
  }, [isFlipBookMode, isDesktop, activeSlideIndex]);

  // Notebook Units and Slides structured exactly from the PDF files
  const unitsData = [
    {
      id: 1,
      title: 'طبيعة العلم: تساؤل، واستقصاء، وتعلم',
      subtitle: 'دفتر العلوم التفاعلي - دليلك البصري لفهم كيف يعمل العلماء',
      color: 'bg-emerald-600',
      textColor: 'text-emerald-700',
      borderColor: 'border-emerald-200',
      icon: <Compass className="h-6 w-6" />,
      slides: [
        { title: 'دفتر العلوم التفاعلي', type: 'cover' },
        { title: 'حدود المعرفة: ما هو العلم؟ وما الذي يقع خارجه؟' },
        { title: 'لماذا لا يقدم العلم إجابات قاطعة دائماً؟' },
        { title: 'الطريقة العلمية: خريطة طريق لا تتوقف' },
        { title: 'لغز الصندوق المغلق: الفرق بين الملاحظة والفرضية' },
        { title: 'اختبار الفرضية والوصول إلى الاستدلال' },
        { title: 'القواعد الكبرى: النظرية العلمية مقابل القانون العلمي' },
        { title: 'كل شيء مترابط: النظم في العلوم' },
        { title: 'شجرة العلوم: فروع العلم الأساسية' },
        { title: 'نظرة عن قرب: العلوم الفيزيائية' },
        { title: 'العلم والتكنولوجيا: من المعرفة إلى التطبيق' },
        { title: 'دورة التقدم البشري' }
      ]
    },
    {
      id: 2,
      title: 'الآلات البسيطة والشغل والمكائن',
      subtitle: 'مفكرة المخترع الشاب - كيف نخدع الفيزياء لنسهل حياتنا اليومية؟',
      color: 'bg-amber-600',
      textColor: 'text-amber-700',
      borderColor: 'border-amber-200',
      icon: <Settings className="h-6 w-6" />,
      slides: [
        { title: 'مفكرة المخترع الشاب', type: 'cover' },
        { title: 'الجهد لا يساوي الشغل دائماً!' },
        { title: 'القاعدة الذهبية: كيف نحسب الشغل؟' },
        { title: 'الآلات البسيطة: أدواتنا السحرية لمضاعفة القوة' },
        { title: 'الأداة [1]: البكرة (Pulley) - بطلة تغيير الاتجاه' },
        { title: 'الأداة [2]: الرافعة - أقدم اختراعات البشرية' },
        { title: 'مصفوفة الروافع: أين تقع نقطة الارتكاز؟' },
        { title: 'الأداة [3]: العجلة والمحور (الدوران الذكي)' },
        { title: 'الأداة [4]: المستوى المائل - الخدعة الهندسية لتخفيف الأثقال' },
        { title: 'الأداة [5]: الإسفين (Wedge)' },
        { title: 'الفيزياء في الطبيعة: الأسنان كآلات قاطعة' },
        { title: 'الأداة [6]: المسمار اللولبي - الطريق الجبلي الملتف' },
        { title: 'الآلات المركبة: اتحاد القوى لإنجاز المهام المعقدة' },
        { title: 'شجرة الآلات: خريطة مفاهيم المخترع' },
        { title: 'تحدي المخترع النهائي: اختبر أدواتك' }
      ]
    },
    {
      id: 3,
      title: 'تركيب المادة وبنية الذرة',
      subtitle: 'مخطط هندسة الكون - رحلة إلى عالم الأجسام متناهية الصغر والذرات',
      color: 'bg-[#4361EE]',
      textColor: 'text-[#4361EE]',
      borderColor: 'border-indigo-200',
      icon: <Atom className="h-6 w-6" />,
      slides: [
        { title: 'مخطط هندسة الكون', type: 'cover' },
        { title: 'لغز المادة الأولى من فلاسفة الإغريق' },
        { title: 'تطور المفهوم وتاريخ الذرة (1808 - 1897)' },
        { title: 'صدمة رذرفورد وتجربة رقاقة الذهب (1911)' },
        { title: 'المدارات الثابتة لنيلز بوهر (1913)' },
        { title: 'مصفوفة تطور الذرة المقارن' },
        { title: 'النموذج الذري الحديث للجسيمات (1932)' },
        { title: 'شفرة الذرة: العدد الذري والكتلي' },
        { title: 'السلالم الموسيقية لتوزيع الإلكترونات' },
        { title: 'تطبيق التوزيع الإلكتروني (الفلور والكالسيوم)' },
        { title: 'سر التفاعلات الكيميائية: البحث عن الرقم 8' },
        { title: 'اختلال التوازن: ولادة الأيون المستقر' },
        { title: 'الكاتيون والأنيون (الأيونات الموجبة والسالبة)' },
        { title: 'الصورة الكاملة لتركيب المادة الكونية' }
      ]
    },
    {
      id: 4,
      title: 'الحبليات والفقاريات بالمملكة الحيوانية',
      subtitle: 'دليل المستكشف في علم الحيوان والفقاريات وتكيفها المدهش',
      color: 'bg-rose-600',
      textColor: 'text-rose-700',
      borderColor: 'border-rose-200',
      icon: <User className="h-6 w-6" />,
      slides: [
        { title: 'دليل المستكشف للفقاريات', type: 'cover' },
        { title: 'القاعدة الأساسية: ما هي الحبليات؟' },
        { title: 'الفروع الخمسة للفقاريات المقررة' },
        { title: 'الأسماك: أسياد المياه وتكيفها التنفسي' },
        { title: 'تصنيف الأسماك: العظمية مقابل الغضروفية' },
        { title: 'البرمائيات: حياة مزدوجة وتطور حسي' },
        { title: 'الزواحف: قاهرو الجفاف والبيض الجلدي' },
        { title: 'الميزان الحراري: الدم الحار مقابل البارد' },
        { title: 'الطيور: هندسة الطيران المذهلة وهيكلها الخفيف' },
        { title: 'التنوع البيئي والسلسلة الغذائية للطيور' },
        { title: 'الثدييات: الدفء والرعاية الفائقة للصغار' },
        { title: 'تنوع الثدييات والاستثناءات المدهشة' },
        { title: 'الأهمية الاقتصادية والبيئية للفقاريات بالبلاد' },
        { title: 'دليل الاختبار: جدول المقارنة الشامل' },
        { title: 'التقييم الذاتي: هل أنت مستعد للاختبار?' }
      ]
    },
    {
      id: 5,
      title: 'أجزاء النبات ووظائف أعضائه',
      subtitle: 'المصنع الحي - آلية البناء الضوئي، والتنفس الخلوي، والنقل المائي',
      color: 'bg-green-600',
      textColor: 'text-green-700',
      borderColor: 'border-green-200',
      icon: <Leaf className="h-6 w-6" />,
      slides: [
        { title: 'المصنع الحي وأسرار حياة النبات', type: 'cover' },
        { title: 'الأوراق: ألواح الطاقة الشمسية الطبيعية' },
        { title: 'البناء الضوئي: خط الإنتاج الأول للطاقة' },
        { title: 'دورة الطاقة: شحن البطارية وتفريغها' },
        { title: 'جدول تشخيص البناء الضوئي والتنفس الخلوي' },
        { title: 'غرفة المراقبة: قياس كفاءة إنتاج الأكسجين' },
        { title: 'لوحة التحكم الخارجية: الضوء وغاز الكربون' },
        { title: 'لوحة التحكم الخارجية: درجة الحرارة المثلى للإنتاج' },
        { title: 'شبكة الطرق السريعة: أوعية الخشب واللحاء' },
        { title: 'تحدي الجاذبية: قوة النتح الساحبة المستمرة' },
        { title: 'توزيع الإنتاج: فرضية تدفق الضغط للعالم مونش' },
        { title: 'المخطط المعماري 1: الجذور (بوابات الدخول)' },
        { title: 'المخطط المعماري 2: الساق (المحور الناقل)' },
        { title: 'المخطط المعماري 3: الورقة (أرضية المصنع)' },
        { title: 'المخطط الشامل: خريطة المفاهيم للوحدة' }
      ]
    },
    {
      id: 6,
      title: 'علم البيئة وتوازن الأنظمة الحيوية',
      subtitle: 'توازن الطبيعة وتحديات كوكبنا البيئية ومكافحة التصحر والزحف',
      color: 'bg-teal-600',
      textColor: 'text-teal-700',
      borderColor: 'border-teal-200',
      icon: <Globe className="h-6 w-6" />,
      slides: [
        { title: 'توازن الطبيعة وتحديات كوكبنا البيئية', type: 'cover' },
        { title: 'خريطة الوحدة الكبرى: ماذا سنتعلم؟' },
        { title: 'دورات المادة: الآلة الطبيعية التي لا تتوقف' },
        { title: 'دورة الماء: شريان الحياة العذب' },
        { title: 'دورة الكربون: تبادل العناصر العضوية' },
        { title: 'دورة النيتروجين: بكتيريا الرايزوبيوم وتثبيت البروتين' },
        { title: 'تكامل دورات الطبيعة (كل شيء مترابط)' },
        { title: 'المشكلات البيئية: التدخل البشري والاختلال' },
        { title: 'التصحر وزحف الرمال وتدهور الأراضي' },
        { title: 'إزالة الغابات وفقدان الرئة الخضراء' },
        { title: 'فقدان التنوع الحيوي وانهيار شبكة الحياة' },
        { title: 'ملخص المشكلات البيئية (دليل المراجعة السريعة)' },
        { title: 'كيف نحمي كوكبنا؟ حلول إعادة التوازن والمحميات' },
        { title: 'أنت جزء من الحل للغد الأخضر!' }
      ]
    }
  ];

  const currentUnitData = unitsData.find(u => u.id === selectedUnit) || unitsData[0];
  const currentSlide = currentUnitData.slides[activeSlideIndex] || currentUnitData.slides[0];

  // Load NotebookLM podcast dialog from key if available
  const currentUnitKeyMap: Record<number, string> = {
    1: "1-1",
    2: "2-1",
    3: "3-1",
    4: "4-1",
    5: "1-8", // placeholder or mapping
    6: "6-6"
  };

  const podcastData = notebookLmDataMap[currentUnitKeyMap[selectedUnit]];

  const handleNextSlide = () => {
    const maxIndex = currentUnitData.slides.length - 1;
    if (isDesktop && isFlipBookMode) {
      if (activeSlideIndex === 0) {
        setActiveSlideIndex(1);
      } else if (activeSlideIndex < maxIndex - 1) {
        setActiveSlideIndex(prev => Math.min(prev + 2, maxIndex));
      }
    } else {
      if (activeSlideIndex < maxIndex) {
        setActiveSlideIndex(prev => prev + 1);
      }
    }
  };

  const handlePrevSlide = () => {
    if (isDesktop && isFlipBookMode) {
      if (activeSlideIndex === 1) {
        setActiveSlideIndex(0);
      } else if (activeSlideIndex > 1) {
        setActiveSlideIndex(prev => Math.max(1, prev - 2));
      }
    } else {
      if (activeSlideIndex > 0) {
        setActiveSlideIndex(prev => prev - 1);
      }
    }
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch((err) => {
        console.warn(`Fullscreen not supported or blocked: ${err.message}`);
      });
    } else {
      document.exitFullscreen().catch(() => {});
    }
  };

  // Keyboard navigation for Flip Book
  useEffect(() => {
    if (!isFlipBookMode) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        handlePrevSlide();
      } else if (e.key === 'ArrowLeft' || e.key === ' ') {
        e.preventDefault();
        handleNextSlide();
      } else if (e.key === 'Escape') {
        setIsFlipBookMode(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isFlipBookMode, activeSlideIndex, selectedUnit, isDesktop]);

  const handleSelectUnitChange = (unitId: number) => {
    setSelectedUnit(unitId);
    setActiveSlideIndex(0);
  };

  if (isFlipBookMode) {
    const nextSlide = currentUnitData.slides[activeSlideIndex + 1];
    
    // Color mappings for active unit cover and spine
    const getUnitBgClass = (id: number) => {
      switch (id) {
        case 1: return 'from-emerald-800 to-emerald-950 border-emerald-600 text-emerald-800';
        case 2: return 'from-amber-700 to-amber-900 border-amber-500 text-amber-800';
        case 3: return 'from-[#2F4AD4] to-[#121A80] border-indigo-500 text-indigo-800';
        case 4: return 'from-rose-800 to-rose-950 border-rose-600 text-rose-800';
        case 5: return 'from-green-800 to-green-950 border-green-600 text-green-800';
        case 6: return 'from-teal-800 to-teal-950 border-teal-600 text-teal-800';
        default: return 'from-emerald-800 to-emerald-950 border-emerald-600 text-emerald-800';
      }
    };

    return (
      <div 
        className="fixed inset-0 bg-stone-950 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-stone-800 via-stone-900 to-black z-50 flex flex-col justify-between overflow-hidden font-sans select-none text-right text-stone-800 animate-fade-in"
        dir="rtl"
        id="fullscreen-flipbook"
      >
        {/* Top Control Bar */}
        <div className="bg-stone-900/60 backdrop-blur-md border-b border-white/5 px-6 py-4 flex items-center justify-between select-none z-40">
          <div className="hidden md:flex items-center gap-3">
            <div className="p-2 bg-amber-500 text-white rounded-xl shadow-md">
              <BookOpen className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-white text-sm font-black flex items-center gap-2">
                <span>المفكرة الاستقصائية المصورة</span>
                <span className="text-[10px] bg-amber-500/20 text-amber-400 border border-amber-500/30 px-2.5 py-0.5 rounded-full">وضع فليب بوك</span>
              </h3>
              <p className="text-stone-400 text-[10px] mt-0.5 font-bold">{currentUnitData.title}</p>
            </div>
          </div>

          {/* Quick Page Info */}
          <div className="bg-stone-800/80 border border-stone-700/50 text-stone-300 px-4 py-1.5 rounded-full text-xs font-black">
            {activeSlideIndex === 0 ? (
              <span>الغلاف الخارجي</span>
            ) : isDesktop ? (
              <span>الصفحات {activeSlideIndex} و {Math.min(activeSlideIndex + 1, currentUnitData.slides.length)} من {currentUnitData.slides.length}</span>
            ) : (
              <span>الصفحة {activeSlideIndex + 1} من {currentUnitData.slides.length}</span>
            )}
          </div>

          {/* Right side controls (Fullscreen and Close) */}
          <div className="flex items-center gap-2">
            <button
              onClick={toggleFullscreen}
              className="p-2 bg-stone-800 hover:bg-stone-700 text-stone-300 rounded-xl transition cursor-pointer border border-stone-700/50"
              title="ملء الشاشة"
            >
              {isFullscreen ? <Minimize2 className="h-4.5 w-4.5" /> : <Maximize2 className="h-4.5 w-4.5" />}
            </button>
            <button
              onClick={() => setIsFlipBookMode(false)}
              className="p-2 bg-red-600/95 hover:bg-red-500 text-white rounded-xl transition flex items-center gap-1.5 cursor-pointer shadow-md text-xs font-black border border-red-500/50"
            >
              <X className="h-4.5 w-4.5" />
              <span className="hidden md:inline">إغلاق الكتاب</span>
            </button>
          </div>
        </div>

        {/* Book Outer Wrapper - The Desk */}
        <div className="flex-1 flex items-center justify-center p-4 relative overflow-hidden">
          
          {/* Wooden/Leather Desk Details */}
          <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:16px_16px]" />

          {/* Right edge Bookmark Tabs (Unit selection) */}
          {isDesktop && (
            <div className="absolute right-2 top-1/2 -translate-y-1/2 flex flex-col gap-2.5 z-40">
              {unitsData.map((unit) => {
                const isCurrent = selectedUnit === unit.id;
                return (
                  <button
                    key={unit.id}
                    onClick={() => {
                      setSelectedUnit(unit.id);
                      setActiveSlideIndex(0);
                    }}
                    className={`flex items-center justify-end px-3 py-3 rounded-l-2xl text-white font-black text-[11px] transition-all duration-300 shadow-[2px_4px_8px_rgba(0,0,0,0.4)] hover:-translate-x-1 border-l border-y border-white/10 cursor-pointer origin-right w-28 md:w-32 ${
                      isCurrent 
                        ? `${unit.color} translate-x-0 border-r-4 border-r-amber-400 pr-5` 
                        : 'bg-stone-800/90 hover:bg-stone-700/90 translate-x-2'
                    }`}
                  >
                    <span className="truncate">وحدة {unit.id}</span>
                  </button>
                );
              })}
            </div>
          )}

          {/* Left Navigation Arrow */}
          <button
            onClick={handleNextSlide}
            disabled={activeSlideIndex === currentUnitData.slides.length - 1}
            className={`absolute left-4 md:left-8 top-1/2 -translate-y-1/2 p-4 rounded-full border shadow-lg transition-all duration-300 z-40 cursor-pointer ${
              activeSlideIndex === currentUnitData.slides.length - 1
                ? 'bg-stone-800/20 text-stone-600 border-stone-800/30 cursor-not-allowed'
                : 'bg-stone-800/90 hover:bg-amber-500 hover:text-white border-stone-700 text-stone-200 hover:scale-110 active:scale-95 shadow-[0_10px_25px_-5px_rgba(0,0,0,0.5)]'
            }`}
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          {/* Right Navigation Arrow */}
          <button
            onClick={handlePrevSlide}
            disabled={activeSlideIndex === 0}
            className={`absolute right-4 md:right-8 top-1/2 -translate-y-1/2 p-4 rounded-full border shadow-lg transition-all duration-300 z-40 cursor-pointer ${
              activeSlideIndex === 0
                ? 'bg-stone-800/20 text-stone-600 border-stone-800/30 cursor-not-allowed'
                : 'bg-stone-800/90 hover:bg-amber-500 hover:text-white border-stone-700 text-stone-200 hover:scale-110 active:scale-95 shadow-[0_10px_25px_-5px_rgba(0,0,0,0.5)]'
            }`}
          >
            <ChevronRight className="h-6 w-6" />
          </button>

          {/* The Flip Book container */}
          <div className="w-full max-w-[1040px] h-[80vh] md:h-[75vh] flex items-center justify-center relative">
            <div
              style={{
                transform: `scale(${scale})`,
                transformOrigin: 'center center',
                transition: 'transform 0.1s ease-out',
                width: (activeSlideIndex === 0 || !isDesktop) ? '450px' : '960px',
                height: '600px',
                maxWidth: '100%',
                maxHeight: '100%',
              }}
              className="flex items-center justify-center relative shrink-0"
            >
              <AnimatePresence mode="wait">
                {activeSlideIndex === 0 ? (
                  /* CLOSED COVER VIEW */
                  <motion.div
                    key="cover-closed"
                    initial={{ opacity: 0, scale: 0.94, rotateY: -10 }}
                    animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                    exit={{ opacity: 0, scale: 0.94, rotateY: 10 }}
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                    onClick={handleNextSlide}
                    className={`w-full h-full rounded-3xl border-4 border-double shadow-[0_30px_60px_rgba(0,0,0,0.7),inset_0_2px_4px_rgba(255,255,255,0.2)] bg-gradient-to-br ${getUnitBgClass(selectedUnit)} p-6 flex flex-col justify-between text-center relative cursor-pointer group transform hover:scale-[1.02] hover:-rotate-1 transition-all duration-300`}
                  >
                  {/* Embossed leather borders and gold highlights */}
                  <div className="absolute inset-2 border border-amber-300/20 rounded-2xl pointer-events-none" />
                  
                  {/* Bakht er-Ruda Emblem Mockup */}
                  <div className="flex flex-col items-center select-none pt-4">
                    <span className="text-[10px] text-amber-300/75 font-black uppercase tracking-wider">جمهورية السودان • وزارة التربية والتعليم</span>
                    <span className="text-[11px] text-amber-200/90 font-extrabold mt-0.5">معهد التربية نقلة للمناهج الالكترونية التفاعلي</span>
                    <div className="w-8 h-0.5 bg-gradient-to-r from-transparent via-amber-400 to-transparent my-2" />
                  </div>

                  {/* Central Album Area */}
                  <div className="my-auto space-y-4">
                    <div className="w-36 h-36 mx-auto rounded-full overflow-hidden shadow-2xl border-4 border-white/90 transform rotate-2 group-hover:rotate-0 transition-transform duration-500 bg-white flex items-center justify-center p-1.5">
                      <NotebookSlideRenderer unitId={selectedUnit} slideIndex={0} title={currentSlide.title} onlyImg={true} />
                    </div>
                    <div>
                      <span className="bg-amber-400/20 text-amber-300 border border-amber-400/30 px-3 py-1 rounded-full text-[10px] font-black uppercase inline-block">
                        الوحدة {selectedUnit}
                      </span>
                      <h2 className="text-xl md:text-2xl font-black text-white mt-3 leading-snug drop-shadow-md text-center max-w-sm mx-auto">{currentUnitData.title}</h2>
                    </div>
                  </div>

                  {/* Cover Footer */}
                  <div className="pb-4 select-none">
                    <span className="text-amber-200/80 text-[10px] font-bold block mb-1">تأليف المنهج المقرّر بنقلة للمناهج الالكترونية</span>
                    <div className="inline-flex items-center gap-1 bg-white/10 hover:bg-white/15 text-white text-xs px-4 py-2.5 rounded-full font-black shadow-sm transition group-hover:scale-105 active:scale-95">
                      <span>📖 انقر لفتح المفكرة الاستقصائية</span>
                    </div>
                  </div>

                  {/* Bookmark ribbon hanging below */}
                  <div className="absolute bottom-[-18px] right-12 w-6 h-12 bg-amber-400 shadow-md rounded-b-md z-10 pointer-events-none origin-top transition-transform group-hover:scale-y-110" />
                </motion.div>
              ) : (
                /* OPEN PAGES VIEW (SPREADS) */
                <motion.div
                  key={`spread-${activeSlideIndex}`}
                  initial={{ opacity: 0, scale: 0.98, rotateY: isDesktop ? -4 : 0 }}
                  animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                  exit={{ opacity: 0, scale: 0.98, rotateY: isDesktop ? 4 : 0 }}
                  transition={{ duration: 0.45, ease: "easeInOut" }}
                  className="w-full h-full flex flex-col lg:flex-row relative bg-stone-900/40 rounded-3xl p-1 shadow-2xl"
                >
                  {isDesktop ? (
                    /* DUAL PAGE DISPLAY (Desktop) */
                    <div className="flex w-full h-full relative" dir="rtl">
                      
                      {/* Spiral Rings down the middle crease */}
                      <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-2 z-30 flex flex-col justify-between py-6 pointer-events-none">
                        {Array.from({ length: 9 }).map((_, i) => (
                          <div key={i} className="relative w-12 h-5 -left-5">
                            {/* Metallic Ring Loop */}
                            <div className="absolute inset-0 border-2 border-stone-400 bg-gradient-to-r from-stone-300 via-stone-100 to-stone-400 rounded-full shadow-[0_3px_5px_rgba(0,0,0,0.3)]" />
                            {/* Sheet punctures / holes */}
                            <div className="absolute left-1.5 top-1.5 w-1.5 h-2 bg-stone-950/70 rounded-full" />
                            <div className="absolute right-1.5 top-1.5 w-1.5 h-2 bg-stone-950/70 rounded-full" />
                          </div>
                        ))}
                      </div>

                      {/* Right Page (Page N - First page of open spread) */}
                      <div className="w-1/2 h-full bg-[#FCFAF5] shadow-[-10px_10px_25px_rgba(0,0,0,0.4)] rounded-r-[2rem] rounded-l-md border-r border-stone-200/50 flex flex-col justify-between p-8 relative overflow-y-auto">
                        
                        {/* Red vertical margin line for Arabic lined notebook */}
                        <div className="absolute top-0 bottom-0 right-12 w-[1px] bg-red-200/50 pointer-events-none" />
                        
                        {/* Content */}
                        <div className="flex-grow z-10 flex flex-col justify-center">
                          <NotebookSlideRenderer 
                            unitId={selectedUnit} 
                            slideIndex={activeSlideIndex} 
                            title={currentSlide.title} 
                          />
                        </div>

                        {/* Page Footer */}
                        <div className="border-t border-stone-200/60 pt-4 mt-4 flex items-center justify-between text-[10px] text-stone-500 font-bold select-none z-10">
                          <span className="font-mono">صفحة {activeSlideIndex}</span>
                          <span>كتاب العلوم الطبيعية التفاعلي</span>
                        </div>
                      </div>

                      {/* Left Page (Page N+1) */}
                      <div className="w-1/2 h-full bg-[#FCFAF5] shadow-[10px_10px_25px_rgba(0,0,0,0.4)] rounded-l-[2rem] rounded-r-md border-l border-stone-200/50 flex flex-col justify-between p-8 relative overflow-y-auto">
                        
                        {/* Red vertical margin line */}
                        <div className="absolute top-0 bottom-0 left-12 w-[1px] bg-red-200/50 pointer-events-none" />

                        {/* Content */}
                        <div className="flex-grow z-10 flex flex-col justify-center">
                          {nextSlide ? (
                            <NotebookSlideRenderer 
                              unitId={selectedUnit} 
                              slideIndex={activeSlideIndex + 1} 
                              title={nextSlide.title} 
                            />
                          ) : (
                            /* Blank notebook pages style with nice prompt */
                            <div className="h-full flex flex-col justify-between p-4 text-right font-bold text-stone-500/80">
                              <div className="space-y-4">
                                <h4 className="text-sm font-black text-stone-700 border-b border-stone-200 pb-2 flex items-center gap-2 select-none">
                                  <span>📝</span>
                                  <span>مفكرة وقلم المستكشف الصغير</span>
                                </h4>
                                <p className="text-xs leading-relaxed">لقد أكملت جميع صفحات هذه الوحدة العلمية بتميز. رائع جداً!</p>
                                <div className="border-b border-dashed border-stone-300 pb-2 text-[11px] select-none text-stone-400">✍️ اكتب استنتاجاتك وتجاربك الخاصة هنا...</div>
                                <div className="border-b border-dashed border-stone-300 pb-2 h-6" />
                                <div className="border-b border-dashed border-stone-300 pb-2 h-6" />
                                <div className="border-b border-dashed border-stone-300 pb-2 h-6" />
                                <div className="border-b border-dashed border-stone-300 pb-2 h-6" />
                              </div>
                              <div className="text-center text-[10px] bg-amber-50 border border-amber-200 p-2 rounded-xl text-amber-900 select-none">
                                📌 تذكر دائماً: "العلم صيدٌ والكتابة قيدُه، قيّد صيودك بالحبال الواثقة!"
                              </div>
                            </div>
                          )}
                        </div>

                        {/* Page Footer */}
                        <div className="border-t border-stone-200/60 pt-4 mt-4 flex items-center justify-between text-[10px] text-stone-500 font-bold select-none z-10">
                          <span>دفتر العلوم مدرسة نقلة للمناهج الالكترونية</span>
                          <span className="font-mono">صفحة {activeSlideIndex + 1}</span>
                        </div>
                      </div>

                    </div>
                  ) : (
                    /* SINGLE PAGE DISPLAY (Mobile) */
                    <div className="w-full h-full bg-[#FCFAF5] shadow-[0_15px_35px_rgba(0,0,0,0.5)] rounded-2xl flex flex-col justify-between p-6 overflow-y-auto">
                      <div className="flex-grow flex flex-col justify-center">
                        <NotebookSlideRenderer 
                          unitId={selectedUnit} 
                          slideIndex={activeSlideIndex} 
                          title={currentSlide.title} 
                        />
                      </div>
                      <div className="border-t border-stone-200/60 pt-4 mt-4 flex items-center justify-between text-[10px] text-stone-500 font-bold select-none">
                        <span className="font-mono">صفحة {activeSlideIndex + 1} من {currentUnitData.slides.length}</span>
                        <span>مفكرة العلوم التفاعلية</span>
                      </div>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Bottom Navigation Bar */}
        <div className="bg-stone-900/60 backdrop-blur-md border-t border-white/5 px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4 select-none z-40 text-stone-400 text-xs">
          {/* Swipe/Keyboard guides */}
          <div className="flex items-center gap-2">
            <span className="font-bold text-amber-500">✨ تلميح ذكي:</span>
            <span>استخدم أزرار الأسهم في لوحة المفاتيح <span className="bg-stone-800 text-stone-200 px-1.5 py-0.5 rounded font-mono font-bold mx-0.5">←</span> و <span className="bg-stone-800 text-stone-200 px-1.5 py-0.5 rounded font-mono font-bold mx-0.5">→</span> للتصفح الفوري.</span>
          </div>

          {/* Progress Indicator and slider */}
          <div className="flex items-center gap-3 w-full sm:w-auto max-w-sm">
            <span>التقدم:</span>
            <div className="flex-1 min-w-[150px] bg-stone-800 h-2 rounded-full overflow-hidden relative">
              <div 
                className="bg-amber-500 h-full transition-all duration-300"
                style={{ width: `${((activeSlideIndex + 1) / currentUnitData.slides.length) * 100}%` }}
              />
            </div>
            <span className="font-mono">{Math.round(((activeSlideIndex + 1) / currentUnitData.slides.length) * 100)}%</span>
          </div>

          {/* Quick instructions */}
          <div className="hidden sm:block">
            <span>تأليف معهد التربية بنقلة للمناهج الالكترونية © 2026</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in text-right" dir="rtl" id="science-notebook-view">
      
      {/* Back Button & Title */}
      <div className="flex items-center justify-between border-b border-natural-border pb-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-natural-green text-white rounded-2xl shadow-sm">
            <BookOpen className="h-7 w-7" />
          </div>
          <div>
            <h2 className="text-2xl font-black text-natural-green">مذكرة </h2>
            <p className="text-xs text-natural-muted mt-1 leading-relaxed">
              دفتر العلوم التفاعلي المستند بالكامل إلى كتيبات وأوراق نقلة للمناهج الالكترونية لمساعدة الطالب السوداني على ترسيخ الفكر الاستقصائي البصري.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsFlipBookMode(true)}
            className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white border border-amber-600 rounded-xl text-xs font-black transition flex items-center gap-1.5 cursor-pointer shadow-md transform hover:scale-105 active:scale-95"
          >
            <span>📖 وضع فليب بوك ملء الشاشة</span>
          </button>
          <button
            onClick={onBack}
            className="px-4 py-2 bg-[#FAFAF5] hover:bg-natural-green-pale text-natural-text border border-natural-border rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>العودة للرئيسية</span>
          </button>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* Sidebar: Table of Contents / Index */}
        <div className="lg:col-span-1 bg-white border border-natural-border rounded-3xl p-5 shadow-xs h-fit space-y-4">
          <h4 className="text-sm font-extrabold text-natural-muted border-b border-gray-100 pb-2 flex items-center gap-1.5 select-none">
            <span>🔖</span>
            <span>فهرس الوحدات الدراسية</span>
          </h4>
          <div className="space-y-2">
            {unitsData.map((unit) => (
              <button
                key={unit.id}
                onClick={() => handleSelectUnitChange(unit.id)}
                className={`w-full text-right p-3.5 rounded-2xl text-xs font-bold transition flex items-start gap-3 border cursor-pointer ${
                  selectedUnit === unit.id
                    ? 'bg-natural-green text-white border-natural-green shadow-sm'
                    : 'bg-white hover:bg-gray-50 text-gray-700 border-gray-100'
                }`}
              >
                <div className={`p-2 rounded-xl shrink-0 ${selectedUnit === unit.id ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-500'}`}>
                  {unit.icon}
                </div>
                <div>
                  <h5 className="font-extrabold leading-snug">{unit.title}</h5>
                  <p className={`text-[10px] mt-0.5 font-normal leading-relaxed ${selectedUnit === unit.id ? 'text-white/80' : 'text-gray-400'}`}>
                    {unit.subtitle}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Content Area */}
        <div className="lg:col-span-3 space-y-6">
          
          {/* Unit Banner */}
          <div className={`p-6 sm:p-8 rounded-3xl ${currentUnitData.color} text-white shadow-xs relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-4`}>
            <div className="absolute right-0 top-0 translate-x-12 -translate-y-12 opacity-10 pointer-events-none">
              <BookOpen className="w-64 h-64" />
            </div>
            <div className="space-y-2 max-w-xl z-10">
              <span className="bg-white/20 text-white text-[10px] px-3 py-1 rounded-full font-black uppercase tracking-wider">
                الوحدة {currentUnitData.id}
              </span>
              <h3 className="text-xl sm:text-2xl font-black leading-snug">{currentUnitData.title}</h3>
              <p className="text-xs text-white/90 font-medium leading-relaxed">{currentUnitData.subtitle}</p>
            </div>
            <div className="shrink-0 z-10 flex gap-2">
              <button
                onClick={() => { setActiveTab('content'); }}
                className={`py-2 px-4 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                  activeTab === 'content'
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'bg-white/10 hover:bg-white/20 text-white'
                }`}
              >
                <span>📖 الدليل البصري</span>
              </button>
              <button
                onClick={() => { setActiveTab('qa'); }}
                className={`py-2 px-4 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                  activeTab === 'qa'
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'bg-white/10 hover:bg-white/20 text-white'
                }`}
              >
                <span>🧠 تساؤلات جيني الذكية</span>
              </button>
            </div>
          </div>

          {/* Tab 1: Slides Content View */}
          {activeTab === 'content' && (
            <div className="bg-white border border-natural-border rounded-3xl shadow-sm overflow-hidden flex flex-col justify-between min-h-[460px] relative animate-fade-in">
              
              {/* Header inside slide */}
              <div className="bg-gray-50/80 border-b border-gray-100 px-6 py-4 flex items-center justify-between select-none">
                <span className="font-extrabold text-xs text-natural-green flex items-center gap-1.5">
                  <span>📑</span>
                  <span>{currentSlide.title}</span>
                </span>
                <span className="bg-gray-200 text-gray-600 px-2.5 py-1 rounded-full text-[10px] font-bold">
                  صفحة {activeSlideIndex + 1} من {currentUnitData.slides.length}
                </span>
              </div>

              {/* Slide Body */}
              <div className="p-6 sm:p-8 flex-grow flex flex-col justify-center">
                <NotebookSlideRenderer 
                  unitId={selectedUnit} 
                  slideIndex={activeSlideIndex} 
                  title={currentSlide.title} 
                />
              </div>

              {/* Navigation Controls inside slide footer */}
              <div className="bg-gray-50/80 border-t border-gray-100 px-6 py-4 flex items-center justify-between select-none">
                <button
                  onClick={handlePrevSlide}
                  disabled={activeSlideIndex === 0}
                  className={`py-2 px-4 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                    activeSlideIndex === 0
                      ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                      : 'bg-[#FAFAF5] hover:bg-natural-green-pale border border-natural-border text-natural-text'
                  }`}
                >
                  <ChevronRight className="h-4 w-4" />
                  <span>الصفحة السابقة</span>
                </button>

                <div className="hidden sm:flex gap-1.5 overflow-x-auto max-w-[200px] sm:max-w-md py-1 px-2">
                  {currentUnitData.slides.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveSlideIndex(idx)}
                      className={`h-2 rounded-full transition-all duration-300 shrink-0 ${
                        activeSlideIndex === idx ? 'w-5 bg-natural-green' : 'w-2 bg-gray-300'
                      }`}
                      title={`اذهب للصفحة ${idx + 1}`}
                    />
                  ))}
                </div>

                <button
                  onClick={handleNextSlide}
                  disabled={activeSlideIndex === currentUnitData.slides.length - 1}
                  className={`py-2 px-4 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                    activeSlideIndex === currentUnitData.slides.length - 1
                      ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                      : 'bg-natural-green hover:bg-natural-green/90 text-white shadow-xs'
                  }`}
                >
                  <span>الصفحة التالية</span>
                  <ChevronLeft className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}



          {/* Tab 3: Q&A - Smart queries */}
          {activeTab === 'qa' && podcastData && (
            <div className="bg-white border border-natural-border rounded-3xl p-6 sm:p-8 shadow-sm space-y-6 animate-fade-in">
              <h4 className="text-sm font-extrabold text-natural-green border-b border-gray-100 pb-2 flex items-center gap-2">
                <span>🧠</span>
                <span>تساؤلات جيني الذكية لتعميق الفكر الاستقصائي للوحدة</span>
              </h4>

              <div className="bg-[#FAF9F5] border-2 border-[#E9EDC9] rounded-3xl p-6 space-y-4">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-emerald-100 text-emerald-800 rounded-xl font-bold shrink-0">❓ سؤال الذكاء:</div>
                  <h4 className="text-sm font-extrabold text-natural-brown leading-relaxed mt-1.5">{podcastData.geminiSmartQuery.question}</h4>
                </div>
                <div className="border-t border-gray-200/60 pt-4 flex items-start gap-3">
                  <div className="p-2 bg-blue-100 text-blue-800 rounded-xl font-bold shrink-0">💡 إجابة جيني:</div>
                  <div className="text-xs text-gray-700 font-bold leading-relaxed mt-1 bg-white p-4 rounded-2xl border border-gray-200/60 flex-1">
                    {podcastData.geminiSmartQuery.answer}
                  </div>
                </div>
              </div>

              {/* Key Ideas block */}
              <div className="space-y-3">
                <h5 className="font-extrabold text-xs text-natural-muted">📌 أفكار دفتر العلوم المحورية المبرهنة:</h5>
                <ul className="space-y-2 text-xs font-bold text-gray-700 pr-4 list-disc marker:text-emerald-600 leading-relaxed">
                  {podcastData.notebookLMKeyIdeas.map((idea, index) => (
                    <li key={index}>{idea}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}

        </div>

      </div>

    </div>
  );
};
