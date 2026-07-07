import React, { useState, useEffect } from 'react';
import { Play, Flame, Thermometer, Activity, Database, ClipboardCheck, Layers, RotateCcw } from 'lucide-react';

interface SugarDissolutionLabProps {
  onComplete: () => void;
}

interface DissolutionLogEntry {
  id: string;
  temp: number;
  stirring: 'none' | 'slow' | 'fast';
  form: 'powder' | 'cube';
  time: string;
  percentage: number;
  status: string;
}

export const SugarDissolutionLab: React.FC<SugarDissolutionLabProps> = ({ onComplete }) => {
  const [temp, setTemp] = useState<number>(20); // Celsius (20 to 90)
  const [stirring, setStirring] = useState<'none' | 'slow' | 'fast'>('none');
  const [form, setForm] = useState<'powder' | 'cube'>('cube');
  const [isMeasuring, setIsMeasuring] = useState<boolean>(false);
  const [timeElapsed, setTimeElapsed] = useState<number>(0);
  const [dissolvedPercentage, setDissolvedPercentage] = useState<number>(0);
  const [finalTime, setFinalTime] = useState<number | null>(null);
  const [hypotheses, setHypotheses] = useState<'true' | 'false' | null>(null);

  // سجل كراسة رصد الأنشطة لتوثيق أثر العوامل الحركية
  const [dissolutionLog, setDissolutionLog] = useState<Array<DissolutionLogEntry>>([]);

  // محاكاة عملية الذوبان بدقة رياضية متكاملة
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isMeasuring) {
      // حساب الزمن المتوقع للذوبان بناءً على العوامل الحركية ص ١٥:
      // المكعب يستغرق ١٢٠ ثانية، والمسحوق يستغرق ٥٠ ثانية كقاعدة أساسية عند ٢٠ درجة
      let baseTime = form === 'cube' ? 120 : 50;
      
      // أثر الحرارة: تقليل وقت الذوبان بمعدل خطي يتناسب مع زيادة الطاقة الحركية
      const tempDiff = temp - 20;
      const tempFactor = form === 'cube' ? 0.95 : 0.45;
      baseTime = Math.max(baseTime - tempDiff * tempFactor, 15);

      // أثر التحريك: تسريع تجديد ملامسة المذيب للمذاب
      const stirFactor = stirring === 'none' ? 1.0 : stirring === 'slow' ? 0.45 : 0.20;
      const expectedDuration = Math.max(baseTime * stirFactor, 4.0); // حد أدنى ٤ ثوانٍ لضمان العرض السينمائي

      const intervalTimeMs = 100;
      const stepIncrement = (intervalTimeMs / 1000) / expectedDuration;

      timer = setInterval(() => {
        setTimeElapsed(prev => {
          const next = Number((prev + intervalTimeMs / 1000).toFixed(1));
          return next;
        });

        setDissolvedPercentage(prev => {
          const next = prev + stepIncrement * 100;
          if (next >= 100) {
            clearInterval(timer);
            setIsMeasuring(false);
            setFinalTime(prevTime => {
              const fTime = Number((timeElapsed + intervalTimeMs / 1000).toFixed(1));
              setHypotheses(temp > 30 || stirring !== 'none' || form === 'powder' ? 'true' : 'false');
              return fTime;
            });
            return 100;
          }
          return next;
        });
      }, intervalTimeMs);
    }

    return () => {
      if (timer) clearInterval(timer);
    };
  }, [isMeasuring]);

  const handleStartExperiment = () => {
    setIsMeasuring(true);
    setTimeElapsed(0);
    setDissolvedPercentage(0);
    setFinalTime(null);
    setHypotheses(null);
  };

  const handleRecordData = () => {
    if (dissolvedPercentage >= 100 && finalTime !== null) {
      const newEntry: DissolutionLogEntry = {
        id: Math.random().toString(36).substr(2, 9),
        temp,
        stirring,
        form,
        time: `${finalTime.toFixed(1)} ثانية`,
        percentage: 100,
        status: temp > 50 || stirring === 'fast' ? 'ذوبان فائق السرعة ص١٥' : 'ذوبان كامل ومستقر'
      };

      if (!dissolutionLog.some(item => item.temp === temp && item.stirring === stirring && item.form === form)) {
        const updated = [...dissolutionLog, newEntry];
        setDissolutionLog(updated);

        // ينتهي المختبر ويوثق النجاح عند رصد قراءتين مختلفتين لمقارنة المتغيرات ص ١٥
        if (updated.length >= 2) {
          onComplete();
        }
      }
    }
  };

  const handleResetLab = () => {
    setIsMeasuring(false);
    setTimeElapsed(0);
    setDissolvedPercentage(0);
    setFinalTime(null);
    setHypotheses(null);
  };

  // مخرجات التحريك النصية للعرض
  const getStirringLabel = (val: 'none' | 'slow' | 'fast') => {
    if (val === 'none') return 'بدون تحريك (ساكن)';
    if (val === 'slow') return 'تحريك مغناطيسي هادئ';
    return 'إعصار مغناطيسي دوار فائق';
  };

  return (
    <div className="space-y-4 w-full text-right bg-[#141813] p-5 rounded-2xl border border-[#4A6741]/30 shadow-2xl" id="lab-sugar-dissolution">
      
      {/* ترويسة المعمل السينمائي */}
      <div className="flex items-center gap-3 border-b border-[#4A6741]/30 pb-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#4A6741]/40 to-emerald-900/20 flex items-center justify-center border border-[#4A6741]/40 shadow-inner">
          <span className="text-2xl text-amber-400">🧪</span>
        </div>
        <div>
          <h4 className="text-sm font-black text-emerald-400 tracking-wide">تحليل معدل الذوبان الحركي للمواد الصلبة وضبط المتغيرات التجريبية</h4>
          <p className="text-[11px] text-slate-400">تحكم بزيادة الطاقة الحركية للمذيب عبر شعلة السخان ومعدل دوران المحرك، وراقب مجهرياً تلاشي جزيئات السكر.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        
        {/* اللوحة اليمنى: أزرار التحكم بالمغيرات الحركية ص ١٥ */}
        <div className="lg:col-span-5 bg-[#1A2219] p-4 rounded-xl border border-[#4A6741]/20 flex flex-col justify-between gap-4 shadow-lg">
          <div className="space-y-4">
            
            {/* منزلق درجة الحرارة */}
            <div>
              <div className="flex justify-between items-center text-xs mb-1.5">
                <span className="text-slate-300 font-bold flex items-center gap-1">
                  <Thermometer className="w-3.5 h-3.5 text-rose-400" /> درجة حرارة المذيب (شعلة التسخين):
                </span>
                <span className="text-rose-400 font-mono font-black bg-[#0D110C] px-2 py-0.5 rounded border border-rose-950/40">{temp}°C</span>
              </div>
              <input
                type="range"
                min="20"
                max="90"
                step="10"
                value={temp}
                disabled={isMeasuring}
                onChange={(e) => setTemp(Number(e.target.value))}
                className="w-full accent-rose-500 h-1.5 bg-[#0D110C] rounded cursor-pointer disabled:opacity-40"
              />
              <div className="flex justify-between text-[8px] text-slate-500 font-mono mt-1">
                <span>٩٠°C (تسخين حاد - طاقة قصوى)</span>
                <span>٢٠°C (حرارة الغرفة - ساكن)</span>
              </div>
            </div>

            {/* محرك السرعة المغناطيسي */}
            <div>
              <span className="text-[11px] text-[#A3B899] font-bold block mb-2">🔄 سرعة محرك التحريك المغناطيسي (Stirring):</span>
              <div className="grid grid-cols-3 gap-1.5">
                {(['none', 'slow', 'fast'] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    disabled={isMeasuring}
                    onClick={() => setStirring(mode)}
                    className={`py-2 px-1 rounded-xl text-[10px] font-black transition-all border duration-300 ${
                      stirring === mode 
                        ? 'bg-gradient-to-r from-emerald-700 to-emerald-600 text-white border-emerald-400 shadow-md' 
                        : 'bg-[#0F140E] text-slate-400 border-slate-900 hover:text-slate-200'
                    }`}
                  >
                    {mode === 'none' ? 'بدون تحريك 📴' : mode === 'slow' ? 'هادئ 🌀' : 'دوام فائق 🌪️'}
                  </button>
                ))}
              </div>
            </div>

            {/* مساحة سطح المذاب (شكل وحجم جزيئات السكر) */}
            <div>
              <span className="text-[11px] text-[#A3B899] font-bold block mb-2">🧊 مساحة سطح جزيئات السكر المذاب:</span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  disabled={isMeasuring}
                  onClick={() => setForm('cube')}
                  className={`py-2 px-2 rounded-xl text-xs font-black transition-all border duration-300 flex items-center justify-center gap-1.5 ${
                    form === 'cube' 
                      ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 border-amber-400 shadow-md' 
                      : 'bg-[#0F140E] text-slate-300 border-slate-900 hover:text-slate-100'
                  }`}
                >
                  <span>🧊 مكعب صلب</span>
                  <span className="text-[8px] opacity-70 font-sans font-medium">(مساحة منخفضة)</span>
                </button>
                <button
                  type="button"
                  disabled={isMeasuring}
                  onClick={() => setForm('powder')}
                  className={`py-2 px-2 rounded-xl text-xs font-black transition-all border duration-300 flex items-center justify-center gap-1.5 ${
                    form === 'powder' 
                      ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 border-amber-400 shadow-md' 
                      : 'bg-[#0F140E] text-slate-300 border-slate-900 hover:text-slate-100'
                  }`}
                >
                  <span>🧂 مسحوق ناعم</span>
                  <span className="text-[8px] opacity-70 font-sans font-medium">(مساحة فائقة)</span>
                </button>
              </div>
            </div>

            {/* زر تشغيل الفحص المطور وزر الإعادة */}
            <div className="grid grid-cols-12 gap-2 pt-1">
              <button
                type="button"
                onClick={handleStartExperiment}
                disabled={isMeasuring}
                className="col-span-9 bg-gradient-to-b from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-slate-950 text-xs font-black py-2.5 rounded-xl transition-all shadow-md disabled:from-slate-800 disabled:to-slate-800 disabled:text-slate-500 active:scale-[0.99] flex items-center justify-center gap-1.5"
              >
                <Play className="h-4 w-4" />
                <span>إضافة السكر وتشغيل ساعة الرصد ⏱️</span>
              </button>
              <button
                type="button"
                onClick={handleResetLab}
                className="col-span-3 bg-[#1A2219] hover:bg-slate-800 text-slate-300 border border-[#4A6741]/20 rounded-xl flex items-center justify-center transition-all"
                title="إعادة تهيئة الكأس"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
            </div>

          </div>

          {/* لوحة القراءة الملتيميترية وساعة الرصد المستمرة */}
          <div className="bg-[#0F140E] p-3 rounded-xl border border-[#4A6741]/10 text-xs text-slate-300 space-y-1.5 font-mono">
            <span className="text-[10px] text-slate-400 font-bold block mb-0.5 flex items-center gap-1 justify-end font-sans">
              <Layers className="w-3.5 h-3.5 text-amber-500" /> ساعة الرصد والتحليل الحركي:
            </span>
            <div className="flex justify-between border-t border-slate-900 pt-1.5">
              <span className="text-slate-500 font-sans">زمن الرصد المنقضي:</span>
              <span className="text-amber-400 font-black">{timeElapsed.toFixed(1)} ثانية</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500 font-sans">معدل تحلل المذاب الكلي:</span>
              <span className="text-emerald-400 font-black">{Math.round(dissolvedPercentage)}%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500 font-sans">ثابت تصادم الجزيئات المتوقع:</span>
              <span className="text-sky-400 font-bold">
                {stirring === 'fast' ? 'عالي جداً (ميكانيكي)' : temp > 60 ? 'حراري نشط' : 'اعتيادي ومقيد'}
              </span>
            </div>
          </div>
        </div>

        {/* اللوحة اليسرى: مسرح الإنفوجرافيك المتكامل والمحكم تماماً مع رسم 3D أسطواني الحجم للكأس والمذاب */}
        <div className="lg:col-span-7 bg-[#0D110C] p-4 rounded-xl border border-[#4A6741]/20 flex flex-col justify-between gap-4 shadow-inner relative overflow-hidden min-h-[360px]">
          
          <div className="relative w-full h-64 bg-gradient-to-b from-[#040604] via-[#091107] to-[#111610] rounded-xl border border-[#212B1E] overflow-hidden flex items-center justify-center shadow-2xl">
            
            {/* بناء الـ SVG للمظهر الأسطواني الحجم المطور بالكامل */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 240 240" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* ١. سلك الحماية والقاعدة الحرارية الحقيقية المشتعلة بالأسفل (Hotplate) */}
              <ellipse cx="120" cy="205" rx="70" ry="15" fill="#1e293b" stroke="#334155" strokeWidth="2" />
              <ellipse cx="120" cy="209" rx="68" ry="13" fill="#0f172a" />
              
              {/* إشعاع شعلة السخان تدرج لوني يعكس الحرارة حرارة متصاعدة من الكفة */}
              {temp > 20 && (
                <ellipse 
                  cx="120" 
                  cy="205" 
                  rx="60" 
                  ry="10" 
                  fill="url(#fireGlow)" 
                  opacity={(temp - 20) / 70 * 0.7} 
                  className="animate-pulse"
                />
              )}

              {/* خطوط موجات الحرارة الحرارية المتصاعدة مجهرياً */}
              {temp > 40 && (
                <g stroke="#f43f5e" strokeWidth="1.2" strokeLinecap="round" opacity="0.4">
                  <path d="M75,185 Q70,170 75,155 T70,125" className="animate-pulse" />
                  <path d="M165,185 Q170,170 165,155 T170,125" className="animate-pulse" style={{ animationDelay: '0.3s' }} />
                  <path d="M120,190 Q122,175 118,160 T122,130" className="animate-pulse" style={{ animationDelay: '0.15s' }} />
                </g>
              )}

              {/* ٢. زجاج كأس بيكر الشفاف ثلاثي الأبعاد (Glass Beaker) */}
              {/* الخطوط الخلفية والجوانب للكأس */}
              <path d="M68,70 L68,185 A52,15 0 0,0 172,185 L172,70" stroke="#94a3b8" strokeWidth="2.5" opacity="0.75" />
              {/* فوهة البيكر العلوية البيضاوية */}
              <ellipse cx="120" cy="70" rx="52" ry="12" stroke="#94a3b8" strokeWidth="2" fill="#94a3b8" fillOpacity="0.05" />

              {/* ٣. مستوى الماء الأسطواني والدوامة الحركية (Water Cylinder and Vortex) */}
              {/* السطح السفلي للماء */}
              <path d="M70,185 A50,14 0 0,0 170,185" fill="#0284c7" fillOpacity="0.25" />
              
              {/* تيار الماء المحشور بارتفاع ١١٠ مل */}
              <path 
                d="M70,110 L70,185 A50,14 0 0,0 170,185 L170,110 A50,14 0 0,1 70,110 Z" 
                fill="url(#liquidGrad)" 
                opacity="0.5" 
              />
              
              {/* السطح العلوي للماء يتأثر شكله بالدوامات الناتجة عن سرعة التحريك */}
              <ellipse 
                cx="120" 
                cy={stirring === 'fast' ? "114" : stirring === 'slow' ? "112" : "110"} 
                rx="50" 
                ry={stirring === 'fast' ? "18" : stirring === 'slow' ? "15" : "13"} 
                fill="#38bdf8" 
                fillOpacity="0.4" 
                stroke="#0ea5e9" 
                strokeWidth="1.5" 
                className="transition-all duration-500"
              />

              {/* رسم الدوامة الحلزونية عند التحريك النشط ص ١٥ */}
              {stirring !== 'none' && (
                <g stroke="#ffffff" strokeWidth="1" opacity="0.5" className="animate-spin" style={{ transformOrigin: '120px 110px', animationDuration: stirring === 'fast' ? '1s' : '2.5s' }}>
                  <ellipse cx="120" cy="110" rx="30" ry="8" strokeDasharray="5,3" />
                  <ellipse cx="120" cy="110" rx="15" ry="4" strokeDasharray="3,2" />
                </g>
              )}

              {/* ٤. المحرك المغناطيسي الداخلي (Magnetic Stirring Bar) */}
              <g transform="translate(120, 182)">
                <rect 
                  x="-15" 
                  y="-3" 
                  width="30" 
                  height="6" 
                  rx="3" 
                  fill="#ffffff" 
                  stroke="#64748b" 
                  strokeWidth="1" 
                  className={`transition-all ${stirring === 'fast' ? 'animate-spin' : stirring === 'slow' ? 'animate-pulse' : ''}`}
                  style={{ transformOrigin: 'center', animationDuration: '0.15s' }}
                />
              </g>

              {/* التدرجات اللونية الخاصة بالـ SVG */}
              <defs>
                <linearGradient id="liquidGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#0ea5e9" />
                  <stop offset="100%" stopColor="#0369a1" />
                </linearGradient>
                <radialGradient id="fireGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#ef4444" />
                  <stop offset="50%" stopColor="#f97316" />
                  <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
                </radialGradient>
              </defs>
            </svg>

            {/* مجسم السكر الصلب أو المسحوق المتحلل الذي يتقلص حجمه ديناميكياً مع تقدم الذوبان */}
            {dissolvedPercentage < 100 && (
              <div 
                className="absolute transition-all duration-300 flex items-center justify-center font-mono font-black"
                style={{
                  bottom: '68px',
                  left: '100px',
                  // يتقلص الأبعاد والشفافية تدريجياً مع النسبة المئوية
                  width: `${form === 'cube' ? 40 * (1 - dissolvedPercentage/100) : 48 * (1 - dissolvedPercentage/100)}px`,
                  height: `${form === 'cube' ? 40 * (1 - dissolvedPercentage/100) : 18 * (1 - dissolvedPercentage/100)}px`,
                  backgroundColor: form === 'cube' ? '#fafaf9' : '#f5f5f4',
                  borderColor: '#e7e5e4',
                  borderWidth: form === 'cube' ? '2.5px' : '1px',
                  borderRadius: form === 'cube' ? '8px' : '9999px',
                  opacity: 0.9 - (dissolvedPercentage / 120),
                  boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
                  transform: 'rotate(10deg)'
                }}
              >
                {form === 'cube' ? (
                  <span className="text-[9px] text-slate-800 tracking-tight font-sans font-bold">ص١٥</span>
                ) : (
                  <span className="text-[7px] text-slate-500 font-sans">مسحوق</span>
                )}
              </div>
            )}

            {/* جزيئات السكر المتناثرة العائمة التي تتحرك وتتحلل تدريجياً في وسط الماء */}
            {isMeasuring && dissolvedPercentage > 0 && dissolvedPercentage < 100 && (
              <div className="absolute inset-0 pointer-events-none">
                <div className={`absolute w-1.5 h-1.5 bg-white rounded-full opacity-60 top-[115px] left-[105px] ${stirring !== 'none' ? 'animate-bounce' : 'animate-pulse'}`}></div>
                <div className={`absolute w-1 h-1 bg-stone-100 rounded-full opacity-50 top-[135px] left-[145px] ${stirring !== 'none' ? 'animate-bounce' : 'animate-pulse'}`} style={{ animationDelay: '0.2s' }}></div>
                <div className={`absolute w-2 h-2 bg-stone-50 rounded-full opacity-70 top-[150px] left-[85px] ${stirring !== 'none' ? 'animate-bounce' : 'animate-pulse'}`} style={{ animationDelay: '0.4s' }}></div>
                <div className={`absolute w-1.5 h-1.5 bg-white rounded-full opacity-55 top-[125px] left-[155px] ${stirring !== 'none' ? 'animate-bounce' : 'animate-pulse'}`} style={{ animationDelay: '0.1s' }}></div>
              </div>
            )}

            {/* إشعار انتهاء الذوبان بالكامل */}
            {dissolvedPercentage >= 100 && (
              <div className="absolute top-4 right-4 bg-emerald-950/90 border border-emerald-500/40 px-3 py-1.5 rounded-xl text-center text-xs animate-bounce shadow-lg">
                <span className="text-emerald-400 font-black flex items-center gap-1 justify-end font-sans">
                  🟢 ذوبان تام كامل ص١٥!
                </span>
              </div>
            )}

            {/* تدرج القراءة لملتيميتر الملي لتر المكتوب على جدار الكأس */}
            <div className="absolute top-16 right-[172px] flex flex-col text-[7px] text-slate-500 font-mono text-left gap-2 opacity-70">
              <span>- 150 ml</span>
              <span>- 100 ml</span>
              <span>- 50 ml</span>
              <span>- 25 ml</span>
            </div>
          </div>

          {/* نص التحليل والتعليق العلمي والفيزيائي المستخلص نصاً من كتاب نقلة للمناهج الالكترونية */}
          <div className="w-full bg-[#111610] p-2.5 rounded-xl border border-[#4A6741]/10 text-center text-xs shadow-md font-semibold text-amber-300 leading-normal">
            {!isMeasuring && dissolvedPercentage === 0 ? (
              "💡 التوجيه المخبري: حدد شكل المذاب (المكعب أو المسحوق) والحرارة وسرعة محرك التحريك، ثم اضغط تشغيل لمراقبة آلية تصادم الجزيئات."
            ) : dissolvedPercentage < 100 ? (
              <p>
                ⏳ جاري الذوبان المستمر... تكتسب جزيئات السكر الصلبة طاقة ميكانيكية وحرارية لتنتشر في المسافات البينية لجزيئات الماء.
              </p>
            ) : (
              <p>
                📊 استنتاج ص ١٥: ذاب السكر تماماً في زمن قياسي قدره 
                <span className="text-white font-mono font-bold mx-1">({finalTime?.toFixed(1)} ثانية)</span>. 
                {temp > 40 && stirring !== 'none' 
                  ? " أدى الجمع بين طاقة التسخين الحركية والتحريك الدوار لزيادة سرعة تصادم الجزيئات وتكسير الروابط البينية على الفور." 
                  : temp > 40 
                  ? " وفر التسخين طاقة حركية فائقة تسببت في زيادة اهتزاز وتباعد بلورات السكر المذاب." 
                  : " تم الذوبان بالكامل، وبإمكانك تجربة تسخين الوسط أو استخدام مسحوق لتوثيق أثر زيادة مساحة السطح الحركي."}
              </p>
            )}
          </div>

          {/* جدول مخطط رصد وتوثيق كفاءة الذوبان الحركي ص ١٥ */}
          <div className="w-full pt-1 border-t border-[#4A6741]/20/80">
            <span className="text-[10px] text-slate-400 font-bold block mb-1.5 flex items-center gap-1 justify-end">
              <Database className="w-3 h-3 text-emerald-400" /> كراسة رصد الأنشطة لإثبات أثر المتغيرات الحركية (ص ١٥)
            </span>
            <div className="max-h-20 overflow-y-auto text-[8px] font-mono border border-slate-900 rounded-lg bg-[#0D110C] p-1.5 shadow-inner">
              <div className="grid grid-cols-5 text-slate-500 pb-0.5 border-b border-slate-900 font-bold text-center">
                <span>شكل المذاب</span>
                <span>درجة الحرارة</span>
                <span>سرعة التحريك</span>
                <span>زمن الذوبان</span>
                <span>تفسير الحالة الحركية</span>
              </div>
              {dissolutionLog.length === 0 ? (
                <div className="text-center py-2 text-slate-600 font-sans font-medium text-[9px]">لم يتم تدوين قراءات بعد. أتمم التجارب واضغط رصد لحفظ العلاقة الفيزيائية.</div>
              ) : (
                dissolutionLog.map((log) => (
                  <div key={log.id} className="grid grid-cols-5 text-center text-slate-300 py-1 border-b border-slate-900/30 items-center font-sans font-semibold">
                    <span className="text-amber-400 font-bold">{log.form === 'cube' ? 'مكعب صلب 🧊' : 'مسحوق ناعم 🧂'}</span>
                    <span className="text-rose-400 font-mono text-[9px] font-bold">{log.temp}°C</span>
                    <span className="text-sky-400 text-[8px] font-medium">{getStirringLabel(log.stirring)}</span>
                    <span className="text-emerald-400 font-mono text-[9px] font-black">{log.time}</span>
                    <span className="text-slate-400 text-right truncate px-0.5 text-[8px]" title={log.status}>{log.status}</span>
                  </div>
                ))
              )}
            </div>
            
            {/* زر تدوين النتيجة التابع لكراسة الأنشطة */}
            {dissolvedPercentage >= 100 && (
              <button 
                type="button" onClick={handleRecordData}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-1.5 rounded-lg text-[10px] transition flex items-center justify-center gap-1 shadow mt-1.5 animate-fadeIn"
              >
                <ClipboardCheck className="w-3.5 h-3.5" />
                <span>أكّد ورصد قراءة الذوبان الحالي في جدول كراسة الأنشطة ص ١٥ 📊</span>
              </button>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};
