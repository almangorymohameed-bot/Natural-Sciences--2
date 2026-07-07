import React, { useState, useEffect } from 'react';
import { Database, Activity, ClipboardCheck, Layers, HelpCircle, RefreshCw, Sun } from 'lucide-react';

interface PhotosynthesisProps {
  onComplete: () => void;
  showExtendedFactors?: boolean;
}

interface PhotosynthesisLogEntry {
  id: string;
  lightSpectralColor: string;
  sourceDistance: string;
  co2Status: string;
  bubbleCountRate: string;
  photochemicalEfficiency: string;
  limitingFactorStatus: string;
  inference: string;
}

export const PhotosynthesisElodeaLab: React.FC<PhotosynthesisProps> = ({ onComplete, showExtendedFactors = false }) => {
  const [lightColor, setLightColor] = useState<'red' | 'blue' | 'green'>('red');
  const [distance, setDistance] = useState<number>(20); // cm
  const [co2Concentration, setCo2Concentration] = useState<'low' | 'high'>('high'); // CO2 factor for lesson 3
  const [bubblesRate, setBubblesRate] = useState<number>(30); // bubbles/min
  const [isMeasuring, setIsMeasuring] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(0);
  const [measurementLog, setMeasurementLog] = useState<Array<PhotosynthesisLogEntry>>([]);

  useEffect(() => {
    // حساب سرعة البناء الضوئي ص ٩٨ و ص ١٠٢
    // طيف الضوء الأحمر والأزرق يمتصان بامتياز، الأخضر ينعكس ولا يمتص ص٩٨
    let baseRate = 50;
    if (lightColor === 'blue') baseRate = 42;
    if (lightColor === 'green') baseRate = 6; // فجوة امتصاص الكلوروفيل ص٩٨

    // شدة الإضاءة تتناسب عكسياً مع مربع المسافة ص٩٨
    const distanceFactor = 15 / (distance * 0.1); 
    let finalRate = Math.round(baseRate * distanceFactor);

    if (showExtendedFactors && co2Concentration === 'low') {
      finalRate = Math.round(finalRate * 0.25); // غاز CO2 كعامل محدد ص١٠٢
    }

    setBubblesRate(Math.max(finalRate, 2));
  }, [lightColor, distance, co2Concentration, showExtendedFactors]);

  useEffect(() => {
    if (measurementLog.length >= 3) {
      onComplete();
    }
  }, [measurementLog.length, onComplete]);

  const handleRunSimulation = () => {
    setIsMeasuring(true);
    setProgress(0);
    let currentProgress = 0;

    const interval = setInterval(() => {
      currentProgress += 10;
      if (currentProgress >= 100) {
        clearInterval(interval);
        setProgress(100);
        setIsMeasuring(false);

        // تدوين فوري للنتائج ص ٩٨ و ص ١٠٢
        const isSuccess = bubblesRate >= 25;
        const newEntry: PhotosynthesisLogEntry = {
          id: Math.random().toString(36).substr(2, 9),
          lightSpectralColor: lightColor === 'red' ? 'أحمر طيفي (أعلى امتصاص ص٩٨)' : lightColor === 'blue' ? 'أزرق طيفي (امتصاص عالٍ ص٩٨)' : 'أخضر طيفي (منعكس ص٩٨)',
          sourceDistance: `${distance} سم`,
          co2Status: co2Concentration === 'high' ? 'بيكربونات NaHCO3 (متوفر ص١٠٢)' : 'ماء عادي (عامل محدد)',
          bubbleCountRate: `${bubblesRate} فقاعة / دقيقة`,
          photochemicalEfficiency: isSuccess ? 'ممتازة (مردود طاقة عالٍ)' : 'منخفضة جداً (خمول ضوئي)',
          limitingFactorStatus: lightColor === 'green' 
            ? 'الطيف الأخضر (عامل محدد)' 
            : distance > 30 
            ? 'شدة الضوء المنخفضة (عامل محدد)' 
            : co2Concentration === 'low' && showExtendedFactors 
            ? 'تركيز ثاني أكسيد الكربون (عامل محدد)' 
            : 'لا يوجد عوامل محددة نشطة',
          inference: lightColor === 'green'
            ? 'ينعكس الطيف الأخضر من صبغة الكلوروفيل لعدم امتصاصه، مما يثبط نشاط شطح الماء وانطلاق الأكسجين ص٩٨'
            : 'تثبت وفرة الفقاعات المتصاعدة قياس الطيف كفاءة شطر ذرات الأكسجين من جزيئات الماء بنبات الإيلوديا ص٩٨'
        };

        setMeasurementLog(current => {
          if (!current.some(item => item.lightSpectralColor === newEntry.lightSpectralColor && item.sourceDistance === newEntry.sourceDistance && item.co2Status === newEntry.co2Status)) {
            return [...current, newEntry];
          }
          return current;
        });
      } else {
        setProgress(currentProgress);
      }
    }, 150);
  };

  const handleResetLab = () => {
    setLightColor('red');
    setDistance(20);
    setCo2Concentration('high');
    setIsMeasuring(false);
    setProgress(0);
    setMeasurementLog([]);
  };

  return (
    <div className="space-y-4 w-full text-right bg-[#141813] p-5 rounded-2xl border border-[#4A6741]/30 shadow-2xl" id="lab-photosynthesis-elodea">
      
      {/* ترويسة التجربة ص ٩٨ و ص ١٠٢ */}
      <div className="flex items-center gap-3 border-b border-[#4A6741]/30 pb-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#4A6741]/40 to-emerald-900/20 flex items-center justify-center border border-[#4A6741]/40 shadow-inner">
          <span className="text-2xl text-emerald-400">🌿</span>
        </div>
        <div>
          <h4 className="text-sm font-black text-emerald-400 tracking-wide">
            {showExtendedFactors 
              ? "مختبر العوامل المحددة والمؤثرة على سرعة التمثيل الضوئي (ص ١٠٢)" 
              : "استقصاء انطلاق غاز الأكسجين بنبات الإيلوديا المائي (ص ٩٨)"}
          </h4>
          <p className="text-[11px] text-slate-400">قس وحلل معدل انطلاق فقاعات غاز الأكسجين (O2) المنبعثة من نبات الإيلوديا ص ٩٨ تحت تأثير ألوان الطيف المختلفة، المسافة الضوئية، وتوافر مصدر الكربون ص ١٠٢.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        
        {/* اللوحة اليمنى */}
        <div className="lg:col-span-5 bg-[#1A2219] p-4 rounded-xl border border-[#4A6741]/20 flex flex-col justify-between gap-4 shadow-lg">
          <div className="space-y-4">
            
            <h5 className="text-xs font-bold text-slate-400 border-b border-[#4A6741]/10 pb-1.5 flex items-center gap-1 justify-end">
              ⚙️ لوحة التحكم بالطيف الضوئي والعوامل المحددة
            </h5>

            {/* Light Color Selector */}
            <div>
              <span className="text-[11px] text-[#A3B899] font-bold block mb-1.5">💡 طيف الإضاءة الكيميائي ص ٩٨:</span>
              <div className="grid grid-cols-3 gap-1.5">
                <button
                  type="button"
                  onClick={() => setLightColor('red')}
                  disabled={isMeasuring}
                  className={`py-2 rounded-xl text-[10px] font-black transition border text-center ${
                    lightColor === 'red'
                      ? 'bg-[#ef4444] text-white border-red-300 shadow-md'
                      : 'bg-[#0F140E] text-slate-300 border-slate-900 hover:text-slate-100'
                  }`}
                >
                  أحمر ص ٩٨
                </button>

                <button
                  type="button"
                  onClick={() => setLightColor('blue')}
                  disabled={isMeasuring}
                  className={`py-2 rounded-xl text-[10px] font-black transition border text-center ${
                    lightColor === 'blue'
                      ? 'bg-[#3b82f6] text-white border-blue-300 shadow-md'
                      : 'bg-[#0F140E] text-slate-300 border-slate-900 hover:text-slate-100'
                  }`}
                >
                  أزرق ص ٩٨
                </button>

                <button
                  type="button"
                  onClick={() => setLightColor('green')}
                  disabled={isMeasuring}
                  className={`py-2 rounded-xl text-[10px] font-black transition border text-center ${
                    lightColor === 'green'
                      ? 'bg-[#22c55e] text-slate-950 border-green-300 shadow-md'
                      : 'bg-[#0F140E] text-slate-300 border-slate-900 hover:text-slate-100'
                  }`}
                >
                  أخضر ص ٩٨
                </button>
              </div>
            </div>

            {/* Distance Slider */}
            <div>
              <div className="flex justify-between items-center text-xs mb-1">
                <span className="text-slate-300">📏 مسافة المصباح من النبات ص ٩٨:</span>
                <span className="text-cyan-400 font-mono font-black">{distance} سم</span>
              </div>
              <input
                type="range"
                min="10"
                max="40"
                step="5"
                value={distance}
                onChange={(e) => setDistance(Number(e.target.value))}
                disabled={isMeasuring}
                className="w-full accent-emerald-500 h-1.5 bg-slate-950 rounded cursor-pointer"
              />
            </div>

            {/* CO2 Factor (extended factors ص ١٠٢) */}
            {showExtendedFactors ? (
              <div>
                <span className="text-[11px] text-[#A3B899] font-bold block mb-1.5">🧪 تركيز غاز CO2 في مياه الفحص ص ١٠٢:</span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setCo2Concentration('low')}
                    disabled={isMeasuring}
                    className={`py-2 rounded-xl text-[10px] font-black transition border text-center ${
                      co2Concentration === 'low'
                        ? 'bg-gradient-to-r from-amber-600 to-amber-500 text-white border-amber-400'
                        : 'bg-[#0F140E] text-slate-300 border-slate-900 hover:text-slate-100'
                    }`}
                  >
                    منخفض (ماء صنبور)
                  </button>

                  <button
                    type="button"
                    onClick={() => setCo2Concentration('high')}
                    disabled={isMeasuring}
                    className={`py-2 rounded-xl text-[10px] font-black transition border text-center ${
                      co2Concentration === 'high'
                        ? 'bg-gradient-to-r from-emerald-700 to-emerald-600 text-white border-emerald-400 shadow-md'
                        : 'bg-[#0F140E] text-slate-300 border-slate-900 hover:text-slate-100'
                    }`}
                  >
                    مرتفع (بيكربونات NaHCO3)
                  </button>
                </div>
              </div>
            ) : (
              <div className="bg-[#0F140E] p-2 rounded-lg border border-[#4A6741]/10 text-center text-[10px] text-slate-400 leading-normal">
                * بيكربونات الصوديوم مضافة سلفاً بالماء لضمان إمداد مستمر من غاز ثاني أكسيد الكربون ص ٩٨.
              </div>
            )}

            {/* أزرار التشغيل والتسجيل */}
            <div className="pt-1 flex gap-2">
              <button
                type="button"
                onClick={handleRunSimulation}
                disabled={isMeasuring}
                className={`flex-1 py-3 px-2 rounded-xl text-xs font-black transition-all border flex items-center justify-center gap-1.5 ${
                  isMeasuring
                    ? 'bg-slate-900 border-slate-800 text-slate-500 animate-pulse'
                    : 'bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white border-emerald-400 shadow-md'
                }`}
              >
                <span>{isMeasuring ? `جاري الاحتساب الحجمي... ${progress}٪` : 'بدء القياس وحساب الفقاعات ⏱️'}</span>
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

          {/* لوحة مراقبة الأكسجين */}
          <div className="bg-[#0F140E] p-3 rounded-xl border border-[#4A6741]/10 text-xs text-slate-300 space-y-2">
            <span className="text-[10px] text-slate-400 font-bold block mb-1 flex items-center gap-1 justify-end">
              <ClipboardCheck className="w-3.5 h-3.5 text-emerald-400" /> كراسة أبحاث البناء الضوئي ص ٩٨:
            </span>
            <div className="flex justify-between items-center bg-slate-950 p-2 rounded border border-slate-900 font-sans text-[11px]">
              <span>معدل انطلاق الفقاعات:</span>
              <span className="text-emerald-400 font-mono font-black">{bubblesRate} ف/دقيقة</span>
              {measurementLog.length >= 3 ? (
                <span className="text-emerald-400 font-bold">✔️ مكتمل ص٩٨</span>
              ) : (
                <span className="text-amber-400">قس ٣ أطياف مختلفة لحساب المنحنيات</span>
              )}
            </div>
          </div>

        </div>

        {/* مسرح المحاكاة بالـ SVG ثلاثي الأبعاد المضيء */}
        <div className="lg:col-span-7 bg-[#0D110C] p-4 rounded-xl border border-[#4A6741]/20 flex flex-col justify-between gap-4 shadow-inner relative overflow-hidden min-h-[380px]">
          
          <div className="relative w-full h-72 bg-gradient-to-b from-[#040604] via-[#091107] to-[#111610] rounded-xl border border-[#212B1E] overflow-hidden flex items-center justify-center shadow-2xl">
            
            {/* Ambient workspace glowing status */}
            <div className={`absolute top-3 left-3 px-2 py-0.5 rounded text-[8px] font-mono border transition-all duration-300 flex items-center gap-1 ${
              isMeasuring ? 'bg-emerald-950/40 border-emerald-500/30 text-emerald-400 animate-pulse' : 'bg-slate-950/40 border-slate-800 text-slate-400'
            }`}>
              <span className={`w-1.5 h-1.5 rounded-full ${isMeasuring ? 'bg-emerald-400' : 'bg-slate-500'}`} />
              <span>{isMeasuring ? 'حالة التجربة: قياس حجمي نشط' : 'حالة التجربة: جاهز للمعايرة'}</span>
            </div>

            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 420 280" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                {/* 3D Glass Gradients */}
                <linearGradient id="glassWall" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="0.35" />
                  <stop offset="15%" stopColor="#ffffff" stopOpacity="0.1" />
                  <stop offset="85%" stopColor="#38bdf8" stopOpacity="0.05" />
                  <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.4" />
                </linearGradient>
                <linearGradient id="glassSpecular" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="0.6" />
                  <stop offset="40%" stopColor="#ffffff" stopOpacity="0.1" />
                  <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.2" />
                </linearGradient>
                <linearGradient id="beakerWater3D" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#0891b2" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#1e3a8a" stopOpacity="0.75" />
                </linearGradient>
                
                {/* 3D Metallic Gradients */}
                <linearGradient id="metalChassis" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#64748b" />
                  <stop offset="50%" stopColor="#334155" />
                  <stop offset="100%" stopColor="#0f172a" />
                </linearGradient>
                <linearGradient id="metalLight" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#e2e8f0" />
                  <stop offset="50%" stopColor="#94a3b8" />
                  <stop offset="100%" stopColor="#475569" />
                </linearGradient>

                {/* 3D Lenses with active colors */}
                <radialGradient id="glowLensRed" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#ffffff" />
                  <stop offset="30%" stopColor="#f87171" />
                  <stop offset="100%" stopColor="#ef4444" />
                </radialGradient>
                <radialGradient id="glowLensBlue" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#ffffff" />
                  <stop offset="30%" stopColor="#60a5fa" />
                  <stop offset="100%" stopColor="#3b82f6" />
                </radialGradient>
                <radialGradient id="glowLensGreen" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#ffffff" />
                  <stop offset="30%" stopColor="#4ade80" />
                  <stop offset="100%" stopColor="#10b981" />
                </radialGradient>

                {/* Volumetric light projection gradients */}
                <linearGradient id="redLightCone" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#ef4444" stopOpacity="0.6" />
                  <stop offset="40%" stopColor="#ef4444" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#ef4444" stopOpacity="0.0" />
                </linearGradient>
                <linearGradient id="blueLightCone" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.6" />
                  <stop offset="40%" stopColor="#3b82f6" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.0" />
                </linearGradient>
                <linearGradient id="greenLightCone" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#10b981" stopOpacity="0.6" />
                  <stop offset="40%" stopColor="#10b981" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#10b981" stopOpacity="0.0" />
                </linearGradient>

                {/* Shimmer glowing filter for light beam */}
                <filter id="glowEffect" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="8" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
                <filter id="shadow3D" x="-10%" y="-10%" width="120%" height="120%">
                  <feDropShadow dx="0" dy="12" stdDeviation="6" floodColor="#000000" floodOpacity="0.6" />
                </filter>
              </defs>

              {/* 1. Isometric Laboratory Benchtop Desk */}
              <g opacity="0.95">
                {/* Grid guidelines to reinforce 3D perspective */}
                <path d="M 20,230 L 400,230 L 370,275 L 10,275 Z" fill="#111510" stroke="#1F2A1C" strokeWidth="1.5" />
                <path d="M 10,275 L 370,275 L 370,280 L 10,280 Z" fill="#0b0e0a" />
                <path d="M 370,275 L 400,230 L 400,235 L 370,280 Z" fill="#1b221a" />
                
                {/* 3D Sliding scale track */}
                <path d="M 40,245 L 260,245 L 252,253 L 32,253 Z" fill="url(#metalLight)" stroke="#3f513b" strokeWidth="1" />
                
                {/* Centimeter ticks & metric labels along the 3D track */}
                <line x1="50" y1="245" x2="44" y2="251" stroke="#4a6144" strokeWidth="1" />
                <line x1="100" y1="245" x2="94" y2="251" stroke="#4a6144" strokeWidth="1" />
                <line x1="150" y1="245" x2="144" y2="251" stroke="#4a6144" strokeWidth="1" />
                <line x1="200" y1="245" x2="194" y2="251" stroke="#4a6144" strokeWidth="1" />
                <line x1="250" y1="245" x2="244" y2="251" stroke="#4a6144" strokeWidth="1" />
                
                <text x="50" y="261" fill="#65805e" fontSize="6" fontWeight="bold" textAnchor="middle" fontFamily="monospace">40cm</text>
                <text x="116" y="261" fill="#65805e" fontSize="6" fontWeight="bold" textAnchor="middle" fontFamily="monospace">30cm</text>
                <text x="183" y="261" fill="#65805e" fontSize="6" fontWeight="bold" textAnchor="middle" fontFamily="monospace">20cm</text>
                <text x="250" y="261" fill="#65805e" fontSize="6" fontWeight="bold" textAnchor="middle" fontFamily="monospace">10cm</text>
              </g>

              {/* Dynamic lamp sliding offset mapping (closest distance = 10 -> X coordinate = 230, furthest = 40 -> X coordinate = 80) */}
              {(() => {
                const lampX = 230 - (distance - 10) * 5;
                const lampY = 175;
                const lightGradId = lightColor === 'red' ? 'redLightCone' : lightColor === 'blue' ? 'blueLightCone' : 'greenLightCone';
                const lensGlowId = lightColor === 'red' ? 'glowLensRed' : lightColor === 'blue' ? 'glowLensBlue' : 'glowLensGreen';

                return (
                  <g>
                    {/* 2. Volumetric 3D Light Projection Beam with shimmering dust */}
                    <g filter="url(#glowEffect)" opacity={isMeasuring ? 1.0 : 0.45} className="transition-all duration-300">
                      <polygon 
                        points={`${lampX + 32},${lampY - 2} ${lampX + 32},${lampY + 16} 335,230 335,90`} 
                        fill={`url(#${lightGradId})`}
                        className="pointer-events-none" 
                      />
                      {/* Floating glowing micro-particles inside the light beam */}
                      {isMeasuring && (
                        <g opacity="0.8">
                          <circle cx={lampX + 70} cy={lampY + 5} r="1.5" fill="#ffffff" className="animate-ping" style={{ animationDuration: '2s' }} />
                          <circle cx={lampX + 110} cy={lampY - 15} r="1.2" fill="#ffffff" opacity="0.6" />
                          <circle cx={lampX + 160} cy={lampY + 25} r="1" fill="#ffffff" opacity="0.7" />
                        </g>
                      )}
                    </g>

                    {/* 3. Sliding 3D Projector Lamp Body */}
                    <g transform={`translate(${lampX}, ${lampY})`} filter="url(#shadow3D)">
                      {/* Mount block sitting on the rail */}
                      <path d="M -15,43 L 15,43 L 11,51 L -19,51 Z" fill="#1e293b" stroke="#334155" strokeWidth="0.8" />
                      <rect x="-11" y="32" width="22" height="11" fill="url(#metalChassis)" rx="2" />
                      
                      {/* Steel vertical support rod */}
                      <rect x="-3" y="15" width="6" height="18" fill="url(#metalLight)" />
                      
                      {/* Main projector cylindrical enclosure */}
                      <rect x="-24" y="-20" width="48" height="35" fill="url(#metalChassis)" rx="4" stroke="#475569" strokeWidth="1" />
                      {/* Cooling fins details */}
                      <line x1="-16" y1="-15" x2="-16" y2="10" stroke="#0f172a" strokeWidth="1.5" />
                      <line x1="-8" y1="-15" x2="-8" y2="10" stroke="#0f172a" strokeWidth="1.5" />
                      <line x1="0" y1="-15" x2="0" y2="10" stroke="#0f172a" strokeWidth="1.5" />
                      <line x1="8" y1="-15" x2="8" y2="10" stroke="#0f172a" strokeWidth="1.5" />
                      
                      {/* Rotating adjustment bracket */}
                      <path d="M -26,-2 L -34,-2 L -34,14 L -26,14" fill="none" stroke="url(#metalLight)" strokeWidth="2.5" strokeLinecap="round" />
                      <circle cx="-34" cy="6" r="3.5" fill="#f59e0b" />
                      
                      {/* Front-facing spotlight nozzle with active glowing LED lens */}
                      <path d="M 24,-12 L 32,-7 L 32,13 L 24,18 Z" fill="#475569" stroke="#334155" strokeWidth="0.8" />
                      <ellipse cx="32" cy="3" rx="3.5" ry="9" fill={`url(#${lensGlowId})`} />
                      <ellipse cx="33" cy="3" rx="1.5" ry="4.5" fill="#ffffff" opacity="0.6" />

                      {/* Moving tag label pointing on distance */}
                      <g transform="translate(0, -32)">
                        <rect x="-22" y="-1" width="44" height="11" fill="#0f172a" rx="3" stroke="#f59e0b" strokeWidth="1" opacity="0.9" />
                        <text x="0" y="7" fill="#f59e0b" fontSize="6.5" fontWeight="black" textAnchor="middle" fontFamily="monospace">{distance} سم</text>
                        <path d="M 0,10 L 0,15" stroke="#f59e0b" strokeWidth="1" />
                      </g>
                    </g>
                  </g>
                );
              })()}

              {/* 4. Volumetric 3D Glass Beaker and Internal Biology Stage */}
              <g transform="translate(325, 75)" filter="url(#shadow3D)">
                {/* Beaker Back Glass Cylinder wall (semi-transparent) */}
                <path d="M -45,30 L -45,160 A 45,15 0 0 0 45,160 L 45,30 Z" fill="url(#glassWall)" opacity="0.2" />

                {/* Beaker Bottom Outline */}
                <ellipse cx="0" cy="160" rx="45" ry="15" fill="none" stroke="#64748b" strokeWidth="1.5" opacity="0.4" />

                {/* Water Volume (volumetric 3D fluid cylinder) */}
                {/* Water lower cylinder body */}
                <path d="M -44,55 L -44,160 A 44,14.5 0 0 0 44,160 L 44,55 Z" fill="url(#beakerWater3D)" opacity="0.35" />
                {/* Water surface plane ellipse */}
                <ellipse cx="0" cy="55" rx="44" ry="14.5" fill="url(#beakerWater3D)" opacity="0.55" stroke="#22d3ee" strokeWidth="0.5" />
                {/* Shimmer water reflection on glass edge */}
                <ellipse cx="0" cy="56" rx="43.5" ry="14" fill="none" stroke="#ffffff" strokeWidth="0.6" opacity="0.3" />

                {/* Volumetric Milliliter Ticks inside the glass */}
                <path d="M -30,80 L -25,81" stroke="#cbd5e1" strokeWidth="1" opacity="0.4" />
                <path d="M -30,100 L -23,101" stroke="#cbd5e1" strokeWidth="1" opacity="0.4" />
                <path d="M -30,120 L -25,121" stroke="#cbd5e1" strokeWidth="1" opacity="0.4" />
                <path d="M -30,140 L -23,141" stroke="#cbd5e1" strokeWidth="1" opacity="0.4" />
                <text x="-16" y="103" fill="#94a3b8" fontSize="5" opacity="0.5" fontWeight="bold">250ml</text>
                <text x="-16" y="143" fill="#94a3b8" fontSize="5" opacity="0.5" fontWeight="bold">100ml</text>

                {/* 3D Elodea Submerged Vines (🌿) - Multi-stalk dense shaded foliage */}
                <g transform="translate(-18, 95)" opacity="0.95">
                  {/* Stem 1 */}
                  <path d="M 12,65 Q 2,35 15,10 Q 22,-10 10,-25" stroke="#059669" strokeWidth="3" fill="none" strokeLinecap="round" />
                  {/* Whorl Leaves (3D volumetric leaf polygons with lighter highlights) */}
                  <path d="M 10,50 Q -2,48 5,42 Q 13,44 10,50 Z" fill="#10b981" stroke="#047857" strokeWidth="0.5" />
                  <path d="M 14,48 Q 26,45 20,38 Q 12,41 14,48 Z" fill="#047857" stroke="#064e3b" strokeWidth="0.5" />
                  <path d="M 6,32 Q -5,35 -1,25 Q 8,27 6,32 Z" fill="#10b981" stroke="#047857" strokeWidth="0.5" />
                  <path d="M 12,25 Q 25,28 19,18 Q 11,20 12,25 Z" fill="#34d399" stroke="#047857" strokeWidth="0.5" />
                  <path d="M 11,5 Q 1,8 6,1 Q 12,2 11,5 Z" fill="#10b981" stroke="#047857" strokeWidth="0.5" />
                  <path d="M 17,6 Q 28,10 24,0 Q 17,2 17,6 Z" fill="#059669" stroke="#064e3b" strokeWidth="0.5" />
                  
                  {/* Stem 2 (Secondary stalk) */}
                  <path d="M 24,65 Q 34,40 24,15 Q 18,0 26,-15" stroke="#047857" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                  <path d="M 25,50 Q 36,48 30,42" fill="none" stroke="#10b981" strokeWidth="2" strokeLinecap="round" />
                  <path d="M 28,32 Q 38,34 32,25" fill="none" stroke="#10b981" strokeWidth="2" strokeLinecap="round" />
                  <path d="M 22,12 Q 12,15 16,8" fill="none" stroke="#34d399" strokeWidth="2" strokeLinecap="round" />
                </g>

                {/* 3D Glass Funnel (Inverted) */}
                <path d="M -35,150 L 35,150 L 10,105 L 10,65 L -10,65 L -10,105 Z" fill="url(#glassSpecular)" opacity="0.18" />
                <path d="M -35,150 L 35,150 L 10,105 L 10,65 L -10,65 L -10,105 Z" fill="none" stroke="#94a3b8" strokeWidth="1" opacity="0.6" />
                {/* Funnel bottom glass opening ellipse */}
                <ellipse cx="0" cy="150" rx="35" ry="11" fill="none" stroke="#94a3b8" strokeWidth="1.2" opacity="0.5" />
                {/* Funnel narrow neck top opening */}
                <ellipse cx="0" cy="65" rx="10" ry="3.5" fill="none" stroke="#94a3b8" strokeWidth="1" opacity="0.5" />

                {/* Inverted Glass Test Tube (Gas Collection Cylinder) */}
                <path d="M -12,20 L -12,105 A 12,4 0 0 0 12,105 L 12,20 Z" fill="url(#glassWall)" opacity="0.25" />
                <path d="M -12,20 L -12,105 A 12,4 0 0 0 12,105 L 12,20 Z" fill="none" stroke="#cbd5e1" strokeWidth="1.2" opacity="0.75" />
                {/* Rounded top dome of inverted tube */}
                <ellipse cx="0" cy="20" rx="12" ry="4" fill="url(#glassSpecular)" stroke="#cbd5e1" strokeWidth="1.2" opacity="0.8" />
                
                {/* Shifting gas/water boundary inside the gas collection tube */}
                {(() => {
                  // Water line inside collection tube is pushed down as O2 accumulates
                  // At start progress=0, water level is near the top (Y = 25).
                  // At progress=100, water level is pushed down (Y = 65).
                  const activeWaterLevelY = 25 + (progress * 0.4);
                  return (
                    <g>
                      {/* Submerged section of collection tube (cyan water fill inside tube) */}
                      <path d={`M -11.5,${activeWaterLevelY} L -11.5,105 A 11.5,3.8 0 0 0 11.5,105 L 11.5,${activeWaterLevelY} Z`} fill="url(#beakerWater3D)" opacity="0.45" />
                      {/* Active shifting internal meniscus water surface */}
                      <ellipse cx="0" cy={activeWaterLevelY} rx="11.5" ry="3.8" fill="#22d3ee" opacity="0.8" stroke="#ffffff" strokeWidth="0.5" />
                      
                      {/* Accumulated Oxygen Gas volume label at the top dome */}
                      {isMeasuring && (
                        <g opacity="0.9">
                          <text x="0" y={activeWaterLevelY - 10} fill="#38bdf8" fontSize="6.5" fontWeight="black" textAnchor="middle" className="animate-pulse" fontFamily="monospace">
                            {progress > 10 ? `O₂: ${Math.round(progress * 0.1)}ml` : 'O₂'}
                          </text>
                        </g>
                      )}
                    </g>
                  );
                })()}

                {/* 3D Oxygen Bubbles (O2) floating up naturally inside funnel neck and tube */}
                {isMeasuring && (
                  <g>
                    {/* Bubble 1: wavy floating path */}
                    <circle 
                      cx={Math.sin(progress * 0.4) * 3} 
                      cy={140 - ((progress * 1.6) % 115)} 
                      r="2.2" 
                      fill="#e2e8f0" 
                      opacity="0.85" 
                      stroke="#06b6d4" 
                      strokeWidth="0.5" 
                    />
                    {/* Bubble 2: staggered starting phase */}
                    <circle 
                      cx={Math.sin((progress + 30) * 0.3) * 2.5 + 2} 
                      cy={130 - (((progress + 35) * 1.5) % 100)} 
                      r="1.8" 
                      fill="#ffffff" 
                      opacity="0.9" 
                      stroke="#06b6d4" 
                      strokeWidth="0.4" 
                    />
                    {/* Bubble 3: tiny microbubble */}
                    <circle 
                      cx={Math.sin((progress + 60) * 0.5) * 4 - 1.5} 
                      cy={150 - (((progress + 70) * 1.4) % 120)} 
                      r="1.3" 
                      fill="#e2e8f0" 
                      opacity="0.8" 
                      stroke="#38bdf8" 
                      strokeWidth="0.3" 
                    />
                    {/* Bubble 4: large bubble with specular highlight */}
                    <g transform={`translate(${Math.sin((progress + 90) * 0.35) * 2 - 1}, ${120 - (((progress + 15) * 1.7) % 95)})`}>
                      <circle cx="0" cy="0" r="2.8" fill="#ffffff" opacity="0.85" stroke="#22d3ee" strokeWidth="0.6" />
                      <circle cx="-0.8" cy="-0.8" r="0.6" fill="#ffffff" opacity="0.95" />
                    </g>
                  </g>
                )}

                {/* Beaker Front Glass Cylinder wall (semi-transparent) */}
                <path d="M -45,30 L -45,160 A 45,15 0 0 0 45,160 L 45,30 Z" fill="url(#glassWall)" opacity="0.3" />
                <path d="M -45,30 L -45,160 A 45,15 0 0 0 45,160 L 45,30 Z" fill="none" stroke="#e2e8f0" strokeWidth="1.2" opacity="0.65" />
                {/* Glass Beaker Top opening rim */}
                <ellipse cx="0" cy="30" rx="45" ry="15" fill="none" stroke="#cbd5e1" strokeWidth="1.8" opacity="0.85" />
                {/* Specular glass reflection line */}
                <path d="M -38,40 L -38,150" stroke="#ffffff" strokeWidth="2" opacity="0.2" strokeLinecap="round" />
                <path d="M 38,45 L 38,135" stroke="#38bdf8" strokeWidth="1" opacity="0.15" strokeLinecap="round" />
              </g>

            </svg>

            {/* تفاصيل مخرجات البناء الضوئي */}
            <div className="absolute bottom-4 right-4 bg-slate-950/80 px-2 py-1 rounded-xl border border-slate-800 flex items-center gap-1">
              <span className="text-[9px] text-emerald-400 font-bold">معادلة النواتج ص ٩٨: 6CO2 + 6H2O + Light → C6H12O6 + 6O2 ↑</span>
            </div>

          </div>

          {/* التفسير العلمي الكلي ص ٩٨ */}
          <div className="w-full bg-[#111610] p-3 rounded-xl border border-[#4A6741]/10 text-center text-xs shadow-md font-semibold text-amber-300 leading-normal">
            {measurementLog.length === 0 ? (
              "💡 توجيه الملاحظة ص ٩٨: غير طيف الضوء والمسافة والبيكربونات، ثم انقر تفعيل الفحص لحساب دقيق لمعدل فقاعات الأكسجين المتصاعدة مائياً."
            ) : (
              <p className="text-[11px] leading-relaxed">
                📊 برهان الضوء ص ٩٨ - ص ١٠٢: بتسليط طيف 
                <span className="text-white font-mono font-bold mx-1">{lightColor === 'red' ? 'أحمر قرمزي' : lightColor === 'blue' ? 'أزرق سماوي' : 'أخضر نباتي'}</span> 
                على مسافة <span className="text-cyan-400 font-mono font-black mx-1">{distance} سم</span>، 
                انطلق الغاز بمعدل <span className="text-rose-400 font-mono font-black mx-1">{bubblesRate} فقاعة/د</span>. 
                {lightColor === 'green' 
                  ? "ويبرهن التدني الحاد في الفقاعات تحت الضوء الأخضر انعكاسه التام من الكلوروفيل ص٩٨، مما يؤكد أنه عديم الفائدة الحيوية للبناء." 
                  : "وتكشف النتائج النشطة كفاءة البلاستيدات في امتصاص هذا الطيف لتوليد طاقة كيميائية تشطر جزيئات الماء وتطلق الأكسجين بنجاح ص٩٨."}
              </p>
            )}
          </div>

          {/* جدول كراسة رصد الأنشطة ص ٩٨ */}
          <div className="w-full pt-1 border-t border-slate-800/80">
            <span className="text-[10px] text-slate-400 font-bold block mb-1 flex items-center gap-1 justify-end">
              <Database className="w-3 h-3 text-emerald-400" /> جدول رصد كراسة قياس انطلاق غاز الأكسجين ص ٩٨ - ص ١٠٢
            </span>
            <div className="max-h-24 overflow-y-auto text-[8px] font-mono border border-slate-900 rounded-lg bg-slate-950 p-1 shadow-inner">
              <div className="grid grid-cols-8 text-slate-500 pb-0.5 border-b border-slate-900 font-bold text-center">
                <span>لون طيف الإضاءة</span>
                <span>مسافة المصباح ص٩٨</span>
                <span>مصدر الكربون ص١٠٢</span>
                <span>معدل انطلاق O2</span>
                <span>المردود الكيميائي</span>
                <span>العامل المحدد النشط</span>
                <span>صلاحية العينة ص٩٨</span>
                <span>الاستدلال الميكانيكي ص١٠٢</span>
              </div>
              {measurementLog.length === 0 ? (
                <div className="text-center py-2 text-slate-600 font-sans font-medium text-[9px]">لم يتم تسجيل قياسات بعد. عاير المتغيرات وشغل الفحص لحفظ القراءة بالكراسة.</div>
              ) : (
                measurementLog.map((log) => (
                  <div key={log.id} className="grid grid-cols-8 text-center text-slate-300 py-1 border-b border-slate-900/30 items-center font-sans font-semibold">
                    <span className="text-amber-400 font-bold text-[8.5px]">{log.lightSpectralColor}</span>
                    <span className="text-cyan-400 text-[8px]">{log.sourceDistance}</span>
                    <span className="text-slate-400 font-mono text-[8px]">{log.co2Status}</span>
                    <span className="text-rose-400 font-mono text-[8px] font-bold">{log.bubbleCountRate}</span>
                    <span className="text-emerald-400 font-mono text-[8.5px] font-black">{log.photochemicalEfficiency}</span>
                    <span className="text-amber-400 text-[8px]">{log.limitingFactorStatus}</span>
                    <span className="text-slate-400 text-[8px]">إيلوديا مائي نشط</span>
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
