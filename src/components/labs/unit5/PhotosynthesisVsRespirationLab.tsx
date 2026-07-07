import React, { useState, useEffect } from 'react';
import { Database, Activity, ClipboardCheck, Layers, HelpCircle, RefreshCw, Sun } from 'lucide-react';

interface PhotosynthesisVsRespirationLabProps {
  onComplete: () => void;
}

interface GasExchangeLogEntry {
  id: string;
  environmentalMode: string;
  measuredCo2Level: string;
  measuredO2Level: string;
  glucoseReserveLevel: string;
  predominantProcess: string;
  cycleDuration: string;
  inference: string;
}

export const PhotosynthesisVsRespirationLab: React.FC<PhotosynthesisVsRespirationLabProps> = ({ onComplete }) => {
  const [lightMode, setLightMode] = useState<'light' | 'dark'>('light');
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [co2Level, setCo2Level] = useState<number>(400); // ppm
  const [o2Level, setO2Level] = useState<number>(21.0); // %
  const [glucoseBuilt, setGlucoseBuilt] = useState<number>(100); // mg
  const [elapsed, setElapsed] = useState<number>(0);
  const [measurementLog, setMeasurementLog] = useState<Array<GasExchangeLogEntry>>([]);

  useEffect(() => {
    if (measurementLog.length >= 2) {
      onComplete();
    }
  }, [measurementLog.length, onComplete]);

  const handleRunSimulation = () => {
    setIsRunning(true);
    setElapsed(0);
    setCo2Level(400);
    setO2Level(21.0);
    setGlucoseBuilt(100);

    const steps = 15;
    let step = 0;

    const interval = setInterval(() => {
      step++;
      setElapsed(prev => prev + 1);

      if (lightMode === 'light') {
        // البناء الضوئي أكبر بكثير من التنفس ص١٠٠
        setCo2Level(prev => Math.max(prev - 20, 110));
        setO2Level(prev => Number(Math.min(prev + 0.18, 23.8).toFixed(2)));
        setGlucoseBuilt(prev => prev + 15);
      } else {
        // التنفس فقط يحدث في الظلام ص١٠٠
        setCo2Level(prev => Math.min(prev + 15, 620));
        setO2Level(prev => Number(Math.max(prev - 0.1, 19.2).toFixed(2)));
        setGlucoseBuilt(prev => Math.max(prev - 7, 45));
      }

      if (step >= steps) {
        clearInterval(interval);
        setIsRunning(false);

        // تدوين فوري لنتائج الموازنة الغازية ص ١٠٠
        const finalCo2 = lightMode === 'light' ? 110 : 620;
        const finalO2 = lightMode === 'light' ? 23.8 : 19.2;
        const finalGlucose = lightMode === 'light' ? 325 : 45;

        const newEntry: GasExchangeLogEntry = {
          id: Math.random().toString(36).substr(2, 9),
          environmentalMode: lightMode === 'light' ? 'إضاءة نهارية كاملة ☀️' : 'تعتيم ليلي كلي 🌑',
          measuredCo2Level: `${finalCo2} ppm`,
          measuredO2Level: `${finalO2}٪`,
          glucoseReserveLevel: `${finalGlucose} ملجم`,
          predominantProcess: lightMode === 'light' ? 'بناء ضوئي متسارع ص١٠٠' : 'تنفس خلوي حرق السكر ص١٠٠',
          cycleDuration: '١٥ دورة استشعار ميكانيكية',
          inference: lightMode === 'light'
            ? 'في الضوء يستهلك البناء الضوئي CO2 لإنتاج السكر، ويتفوق كلياً على معدلات التنفس ص١٠٠'
            : 'في الظلام يتوقف البناء تماماً، وتستهلك خلايا الورقة الأكسجين لحرق الجلوكوز وإنتاج CO2 ص١٠٠'
        };

        setMeasurementLog(current => {
          if (!current.some(item => item.environmentalMode === newEntry.environmentalMode)) {
            return [...current, newEntry];
          }
          return current;
        });
      }
    }, 150);
  };

  const handleResetLab = () => {
    setLightMode('light');
    setIsRunning(false);
    setCo2Level(400);
    setO2Level(21.0);
    setGlucoseBuilt(100);
    setMeasurementLog([]);
  };

  return (
    <div className="space-y-4 w-full text-right bg-[#141813] p-5 rounded-2xl border border-[#4A6741]/30 shadow-2xl" id="lab-photosynthesis-respiration">
      
      {/* ترويسة التجربة ص ١٠٠ */}
      <div className="flex items-center gap-3 border-b border-[#4A6741]/30 pb-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#4A6741]/40 to-emerald-900/20 flex items-center justify-center border border-[#4A6741]/40 shadow-inner">
          <span className="text-2xl text-emerald-400">☀️</span>
        </div>
        <div>
          <h4 className="text-sm font-black text-emerald-400 tracking-wide">دراسة الموازنة الغازية المزدوجة: البناء الضوئي مقابل التنفس (ص ١٠٠)</h4>
          <p className="text-[11px] text-slate-400">اثبت ميكانيكياً العلاقة العكسية المتكاملة بين طاقة البناء الضوئي (يحدث بالضوء فقط ص ١٠٠) والتنفس الخلوي (يحدث باستمرار ليهدم الغذاء ص ١٠٠) بداخل ناقوس زجاجي محكم.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        
        {/* اللوحة اليمنى */}
        <div className="lg:col-span-5 bg-[#1A2219] p-4 rounded-xl border border-[#4A6741]/20 flex flex-col justify-between gap-4 shadow-lg">
          <div className="space-y-4">
            
            <h5 className="text-xs font-bold text-slate-400 border-b border-[#4A6741]/10 pb-1.5 flex items-center gap-1 justify-end">
              ⚙️ لوحة بيئة الناقوس والاستشعار الرقمي للغازات
            </h5>

            {/* Select Environment Mode */}
            <div>
              <span className="text-[11px] text-[#A3B899] font-bold block mb-1.5">☀️ محاكاة وقت وظروف المعيشة ص ١٠٠:</span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setLightMode('light')}
                  disabled={isRunning}
                  className={`py-2.5 rounded-xl text-xs font-black transition-all border text-center flex items-center justify-center gap-1.5 ${
                    lightMode === 'light'
                      ? 'bg-gradient-to-r from-amber-600 to-amber-500 text-slate-950 border-amber-400 shadow-md'
                      : 'bg-[#0F140E] text-slate-300 border-slate-900 hover:text-slate-100'
                  }`}
                >
                  <span>نهار (بناء ضوئي نشط ☀️)</span>
                </button>

                <button
                  type="button"
                  onClick={() => setLightMode('dark')}
                  disabled={isRunning}
                  className={`py-2.5 rounded-xl text-xs font-black transition-all border text-center flex items-center justify-center gap-1.5 ${
                    lightMode === 'dark'
                      ? 'bg-gradient-to-r from-indigo-900 to-indigo-800 text-white border-indigo-500 shadow-md'
                      : 'bg-[#0F140E] text-slate-300 border-slate-900 hover:text-slate-100'
                  }`}
                >
                  <span>ليلة معتمة (تنفس فقط 🌑)</span>
                </button>
              </div>
            </div>

            {/* Gas Sensor Readouts */}
            <div className="bg-[#0F140E] p-3 rounded-xl border border-[#4A6741]/15 space-y-2.5">
              <span className="text-[10px] text-emerald-400 font-bold block border-b border-slate-900/50 pb-1 flex items-center gap-1 justify-end">
                📟 قراءات مجسات الناقوس الفورية ص ١٠٠
              </span>
              
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-400">ثاني أكسيد الكربون (CO₂):</span>
                <span className={`font-mono font-black ${lightMode === 'light' ? 'text-green-400' : 'text-rose-400'}`}>
                  {co2Level} ppm
                </span>
              </div>

              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-400">تركيز الأكسجين الحر (O₂):</span>
                <span className={`font-mono font-black ${lightMode === 'light' ? 'text-sky-400' : 'text-amber-400'}`}>
                  {o2Level}٪
                </span>
              </div>

              <div className="flex justify-between items-center text-xs border-t border-slate-900/50 pt-1.5">
                <span className="text-slate-400">مخزون السكريات (الجلوكوز):</span>
                <span className="text-yellow-400 font-mono font-black">
                  {glucoseBuilt} ملجم
                </span>
              </div>
            </div>

            {/* أزرار التجربة */}
            <div className="pt-1 flex gap-2">
              <button
                type="button"
                onClick={handleRunSimulation}
                disabled={isRunning}
                className={`flex-1 py-3 px-2 rounded-xl text-xs font-black transition-all border flex items-center justify-center gap-1.5 ${
                  isRunning
                    ? 'bg-slate-900 border-slate-800 text-slate-500 animate-pulse'
                    : 'bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white border-emerald-400 shadow-md'
                }`}
              >
                <span>{isRunning ? 'جاري الاستشعار والقياس الغازي...' : 'تتبع المنحنى الغازي للورقة ⏱️'}</span>
              </button>

              <button
                type="button"
                onClick={handleResetLab}
                className="p-3 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-xl text-slate-400 hover:text-slate-200 transition"
              >
                <RefreshCw className="h-4 w-4" />
              </button>
            </div>

          </div>

          {/* لوحة التقدم */}
          <div className="bg-[#0F140E] p-3 rounded-xl border border-[#4A6741]/10 text-xs text-slate-300 space-y-2">
            <span className="text-[10px] text-slate-400 font-bold block mb-1 flex items-center gap-1 justify-end">
              <ClipboardCheck className="w-3.5 h-3.5 text-emerald-400" /> كراسة موازنة الغازات ص ١٠٠:
            </span>
            <div className="flex justify-between items-center bg-slate-950 p-2 rounded border border-slate-900 font-sans text-[11px]">
              <span>الدورات الغازية المدونة:</span>
              <span className="text-emerald-400 font-bold">{measurementLog.length} / ٢ ظروف بيئية</span>
              {measurementLog.length === 2 ? (
                <span className="text-emerald-400 font-bold">✔️ مكتمل وموثق ص١٠٠</span>
              ) : (
                <span className="text-amber-400">قس النهار والليل لإتمام المقارنة</span>
              )}
            </div>
          </div>

        </div>

        {/* مسرح المحاكاة بالـ SVG ثلاثي الأبعاد للناقوس المحكم */}
        <div className="lg:col-span-7 bg-[#0D110C] p-4 rounded-xl border border-[#4A6741]/20 flex flex-col justify-between gap-4 shadow-inner relative overflow-hidden min-h-[380px]">
          
          <div className="relative w-full h-72 bg-gradient-to-b from-[#040604] via-[#091107] to-[#111610] rounded-xl border border-[#212B1E] overflow-hidden flex items-center justify-center shadow-2xl">
            
            {/* إضاءة ناقوس النهار أو الليل الوهّاج */}
            <div className={`absolute inset-0 transition-all duration-700 ${
              lightMode === 'light' ? 'bg-amber-500/10' : 'bg-indigo-950/25'
            }`} />

            {/* Ambient status indicator */}
            <div className={`absolute top-3 left-3 px-2 py-0.5 rounded text-[8px] font-mono border transition-all duration-300 flex items-center gap-1 ${
              isRunning ? 'bg-emerald-950/40 border-emerald-500/30 text-emerald-400 animate-pulse' : 'bg-slate-950/40 border-slate-800 text-slate-400'
            }`}>
              <span className={`w-1.5 h-1.5 rounded-full ${isRunning ? 'bg-emerald-400' : 'bg-slate-500'}`} />
              <span>{isRunning ? 'التحليل الغازي: قيد المحاكاة ⏱️' : 'التحليل الغازي: خامل جاهز'}</span>
            </div>

            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 420 280" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                {/* Plate and base metal gradients */}
                <linearGradient id="plateMetal3D" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#475569" />
                  <stop offset="35%" stopColor="#334155" />
                  <stop offset="100%" stopColor="#1e293b" />
                </linearGradient>
                <linearGradient id="plateRim" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#1e293b" />
                  <stop offset="50%" stopColor="#475569" />
                  <stop offset="100%" stopColor="#0f172a" />
                </linearGradient>

                {/* Glass Bell Jar Gradients */}
                <linearGradient id="bellJarGlass" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="0.3" />
                  <stop offset="20%" stopColor="#ffffff" stopOpacity="0.08" />
                  <stop offset="80%" stopColor="#38bdf8" stopOpacity="0.05" />
                  <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.35" />
                </linearGradient>
                <linearGradient id="specularGlow" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="0.5" />
                  <stop offset="30%" stopColor="#ffffff" stopOpacity="0.1" />
                  <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.0" />
                </linearGradient>

                {/* Terracotta Pot Gradients */}
                <linearGradient id="clayPotGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#ea580c" />
                  <stop offset="40%" stopColor="#c2410c" />
                  <stop offset="100%" stopColor="#7c2d12" />
                </linearGradient>
                <linearGradient id="claySoil" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#451a03" />
                  <stop offset="100%" stopColor="#1c1917" />
                </linearGradient>

                {/* Leaf Gradients with Shaded depth */}
                <linearGradient id="leafGreenGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#34d399" />
                  <stop offset="60%" stopColor="#10b981" />
                  <stop offset="100%" stopColor="#047857" />
                </linearGradient>
                <linearGradient id="leafDarkGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#059669" />
                  <stop offset="100%" stopColor="#064e3b" />
                </linearGradient>

                {/* Cosmic glow effect */}
                <filter id="coronaGlow" x="-30%" y="-30%" width="160%" height="160%">
                  <feGaussianBlur stdDeviation="6" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
                <filter id="softShadow3D" x="-10%" y="-10%" width="120%" height="120%">
                  <feDropShadow dx="0" dy="10" stdDeviation="5" floodColor="#000000" floodOpacity="0.5" />
                </filter>
              </defs>

              {/* 1. Celestial Space: Animated Sun or Cratered Moon */}
              {lightMode === 'light' ? (
                <g transform="translate(65, 60)" filter="url(#coronaGlow)" className="transition-all duration-500">
                  {/* Sun Corona */}
                  <circle cx="0" cy="0" r="18" fill="#f59e0b" opacity="0.15" />
                  <circle cx="0" cy="0" r="13" fill="#fbbf24" opacity="0.3" />
                  {/* Sun Core */}
                  <circle cx="0" cy="0" r="9" fill="#facc15" />
                  {/* 3D Sunburst flare rays */}
                  <g stroke="#facc15" strokeWidth="1.2" strokeLinecap="round" opacity="0.8">
                    <line x1="0" y1="-15" x2="0" y2="-12" />
                    <line x1="0" y1="12" x2="0" y2="15" />
                    <line x1="-15" y1="0" x2="-12" y2="0" />
                    <line x1="12" y1="0" x2="15" y2="0" />
                    <line x1="-10" y1="-10" x2="-8" y2="-8" />
                    <line x1="8" y1="8" x2="10" y2="10" />
                    <line x1="10" y1="-10" x2="8" y2="-8" />
                    <line x1="-8" y1="8" x2="-10" y2="10" />
                  </g>
                </g>
              ) : (
                <g transform="translate(65, 60)" className="transition-all duration-500">
                  {/* Starfield backing */}
                  <circle cx="-15" cy="-15" r="0.5" fill="#ffffff" opacity="0.6" />
                  <circle cx="20" cy="-25" r="0.8" fill="#ffffff" opacity="0.8" />
                  <circle cx="10" cy="20" r="0.5" fill="#ffffff" opacity="0.5" />
                  
                  {/* Moon glow */}
                  <circle cx="0" cy="0" r="11" fill="#38bdf8" opacity="0.1" filter="url(#coronaGlow)" />
                  {/* Crescent volumetric 3D Moon */}
                  <path d="M -8,-8 A 11,11 0 1,0 8,8 A 9,9 0 1,1 -8,-8" fill="#e2e8f0" />
                  {/* Tiny crater detail */}
                  <circle cx="-2" cy="4" r="1.5" fill="#cbd5e1" opacity="0.6" />
                </g>
              )}

              {/* 2. Volumetric 3D Heavy Glass Base Plate */}
              <g filter="url(#softShadow3D)" transform="translate(210, 220)">
                {/* Rubber feet support underneath */}
                <rect x="-55" y="10" width="10" height="5" fill="#0f172a" rx="1" />
                <rect x="45" y="10" width="10" height="5" fill="#0f172a" rx="1" />
                
                {/* Lower plate thickness rim */}
                <path d="M -75,0 L -75,8 A 75,24 0 0 0 75,8 L 75,0 Z" fill="url(#plateRim)" />
                {/* Top plate surface ellipse */}
                <ellipse cx="0" cy="0" rx="75" ry="24" fill="url(#plateMetal3D)" stroke="#64748b" strokeWidth="1" />
                {/* Grounding contact ring */}
                <ellipse cx="0" cy="0" rx="66" ry="20" fill="none" stroke="#334155" strokeWidth="1.2" opacity="0.6" />
              </g>

              {/* 3. The 3D Terracotta Plant Pot and Submerged Soil */}
              <g transform="translate(210, 195)" filter="url(#softShadow3D)">
                {/* Pot Bottom ellipse */}
                <ellipse cx="0" cy="22" rx="18" ry="6" fill="#1e293b" opacity="0.3" />
                {/* Clay body */}
                <path d="M -23,0 L -18,22 A 18,6 0 0 0 18,22 L 23,0 Z" fill="url(#clayPotGrad)" />
                {/* Pot top thick lip rim */}
                <ellipse cx="0" cy="0" rx="23" ry="7.5" fill="url(#clayPotGrad)" stroke="#7c2d12" strokeWidth="0.8" />
                {/* Pot inner soil */}
                <ellipse cx="0" cy="1" rx="21.5" ry="6.5" fill="url(#claySoil)" />
              </g>

              {/* 4. Organic Foliage Plant (Houseplant 🌿 with 3D shaded leaves) */}
              <g transform="translate(210, 150)">
                {/* Primary green stem */}
                <path d="M 0,45 Q -2,20 -1,-10" stroke="#047857" strokeWidth="3" fill="none" strokeLinecap="round" />
                {/* Left stem branching */}
                <path d="M -1,28 Q -16,18 -22,2" stroke="#047857" strokeWidth="2" fill="none" strokeLinecap="round" />
                {/* Right stem branching */}
                <path d="M 0,22 Q 18,12 24,-5" stroke="#059669" strokeWidth="2" fill="none" strokeLinecap="round" />

                {/* Layered Volumetric Leaf Polygons (using different green tones for isometric depth) */}
                {/* Center leaves */}
                <path d="M -1,-10 Q -12,-18 -5,-28 Q 4,-26 -1,-10 Z" fill="url(#leafGreenGrad)" stroke="#065f46" strokeWidth="0.5" />
                <path d="M -1,-10 Q 12,-18 5,-28 Q -4,-26 -1,-10 Z" fill="url(#leafDarkGrad)" stroke="#064e3b" strokeWidth="0.5" strokeOpacity="0.4" />
                
                {/* Left leaves */}
                <path d="M -22,2 Q -38,5 -38,-6 Q -26,-10 -22,2 Z" fill="url(#leafGreenGrad)" stroke="#065f46" strokeWidth="0.5" />
                <path d="M -12,18 Q -26,24 -28,14 Q -16,8 -12,18 Z" fill="url(#leafDarkGrad)" stroke="#064e3b" strokeWidth="0.5" />
                
                {/* Right leaves */}
                <path d="M 24,-5 Q 38,-10 35,-20 Q 22,-14 24,-5 Z" fill="url(#leafGreenGrad)" stroke="#065f46" strokeWidth="0.5" />
                <path d="M 12,14 Q 28,18 26,6 Q 12,5 12,14 Z" fill="url(#leafDarkGrad)" stroke="#064e3b" strokeWidth="0.5" />
                <path d="M 18,12 Q 32,4 30,-5 Q 18,-2 18,12 Z" fill="url(#leafGreenGrad)" stroke="#059669" strokeWidth="0.5" />
              </g>

              {/* 5. Translucent 3D Glass Bell Jar (ناقوس زجاجي) enclosing the stage */}
              <g transform="translate(210, 220)">
                {/* Glass wall backing reflection */}
                <path d="M -62,-10 L -62,-100 Q -62,-150 0,-150 Q 62,-150 62,-100 L 62,-10 Z" fill="url(#bellJarGlass)" opacity="0.15" />
                
                {/* Glass specular shimmer tube side highlight */}
                <path d="M -56,-15 L -56,-95" stroke="#ffffff" strokeWidth="1.5" opacity="0.25" strokeLinecap="round" />
                <path d="M 56,-15 L 56,-95" stroke="#38bdf8" strokeWidth="1" opacity="0.1" strokeLinecap="round" />

                {/* Bell jar glass wall thick front cylinder */}
                <path d="M -62,-10 L -62,-100 Q -62,-150 0,-150 Q 62,-150 62,-100 L 62,-10 A 62,20 0 0 1 -62,-10 Z" fill="url(#bellJarGlass)" opacity="0.2" />
                <path d="M -62,-10 L -62,-100 Q -62,-150 0,-150 Q 62,-150 62,-100 L 62,-10 A 62,20 0 0 1 -62,-10 Z" fill="none" stroke="#cbd5e1" strokeWidth="1.2" opacity="0.5" />

                {/* Bell Jar Bottom glass thick rim ellipse */}
                <ellipse cx="0" cy="-10" rx="62" ry="20" fill="none" stroke="#cbd5e1" strokeWidth="1.8" opacity="0.65" />

                {/* Hand knob on top of the bell jar */}
                <g transform="translate(0, -150)">
                  <ellipse cx="0" cy="0" rx="8" ry="2.5" fill="url(#plateMetal3D)" stroke="#94a3b8" strokeWidth="0.8" />
                  <rect x="-3" y="-8" width="6" height="8" fill="url(#plateMetal3D)" />
                  <circle cx="0" cy="-10" r="5" fill="url(#bellJarGlass)" stroke="#cbd5e1" strokeWidth="0.8" opacity="0.8" />
                  <circle cx="-1" cy="-11" r="1.5" fill="#ffffff" opacity="0.6" />
                </g>
              </g>

              {/* 6. Dynamic Gaseous Volumetric Exchange Flow (O2 / CO2 cycles) */}
              {isRunning && (
                <g>
                  {lightMode === 'light' ? (
                    /* DAYTIME CYCLE: Photosynthesis superior */
                    <g>
                      {/* CO2 gas absorbed (emerald green descending arrows) */}
                      <g className="animate-pulse" opacity="0.9">
                        {/* Stream 1 */}
                        <path d="M 160,110 Q 155,140 180,165" stroke="#10b981" strokeWidth="1.8" strokeDasharray="4,2" fill="none" />
                        <polygon points="183,168 175,166 179,160" fill="#10b981" />
                        <rect x="135" y="104" width="28" height="10" fill="#065f46" rx="2" stroke="#34d399" strokeWidth="0.6" />
                        <text x="149" y="111" fill="#34d399" fontSize="5.5" fontWeight="black" textAnchor="middle" fontFamily="monospace">CO₂</text>
                      </g>

                      {/* O2 gas released (sky blue ascending bubbles and arrows) */}
                      <g opacity="0.95">
                        <path d="M 230,140 Q 255,120 245,95" stroke="#38bdf8" strokeWidth="1.8" strokeDasharray="4,2" fill="none" className="animate-pulse" />
                        <polygon points="243,92 249,99 242,98" fill="#38bdf8" />
                        
                        {/* Volumetric gas floating pill tag */}
                        <g transform="translate(245, 95)">
                          <rect x="-10" y="-12" width="20" height="10" fill="#0369a1" rx="2" stroke="#38bdf8" strokeWidth="0.6" />
                          <text x="0" y="-5" fill="#38bdf8" fontSize="5.5" fontWeight="black" textAnchor="middle" fontFamily="monospace">O₂</text>
                        </g>

                        {/* Floating microbubbles of oxygen */}
                        <circle cx="225" cy="130" r="1.5" fill="#ffffff" opacity="0.8" />
                        <circle cx="238" cy="115" r="2" fill="#ffffff" opacity="0.6" />
                      </g>

                      {/* Dynamic center status header inside the bell jar */}
                      <rect x="155" y="44" width="110" height="14" fill="#022c22" rx="3" stroke="#059669" strokeWidth="0.8" opacity="0.9" />
                      <text x="210" y="53" fill="#34d399" fontSize="6.5" fontWeight="black" textAnchor="middle" className="animate-pulse">
                        بناء ضوئي متفوق ص١٠٠ 🌿
                      </text>
                    </g>
                  ) : (
                    /* NIGHTTIME CYCLE: Cellular Respiration active only */
                    <g>
                      {/* O2 gas absorbed (blue descending flows) */}
                      <g className="animate-pulse" opacity="0.9">
                        <path d="M 260,110 Q 255,140 235,160" stroke="#0284c7" strokeWidth="1.8" strokeDasharray="4,2" fill="none" />
                        <polygon points="232,163 240,161 236,155" fill="#0284c7" />
                        
                        <rect x="245" y="104" width="28" height="10" fill="#075985" rx="2" stroke="#38bdf8" strokeWidth="0.6" />
                        <text x="259" y="111" fill="#38bdf8" fontSize="5.5" fontWeight="black" textAnchor="middle" fontFamily="monospace">O₂</text>
                      </g>

                      {/* CO2 gas released (crimson/rose ascending flows) */}
                      <g opacity="0.95">
                        <path d="M 185,150 Q 165,120 175,90" stroke="#f43f5e" strokeWidth="1.8" strokeDasharray="4,2" fill="none" className="animate-pulse" />
                        <polygon points="177,87 181,95 174,94" fill="#f43f5e" />

                        <g transform="translate(160, 84)">
                          <rect x="-10" y="-12" width="20" height="10" fill="#9f1239" rx="2" stroke="#fda4af" strokeWidth="0.6" />
                          <text x="0" y="-5" fill="#fda4af" fontSize="5.5" fontWeight="black" textAnchor="middle" fontFamily="monospace">CO₂</text>
                        </g>
                      </g>

                      {/* Dynamic center status header inside the bell jar */}
                      <rect x="155" y="44" width="110" height="14" fill="#4c0519" rx="3" stroke="#e11d48" strokeWidth="0.8" opacity="0.9" />
                      <text x="210" y="53" fill="#fda4af" fontSize="6.5" fontWeight="black" textAnchor="middle" className="animate-pulse">
                        تنفس خلوي نشط ص١٠٠ 🌌
                      </text>
                    </g>
                  )}
                </g>
              )}

            </svg>

            {/* تفاصيل الموازنة الكوكبية */}
            <div className="absolute top-3 right-3 bg-slate-950/80 px-2 py-1 rounded-xl border border-slate-800 flex items-center gap-1">
              <span className="text-[9px] text-emerald-400 font-bold">المعادلة المتكاملة ص ١٠٠: نواتج هدم التنفس هي مستودع وقود البناء البلاستيدي كلياً</span>
            </div>

          </div>

          {/* التفسير العلمي الكلي ص ١٠٠ */}
          <div className="w-full bg-[#111610] p-3 rounded-xl border border-[#4A6741]/10 text-center text-xs shadow-md font-semibold text-amber-300 leading-normal">
            {measurementLog.length === 0 ? (
              "💡 توجيه الملاحظة ص ١٠٠: اضبط وقت المعيشة نباتياً (النهار أو الليل المعتم)، ثم انقر على تتبع المنحنى لمشاهدة الانسياب المعاكس للغازات ص١٠٠."
            ) : (
              <p className="text-[11px] leading-relaxed">
                📊 برهان الموازنة ص ١٠٠: في حالة 
                <span className="text-white font-mono font-bold mx-1">{lightMode === 'light' ? 'النهار والضوء' : 'الليل المعتم'}</span>، 
                سجلت الحساسات توازناً غازياً يعادل <span className="text-cyan-400 font-mono font-black mx-1">{co2Level} ppm من CO₂</span> و 
                <span className="text-sky-400 font-mono font-black mx-1">{o2Level}٪ من الأكسجين</span>. 
                {lightMode === 'light' 
                  ? "ويبرهن الهبوط الحاد لثاني أكسيد الكربون قيام البلاستيدات باستخدامه كوقود لإنتاج السكر وإطلاق O₂ بوفرة." 
                  : "ويثبت الارتفاع المتدرج لـ CO₂ استهلاك النبتة للمخزون السكري لإنتاج طاقة الخلية الحيوية ATP ص١٠٠."}
              </p>
            )}
          </div>

          {/* جدول كراسة رصد الأنشطة ص ١٠٠ */}
          <div className="w-full pt-1 border-t border-slate-800/80">
            <span className="text-[10px] text-slate-400 font-bold block mb-1 flex items-center gap-1 justify-end">
              <Database className="w-3 h-3 text-emerald-400" /> جدول رصد كراسة موازنة وحساب غازات البناء والتنفس ص ١٠٠
            </span>
            <div className="max-h-24 overflow-y-auto text-[8px] font-mono border border-slate-900 rounded-lg bg-slate-950 p-1 shadow-inner">
              <div className="grid grid-cols-8 text-slate-500 pb-0.5 border-b border-slate-900 font-bold text-center">
                <span>بيئة وظروف المعيشة</span>
                <span>مستوى CO₂ المرصود</span>
                <span>مستوى الأكسجين المتاح</span>
                <span>احتياطي السكريات</span>
                <span>العملية المتفوقة ص١٠٠</span>
                <span>حالة توازن الناقوس</span>
                <span>مدة قياس الفحص</span>
                <span>الاستدلال الميكانيكي ص١٠٠</span>
              </div>
              {measurementLog.length === 0 ? (
                <div className="text-center py-2 text-slate-600 font-sans font-medium text-[9px]">لم يتم تسجيل دورات موازنة بعد. غير ظروف الناقوس وشغل التتبع لحفظ القياسات.</div>
              ) : (
                measurementLog.map((log) => (
                  <div key={log.id} className="grid grid-cols-8 text-center text-slate-300 py-1 border-b border-slate-900/30 items-center font-sans font-semibold">
                    <span className="text-amber-400 font-bold text-[8.5px]">{log.environmentalMode}</span>
                    <span className="text-cyan-400 text-[8px]">{log.measuredCo2Level}</span>
                    <span className="text-slate-400 font-mono text-[8px]">{log.measuredO2Level}</span>
                    <span className="text-rose-400 font-mono text-[8px]">{log.glucoseReserveLevel}</span>
                    <span className="text-emerald-400 font-mono text-[8.5px] font-black">{log.predominantProcess}</span>
                    <span className="text-amber-400 text-[8px]">تكامل غازي كوكبي</span>
                    <span className="text-slate-400 text-[8px]">{log.cycleDuration}</span>
                    <span className="text-slate-400 text-[7px] text-right truncate px-0.5" title={log.inference}>{log.inference}</span>
                  </div>
                ))
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
