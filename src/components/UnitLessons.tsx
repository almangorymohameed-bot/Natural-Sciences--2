import React from 'react';
import { Unit } from '../types';
import { 
  ChevronLeft, 
  BookOpen, 
  Layers, 
  Award,
  Sparkles,
  Volume2,
  Play,
  Pause,
  Lightbulb,
  CheckCircle2,
  Image as ImageIcon,
  FileText,
  ChevronDown,
  ChevronUp,
  Star,
  Maximize2,
  Minimize2
} from 'lucide-react';
import { notebookLmDataMap } from '../data/notebookLmData';

interface UnitLessonsProps {
  unit: Unit;
  onBack: () => void;
  onGoToLab: () => void;
  onGoToQuiz: () => void;
  favoriteLessons?: string[];
  onToggleFavoriteLesson?: (lessonId: string) => void;
  initialLessonIndex?: number;
}

export const UnitLessons: React.FC<UnitLessonsProps> = ({ 
  unit, 
  onBack, 
  onGoToLab, 
  onGoToQuiz,
  favoriteLessons = [],
  onToggleFavoriteLesson,
  initialLessonIndex = 0
}) => {
  const [selectedLessonIndex, setSelectedLessonIndex] = React.useState(initialLessonIndex);

  React.useEffect(() => {
    setSelectedLessonIndex(initialLessonIndex);
  }, [initialLessonIndex, unit]);

  const currentLesson = unit.lessons[selectedLessonIndex];

  // Companion state
  const [activeCompanionTab, setActiveCompanionTab] = React.useState<'takeaways' | 'podcast' | 'gemini'>('takeaways');
  const [isPodcastPlaying, setIsPodcastPlaying] = React.useState(false);
  const [podcastProgress, setPodcastProgress] = React.useState(0);
  const [currentPodcastLineIndex, setCurrentPodcastLineIndex] = React.useState<number>(-1);
  const [showGeminiExplanation, setShowGeminiExplanation] = React.useState(false);

  // States for interactive diagrams (Lesson-by-lesson individual diagrams)
  const [diagramSlider, setDiagramSlider] = React.useState<number>(50);
  const [diagramToggle, setDiagramToggle] = React.useState<boolean>(false);
  const [diagramActiveTab, setDiagramActiveTab] = React.useState<string>('1');
  const [diagramInteractiveCount, setDiagramInteractiveCount] = React.useState<number>(0);

  // Comfort Reading Mode states
  const [isComfortMode, setIsComfortMode] = React.useState<boolean>(true);
  const [readingTheme, setReadingTheme] = React.useState<'cream' | 'sepia' | 'white' | 'dark'>('sepia');
  const [fontSize, setFontSize] = React.useState<'base' | 'lg' | 'xl' | '2xl' | '3xl'>('lg');
  const [showImagesInComfort, setShowImagesInComfort] = React.useState<boolean>(true);
  const [isDropdownOpen, setIsDropdownOpen] = React.useState<boolean>(false);

  // Fullscreen state
  const [isFullScreen, setIsFullScreen] = React.useState<boolean>(false);

  // Listen for Escape key to exit full-screen
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsFullScreen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Lock body scroll in fullscreen mode to make it immersive
  React.useEffect(() => {
    if (isFullScreen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isFullScreen]);

  // Reset companion and diagram states when lesson changes
  React.useEffect(() => {
    setIsPodcastPlaying(false);
    setPodcastProgress(0);
    setCurrentPodcastLineIndex(-1);
    setShowGeminiExplanation(false);
    setActiveCompanionTab('takeaways');
    setIsDropdownOpen(false);
    
    // Reset interactive diagram states
    setDiagramSlider(50);
    setDiagramToggle(false);
    setDiagramActiveTab('1');
    setDiagramInteractiveCount(0);
  }, [selectedLessonIndex, unit.id]);

  // Handle real Arabic Speech Synthesis playback progress and synchronization
  React.useEffect(() => {
    if (!isPodcastPlaying) {
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
      setCurrentPodcastLineIndex(-1);
      setPodcastProgress(0);
      return;
    }

    if (!companionData || !companionData.notebookLMPodcast || !companionData.notebookLMPodcast.dialog.length) {
      setIsPodcastPlaying(false);
      return;
    }

    const lineIndex = currentPodcastLineIndex === -1 ? 0 : currentPodcastLineIndex;
    if (currentPodcastLineIndex === -1) {
      setCurrentPodcastLineIndex(0);
      return;
    }

    const dialog = companionData.notebookLMPodcast.dialog;
    if (lineIndex >= dialog.length) {
      setIsPodcastPlaying(false);
      setCurrentPodcastLineIndex(-1);
      setPodcastProgress(100);
      return;
    }

    // Set precise progress based on current line vs total lines
    setPodcastProgress(Math.round((lineIndex / dialog.length) * 100));

    const currentLine = dialog[lineIndex];
    const utterance = new SpeechSynthesisUtterance(currentLine.text);
    utterance.lang = 'ar-SA';
    
    // Find Arabic voice if possible
    const voices = window.speechSynthesis.getVoices();
    const arVoice = voices.find(v => v.lang.startsWith('ar') || v.lang.includes('ar'));
    if (arVoice) {
      utterance.voice = arVoice;
    }
    
    // Ahmed is deep & serious, Sarah is cheerful
    if (currentLine.speaker === 'أحمد') {
      utterance.pitch = 0.85;
      utterance.rate = 0.95;
    } else {
      utterance.pitch = 1.15;
      utterance.rate = 1.0;
    }

    utterance.onend = () => {
      setCurrentPodcastLineIndex(prev => prev + 1);
    };

    utterance.onerror = (e) => {
      console.warn("SpeechSynthesis error:", e);
      const timeoutId = setTimeout(() => {
        setCurrentPodcastLineIndex(prev => prev + 1);
      }, 3000);
      return () => clearTimeout(timeoutId);
    };

    window.speechSynthesis.speak(utterance);

    return () => {
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, [isPodcastPlaying, currentPodcastLineIndex, currentLesson.id]);

  // Cancel podcast on active companion tab change or unmount
  React.useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, [activeCompanionTab]);

  const companionData = notebookLmDataMap[currentLesson.id];

  // Helper function to render a custom diagram for each individual lesson
  const renderDiagram = (lessonId: string) => {
    switch (lessonId) {
      // =========================================================================
      // الوحدة الأولى: طبيعة العلم (1-1 إلى 1-5)
      // =========================================================================
      case '1-1': // الطريقة العلمية والبحث
        return (
          <div className="bg-indigo-50/50 border border-indigo-100 rounded-2xl p-4 flex flex-col items-center select-none">
            <h5 className="text-xs font-bold text-indigo-800 mb-3">🎨 خريطة خطوات الطريقة العلمية التفاعلية</h5>
            <div className="w-full max-w-sm space-y-1.5 font-mono text-[10px]">
              {['🔍 الملاحظة وطرح السؤال', '💡 صياغة فرضية ذكية', '🧪 التخطيط وإجراء التجربة', '📊 تدوين وتحليل البيانات', '📝 التوصل للاستنتاج العلمي'].map((step, idx) => (
                <button
                  key={idx}
                  onClick={() => setDiagramActiveTab(String(idx))}
                  className={`w-full p-2 rounded-xl text-right font-bold transition flex items-center gap-2 border ${
                    diagramActiveTab === String(idx)
                      ? 'bg-indigo-600 border-indigo-500 text-white shadow-md'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-indigo-50'
                  }`}
                >
                  <span className="bg-slate-100 text-slate-800 px-1.5 py-0.5 rounded-md">{idx + 1}</span>
                  <span className="flex-1">{step}</span>
                  <span>{diagramActiveTab === String(idx) ? '👈 نشط' : '🔍 تفاصيل'}</span>
                </button>
              ))}
              <div className="p-2.5 bg-white border border-indigo-100 rounded-xl text-[10px] text-indigo-900 leading-relaxed mt-2">
                <strong>💡 مثال عملي سوداني:</strong> {
                  diagramActiveTab === '0' ? 'ملاحظة: الشاي بالماء المغلي الساخن يتخمر أسرع من الكوب البارد.' :
                  diagramActiveTab === '1' ? 'فرضية: كلما ارتفعت حرارة الماء، زادت سرعة ذوبان جزيئات الشاي.' :
                  diagramActiveTab === '2' ? 'تجربة: إذابة ملاعق سكر متساوية في ماء بدرجة ٩٠ مئوية مقابل ٢٠ مئوية.' :
                  diagramActiveTab === '3' ? 'بيانات: في الماء الساخن ذاب السكر بـ ١٥ ثانية، وفي البارد بـ ٧٠ ثانية.' :
                  'الاستنتاج: درجة الحرارة عامل محفز ومسرع لذوبان المواد الصلبة بالسوائل (صحيح!).'
                }
              </div>
            </div>
          </div>
        );

      case '1-2': // الاستدلال والتفسير العلمي
        return (
          <div className="bg-sky-50/50 border border-sky-100 rounded-2xl p-4 flex flex-col items-center">
            <h5 className="text-xs font-bold text-sky-800 mb-3">🧠 اختبار: هل هذه ملاحظة أم استدلال؟</h5>
            <div className="w-full max-w-sm bg-white p-3 border border-sky-100 rounded-xl space-y-2 text-xs">
              <p className="text-[10px] text-slate-500 text-center mb-1">انقر على الزر لتخمين التصنيف العلمي للمشاهدة!</p>
              {[
                { s: "الكوب يخرج منه بخار أبيض صاعد.", type: "ملاحظة", exp: "رصد مباشر بالعين المجردة ص ١٢." },
                { s: "الشاي داخل الكوب ساخن وربما يغلي.", type: "استدلال", exp: "تفسير عقلي يعتمد على رؤية البخار ص ١٢." },
                { s: "التربة المحيطة بالنبات سوداء مبللة.", type: "ملاحظة", exp: "رؤية حسية مباشرة للتربة ص ١٢." },
                { s: "السماء أمطرت بغزارة قبل قليل بالسودان.", type: "استدلال", exp: "تفسير لوجود الماء دون رؤية المطر يسقط." }
              ].map((item, idx) => (
                <div key={idx} className="p-2 border border-slate-100 rounded-lg flex items-center justify-between gap-2 text-[10px]">
                  <span className="font-bold flex-1">{item.s}</span>
                  <button
                    onClick={() => {
                      setDiagramActiveTab(`${idx}-${diagramActiveTab.includes('show') ? 'hide' : 'show'}`);
                    }}
                    className="bg-sky-600 text-white font-mono font-bold px-2 py-1 rounded-md text-[9px] shrink-0 hover:bg-sky-700"
                  >
                    {diagramActiveTab.startsWith(String(idx)) && diagramActiveTab.endsWith('show') ? `إجابة: ${item.type}` : 'كشف التصنيف'}
                  </button>
                </div>
              ))}
              <p className="text-[9px] text-sky-700 leading-normal bg-sky-50 p-2 rounded-lg text-center font-bold">
                💡 الملاحظة رصد بالحواس، والاستدلال هو تفسير عقلي للملاحظة ص ١٢.
              </p>
            </div>
          </div>
        );

      case '1-3': // المتغيرات والتجريب
        return (
          <div className="bg-emerald-50/50 border border-emerald-100 rounded-2xl p-4 flex flex-col items-center">
            <h5 className="text-xs font-bold text-emerald-800 mb-2">🌱 محاكاة المتغير المستقل والتابع في التجربة</h5>
            <div className="w-full max-w-sm bg-white p-3.5 border border-emerald-100 rounded-xl text-[10px] space-y-3">
              <div className="flex justify-between items-center bg-slate-50 p-2 rounded-lg">
                <span className="text-slate-500 font-bold">المتغير المستقل (كمية الري):</span>
                <span className="text-emerald-700 font-bold font-mono text-xs">{diagramSlider} مل/يوم</span>
              </div>
              <input
                type="range"
                min="10"
                max="100"
                step="10"
                value={diagramSlider}
                onChange={(e) => {
                  setDiagramSlider(Number(e.target.value));
                }}
                className="w-full accent-emerald-600 bg-slate-100 h-1 rounded"
              />
              <div className="flex justify-around items-center border border-dashed border-emerald-200 p-2 rounded-xl">
                <div className="text-center">
                  <span className="text-2xl block">{diagramSlider < 30 ? '🥀' : diagramSlider > 80 ? '🍂' : '🌿'}</span>
                  <span className="text-[9px] text-slate-500">حالة النبات (التابع)</span>
                </div>
                <div className="text-right space-y-0.5 text-[9px]">
                  <p>• <strong className="text-indigo-600">المستقل:</strong> كمية ري الماء (نغيره عمداً)</p>
                  <p>• <strong className="text-rose-600">التابع:</strong> طول ونمو النبات (يتأثر بالري)</p>
                  <p>• <strong className="text-emerald-650 font-bold">العوامل الثابتة:</strong> نوع التربة، الضوء، الإناء ص ١٨</p>
                </div>
              </div>
            </div>
          </div>
        );

      case '1-4': // القياس وتدوين البيانات
        return (
          <div className="bg-amber-50/50 border border-amber-100 rounded-2xl p-4 flex flex-col items-center">
            <h5 className="text-xs font-bold text-amber-800 mb-3">📐 لوحة أدوات القياس العلمي ووحداتها ص ٢١</h5>
            <div className="w-full max-w-sm grid grid-cols-2 gap-2 text-[10px]">
              {[
                { name: "🌡️ الترمومتر", unit: "درجة الحرارة (مئوية °م)", desc: "لقياس سخونة المحاليل بالمعمل" },
                { name: "⚖️ الميزان الكفتين", unit: "الكتلة (جرام / كجم)", desc: "لقياس وزن المواد الكيميائية الصلبة" },
                { name: "🧪 المخبار المدرج", unit: "حجم السوائل (مل / لتر)", desc: "لقياس حجوم المياه بدقة متناهية" },
                { name: "📏 الشريط المتري", unit: "الطول والأبعاد (سم / متر)", desc: "لقياس أطوال بذور الساق والجذور" }
              ].map((tool, idx) => (
                <div key={idx} className="bg-white border border-amber-100 p-2 rounded-xl flex flex-col justify-between shadow-xs">
                  <strong className="text-amber-850 font-bold text-[11px]">{tool.name}</strong>
                  <span className="text-[9px] text-indigo-700 font-semibold my-0.5">{tool.unit}</span>
                  <p className="text-[8px] text-slate-400 leading-normal">{tool.desc}</p>
                </div>
              ))}
            </div>
          </div>
        );

      case '1-5': // صياغة القوانين والنظريات
        return (
          <div className="bg-purple-50/50 border border-purple-100 rounded-2xl p-4 flex flex-col items-center">
            <h5 className="text-xs font-bold text-purple-800 mb-3">⚖️ التمييز بين الفرضية، النظرية، والقانون العلمي ص ٢٥</h5>
            <div className="w-full max-w-sm bg-white p-3.5 border border-purple-100 rounded-xl text-[10px] space-y-2.5">
              <div className="flex justify-around border-b border-purple-100 pb-2">
                {['الفرضية', 'النظرية', 'القانون'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setDiagramActiveTab(tab)}
                    className={`px-3 py-1 rounded-lg text-[10px] font-bold ${
                      diagramActiveTab === tab || (diagramActiveTab === '1' && tab === 'الفرضية')
                        ? 'bg-purple-600 text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-purple-50'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
              <div className="p-2.5 bg-purple-50/30 rounded-xl leading-relaxed text-[10px]">
                {diagramActiveTab === 'القانون' ? (
                  <p>• <strong className="text-purple-800">القانون العلمي:</strong> وصف ثابت وموثوق لظاهرة طبيعية يتكرر دائماً تحت نفس الظروف (مثل قانون الجاذبية الأرضية ص ٢٥).</p>
                ) : diagramActiveTab === 'النظرية' ? (
                  <p>• <strong className="text-purple-800">النظرية العلمية:</strong> تفسير شامل ومجرب لظواهر طبيعية مدعوم بأدلة وتجارب قوية جداً (مثل النظرية الذرية ص ٢٥).</p>
                ) : (
                  <p>• <strong className="text-purple-800">الفرضية العلمية:</strong> تخمين ذكي وتفسير مؤقت للظاهرة، يتطلب تجارب وإثبات مستمر لإثبات صحته أو نفيه ص ٢٥.</p>
                )}
              </div>
            </div>
          </div>
        );

      // =========================================================================
      // الوحدة الثانية: الشغل والآلات البسيطة (2-1 إلى 2-6)
      // =========================================================================
      case '2-1': // مفهوم الشغل الميكانيكي
        return (
          <div className="bg-amber-50/50 border border-amber-100 rounded-2xl p-4 flex flex-col items-center select-none">
            <h5 className="text-xs font-bold text-amber-800 mb-2">⚙️ آلة حساب الشغل الميكانيكي المباشر (الشغل = القوة × المسافة)</h5>
            <div className="w-full max-w-sm bg-white p-3 border border-amber-100 rounded-xl space-y-2.5 text-[10px]">
              <div className="flex justify-between">
                <span>القوة المبذولة (F): <strong className="text-amber-600 font-mono text-xs">{diagramSlider} نيوتن</strong></span>
                <span>المسافة المقطوعة (d): <strong className="text-amber-600 font-mono text-xs">٣ متر</strong></span>
              </div>
              <input
                type="range"
                min="10"
                max="200"
                step="10"
                value={diagramSlider}
                onChange={(e) => setDiagramSlider(Number(e.target.value))}
                className="w-full accent-amber-600"
              />
              <div className="bg-slate-950 text-[#FAFAF5] p-3 rounded-xl border border-slate-900 flex justify-between items-center font-mono">
                <span className="text-slate-400">الشغل الميكانيكي (W):</span>
                <strong className="text-emerald-400 text-sm font-black">{diagramSlider * 3} جول (J)</strong>
              </div>
              <p className="text-[9px] text-slate-400 text-center">💡 لا يبذل شغل إذا كانت المسافة المقطوعة صفراً، أو القوة عمودية ص ٣٢.</p>
            </div>
          </div>
        );

      case '2-2': // الآلات البسيطة والفائدة الميكانيكية
        return (
          <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 flex flex-col items-center">
            <h5 className="text-xs font-bold text-slate-800 mb-2">⚙️ قانون الفائدة الميكانيكية للآلات ص ٣٩</h5>
            <div className="w-full max-w-sm bg-white p-3.5 border border-slate-100 rounded-xl text-[10px] space-y-2.5">
              <div className="flex justify-around bg-slate-50 p-2 rounded-lg font-mono">
                <div className="text-center">
                  <span className="text-slate-500 block">المقاومة (الحمل)</span>
                  <strong className="text-rose-600 font-black">١٢٠ نيوتن</strong>
                </div>
                <div className="h-6 w-px bg-slate-200"></div>
                <div className="text-center">
                  <span className="text-slate-500 block">القوة المبذولة (الجهد)</span>
                  <strong className="text-indigo-600 font-black">٣٠ نيوتن</strong>
                </div>
              </div>
              <div className="p-3 bg-[#E9EDC9]/35 border border-[#4A6741]/20 rounded-xl flex justify-between items-center">
                <strong className="text-[#4A6741]">الفائدة الميكانيكية المكتسبة (MA):</strong>
                <strong className="text-lg font-black text-[#4A6741] font-mono">٤.٠</strong>
              </div>
              <p className="text-[9px] text-slate-400 leading-relaxed text-right">
                • الفائدة الميكانيكية = المقاومة ÷ القوة. تفيدنا الآلة البسيطة بمضاعفة القوة ٤ مرات، مما يسهل رفع الأوزان الثقيلة ص ٣٩.
              </p>
            </div>
          </div>
        );

      case '2-3': // الروافع وأنواعها الثلاثة
        return (
          <div className="bg-amber-50/50 border border-amber-100 rounded-2xl p-4 flex flex-col items-center">
            <h5 className="text-xs font-bold text-amber-800 mb-2.5">⚖️ تشريح الروافع وأنواعها الثلاثة حسب المنهج ص ٤٣</h5>
            <div className="w-full max-w-sm bg-white p-3.5 border border-amber-100 rounded-xl text-[10px] space-y-3">
              <div className="flex justify-between bg-slate-100 p-1 rounded-xl">
                {['١', '٢', '٣'].map((num) => (
                  <button
                    key={num}
                    onClick={() => setDiagramActiveTab(num)}
                    className={`px-3 py-1 rounded-lg font-black transition text-[10px] ${
                      diagramActiveTab === num || (diagramActiveTab === '1' && num === '١')
                        ? 'bg-amber-600 text-white'
                        : 'text-slate-600 hover:bg-amber-100/50'
                    }`}
                  >
                    النوع {num}
                  </button>
                ))}
              </div>
              
              {/* الروافع التوضيحية الرسومية */}
              <div className="relative h-14 bg-slate-50 border border-slate-100 rounded-lg flex items-center justify-around p-2">
                {diagramActiveTab === '٢' ? (
                  <>
                    <span className="bg-indigo-600 text-white p-1 rounded font-bold text-[8px] absolute left-3">القوة (الجهد) ⬇️</span>
                    <span className="bg-rose-600 text-white p-1 rounded font-bold text-[8px] absolute left-1/2 -translate-x-1/2">الحمل المقاوم ⬇️</span>
                    <span className="bg-amber-600 text-slate-950 p-1 rounded font-bold text-[8px] absolute right-3">الارتكاز 🔺</span>
                  </>
                ) : diagramActiveTab === '٣' ? (
                  <>
                    <span className="bg-rose-600 text-white p-1 rounded font-bold text-[8px] absolute left-3">الحمل المقاوم ⬇️</span>
                    <span className="bg-indigo-600 text-white p-1 rounded font-bold text-[8px] absolute left-1/2 -translate-x-1/2">القوة (الجهد) ⬆️</span>
                    <span className="bg-amber-600 text-slate-950 p-1 rounded font-bold text-[8px] absolute right-3">الارتكاز 🔺</span>
                  </>
                ) : (
                  <>
                    <span className="bg-indigo-600 text-white p-1 rounded font-bold text-[8px] absolute left-3">القوة (الجهد) ⬇️</span>
                    <span className="bg-amber-600 text-slate-950 p-1 rounded font-bold text-[8px] absolute left-1/2 -translate-x-1/2">الارتكاز 🔺</span>
                    <span className="bg-rose-600 text-white p-1 rounded font-bold text-[8px] absolute right-3">الحمل المقاوم ⬆️</span>
                  </>
                )}
              </div>
              <p className="text-[9px] text-slate-500 leading-relaxed text-right font-medium">
                {diagramActiveTab === '٢' ? '• النوع الثاني: المقاومة بالمنتصف. توفر القوة دائماً مثل عربة الحديقة ص ٤٣.' :
                 diagramActiveTab === '٣' ? '• النوع الثالث: القوة بالمنتصف. لا توفر قوة لكن تفيد بالدقة والسرعة كالملقط ص ٤٤.' :
                 '• النوع الأول: الارتكاز بالمنتصف. قد توفر القوة أو تغير الاتجاه كالأرجوحة والمقص ص ٤٣.'}
              </p>
            </div>
          </div>
        );

      case '2-4': // البكرات
        return (
          <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 flex flex-col items-center">
            <h5 className="text-xs font-bold text-slate-800 mb-2.5">⚙️ بكرة ثابتة (تغير الاتجاه) مقابل بكرة متحركة (تضاعف القوة) ص ٤٩</h5>
            <div className="w-full max-w-sm bg-white p-3 border border-slate-100 rounded-xl text-[10px] space-y-3">
              <div className="flex justify-around items-center">
                <div className="text-center p-2.5 bg-slate-50 rounded-xl border border-slate-100 flex-1 mx-1">
                  <span className="text-lg block">⚙️🔴</span>
                  <strong className="text-slate-800 block mt-1">البكرة الثابتة ص ٤٩</strong>
                  <span className="text-rose-600 font-bold block">الفائدة = ١.٠</span>
                  <p className="text-[8px] text-slate-400 mt-1">تغير اتجاه القوة فقط لتسحب للأسفل بدل الرفع</p>
                </div>
                <div className="text-center p-2.5 bg-slate-50 rounded-xl border border-slate-100 flex-1 mx-1">
                  <span className="text-lg block">⚙️🔄</span>
                  <strong className="text-slate-800 block mt-1">البكرة المتحركة ص ٥٠</strong>
                  <span className="text-emerald-600 font-bold block">الفائدة = ٢.٠</span>
                  <p className="text-[8px] text-slate-400 mt-1">تقسم المقاومة على حبلين لتقلل الجهد للنصف</p>
                </div>
              </div>
            </div>
          </div>
        );

      case '2-5': // المستوى المائل وعجلة المحور
        return (
          <div className="bg-amber-50/50 border border-amber-100 rounded-2xl p-4 flex flex-col items-center">
            <h5 className="text-xs font-bold text-amber-850 mb-2">📐 كفاءة المستوى المائل ونسبة الطول للارتفاع ص ٥٤</h5>
            <div className="w-full max-w-sm bg-white p-3.5 border border-amber-100 rounded-xl text-[10px] space-y-3">
              <div className="flex justify-between items-center text-[10px] bg-slate-100 p-2 rounded-lg">
                <span className="text-slate-600 font-bold">طول السطح المائل الممتد (L):</span>
                <span className="text-amber-700 font-bold font-mono">{diagramSlider / 10} متر</span>
              </div>
              <input
                type="range"
                min="20"
                max="80"
                step="10"
                value={diagramSlider}
                onChange={(e) => setDiagramSlider(Number(e.target.value))}
                className="w-full accent-amber-500 bg-slate-100 h-1 rounded"
              />
              <div className="relative h-14 bg-amber-50/20 border border-amber-100/50 rounded-xl overflow-hidden flex items-end">
                {/* Visual Ramp */}
                <div 
                  className="bg-amber-600/30 border-t border-r border-amber-500 h-full transition-all duration-300"
                  style={{ width: `${diagramSlider}%` }}
                >
                  <span className="text-[8px] font-bold text-amber-900 block p-1">المنحدر المائل ص ٥٤</span>
                </div>
                <span className="text-[9px] text-slate-500 absolute left-4 bottom-1">الارتفاع ثابت = ٢م</span>
              </div>
              <p className="text-[9px] text-amber-850 leading-relaxed font-medium">
                • الفائدة = الطول ÷ الارتفاع. كلما زاد طول المستوى المائل، قل مقدار الجهد المطلوب لرفع الأوزان للأعلى ص ٥٤.
              </p>
            </div>
          </div>
        );

      case '2-6': // كفاءة الآلات الميكانيكية
        return (
          <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 flex flex-col items-center">
            <h5 className="text-xs font-bold text-slate-800 mb-2">⚙️ محاكي كفاءة الآلات وأثر التشحيم ص ٥٨</h5>
            <div className="w-full max-w-sm bg-white p-3.5 border border-slate-100 rounded-xl text-[10px] space-y-3">
              <button 
                onClick={() => setDiagramToggle(!diagramToggle)}
                className={`w-full py-2 px-3 rounded-xl text-[11px] font-bold transition flex items-center justify-center gap-2 border ${
                  diagramToggle 
                    ? 'bg-emerald-600 border-emerald-500 text-white shadow' 
                    : 'bg-rose-600 border-rose-500 text-white shadow'
                }`}
              >
                {diagramToggle ? '🟢 تم تشحيم الآلة بالزيت ص ٥٨' : '🔴 الآلة خشنة والتروس تحتك بقوة ص ٥٨'}
              </button>
              
              <div className="p-3 bg-slate-950 text-[#FAFAF5] rounded-xl border border-slate-900 font-mono space-y-1 text-center">
                <span className="text-slate-400 block text-[9px]">كفاءة الآلة المكتسبة (Efficiency):</span>
                <strong className={`text-sm font-black ${diagramToggle ? 'text-emerald-400' : 'text-rose-400 animate-pulse'}`}>
                  {diagramToggle ? '٩٢٪ (كفاءة ممتازة للعمل)' : '٤٥٪ (طاقة مهدرة بالكامل)'}
                </strong>
              </div>
              <p className="text-[9px] text-slate-400 leading-normal text-right">
                • كفاءة الآلة دائماً أقل من ١٠٠٪ نتيجة وجود قوى الاحتكاك التي تبدد جزءاً من الطاقة كحرارة ضائعة ص ٥٨.
              </p>
            </div>
          </div>
        );

      // =========================================================================
      // الوحدة الثالثة: تركيب المادة (3-1 إلى 3-5)
      // =========================================================================
      case '3-1': // الذرة ومكوناتها
        return (
          <div className="bg-purple-50/50 border border-purple-100 rounded-2xl p-4 flex flex-col items-center select-none">
            <h5 className="text-xs font-bold text-purple-800 mb-3">⚛️ رسم توضيحي لنماذج الذرة المنهجية ص ٨٤</h5>
            <div className="relative w-36 h-36 flex items-center justify-center border border-dashed border-purple-200 rounded-full bg-white/40">
              <div className="absolute w-28 h-28 border border-dashed border-purple-300 rounded-full animate-spin [animation-duration:12s]"></div>
              {/* Nucleus */}
              <div className="absolute w-12 h-12 bg-purple-600 rounded-full flex flex-wrap items-center justify-center p-1 shadow-md gap-0.5 z-10 border-2 border-white">
                <div className="w-2.5 h-2.5 bg-rose-500 rounded-full" title="بروتون موجب (+)"></div>
                <div className="w-2.5 h-2.5 bg-slate-300 rounded-full" title="نيوترون متعادل (٠)"></div>
                <div className="w-2.5 h-2.5 bg-rose-500 rounded-full" title="بروتون موجب (+)"></div>
                <div className="w-2.5 h-2.5 bg-slate-300 rounded-full" title="نيوترون متعادل (٠)"></div>
              </div>
              {/* Spinning Electrons */}
              <div className="absolute top-1 w-3 h-3 bg-blue-500 rounded-full border border-white text-[8px] font-bold text-white flex items-center justify-center">-</div>
              <div className="absolute bottom-1 w-3 h-3 bg-blue-500 rounded-full border border-white text-[8px] font-bold text-white flex items-center justify-center">-</div>
            </div>
            <div className="w-full max-w-sm mt-3 bg-white p-2.5 border border-purple-100 rounded-xl text-center text-[9px] text-slate-500 font-medium">
              💡 النواة في المركز تحوي البروتونات الموجبة والنيوترونات المتعادلة، وتدور حولها الإلكترونات السالبة ص ٨٤.
            </div>
          </div>
        );

      case '3-2': // العدد الذري وكتلة الذرة
        return (
          <div className="bg-indigo-50/50 border border-indigo-100 rounded-2xl p-4 flex flex-col items-center">
            <h5 className="text-xs font-bold text-indigo-800 mb-3.5">🧪 فهم العدد الذري (Z) والكتلة الذرية (A) ص ٨٨</h5>
            <div className="w-full max-w-sm bg-white p-3.5 border border-indigo-100 rounded-xl text-[10px] space-y-3">
              <div className="flex justify-around bg-indigo-50 p-2 rounded-xl text-center font-mono">
                <div>
                  <span className="text-slate-500 block">العدد الذري Z (البروتونات)</span>
                  <strong className="text-indigo-600 text-sm font-black">٦</strong>
                </div>
                <div className="h-8 w-px bg-indigo-200"></div>
                <div>
                  <span className="text-slate-500 block">عدد الكتلة A (البروتونات + النيوترونات)</span>
                  <strong className="text-indigo-600 text-sm font-black">١٢</strong>
                </div>
              </div>
              <div className="p-2 bg-slate-50 rounded-lg text-center font-bold text-slate-700">
                ⚛️ ذرة الكربون: <span className="font-mono text-xs font-extrabold text-[#4A6741]">¹²₆C</span>
              </div>
              <p className="text-[9px] text-slate-400 leading-relaxed text-right">
                • العدد الذري هو عدد البروتونات ويحدد هوية العنصر. عدد الكتلة يمثل مجموع كتلة البروتونات والنيوترونات داخل النواة ص ٨٨.
              </p>
            </div>
          </div>
        );

      case '3-3': // مستويات الطاقة والتوزيع الإلكتروني
        return (
          <div className="bg-purple-50/50 border border-purple-100 rounded-2xl p-4 flex flex-col items-center">
            <h5 className="text-xs font-bold text-purple-800 mb-3">🧬 مستويات الطاقة وسعتها القصوى للغلاف الخارجي ص ٩٢</h5>
            <div className="w-full max-w-sm bg-white p-3.5 border border-purple-100 rounded-xl text-[10px] space-y-3">
              <div className="grid grid-cols-3 gap-2">
                {[
                  { n: "K (الأول)", cap: "٢ إلكترون", f: "٢ × (١)² = ٢" },
                  { n: "L (الثاني)", cap: "٨ إلكترونات", f: "٢ × (٢)² = ٨" },
                  { n: "M (الثالث)", cap: "١٨ إلكتروناً", f: "٢ × (٣)² = ١٨" }
                ].map((level, idx) => (
                  <div key={idx} className="bg-purple-50/20 border border-purple-100 p-2 rounded-xl text-center">
                    <strong className="text-purple-800 block">{level.n}</strong>
                    <span className="text-indigo-650 font-bold block my-0.5">{level.cap}</span>
                    <span className="text-[8px] text-slate-400 font-mono">{level.f}</span>
                  </div>
                ))}
              </div>
              <p className="text-[9px] text-slate-400 leading-relaxed text-center">
                توزع الإلكترونات عبر العلاقة المنهجية: <strong className="text-indigo-600">السعة القصوى = ٢ن²</strong> (ن هو رقم المدار) ص ٩٢.
              </p>
            </div>
          </div>
        );

      case '3-4': // أيونات العناصر
        return (
          <div className="bg-indigo-50/50 border border-indigo-100 rounded-2xl p-4 flex flex-col items-center">
            <h5 className="text-xs font-bold text-indigo-800 mb-2.5">⚛️ كيف يتكون الأيون الموجب والأيون السالب بالذرة ص ٩٦</h5>
            <div className="w-full max-w-sm bg-white p-3 border border-indigo-100 rounded-xl text-[10px] space-y-3">
              <div className="flex justify-around items-center">
                <div className="text-center p-2.5 bg-rose-50/30 border border-rose-100 rounded-xl flex-1 mx-1">
                  <span className="text-lg block">➕ Na⁺</span>
                  <strong className="text-rose-800 block mt-1">الأيون الموجب</strong>
                  <p className="text-[8px] text-slate-400 mt-1">تفقده الذرة الفلزية لإلكترون أو أكثر ص ٩٦</p>
                </div>
                <div className="text-center p-2.5 bg-blue-50/30 border border-blue-100 rounded-xl flex-1 mx-1">
                  <span className="text-lg block">➖ Cl⁻</span>
                  <strong className="text-blue-800 block mt-1">الأيون السالب</strong>
                  <p className="text-[8px] text-slate-400 mt-1">تكتسبه الذرة اللافلزية لإلكترون أو أكثر ص ٩٦</p>
                </div>
              </div>
            </div>
          </div>
        );

      case '3-5': // الجدول الدوري الحديث
        return (
          <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 flex flex-col items-center">
            <h5 className="text-xs font-bold text-slate-800 mb-3">📊 هيكلة ومجموعات الجدول الدوري الحديث ص ١٠٠</h5>
            <div className="w-full max-w-sm bg-white p-3.5 border border-slate-100 rounded-xl text-[10px] space-y-2.5">
              <div className="flex justify-around bg-slate-100 p-2 rounded-lg font-mono">
                <div className="text-center">
                  <span className="text-slate-500 block">الدورات الأفقية</span>
                  <strong className="text-slate-800 font-black">٧ دورات</strong>
                </div>
                <div className="h-6 w-px bg-slate-200"></div>
                <div className="text-center">
                  <span className="text-slate-500 block">المجموعات الرأسية</span>
                  <strong className="text-slate-800 font-black">١٨ مجموعة</strong>
                </div>
              </div>
              <p className="text-[9px] text-slate-400 leading-normal text-right">
                • رتبت العناصر بالجدول الدوري تصاعدياً بحسب أعدادها الذرية. تضم أقصى اليمين الغازات الخاملة (النبيلة) المكتملة مستقرة كيميائياً ص ١٠٠.
              </p>
            </div>
          </div>
        );

      // =========================================================================
      // الوحدة الرابعة: الحيوانات الفقارية (4-1 إلى 4-6)
      // =========================================================================
      case '4-1': // الحبليات والحيوانات الفقارية
        return (
          <div className="bg-green-50/50 border border-green-100 rounded-2xl p-4 flex flex-col items-center select-none">
            <h5 className="text-xs font-bold text-green-700 mb-3">🐾 التراكيب الأربعة الفريدة للحبليات (حيوان السهيم ص ٦٤)</h5>
            <div className="w-full max-w-sm grid grid-cols-2 gap-2 text-[9px] text-slate-600">
              <div className="p-2 bg-white rounded-xl border border-green-100">
                <strong className="text-green-700 font-bold block text-[10px]">١. حبل ظهري</strong>
                <p>مرن يدعم الهيكل ص ٦٤.</p>
              </div>
              <div className="p-2 bg-white rounded-xl border border-green-100">
                <strong className="text-green-700 font-bold block text-[10px]">٢. حبل عصبي</strong>
                <p>مجوف يقع بالأعلى ص ٦٤.</p>
              </div>
              <div className="p-2 bg-white rounded-xl border border-green-100">
                <strong className="text-green-700 font-bold block text-[10px]">٣. شقوق بلعومية</strong>
                <p>خلف تجويف الفم ص ٦٤.</p>
              </div>
              <div className="p-2 bg-white rounded-xl border border-green-100">
                <strong className="text-green-700 font-bold block text-[10px]">٤. ذيل خلف شرجي</strong>
                <p>لغرض الحركة والاتزان ص ٦٤.</p>
              </div>
            </div>
          </div>
        );

      case '4-2': // الأسماك
        return (
          <div className="bg-sky-50/50 border border-sky-100 rounded-2xl p-4 flex flex-col items-center">
            <h5 className="text-xs font-bold text-sky-800 mb-2.5">🐟 التكيفات التشريحية للأسماك العظمية ص ٦٨</h5>
            <div className="w-full max-w-sm bg-white p-3.5 border border-sky-100 rounded-xl text-[10px] space-y-2">
              {[
                { name: "🌬️ خياشيم رقيقة ومتقدمة", desc: "تستخلص الأكسجين المذاب بالماء بكفاءة غازية تامة ص ٦٨." },
                { name: "🎈 كيس عوم غازي داخلي", desc: "للتحكم بالعمق الطافي داخل البحار والأعماق ص ٦٨." },
                { name: "🌊 الخط الحسي الجانبي المتكامل", desc: "قناة حسية بطول السمكة لاستشعار أدنى الذبذبات ص ٦٨." }
              ].map((item, idx) => (
                <div key={idx} className="p-2 bg-slate-50 rounded-lg border-r-4 border-sky-500 pr-3">
                  <strong className="text-sky-800 block font-bold">{item.name}</strong>
                  <p className="text-[9px] text-slate-500 mt-0.5">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        );

      case '4-3': // البرمائيات
        return (
          <div className="bg-emerald-50/50 border border-emerald-100 rounded-2xl p-4 flex flex-col items-center">
            <h5 className="text-xs font-bold text-emerald-800 mb-3">🐸 دورة حياة وتعدل البرمائيات (التحول ص ٧٢)</h5>
            <div className="w-full max-w-sm bg-white p-3 border border-emerald-100 rounded-xl text-[9px] text-slate-500 space-y-2 leading-relaxed text-right">
              <p>• <strong className="text-emerald-700">مرحلة الماء (أبو ذنيبة):</strong> يتنفس بالخياشيم وله ذيل حركي طويل وخالٍ من الأرجل ص ٧٢.</p>
              <p>• <strong className="text-emerald-700">مرحلة البر (الضفدع البالغ):</strong> يتنفس بالرئات وعبر جلده الناعم الرطب، وله ٤ أرجل قوية للقفز ص ٧٢.</p>
              <div className="p-2 bg-emerald-50 rounded-lg text-center font-bold text-emerald-800">
                💡 الضفدع البالغ صديق المزارع ويتغذى على الحشرات بلسانه اللزج الطويل!
              </div>
            </div>
          </div>
        );

      case '4-4': // الزواحف
        return (
          <div className="bg-amber-50/50 border border-amber-100 rounded-2xl p-4 flex flex-col items-center">
            <h5 className="text-xs font-bold text-amber-800 mb-3">🐢 بيضة الزواحف الرهلية (الأمنيونية) المقاومة للجفاف ص ٧٦</h5>
            <div className="w-full max-w-sm bg-white p-3.5 border border-amber-100 rounded-xl text-[10px] space-y-2 text-right">
              <p>• <strong className="text-amber-700">القشرة الجلدية المرنة:</strong> تحمي بيضة الجنين بالكامل وتسمح بتبادل الغازات دون تسرب المياه ص ٧٦.</p>
              <p>• <strong className="text-amber-700">الغشاء الرهلي (الأمنيوني):</strong> يحيط بالجنين مباشرة بسائل واقٍ يمنع الصدمات ص ٧٦.</p>
              <p>• <strong className="text-amber-700">كيس المح الغني:</strong> يمد الجنين النامي بكافة السكريات والمغذيات الحيوية ص ٧٦.</p>
            </div>
          </div>
        );

      case '4-5': // الطيور
        return (
          <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 flex flex-col items-center">
            <h5 className="text-xs font-bold text-slate-800 mb-3">🦅 تكيفات الطيران الهيكلية والفسيولوجية للطيور ص ٨٠</h5>
            <div className="w-full max-w-sm bg-white p-3.5 border border-slate-100 rounded-xl text-[10px] space-y-2">
              {[
                { name: "🦴 عظام هوائية مجوفة", desc: "عظام خفيفة جداً تقلل من وزن الطائر الكلي ص ٨٠." },
                { name: "🫁 الأكياس الهوائية التسعة", desc: "متصلة بالرئتين لتدفق الأكسجين المستمر للشهيق والزفير ص ٨٠." },
                { name: "🛡️ عظمة القص العريضة (الجؤجؤ)", desc: "لتثبيت العضلات الصدرية القوية المحركة للأجنحة ص ٨٠." }
              ].map((item, idx) => (
                <div key={idx} className="p-2 bg-slate-50 rounded-lg">
                  <strong className="text-slate-800 block font-bold">{item.name}</strong>
                  <p className="text-[9px] text-slate-500 mt-0.5">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        );

      case '4-6': // الثدييات
        return (
          <div className="bg-green-50/50 border border-green-100 rounded-2xl p-4 flex flex-col items-center">
            <h5 className="text-xs font-bold text-green-800 mb-2.5">🦁 طوائف الثدييات الثلاث وتصنيفاتها التكاثرية ص ٨٤</h5>
            <div className="w-full max-w-sm bg-white p-3.5 border border-green-100 rounded-xl text-[10px] space-y-2.5 text-right">
              <p>١. <strong className="text-green-700">ثدييات أولية بياضة:</strong> تضع البيض المغطى بقشور وترضع حليباً من جلدها (مثل منقار البط ص ٨٤).</p>
              <p>٢. <strong className="text-green-700">ثدييات كيسية (جرابية):</strong> تلد صغاراً غير مكتملة تكمل نموها داخل كيس الأم (مثل الكنغر ص ٨٤).</p>
              <p>٣. <strong className="text-green-700">ثدييات مشيمية (كاملة):</strong> يتغذى الجنين عبر المشيمة والحبل السري (الإنسان، الغزال ص ٨٤).</p>
            </div>
          </div>
        );

      // =========================================================================
      // الوحدة الخامسة: البناء الضوئي والنقل في النبات (5-1 إلى 5-6)
      // =========================================================================
      case '5-1': // البناء الضوئي في النبات
        return (
          <div className="bg-teal-50/50 border border-teal-100 rounded-2xl p-4 flex flex-col items-center select-none">
            <h5 className="text-xs font-bold text-teal-800 mb-3">🍃 معادلة عملية التمثيل (البناء) الضوئي ص ٩٨</h5>
            <div className="w-full max-w-sm bg-white p-3.5 border border-teal-100 rounded-xl text-[10px] space-y-2 text-center font-mono">
              <div className="bg-teal-50 p-2 rounded-lg border border-teal-100 text-teal-900 font-bold mb-1.5 text-xs">
                ثاني أكسيد الكربون (CO₂) + الماء (H₂O)
              </div>
              <div className="text-slate-400">⬇️ [ بوجود الضوء والكلوروفيل ] ⬇️</div>
              <div className="bg-[#E9EDC9] p-2 rounded-lg border border-[#4A6741] text-[#4A6741] font-bold text-xs">
                سكر الجلوكوز (الغذاء المختزن) + الأكسجين المنطلق (O₂)
              </div>
            </div>
          </div>
        );

      case '5-2': // العلاقة بين التمثيل الضوئي والتنفس
        return (
          <div className="bg-green-50/50 border border-green-100 rounded-2xl p-4 flex flex-col items-center">
            <h5 className="text-xs font-bold text-green-800 mb-3">🔄 الدورة المتكاملة بين البناء الضوئي والتنفس ص ١٠١</h5>
            <div className="w-full max-w-sm bg-white p-3 border border-green-100 rounded-xl text-[9px] text-slate-500 space-y-2.5 leading-relaxed text-right">
              <p>• <strong className="text-green-700">التمثيل الضوئي (البلاستيدات):</strong> عملية بناء، تمتص CO₂ وتطلق الأكسجين O₂ وتصنع السكريات بوجود الضوء فقط نهاراً ص ١٠١.</p>
              <p>• <strong className="text-amber-700">التنفس الخلوي (الميتوكوندريا):</strong> عملية هدم وحرق للغذاء، تمتص الأكسجين O₂ وتطلق CO₂ لتحرر الطاقة الكيميائية ATP ليلاً ونهاراً باستمرار ص ١٠١.</p>
            </div>
          </div>
        );

      case '5-3': // العوامل المؤثرة على عملية التمثيل الضوئي
        return (
          <div className="bg-teal-50/50 border border-teal-100 rounded-2xl p-4 flex flex-col items-center">
            <h5 className="text-xs font-bold text-teal-850 mb-2">📊 العوامل الثلاثة المحددة لسرعة البناء الضوئي ص ١٠٢</h5>
            <div className="w-full max-w-sm bg-white p-3 border border-teal-100 rounded-xl text-[9px] text-slate-500 space-y-2 leading-relaxed text-right">
              <p>١. <strong className="text-teal-700">شدة الضوء:</strong> تزيد كفاءة البناء الضوئي طردياً حتى نصل لنقطة التشبع الثابت ص ١٠٢.</p>
              <p>٢. <strong className="text-teal-700">تركيز غاز CO₂:</strong> زيادته تسرع البناء، والزيادة الفائقة المفرطة تعتبر سامة ص ١٠٢.</p>
              <p>٣. <strong className="text-teal-700">درجة الحرارة:</strong> الحرارة المعتدلة تنشط الإنزيمات، وتتلف وتموت الإنزيمات بالحرارة الشديدة ص ١٠٢.</p>
            </div>
          </div>
        );

      case '5-4': // نقل الماء والأملاح في النبات
        return (
          <div className="bg-sky-50/50 border border-sky-100 rounded-2xl p-4 flex flex-col items-center">
            <h5 className="text-xs font-bold text-sky-850 mb-3">🍃 قوة شد النتح الجبارة وصعود الماء بالخشب ص ١٠٥</h5>
            <div className="w-full max-w-sm bg-white p-3.5 border border-sky-100 rounded-xl text-[10px] space-y-2.5">
              <div className="p-3 bg-sky-50 border border-sky-100 rounded-xl">
                <strong className="text-sky-800 block">ما هو النتح؟</strong>
                <p className="text-[9px] text-slate-500 leading-relaxed mt-0.5">تبخر وخروج جزيئات الماء الزائد من أوراق النبات عبر الثغور المفتوحة للجو، مما يخلق سحباً مستمراً لعمود المياه من الأسفل بالجذور ص ١٠٥.</p>
              </div>
              <p className="text-[9px] text-slate-400 text-center font-bold">💡 نسيج الخشب ينقل الماء والأملاح باتجاه واحد للأعلى فقط!</p>
            </div>
          </div>
        );

      case '5-5': // نقل الغذاء في النبات
        return (
          <div className="bg-emerald-50/50 border border-emerald-100 rounded-2xl p-4 flex flex-col items-center">
            <h5 className="text-xs font-bold text-emerald-800 mb-2.5">🍇 نقل الغذاء باللحاء بنظرية تدفق الضغط ص ١٠٩</h5>
            <div className="w-full max-w-sm bg-white p-3 border border-emerald-100 rounded-xl text-[9px] text-slate-500 space-y-2 leading-relaxed text-right">
              <p>• <strong className="text-emerald-700">نسيج اللحاء:</strong> يتكون من أنابيب غربالية وخلايا مرافقة حية لنقل السكريات المصنعة ص ١٠٩.</p>
              <p>• <strong className="text-emerald-700">اتجاه النقل:</strong> ينقل الغذاء الجاهز في جميع الاتجاهات (لأعلى نحو البراعم والأزهار، ولأسفل نحو الجذور للتخزين ص ١٠٩).</p>
            </div>
          </div>
        );

      case '5-6': // تركيب أجزاء النقل في النبات
        return (
          <div className="bg-teal-50/50 border border-teal-100 rounded-2xl p-4 flex flex-col items-center">
            <h5 className="text-xs font-bold text-teal-850 mb-3">🔬 تشريح قطاعات الحزم الوعائية (الخشب واللحاء) ص ١١٣</h5>
            <div className="w-full max-w-sm bg-white p-3 border border-teal-100 rounded-xl text-[9px] text-slate-500 space-y-2 leading-relaxed text-right">
              <p>• <strong className="text-teal-700">الجذر:</strong> تتركز الأوعية الوعائية في المركز لحمايته من قوى الشد والاهتزاز ص ١١٣.</p>
              <p>• <strong className="text-teal-700">الساق:</strong> تنتشر الحزم بشكل دائري بالخارج وبينهما طبقة الكامبيوم المولدة ص ١١٣.</p>
              <p>• <strong className="text-teal-700">الورقة:</strong> تتركز الحزم داخل العروق لتبخر ونقل نواتج السكر بكفاءة ص ١١٣.</p>
            </div>
          </div>
        );

      // =========================================================================
      // الوحدة السادسة: البيئة (6-1 إلى 6-6)
      // =========================================================================
      case '6-1': // دورات المادة
        return (
          <div className="bg-emerald-50/50 border border-emerald-100 rounded-2xl p-4 flex flex-col items-center select-none">
            <h5 className="text-xs font-bold text-emerald-850 mb-3">🌍 قانون تدوير المادة وتدفق الطاقة بالنظام البيئي ص ١١٨</h5>
            <div className="w-full max-w-sm bg-white p-3 border border-emerald-100 rounded-xl text-[9px] text-slate-500 space-y-2 leading-relaxed text-right">
              <p>• <strong className="text-emerald-700">تدوير المادة:</strong> تدور المواد الكيميائية (الماء، الكربون، النيتروجين) في مسارات دائرية مغلقة ومستمرة ص ١١٨.</p>
              <p>• <strong className="text-amber-700">تدفق الطاقة:</strong> تتدفق الطاقة باتجاه واحد مستقيم وتتبدد ٩٠٪ منها بالبيئة كحرارة مهدرة ص ١١٨.</p>
            </div>
          </div>
        );

      case '6-2': // دورة الماء في الطبيعة
        return (
          <div className="bg-sky-50/50 border border-sky-100 rounded-2xl p-4 flex flex-col items-center">
            <h5 className="text-xs font-bold text-sky-850 mb-3">🌧️ المراحل الفيزيائية الأربعة لدورة المياه في الطبيعة ص ١٢٢</h5>
            <div className="w-full max-w-sm bg-white p-3 border border-sky-100 rounded-xl text-[9px] text-slate-500 space-y-2 text-right">
              <p>١. <strong className="text-sky-700">التبخر:</strong> تحويل السائل لغاز يصعد لأعلى بفعل حرارة الشمس ص ١٢٢.</p>
              <p>٢. <strong className="text-sky-700">التكثف:</strong> تبريد بخار الماء في طبقات الجو لتتكون السحب الغائمة ص ١٢٢.</p>
              <p>٣. <strong className="text-sky-700">الهطول (الترسيب):</strong> سقوط الأمطار والثلوج على اليابسة والبحار ص ١٢٢.</p>
              <p>٤. <strong className="text-sky-700">الجريان السطحي:</strong> رجوع مياه الأمطار النهرية والبحيرية ص ١٢٢.</p>
            </div>
          </div>
        );

      case '6-3': // دورة الكربون في الطبيعة
        return (
          <div className="bg-teal-50/50 border border-teal-100 rounded-2xl p-4 flex flex-col items-center">
            <h5 className="text-xs font-bold text-teal-850 mb-3">🔥 دورة الكربون ومصادر توازن غاز CO₂ ص ١٢٦</h5>
            <div className="w-full max-w-sm bg-white p-3.5 border border-teal-100 rounded-xl text-[10px] space-y-2 text-right">
              <p>• <strong className="text-teal-700">العمليات الآخذة (الامتصاص):</strong> التمثيل الضوئي في الغابات الخضراء ص ١٢٦.</p>
              <p>• <strong className="text-rose-700">العمليات المعيدة (الإطلاق):</strong> التنفس، احتراق الوقود الأحفوري، والتحلل الحيوي ص ١٢٦.</p>
            </div>
          </div>
        );

      case '6-4': // دورة النيتروجين في الطبيعة
        return (
          <div className="bg-indigo-50/50 border border-indigo-100 rounded-2xl p-4 flex flex-col items-center">
            <h5 className="text-xs font-bold text-indigo-800 mb-2.5">🌱 تثبيت النيتروجين وعقد جذور البقوليات ص ١٣٠</h5>
            <div className="w-full max-w-sm bg-white p-3 border border-indigo-100 rounded-xl text-[9px] text-slate-500 space-y-2.5 leading-relaxed text-right">
              <p>• <strong className="text-indigo-700">بكتيريا الرايزوبيوم:</strong> بكتيريا تعيش تكافلياً في عقد جذور البقوليات (كالفول السوداني بالسودان) لتثبيت النيتروجين الجوي وتحويله لنترات ص ١٣٠.</p>
              <p>• <strong className="text-indigo-700">تثبيت البرق:</strong> طاقة البرق الشديدة تدمج النيتروجين بالأكسجين ليسقط مع ماء الأمطار بالتربة ص ١٣٠.</p>
            </div>
          </div>
        );

      case '6-5': // المشاكل البيئية (التصحر وإزالة الغابات)
        return (
          <div className="bg-amber-50/50 border border-amber-100 rounded-2xl p-4 flex flex-col items-center">
            <h5 className="text-xs font-bold text-amber-800 mb-2">🐪 محاكي زحف التصحر وأثر الأحزمة الخضراء في السودان ص ١٣٤</h5>
            <div className="w-full max-w-sm bg-white p-3.5 border border-amber-100 rounded-xl text-[10px] space-y-3">
              <button 
                onClick={() => setDiagramToggle(!diagramToggle)}
                className={`w-full py-2 px-3 rounded-xl text-[10px] font-bold transition flex items-center justify-center gap-2 border ${
                  diagramToggle 
                    ? 'bg-emerald-600 border-emerald-500 text-white' 
                    : 'bg-amber-700 border-amber-600 text-white'
                }`}
              >
                {diagramToggle ? '🌳 تم تفعيل حزام أشجار الهشاب الحامي ص ١٣٤' : '🏜️ الرعي الجائر وإزالة الغابات ص ١٣٤'}
              </button>
              
              <div className="relative h-14 bg-amber-100/30 border border-amber-200 rounded-xl overflow-hidden flex items-end">
                {/* Sand or Forest moving */}
                <div 
                  className={`h-full border-l border-emerald-500 transition-all duration-500 ${diagramToggle ? 'w-full bg-emerald-700/20' : 'w-12 bg-amber-700/20'}`}
                >
                  <span className="text-[8px] font-bold text-slate-600 block p-1">{diagramToggle ? '🌳 حزام الغابات صامد يصد الرمال' : '🏜️ الرمال الصحراوية تزحف'}</span>
                </div>
              </div>
            </div>
          </div>
        );

      case '6-6': // فقدان التنوع الحيوي والحلول البيئية
        return (
          <div className="bg-green-50/50 border border-green-100 rounded-2xl p-4 flex flex-col items-center">
            <h5 className="text-xs font-bold text-green-800 mb-3">🦁 صون التنوع الحيوي بمحمية الدندير الوطنية بالسودان ص ١٣٨</h5>
            <div className="w-full max-w-sm bg-white p-3.5 border border-green-100 rounded-xl text-[9px] text-slate-500 space-y-2.5 text-right leading-relaxed">
              <p>• <strong className="text-green-700">محمية الدندر الوطنية:</strong> أقدم وأكبر حظيرة وطنية برية حرة في السودان لحماية الحيوانات والطيور والنباتات النادرة من التهديد والانقراض ص ١٣٨.</p>
              <p>• <strong className="text-green-700">حلول الصون:</strong> منع الصيد الجائر تماماً، إقامة المحميات الطبيعية، وسن تشريعات صارمة لمنع التلوث البيئي وعمليات قطع أشجار الغابات ص ١٣٨.</p>
            </div>
          </div>
        );

      default:
        return (
          <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 flex flex-col items-center">
            <h5 className="text-xs font-bold text-slate-600">رسم توضيحي للدرس</h5>
            <p className="text-[10px] text-slate-400 mt-1">توضيح مرئي علمي يواكب صفحات كتاب الطالب.</p>
          </div>
        );
    }
  };

  const fontSizeClass = 
    fontSize === 'base' ? 'text-base sm:text-lg leading-relaxed sm:leading-loose'
    : fontSize === 'lg' ? 'text-lg sm:text-xl leading-relaxed sm:leading-loose'
    : fontSize === 'xl' ? 'text-xl sm:text-2xl leading-relaxed sm:leading-loose'
    : fontSize === '2xl' ? 'text-2xl sm:text-3xl leading-loose'
    : 'text-3xl sm:text-4xl leading-loose';

  const getParagraphClass = (isListItem: boolean) => {
    if (!isListItem) {
      if (!isComfortMode) return 'text-natural-text leading-relaxed text-sm sm:text-base';
      return fontSizeClass;
    }
    
    const baseListStyle = `p-4 sm:p-5 rounded-2xl border-r-8 font-bold ${isComfortMode ? fontSizeClass : 'text-sm sm:text-base'}`;
    
    if (!isComfortMode) {
      return `${baseListStyle} bg-[#E9EDC9]/25 border-[#4A6741] text-natural-text`;
    }
    
    switch (readingTheme) {
      case 'cream':
        return `${baseListStyle} bg-[#FAF1E6]/60 border-[#8D6E63] text-[#2D241E]`;
      case 'sepia':
        return `${baseListStyle} bg-[#EFE5CD]/60 border-[#A1887F] text-[#3E2723]`;
      case 'white':
        return `${baseListStyle} bg-slate-50 border-slate-400 text-slate-900`;
      case 'dark':
        return `${baseListStyle} bg-[#1F2223] border-slate-600 text-[#E8E6E3]`;
    }
  };

  const renderFormattedParagraph = (paragraph: string, isComfort: boolean) => {
    if (!isComfort) {
      return paragraph;
    }

    // Find first separator (colon or question mark) within the first 120 characters
    const colonIndex = paragraph.indexOf(':');
    const questionIndex = paragraph.indexOf('؟');
    
    let separatorIndex = -1;
    if (colonIndex !== -1 && (questionIndex === -1 || colonIndex < questionIndex)) {
      if (colonIndex < 120) {
        separatorIndex = colonIndex;
      }
    } else if (questionIndex !== -1) {
      if (questionIndex < 120) {
        separatorIndex = questionIndex;
      }
    }

    let headingText = '';
    let bodyText = paragraph;

    if (separatorIndex !== -1) {
      headingText = paragraph.substring(0, separatorIndex + 1);
      bodyText = paragraph.substring(separatorIndex + 1);
    }

    const formatInnerContent = (text: string) => {
      // Split by parentheses to highlight them as "عبارات هامة" (important phrases) in bold
      const subParts = text.split(/(\([^)]+\))/g);
      return subParts.map((part, index) => {
        if (part.startsWith('(') && part.endsWith(')')) {
          return (
            <strong 
              key={index} 
              className={`font-extrabold px-1.5 py-0.5 select-all ${
                readingTheme === 'dark' 
                  ? 'text-yellow-400 bg-yellow-400/10' 
                  : readingTheme === 'sepia' 
                    ? 'text-[#5D4037] bg-amber-200/30 border border-[#A1887F]/20'
                    : readingTheme === 'cream'
                      ? 'text-[#795548] bg-amber-100/30 border border-[#A1887F]/20'
                      : 'text-amber-800 bg-amber-50 border border-amber-200/50'
              } rounded-lg mx-0.5`}
            >
              {part}
            </strong>
          );
        }
        return part;
      });
    };

    if (headingText) {
      return (
        <span className="block">
          <strong 
            className={`font-black block mb-2 sm:mb-3 pb-1.5 border-b border-dashed select-none text-[1.1em] tracking-tight ${
              readingTheme === 'dark' 
                ? 'text-blue-400 border-blue-500/20' 
                : readingTheme === 'sepia'
                  ? 'text-[#5E35B1] border-[#5E35B1]/10'
                  : readingTheme === 'cream'
                    ? 'text-[#D84315] border-[#D84315]/10'
                    : 'text-[#1a73e8] border-blue-200'
            }`}
          >
            {headingText}
          </strong>
          <span className="opacity-95 block leading-relaxed sm:leading-loose">
            {formatInnerContent(bodyText)}
          </span>
        </span>
      );
    }

    return formatInnerContent(paragraph);
  };

  return (
    <div className={`transition-all duration-300 animate-fade-in ${
      isFullScreen 
        ? isComfortMode 
          ? readingTheme === 'dark'
            ? 'fixed inset-0 bg-[#121415] z-50 overflow-y-auto p-4 sm:p-8 flex flex-col w-screen h-screen text-[#E8E6E3]'
            : readingTheme === 'sepia'
              ? 'fixed inset-0 bg-[#EFE5CD] z-50 overflow-y-auto p-4 sm:p-8 flex flex-col w-screen h-screen text-[#3E2723]'
              : readingTheme === 'cream'
                ? 'fixed inset-0 bg-[#FAF1E6] z-50 overflow-y-auto p-4 sm:p-8 flex flex-col w-screen h-screen text-[#2D241E]'
                : 'fixed inset-0 bg-white z-50 overflow-y-auto p-4 sm:p-8 flex flex-col w-screen h-screen text-slate-900'
          : 'fixed inset-0 bg-[#FAF9F5] z-50 overflow-y-auto p-4 sm:p-8 flex flex-col w-screen h-screen text-natural-text'
        : 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8'
    }`} id="lessons-container">
      {/* Header and Controls */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <button
            onClick={onBack}
            className={`flex items-center gap-1.5 text-sm font-bold px-4 py-2 border rounded-2xl shadow-sm transition ${
              isFullScreen
                ? 'bg-slate-900 border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800'
                : 'bg-white border-natural-border text-natural-text hover:text-natural-green'
            }`}
            id="lessons-back-btn"
          >
            <ChevronLeft className="h-4 w-4 rotate-180" />
            <span>العودة للرئيسية</span>
          </button>

          <button
            onClick={() => setIsFullScreen(!isFullScreen)}
            className={`flex items-center gap-1.5 text-sm font-bold px-4 py-2 border rounded-2xl shadow-sm transition ${
              isFullScreen
                ? 'bg-emerald-950/80 border-emerald-500/40 text-emerald-400 hover:text-emerald-300 hover:bg-emerald-900'
                : 'bg-white border-natural-border text-slate-700 hover:text-[#4A6741]'
            }`}
            title={isFullScreen ? 'تصغير الشاشة' : 'ملء الشاشة'}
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

        <div className="flex items-center gap-2">
          <button
            onClick={onGoToLab}
            className="bg-natural-brown hover:bg-natural-brown/90 text-white font-bold text-xs px-4 py-2 rounded-2xl shadow-sm transition flex items-center gap-1"
            id="go-to-lab-btn"
          >
            <span>🧪</span>
            <span>التجربة الافتراضية</span>
          </button>
          <button
            onClick={onGoToQuiz}
            className="bg-natural-green hover:bg-natural-green/90 text-white font-bold text-xs px-4 py-2 rounded-2xl shadow-sm transition flex items-center gap-1"
            id="go-to-quiz-btn"
          >
            <span>🏆</span>
            <span>الاختبار الفوري</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Sidebar: Table of Contents / Lessons */}
        <div className="lg:col-span-1 bg-white border border-natural-border p-5 rounded-3xl shadow-sm self-start">
          <h4 className="text-sm font-bold text-natural-muted mb-3 uppercase tracking-widest flex items-center gap-1.5 select-none">
            <Layers className="h-4 w-4 text-natural-muted" />
            <span>فهرس دروس الوحدة</span>
          </h4>

          {/* Custom Dropdown Selection */}
          <div className="relative" id="lesson-dropdown-container">
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="w-full text-right p-3.5 rounded-2xl text-xs font-bold transition duration-200 flex items-center justify-between border border-[#4A6741]/25 bg-[#E9EDC9]/15 text-[#4A6741] hover:bg-[#E9EDC9]/25 cursor-pointer shadow-xs"
            >
              <div className="flex items-center gap-3">
                <div className="h-6 w-6 rounded-lg flex items-center justify-center text-[10px] font-mono bg-[#4A6741] text-white font-extrabold shadow-sm">
                  {selectedLessonIndex + 1}
                </div>
                <span className="font-extrabold truncate">{currentLesson.title}</span>
              </div>
              <ChevronDown className={`h-4 w-4 text-[#4A6741] transition-transform duration-300 ${isDropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {isDropdownOpen && (
              <>
                {/* Backdrop to close the dropdown when clicking outside */}
                <div 
                  className="fixed inset-0 z-10" 
                  onClick={() => setIsDropdownOpen(false)}
                />
                
                <div className="absolute right-0 left-0 mt-2 bg-white border border-natural-border rounded-2xl shadow-xl z-20 max-h-64 overflow-y-auto p-1.5 space-y-1 animate-fade-in custom-scrollbar">
                  {unit.lessons.map((lesson, idx) => {
                    const isSelected = idx === selectedLessonIndex;
                    const isFavorited = favoriteLessons.includes(lesson.id);
                    return (
                      <button
                        key={lesson.id}
                        onClick={() => {
                          setSelectedLessonIndex(idx);
                          setIsDropdownOpen(false);
                        }}
                        className={`w-full text-right p-3 rounded-xl text-xs font-bold transition duration-150 flex items-center gap-3 cursor-pointer ${
                          isSelected
                            ? 'bg-[#E9EDC9] border-[#4A6741]/20 border text-[#4A6741] shadow-xs'
                            : 'bg-white hover:bg-natural-green-pale text-natural-text border-transparent'
                        }`}
                        id={`lesson-tab-${idx}`}
                      >
                        <div className={`h-5 w-5 rounded-md flex items-center justify-center text-[9px] font-mono border ${
                          isSelected
                            ? 'bg-[#4A6741] border-[#4A6741] text-white'
                            : 'bg-natural-green-pale border-natural-border text-natural-muted'
                        }`}>
                          {idx + 1}
                        </div>
                        <span className="flex-1 truncate">{lesson.title}</span>
                        {isFavorited && (
                          <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-500 shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </>
            )}
          </div>
        </div>

        {/* Main Lesson Content with custom diagrams */}
        <div className={`lg:col-span-3 border p-6 sm:p-8 rounded-3xl shadow-sm flex flex-col justify-between transition-colors duration-300 ${
          isComfortMode 
            ? readingTheme === 'cream' ? 'bg-[#FAF8F5] text-[#2D241E] border-[#EADCC9]'
              : readingTheme === 'sepia' ? 'bg-[#F4ECD8] text-[#3E2723] border-[#D7CCC8]'
              : readingTheme === 'white' ? 'bg-white text-slate-900 border-slate-200'
              : 'bg-[#181A1B] text-[#E8E6E3] border-[#2E3133]'
            : 'bg-white border-natural-border text-natural-text'
        }`}>
          {isComfortMode ? (
            /* ==========================================
               COMFORT READING MODE VIEW
               ========================================== */
            <div>
              {/* Comfort Mode Toolbar */}
              <div className={`p-4 rounded-2xl mb-6 flex flex-wrap items-center justify-between gap-4 border ${
                readingTheme === 'cream' ? 'bg-[#FAF1E6] border-[#EADCC9]'
                  : readingTheme === 'sepia' ? 'bg-[#EFE5CD] border-[#D7CCC8]'
                  : readingTheme === 'white' ? 'bg-slate-50 border-slate-200'
                  : 'bg-[#1F2223] border-[#2E3133]'
              }`}>
                {/* Right side: Title & Close */}
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setIsComfortMode(false)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shadow-xs ${
                      readingTheme === 'dark' 
                        ? 'bg-red-950/40 text-red-400 hover:bg-red-900/40 border border-red-900/30' 
                        : 'bg-red-50 text-red-650 hover:bg-red-100 border border-red-200'
                    }`}
                  >
                    <span>✕ إغلاق وضع القراءة</span>
                  </button>
                  <div className="hidden md:flex items-center gap-1.5 text-xs font-black">
                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
                    <span>وضع القراءة نشط</span>
                  </div>
                </div>

                {/* Center: Controls */}
                <div className="flex flex-wrap items-center gap-3">
                  {/* Font Size Adjuster */}
                  <div className="flex items-center gap-1.5 bg-black/5 dark:bg-white/5 p-1 rounded-xl">
                    <button
                      onClick={() => {
                        if (fontSize === '3xl') setFontSize('2xl');
                        else if (fontSize === '2xl') setFontSize('xl');
                        else if (fontSize === 'xl') setFontSize('lg');
                        else if (fontSize === 'lg') setFontSize('base');
                      }}
                      disabled={fontSize === 'base'}
                      className={`px-2 py-1 rounded-lg text-xs font-bold transition ${
                        readingTheme === 'dark' ? 'hover:bg-white/10 text-white' : 'hover:bg-black/10 text-slate-800'
                      } disabled:opacity-40`}
                      title="تصغير الخط"
                    >
                      A-
                    </button>
                    <span className="text-xs font-bold font-mono px-1">حجم الخط</span>
                    <button
                      onClick={() => {
                        if (fontSize === 'base') setFontSize('lg');
                        else if (fontSize === 'lg') setFontSize('xl');
                        else if (fontSize === 'xl') setFontSize('2xl');
                        else if (fontSize === '2xl') setFontSize('3xl');
                      }}
                      disabled={fontSize === '3xl'}
                      className={`px-2 py-1 rounded-lg text-xs font-bold transition ${
                        readingTheme === 'dark' ? 'hover:bg-white/10 text-white' : 'hover:bg-black/10 text-slate-800'
                      } disabled:opacity-40`}
                      title="تكبير الخط"
                    >
                      A+
                    </button>
                  </div>

                  {/* Theme Switcher */}
                  <div className="flex items-center gap-1 bg-black/5 dark:bg-white/5 p-1 rounded-xl">
                    {(['cream', 'sepia', 'white', 'dark'] as const).map((t) => (
                      <button
                        key={t}
                        onClick={() => setReadingTheme(t)}
                        className={`px-2.5 py-1 rounded-lg text-[10px] sm:text-xs font-black transition ${
                          readingTheme === t
                            ? t === 'dark' ? 'bg-[#2E3133] text-white shadow-xs' : 'bg-white text-slate-800 shadow-xs'
                            : 'text-slate-500 hover:text-slate-800 dark:hover:text-white'
                        }`}
                      >
                        {t === 'cream' ? '🍵 دافئ' : t === 'sepia' ? '📜 عتيق' : t === 'white' ? '⚪ نهاري' : '🌑 مظلم'}
                      </button>
                    ))}
                  </div>

                  {/* Toggle Images */}
                  <button
                    onClick={() => setShowImagesInComfort(!showImagesInComfort)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                      showImagesInComfort
                        ? readingTheme === 'dark' ? 'bg-white/15 text-white' : 'bg-black/10 text-slate-800'
                        : 'opacity-50 hover:opacity-100'
                    }`}
                  >
                    <span>{showImagesInComfort ? '🖼️ الرسوم نشطة' : '📝 نص فقط'}</span>
                  </button>
                </div>
              </div>

              {/* Reading Card Title */}
              <div className="flex items-center justify-between gap-4 border-b border-dashed border-slate-300/40 pb-4 mb-6 select-none">
                <div className="flex items-center gap-2 text-xs font-bold opacity-75">
                  <BookOpen className="h-4 w-4" />
                  <span>{unit.title}</span>
                  <span>•</span>
                  <span>الدرس {selectedLessonIndex + 1} من {unit.lessons.length}</span>
                </div>
                {onToggleFavoriteLesson && (
                  <button
                    onClick={() => onToggleFavoriteLesson(currentLesson.id)}
                    className={`px-3 py-1 rounded-xl text-xs font-bold flex items-center gap-1 transition cursor-pointer select-none ${
                      favoriteLessons.includes(currentLesson.id)
                        ? 'text-yellow-500 font-extrabold'
                        : 'opacity-60 hover:opacity-100'
                    }`}
                  >
                    <Star className={`h-4 w-4 ${favoriteLessons.includes(currentLesson.id) ? 'fill-yellow-400 text-yellow-500' : ''}`} />
                    <span>{favoriteLessons.includes(currentLesson.id) ? 'مفضل ⭐' : 'تفضيل'}</span>
                  </button>
                )}
              </div>

              {/* Large Display Title */}
              <h2 className="text-2xl sm:text-3xl font-black mb-8 leading-tight tracking-tight">
                {currentLesson.title}
              </h2>

              {/* Realistic Illustration inside Comfort mode if toggled */}
              {showImagesInComfort && companionData?.imageUrl && (
                <div className={`mb-8 rounded-2xl overflow-hidden border shadow-sm max-w-2xl mx-auto ${
                  readingTheme === 'dark' ? 'border-[#2E3133] bg-[#1E2022]' : 'border-slate-200 bg-slate-50'
                }`}>
                  <img 
                    src={companionData.imageUrl} 
                    alt={currentLesson.title} 
                    referrerPolicy="no-referrer"
                    className="w-full h-48 sm:h-64 object-cover"
                  />
                  <div className={`p-3 text-xs leading-relaxed font-bold ${
                    readingTheme === 'dark' ? 'text-slate-400 bg-[#1E2022]' : 'text-slate-600 bg-slate-50'
                  }`}>
                    {companionData.imageCaption}
                  </div>
                </div>
              )}

              {/* Main Text Content */}
              <div className="space-y-6 max-w-4xl mx-auto my-8">
                {currentLesson.content.map((paragraph, pIdx) => {
                  const isListItem = paragraph.startsWith('١.') || paragraph.startsWith('٢.') || paragraph.startsWith('٣.') || paragraph.startsWith('٤.') || paragraph.startsWith('٥.') || paragraph.startsWith('-');
                  return (
                    <p
                      key={pIdx}
                      className={getParagraphClass(isListItem)}
                    >
                      {renderFormattedParagraph(paragraph, true)}
                    </p>
                  );
                })}
              </div>

              {/* Interactive diagram rendering in comfort mode if toggled */}
              {showImagesInComfort && (
                <div className="mt-10 border-t border-dashed border-slate-300/40 pt-8 max-w-3xl mx-auto">
                  {renderDiagram(currentLesson.id)}
                </div>
              )}
            </div>
          ) : (
            /* ==========================================
               STANDARD DEFAULT LESSONS VIEW
               ========================================== */
            <div>
              <div className="flex items-center gap-2 text-natural-green text-xs font-bold mb-3 select-none">
                <BookOpen className="h-4 w-4" />
                <span>{unit.title}</span>
                <span>•</span>
                <span className="text-natural-muted">الدرس {selectedLessonIndex + 1} من {unit.lessons.length}</span>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-natural-border/40 pb-4 mb-6">
                <h3 className="text-xl sm:text-2xl font-black text-natural-text leading-tight">
                  {currentLesson.title}
                </h3>
                
                <div className="flex items-center gap-2 self-start sm:self-center">
                  <button
                    onClick={() => setIsComfortMode(true)}
                    className="px-3.5 py-1.5 rounded-xl text-xs font-black flex items-center gap-1.5 bg-emerald-50 border border-emerald-200 text-emerald-700 hover:bg-emerald-100/80 transition cursor-pointer select-none shadow-xs"
                    title="تفعيل وضع القراءة المريح والمكبر"
                  >
                    <span>📖 وضع القراءة المريح</span>
                  </button>

                  {onToggleFavoriteLesson && (
                    <button
                      onClick={() => onToggleFavoriteLesson(currentLesson.id)}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition cursor-pointer select-none ${
                        favoriteLessons.includes(currentLesson.id)
                          ? 'bg-yellow-50 border-yellow-300 text-yellow-600 shadow-xs'
                          : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-500'
                      }`}
                      title={favoriteLessons.includes(currentLesson.id) ? "إزالة من المفضلة" : "إضافة للمفضلة"}
                    >
                      <Star className={`h-4 w-4 ${favoriteLessons.includes(currentLesson.id) ? 'fill-yellow-400 text-yellow-500' : ''}`} />
                      <span>{favoriteLessons.includes(currentLesson.id) ? 'مفضل ⭐' : 'تفضيل الدرس'}</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Realistic Illustration Card */}
              {companionData?.imageUrl && (
                <div className="mb-6 rounded-2xl overflow-hidden border border-natural-border bg-slate-50 shadow-sm relative group">
                  <img 
                    src={companionData.imageUrl} 
                    alt={currentLesson.title} 
                    referrerPolicy="no-referrer"
                    className="w-full h-48 sm:h-64 object-cover group-hover:scale-[1.02] transition-transform duration-500 animate-fadeIn"
                  />
                  <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md text-white text-[10px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1.5 select-none">
                    <ImageIcon className="h-3 w-3" />
                    <span>صورة واقعية توضيحية</span>
                  </div>
                  <div className="p-3 bg-slate-50 border-t border-natural-border text-xs text-natural-muted leading-relaxed font-medium">
                    {companionData.imageCaption}
                  </div>
                </div>
              )}

              {/* Content paragraph renderer */}
              <div className="space-y-4 mb-8">
                {currentLesson.content.map((paragraph, pIdx) => {
                  const isListItem = paragraph.startsWith('١.') || paragraph.startsWith('٢.') || paragraph.startsWith('٣.') || paragraph.startsWith('٤.') || paragraph.startsWith('٥.') || paragraph.startsWith('-');
                  return (
                    <p
                      key={pIdx}
                      className={getParagraphClass(isListItem)}
                    >
                      {paragraph}
                    </p>
                  );
                })}
              </div>

              {/* Graphical diagram rendering */}
              <div className="border-t border-natural-border/30 pt-6">
                {renderDiagram(currentLesson.id)}
              </div>

              {/* Advanced NotebookLM & Gemini Smart Companion */}
              {companionData && (
                <div className="border-t border-natural-border/30 pt-6 mt-8">
                  <div className="bg-[#FAF9F6] border border-[#E4E2DC] rounded-3xl p-5 sm:p-6 shadow-sm">
                    
                    {/* Header */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5 border-b border-slate-200/60 pb-4">
                      <div className="flex items-center gap-2.5">
                        <div className="bg-gradient-to-tr from-amber-500 via-orange-500 to-indigo-600 p-2 rounded-xl text-white shadow-md shadow-orange-500/10">
                          <Sparkles className="h-4 w-4 animate-pulse" />
                        </div>
                        <div>
                          <h4 className="text-sm sm:text-base font-bold text-slate-800 flex items-center gap-1.5">
                            <span>مرافق الاستذكار الذكي</span>
                            <span className="text-xs bg-[#4A6741]/10 text-[#4A6741] px-2 py-0.5 rounded-full font-mono font-medium">NotebookLM & Gemini</span>
                          </h4>
                          <p className="text-[10px] sm:text-xs text-natural-muted">تحليل تفاعلي متقدم وتلخيص أكاديمي مدعوم بالذكاء الاصطناعي</p>
                        </div>
                      </div>
                      
                      {/* Tabs Selector */}
                      <div className="flex bg-slate-100 p-1 rounded-xl self-start sm:self-center">
                        <button
                          onClick={() => setActiveCompanionTab('takeaways')}
                          className={`text-xs px-3 py-1.5 rounded-lg font-bold transition flex items-center gap-1 ${
                            activeCompanionTab === 'takeaways'
                              ? 'bg-white text-slate-800 shadow-sm'
                              : 'text-slate-500 hover:text-slate-800'
                          }`}
                        >
                          <FileText className="h-3 w-3" />
                          <span>الأفكار الجوهرية</span>
                        </button>
                        <button
                          onClick={() => setActiveCompanionTab('podcast')}
                          className={`text-xs px-3 py-1.5 rounded-lg font-bold transition flex items-center gap-1 ${
                            activeCompanionTab === 'podcast'
                              ? 'bg-white text-slate-800 shadow-sm'
                              : 'text-slate-500 hover:text-slate-800'
                          }`}
                        >
                          <Volume2 className="h-3 w-3" />
                          <span>بودكاست نوت بوك</span>
                        </button>
                        <button
                          onClick={() => setActiveCompanionTab('gemini')}
                          className={`text-xs px-3 py-1.5 rounded-lg font-bold transition flex items-center gap-1 ${
                            activeCompanionTab === 'gemini'
                              ? 'bg-white text-slate-800 shadow-sm'
                              : 'text-slate-500 hover:text-slate-800'
                          }`}
                        >
                          <Lightbulb className="h-3 w-3" />
                          <span>سؤال توليدي</span>
                        </button>
                      </div>
                    </div>

                    {/* Tab 1: Key Takeaways */}
                    {activeCompanionTab === 'takeaways' && (
                      <div className="space-y-3">
                        <div className="text-xs text-natural-muted mb-1 font-medium">موجز الأفكار الجوهرية المستخلصة من الدرس:</div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                          {companionData.notebookLMKeyIdeas.map((idea, idx) => (
                            <div key={idx} className="bg-white border border-[#E9EDC9]/80 p-4 rounded-2xl shadow-xs hover:shadow-sm transition flex gap-3 items-start">
                              <CheckCircle2 className="h-5 w-5 text-natural-green shrink-0 mt-0.5" />
                              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                                {idea}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Tab 2: Interactive Audio Podcast */}
                    {activeCompanionTab === 'podcast' && (
                      <div className="space-y-4">
                        {/* Audio Player Card */}
                        <div className="bg-gradient-to-r from-slate-950 to-slate-900 text-white rounded-2xl p-4 flex flex-col sm:flex-row items-center gap-4 border border-slate-800 shadow-lg">
                          <button
                            onClick={() => setIsPodcastPlaying(!isPodcastPlaying)}
                            className={`h-12 w-12 rounded-full flex items-center justify-center text-white shrink-0 shadow-md transition-all duration-300 ${
                              isPodcastPlaying 
                                ? 'bg-rose-600 hover:bg-rose-500 scale-95 ring-4 ring-rose-600/20' 
                                : 'bg-emerald-600 hover:bg-emerald-500 hover:scale-105 ring-4 ring-emerald-600/20'
                            }`}
                          >
                            {isPodcastPlaying ? (
                              <Pause className="h-5 w-5 fill-current" />
                            ) : (
                              <Play className="h-5 w-5 fill-current translate-x-0.5" />
                            )}
                          </button>

                          <div className="flex-1 w-full">
                            <div className="flex items-center justify-between text-xs font-medium text-slate-300 mb-1.5">
                              <span className="flex items-center gap-1.5 font-bold">
                                <span className="relative flex h-2 w-2">
                                  {isPodcastPlaying && (
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                  )}
                                  <span className={`relative inline-flex rounded-full h-2 w-2 ${isPodcastPlaying ? 'bg-emerald-500' : 'bg-slate-500'}`}></span>
                                </span>
                                <span>{companionData.notebookLMPodcast.title}</span>
                              </span>
                              <span className="font-mono text-slate-400 text-[10px]">{companionData.notebookLMPodcast.duration}</span>
                            </div>

                            {/* Custom Progress Bar */}
                            <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden mb-2 relative">
                              <div 
                                className="bg-gradient-to-r from-emerald-500 to-teal-400 h-full rounded-full transition-all duration-300"
                                style={{ width: `${podcastProgress}%` }}
                              />
                            </div>

                            <div className="flex justify-between items-center text-[10px] text-slate-400">
                              <span>بودكاست ذكاء اصطناعي ثنائي المتحدثين</span>
                              {isPodcastPlaying ? (
                                <span className="flex items-center gap-1 text-emerald-400 animate-pulse">
                                  <span>🔊 قيد التشغيل التفاعلي...</span>
                                  <span className="font-mono font-bold">{Math.round(podcastProgress)}%</span>
                                </span>
                              ) : (
                                <span>اضغط تشغيل للاستماع للموجز الصوتي</span>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Transcript Dialogue */}
                        <div className="bg-white border border-slate-200 rounded-2xl p-4 max-h-60 overflow-y-auto space-y-3 shadow-inner custom-scrollbar">
                          <div className="text-xs font-bold text-slate-500 border-b border-slate-100 pb-1.5 mb-2 flex items-center gap-1 select-none">
                            <span>📝 تفريغ نص الحوار العلمي بين الخبراء</span>
                            <span className="text-[10px] font-normal text-slate-400">(محاكاة الحوار الأكاديمي لمساعدتك على الحفظ)</span>
                          </div>
                          
                          {companionData.notebookLMPodcast.dialog.map((line, idx) => (
                            <div 
                              key={idx} 
                              className={`flex gap-2.5 p-2 rounded-xl transition duration-300 ${
                                isPodcastPlaying && currentPodcastLineIndex === idx 
                                  ? 'bg-emerald-50 border-r-4 border-natural-green scale-[1.01] shadow-2xs font-bold' 
                                  : 'opacity-85 hover:opacity-100'
                              }`}
                            >
                              <div className={`h-6 px-2 rounded-lg flex items-center justify-center text-[10px] font-bold select-none text-white shrink-0 ${
                                line.speaker === 'أحمد' ? 'bg-[#3A506B]' : 'bg-[#C17C74]'
                              }`}>
                                {line.speaker}
                              </div>
                              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                                {line.text}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Tab 3: Gemini Smart Generative Question */}
                    {activeCompanionTab === 'gemini' && (
                      <div className="space-y-4">
                        <div className="bg-gradient-to-br from-indigo-50/80 to-purple-50/80 border border-indigo-100 p-5 rounded-2xl shadow-xs">
                          <div className="flex items-start gap-3">
                            <div className="bg-indigo-600/10 text-indigo-700 p-2 rounded-xl shrink-0">
                              <Lightbulb className="h-5 w-5" />
                            </div>
                            <div className="space-y-3 flex-1">
                              <div>
                                <span className="text-[10px] text-indigo-600 font-extrabold tracking-wide uppercase block mb-1">سؤال جـمـنـاي التوليدي العميق</span>
                                <h5 className="text-sm sm:text-base font-extrabold text-slate-800 leading-snug">
                                  {companionData.geminiSmartQuery.question}
                                </h5>
                              </div>

                              <button
                                onClick={() => setShowGeminiExplanation(!showGeminiExplanation)}
                                className="bg-indigo-600 text-white text-xs font-bold px-4 py-2 rounded-xl hover:bg-indigo-700 transition shadow-sm flex items-center gap-1.5 select-none"
                              >
                                <span>{showGeminiExplanation ? 'إخفاء الإجابة الذكية' : 'أريد معرفة الإجابة والتفسير العلمي'}</span>
                                {showGeminiExplanation ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                              </button>
                            </div>
                          </div>

                          {/* Expandable answer */}
                          {showGeminiExplanation && (
                            <div className="mt-4 border-t border-indigo-100/60 pt-4 animate-fadeIn">
                              <div className="bg-white/80 backdrop-blur-xs p-4 rounded-xl border border-indigo-100 text-xs sm:text-sm text-slate-700 leading-relaxed font-medium flex gap-3">
                                <span className="text-xl">🤖</span>
                                <div>
                                  <strong className="text-indigo-800 block mb-1 font-black">تحليل وتفسير خبير جـمـنـاي:</strong>
                                  {companionData.geminiSmartQuery.answer}
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                  </div>
                </div>
              )}
            </div>
          )}

          {/* Staggered Navigation */}
          <div className="flex justify-between items-center border-t border-natural-border/30 pt-6 mt-8 select-none">
            <button
              onClick={() => setSelectedLessonIndex((prev) => Math.max(0, prev - 1))}
              disabled={selectedLessonIndex === 0}
              className={`text-xs font-bold disabled:opacity-30 disabled:pointer-events-none flex items-center gap-1 transition ${
                isComfortMode && readingTheme === 'dark' ? 'text-slate-300 hover:text-white' : 'text-natural-muted hover:text-natural-green'
              }`}
              id="prev-lesson-btn"
            >
              <span>⏮️</span>
              <span>الدرس السابق</span>
            </button>
            <span className="text-xs font-mono opacity-75">الدرس {selectedLessonIndex + 1}</span>
            <button
              onClick={() => setSelectedLessonIndex((prev) => Math.min(unit.lessons.length - 1, prev + 1))}
              disabled={selectedLessonIndex === unit.lessons.length - 1}
              className={`text-xs font-bold disabled:opacity-30 disabled:pointer-events-none flex items-center gap-1 transition ${
                isComfortMode && readingTheme === 'dark' ? 'text-slate-300 hover:text-white' : 'text-natural-muted hover:text-natural-green'
              }`}
              id="next-lesson-btn"
            >
              <span>الدرس التالي</span>
              <span>⏭️</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
