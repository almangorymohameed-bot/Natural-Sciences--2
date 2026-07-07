import React, { useState, useEffect } from 'react';
import { Database, Activity, ClipboardCheck, Layers, HelpCircle, RefreshCw } from 'lucide-react';

interface WorkMeasurementLabProps {
  onComplete: () => void;
}

interface WorkLogEntry {
  id: string;
  surfaceType: string;
  forceValue: string;
  distanceValue: string;
  workDone: string;
  inference: string;
}

export const WorkMeasurementLab: React.FC<WorkMeasurementLabProps> = ({ onComplete }) => {
  const [surface, setSurface] = useState<'smooth' | 'rough' | 'blocked'>('smooth');
  const [distance, setDistance] = useState<number>(3); // meters
  const [force, setForce] = useState<number>(10); // N
  const [work, setWork] = useState<number>(0);
  const [isPulling, setIsPulling] = useState<boolean>(false);
  const [pullProgress, setPullProgress] = useState<number>(0);
  const [measurementLog, setMeasurementLog] = useState<Array<WorkLogEntry>>([]);

  useEffect(() => {
    if (surface === 'smooth') {
      setForce(8);
    } else if (surface === 'rough') {
      setForce(24);
    } else {
      setForce(50);
    }
    setPullProgress(0);
    setWork(0);
  }, [surface]);

  const handlePull = () => {
    setIsPulling(true);
    setPullProgress(0);

    const actualDist = surface === 'blocked' ? 0 : distance;
    let currentProg = 0;
    
    const interval = setInterval(() => {
      currentProg += 5;
      setPullProgress(currentProg);
      
      if (currentProg >= 100) {
        clearInterval(interval);
        setIsPulling(false);
        const calcWork = force * actualDist;
        setWork(calcWork);

        // تدوين فوري للبيانات في كراسة الأنشطة ص ٤٠
        const newEntry: WorkLogEntry = {
          id: Math.random().toString(36).substr(2, 9),
          surfaceType: surface === 'smooth' ? 'مسار أملس' : surface === 'rough' ? 'مسار رملي خشن' : 'حائط صخر صلد',
          forceValue: `${force} نيوتن`,
          distanceValue: `${actualDist} متر`,
          workDone: `${calcWork} جول`,
          inference: surface === 'blocked' 
            ? 'المسافة صفر فلا شغل فيزيائي مبذول!' 
            : `تم بذل شغل حقيقي للتغلب على الاحتكاك قدره ${calcWork} جول`
        };

        if (!measurementLog.some(item => item.surfaceType === newEntry.surfaceType && item.distanceValue === newEntry.distanceValue)) {
          const updated = [...measurementLog, newEntry];
          setMeasurementLog(updated);
          if (updated.length >= 2) {
            onComplete();
          }
        }
      }
    }, 40);
  };

  const handleResetLab = () => {
    setSurface('smooth');
    setDistance(3);
    setWork(0);
    setPullProgress(0);
    setMeasurementLog([]);
  };

  return (
    <div className="space-y-4 w-full text-right bg-[#141813] p-5 rounded-2xl border border-[#4A6741]/30 shadow-2xl" id="lab-work-measurement">
      
      {/* ترويسة التجربة */}
      <div className="flex items-center gap-3 border-b border-[#4A6741]/30 pb-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#4A6741]/40 to-emerald-900/20 flex items-center justify-center border border-[#4A6741]/40 shadow-inner">
          <span className="text-2xl text-emerald-400">📏</span>
        </div>
        <div>
          <h4 className="text-sm font-black text-emerald-400 tracking-wide">التحقق التجريبي من شروط بذل الشغل الميكانيكي (ص ٤٠)</h4>
          <p className="text-[11px] text-slate-400">تحقق عملياً من شروط بذل الشغل في الفيزياء (W = F × d) بإحداث إزاحة حقيقية لكتلة مادية تحت تأثير قوة سحب متجهة، وافحص أثر السطوح الممانعة.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        
        {/* اللوحة اليمنى: خيارات التحكم */}
        <div className="lg:col-span-5 bg-[#1A2219] p-4 rounded-xl border border-[#4A6741]/20 flex flex-col justify-between gap-4 shadow-lg">
          <div className="space-y-4">
            
            <div>
              <span className="text-[11px] text-[#A3B899] font-bold block mb-2">🧱 اختر مادة وطبيعة مسار حركة السحب:</span>
              <div className="flex flex-col gap-2">
                
                <button
                  type="button"
                  onClick={() => setSurface('smooth')}
                  disabled={isPulling}
                  className={`py-3 px-3 rounded-xl text-xs font-black transition-all border flex items-center justify-between text-right ${
                    surface === 'smooth'
                      ? 'bg-gradient-to-r from-emerald-700 to-emerald-600 text-white border-emerald-400 shadow-md'
                      : 'bg-[#0F140E] text-slate-300 border-slate-900 hover:text-slate-100'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span className="text-base">🟢</span>
                    <span>مسار جليدي مصقول (احتكاك خفيف)</span>
                  </span>
                  <span className="text-[9px] text-emerald-400">F = 8 N</span>
                </button>

                <button
                  type="button"
                  onClick={() => setSurface('rough')}
                  disabled={isPulling}
                  className={`py-3 px-3 rounded-xl text-xs font-black transition-all border flex items-center justify-between text-right ${
                    surface === 'rough'
                      ? 'bg-gradient-to-r from-amber-600 to-amber-500 text-slate-950 border-amber-400 shadow-md'
                      : 'bg-[#0F140E] text-slate-300 border-slate-900 hover:text-slate-100'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span className="text-base">🟡</span>
                    <span>مسار رملي خشن (احتكاك مرتفع)</span>
                  </span>
                  <span className="text-[9px] text-amber-500">F = 24 N</span>
                </button>

                <button
                  type="button"
                  onClick={() => setSurface('blocked')}
                  disabled={isPulling}
                  className={`py-3 px-3 rounded-xl text-xs font-black transition-all border flex items-center justify-between text-right ${
                    surface === 'blocked'
                      ? 'bg-gradient-to-r from-rose-700 to-rose-600 text-white border-rose-400 shadow-md'
                      : 'bg-[#0F140E] text-slate-300 border-slate-900 hover:text-slate-100'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span className="text-base">🛑</span>
                    <span>حائط صلد مغلق (إزاحة صفرية)</span>
                  </span>
                  <span className="text-[9px] text-rose-400">F = 50 N</span>
                </button>

              </div>
            </div>

            {/* مسافة الحركة */}
            <div>
              <div className="flex justify-between items-center text-xs mb-1.5">
                <span className="text-slate-300 font-bold">📏 مسافة السحب المستهدفة ($d$):</span>
                <span className="text-cyan-400 font-mono font-black bg-slate-950 px-2 py-0.5 rounded border border-cyan-950/40">
                  {surface === 'blocked' ? 0 : distance} متر
                </span>
              </div>
              <input
                type="range"
                min="1"
                max="5"
                step="1"
                value={distance}
                disabled={isPulling || surface === 'blocked'}
                onChange={(e) => setDistance(Number(e.target.value))}
                className="w-full accent-cyan-500 h-1.5 bg-slate-950 rounded cursor-pointer disabled:opacity-40"
              />
            </div>

            {/* تشغيل المقياس */}
            <div className="pt-1 flex gap-2">
              <button
                type="button"
                onClick={handlePull}
                disabled={isPulling}
                className="flex-1 bg-gradient-to-b from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-slate-950 text-xs font-black py-3 rounded-xl transition-all shadow-md flex items-center justify-center gap-1"
              >
                {isPulling ? 'جاري السحب والقياس الميكانيكي... 🔄' : 'ابدأ السحب لقياس الشغل المنجز ⚡'}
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

          {/* لوحة ميزان الشغل */}
          <div className="bg-[#0F140E] p-3 rounded-xl border border-[#4A6741]/10 text-xs text-slate-300 space-y-1.5">
            <span className="text-[10px] text-slate-400 font-bold block mb-1 flex items-center gap-1 justify-end">
              <Layers className="w-3.5 h-3.5 text-amber-500" /> مخرجات قياس الشغل الكلي:
            </span>
            <div className="grid grid-cols-2 gap-y-1.5 text-left font-mono text-[11px] border-t border-slate-900/50 pt-1.5">
              <span className="text-slate-500 text-right font-sans">قوة السحب المؤثرة (F):</span>
              <span className="text-rose-400 font-bold">{force} نيوتن</span>
              
              <span className="text-slate-500 text-right font-sans">الإزاحة المنجزة (d):</span>
              <span className="text-cyan-400 font-bold">{surface === 'blocked' ? 0 : distance} متر</span>
              
              <span className="text-slate-500 text-right font-sans">طبيعة المسار المطبقة:</span>
              <span className="text-emerald-400 font-bold">{surface === 'smooth' ? 'جليد مصقول' : surface === 'rough' ? 'رمال خشنة' : 'حائط صخري'}</span>

              <span className="text-slate-500 text-right font-sans">الشغل الفيزيائي الكلي (W):</span>
              <span className="text-amber-400 font-black text-xs">{work} جول (J)</span>
            </div>
          </div>

        </div>

        {/* مسرح المحاكاة ثلاثي الأبعاد بالـ SVG */}
        <div className="lg:col-span-7 bg-[#0D110C] p-4 rounded-xl border border-[#4A6741]/20 flex flex-col justify-between gap-4 shadow-inner relative overflow-hidden min-h-[380px]">
          
          <div className="relative w-full h-72 bg-gradient-to-b from-[#040604] via-[#091107] to-[#111610] rounded-xl border border-[#212B1E] overflow-hidden flex items-center justify-center shadow-2xl">
            
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 300 240" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* طاولة المعمل */}
              <polygon points="10,190 290,190 270,225 30,225" fill="#1e293b" opacity="0.1" />
              <line x1="5" y1="190" x2="295" y2="190" stroke="#4a5568" strokeWidth="1.5" opacity="0.4" />

              {/* مسار حركة السحب تبعا لنوع السطح */}
              <rect 
                x="30" 
                y="180" 
                width="240" 
                height="10" 
                fill={
                  surface === 'smooth' 
                    ? 'url(#iceSlideGrad)' 
                    : surface === 'rough' 
                    ? 'url(#sandSlideGrad)' 
                    : 'url(#blockedSlideGrad)'
                } 
                stroke="#475569" 
                strokeWidth="1" 
              />

              {/* قالب السحب الخشبي المجسم يتحرك ميكانيكياً */}
              {(() => {
                const startX = 40;
                // في حالة الحائط، يتوقف الساق ليرتطم بالكتلة الصخرية عند x=120
                const endX = surface === 'blocked' ? 100 : 40 + (distance * 35);
                const currentX = startX + (pullProgress / 100) * (endX - startX);

                return (
                  <g>
                    {/* حبل السحب */}
                    <line x1="280" y1="155" x2={currentX + 28} y2="155" stroke="#fbbf24" strokeWidth="1.5" strokeDasharray="3,1" />

                    {/* القالب الخشبي ثلاثي الأبعاد */}
                    <g transform={`translate(${currentX}, 135)`}>
                      <rect x="0" y="10" width="35" height="25" fill="#d97706" stroke="#78350f" strokeWidth="1.5" rx="2" />
                      <polygon points="0,10 35,10 43,0 8,0" fill="#b45309" opacity="0.8" />
                      <polygon points="35,10 35,35 43,25 43,0" fill="#78350f" />
                      
                      {/* وهج قوة الدفع الساحبة */}
                      {isPulling && (
                        <path d="M-8,22 L-2,18 L-2,26 Z" fill="#ef4444" className="animate-pulse" />
                      )}

                      <text x="18" y="27" fill="#ffffff" fontSize="7" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">{force}N</text>
                    </g>
                  </g>
                );
              })()}

              {/* حائط صخري جبار صلد يظهر فقط في خيار المسدود */}
              {surface === 'blocked' && (
                <g transform="translate(160, 110)">
                  <rect x="0" y="10" width="25" height="60" fill="url(#stoneBlockGrad)" stroke="#374151" strokeWidth="2" rx="3" />
                  {/* خطوط النقش الصخرية */}
                  <line x1="5" y1="20" x2="20" y2="20" stroke="#1f2937" strokeWidth="1.5" />
                  <line x1="10" y1="40" x2="25" y2="40" stroke="#1f2937" strokeWidth="1.5" />
                  <line x1="2" y1="55" x2="18" y2="55" stroke="#1f2937" strokeWidth="1.5" />
                </g>
              )}

              <defs>
                <linearGradient id="iceSlideGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#0284c7" stopOpacity="0.2" />
                </linearGradient>
                <linearGradient id="sandSlideGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#d97706" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#78350f" stopOpacity="0.3" />
                </linearGradient>
                <linearGradient id="blockedSlideGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#64748b" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#334155" stopOpacity="0.1" />
                </linearGradient>
                <linearGradient id="stoneBlockGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#9ca3af" />
                  <stop offset="100%" stopColor="#1f2937" />
                </linearGradient>
              </defs>
            </svg>

            {/* علامة الحساب */}
            <div className="absolute top-3 left-3 bg-slate-950/80 px-2.5 py-1.5 rounded-xl border border-slate-800 flex items-center gap-1">
              <span className="text-[9px] text-amber-400 font-bold">شرط الشغل في الفيزياء: القوة المتجهة F × المسافة الفعلية d</span>
            </div>

          </div>

          {/* التفسير والبرهان ص ٤٠ */}
          <div className="w-full bg-[#111610] p-3 rounded-xl border border-[#4A6741]/10 text-center text-xs shadow-md font-semibold text-amber-300 leading-normal">
            {pullProgress < 100 ? (
              "💡 توجيه الملاحظة ص ٤٠: اختر نوع السطح والمسافة، ثم انقر على زر السحب لمراقبة الشغل وتوثيقه ميكانيكياً."
            ) : (
              <p className="text-[11px] leading-relaxed">
                📊 برهان ص ٤٠: عند سحب الكتلة الخشبية على مسار 
                <span className="text-white font-mono font-bold mx-1">{surface === 'smooth' ? 'جليدي مصقول' : surface === 'rough' ? 'رملي خشن' : 'الجدار الصلد'}</span>، 
                فإن الشغل المبذول يعادل <span className="text-amber-400 font-mono font-black mx-1">{work} جول</span>. 
                {surface === 'blocked' 
                  ? "لاحظ أنه رغم تأثير قوة جبارة 50 نيوتن، إلا أن الإزاحة كانت صفراً لامتناع الجدار عن الحركة، فيكون الشغل الميكانيكي المنجز صفراً تماماً." 
                  : `ونظراً لحدوث إزاحة فعلية قدرها ${distance} متر في اتجاه القوة، قمنا بإنجاز شغل حقيقي يتناسب طردياً مع خشونة السطح لمغالبة قوى الاحتكاك.`}
              </p>
            )}
          </div>

          {/* جدول كراسة رصد الأنشطة ص ٤٠ */}
          <div className="w-full pt-1 border-t border-slate-800/80">
            <span className="text-[10px] text-slate-400 font-bold block mb-1 flex items-center gap-1 justify-end">
              <Database className="w-3 h-3 text-emerald-400" /> جدول رصد كراسة الشغل الميكانيكي ص ٤٠
            </span>
            <div className="max-h-24 overflow-y-auto text-[8px] font-mono border border-slate-900 rounded-lg bg-slate-950 p-1 shadow-inner">
              <div className="grid grid-cols-6 text-slate-500 pb-0.5 border-b border-slate-900 font-bold text-center">
                <span>طبيعة السطح</span>
                <span>قوة السحب F</span>
                <span>الإزاحة الفعلية d</span>
                <span>الشغل الفيزيائي W</span>
                <span>وجود شغل ميكانيكي</span>
                <span>الاستدلال الفيزيائي ص٤٠</span>
              </div>
              {measurementLog.length === 0 ? (
                <div className="text-center py-2 text-slate-600 font-sans font-medium text-[9px]">لم يتم رصد نتائج بعد. اختبر توليفات المسارات المتنوعة لتوثيق قانون بقاء الشغل.</div>
              ) : (
                measurementLog.map((log) => (
                  <div key={log.id} className="grid grid-cols-6 text-center text-slate-300 py-1 border-b border-slate-900/30 items-center font-sans font-semibold">
                    <span className="text-amber-400 font-bold text-[8px]">{log.surfaceType}</span>
                    <span className="text-rose-400 font-mono text-[8px]">{log.forceValue}</span>
                    <span className="text-cyan-400 font-mono text-[8px]">{log.distanceValue}</span>
                    <span className="text-emerald-400 font-mono text-[8px] font-black">{log.workDone}</span>
                    <span className="text-slate-400 text-[8px]">{parseFloat(log.workDone) > 0 ? 'نعم (شغل منجز)' : 'لا (شغل منعدم)'}</span>
                    <span className="text-slate-400 text-[7.5px] text-right truncate px-0.5" title={log.inference}>{log.inference}</span>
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
