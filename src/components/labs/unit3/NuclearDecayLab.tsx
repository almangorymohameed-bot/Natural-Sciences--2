import React, { useState, useEffect } from 'react';
import { Database, Activity, ClipboardCheck, Layers, HelpCircle, RefreshCw } from 'lucide-react';

interface NuclearDecayLabProps {
  onComplete: () => void;
}

interface NuclearLogEntry {
  id: string;
  isotopeName: string;
  halfLife: string;
  elapsedTime: string;
  remainingParent: string;
  formedDaughter: string;
  activityLevel: string;
  inference: string;
}

export const NuclearDecayLab: React.FC<NuclearDecayLabProps> = ({ onComplete }) => {
  const [isotope, setIsotope] = useState<'carbon' | 'uranium'>('carbon');
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [time, setTime] = useState<number>(0); // Years / Thousands of Years
  const [parentCount, setParentCount] = useState<number>(100); // Remaining parent nuclei %
  const [daughterCount, setDaughterCount] = useState<number>(0); // Daughter nuclei %
  const [halfLifeText, setHalfLifeText] = useState<string>('5730 سنة');
  const [measurementLog, setMeasurementLog] = useState<Array<NuclearLogEntry>>([]);

  useEffect(() => {
    setTime(0);
    setParentCount(100);
    setDaughterCount(0);
    setHalfLifeText(isotope === 'carbon' ? '٥٧٣٠ سنة (كربون-١٤)' : '٤.٥ مليار سنة (يورانيوم-٢٣٨)');
  }, [isotope]);

  const handleStartDecay = () => {
    setIsPlaying(true);
    let currentT = 0;
    const hLife = isotope === 'carbon' ? 5730 : 4.5; // units: C-14 in years, U-238 in billion years

    const interval = setInterval(() => {
      currentT += isotope === 'carbon' ? 500 : 0.5;
      setTime(Number(currentT.toFixed(1)));

      // معادلة التحلل الإشعاعي: N(t) = N0 * (0.5)^(t / T_half)
      const fraction = Math.pow(0.5, currentT / hLife);
      const remaining = Math.round(fraction * 100);
      setParentCount(remaining);
      const daughters = 100 - remaining;
      setDaughterCount(daughters);

      // التوقف التلقائي بعد مرور ٣ فترات عمر نصف كاملة
      if (currentT >= hLife * 3.2) {
        clearInterval(interval);
        setIsPlaying(false);

        // تدوين فوري للتحلل في كراسة الأنشطة ص ٦٨
        const newEntry: NuclearLogEntry = {
          id: Math.random().toString(36).substr(2, 9),
          isotopeName: isotope === 'carbon' ? 'كربون-١٤ (C-14)' : 'يورانيوم-٢٣٨ (U-238)',
          halfLife: isotope === 'carbon' ? '٥٧٣٠ سنة' : '٤.٥ مليار سنة',
          elapsedTime: `${currentT.toFixed(0)} ${isotope === 'carbon' ? 'سنة' : 'مليار سنة'}`,
          remainingParent: `${remaining}٪`,
          formedDaughter: `${daughters}٪`,
          activityLevel: remaining > 50 ? 'نشاط إشعاعي مرتفع' : remaining > 25 ? 'نشاط معتدل' : 'نشاط ضعيف خامل',
          inference: isotope === 'carbon' 
            ? 'مفيد جداً في تقدير أعمار المومياوات والآثار العضوية القديمة' 
            : 'أداة بالغة النفاذ لتحديد العصور الجيولوجية وحساب عمر الأرض'
        };

        if (!measurementLog.some(item => item.isotopeName === newEntry.isotopeName && item.elapsedTime === newEntry.elapsedTime)) {
          const updated = [...measurementLog, newEntry];
          setMeasurementLog(updated);
          if (updated.length >= 2) {
            onComplete();
          }
        }
      }
    }, 80);
  };

  const handleResetLab = () => {
    setIsotope('carbon');
    setTime(0);
    setParentCount(100);
    setDaughterCount(0);
    setMeasurementLog([]);
    setIsPlaying(false);
  };

  return (
    <div className="space-y-4 w-full text-right bg-[#141813] p-5 rounded-2xl border border-[#4A6741]/30 shadow-2xl" id="lab-nuclear-decay">
      
      {/* ترويسة اللاب ص ٦٨ */}
      <div className="flex items-center gap-3 border-b border-[#4A6741]/30 pb-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#4A6741]/40 to-emerald-900/20 flex items-center justify-center border border-[#4A6741]/40 shadow-inner">
          <span className="text-2xl text-emerald-400">☢️</span>
        </div>
        <div>
          <h4 className="text-sm font-black text-emerald-400 tracking-wide">التحقيق الإشعاعي للأنوية غير المستقرة وحساب عمر النصف (ص ٦٨)</h4>
          <p className="text-[11px] text-slate-400">افحص مخبرياً حركية تحلل الأنوية الإشعاعية الوالدة إلى أنوية وليدة مستقرة عبر معادلات اللوغاريتم الأسية، وقس مستويات النشاط الكشفي بوجازة عداد جيجر.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        
        {/* اللوحة اليمنى */}
        <div className="lg:col-span-5 bg-[#1A2219] p-4 rounded-xl border border-[#4A6741]/20 flex flex-col justify-between gap-4 shadow-lg">
          <div className="space-y-4">
            
            <h5 className="text-xs font-bold text-slate-400 border-b border-[#4A6741]/10 pb-1.5 flex items-center gap-1 justify-end">
              ⚙️ لوحة شحن النظير ومعايرة رصد الجسيمات
            </h5>

            {/* Isotope Selection */}
            <div>
              <span className="text-[11px] text-[#A3B899] font-bold block mb-2">☢️ اختر المادة الإشعاعية المراد وضعها في الحاضنة:</span>
              <div className="flex flex-col gap-2">
                
                <button
                  type="button"
                  onClick={() => setIsotope('carbon')}
                  disabled={isPlaying}
                  className={`py-3 px-3 rounded-xl text-xs font-black transition-all border flex items-center justify-between text-right ${
                    isotope === 'carbon'
                      ? 'bg-gradient-to-r from-emerald-700 to-emerald-600 text-white border-emerald-400 shadow-md'
                      : 'bg-[#0F140E] text-slate-300 border-slate-900 hover:text-slate-100'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span className="text-base">🧪</span>
                    <span>كربون-١٤ العضوي (C-14)</span>
                  </span>
                  <span className="text-[9px] text-emerald-400">T½ = 5730 سنة</span>
                </button>

                <button
                  type="button"
                  onClick={() => setIsotope('uranium')}
                  disabled={isPlaying}
                  className={`py-3 px-3 rounded-xl text-xs font-black transition-all border flex items-center justify-between text-right ${
                    isotope === 'uranium'
                      ? 'bg-gradient-to-r from-rose-700 to-rose-600 text-white border-rose-400 shadow-md'
                      : 'bg-[#0F140E] text-slate-300 border-slate-900 hover:text-slate-100'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span className="text-base">🪨</span>
                    <span>يورانيوم-٢٣٨ الجيولوجي (U-238)</span>
                  </span>
                  <span className="text-[9px] text-rose-400">T½ = 4.5B سنة</span>
                </button>

              </div>
            </div>

            {/* أزرار التشغيل والنوظبة */}
            <div className="pt-1 flex gap-2">
              <button
                type="button"
                onClick={handleStartDecay}
                disabled={isPlaying}
                className="flex-1 bg-gradient-to-b from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-slate-950 text-xs font-black py-3 rounded-xl transition-all shadow-md flex items-center justify-center gap-1"
              >
                {isPlaying ? 'جاري تحلل وتأيين الأنوية الوالدة... ☢️' : 'ابدأ تشغيل المفاعل وحساب عمر النصف 🚀'}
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

          {/* لوحة القراءات الإشعاعية الرقمية */}
          <div className="bg-[#0F140E] p-3 rounded-xl border border-[#4A6741]/10 text-xs text-slate-300 space-y-1.5">
            <span className="text-[10px] text-slate-400 font-bold block mb-1 flex items-center gap-1 justify-end">
              <Layers className="w-3.5 h-3.5 text-[#fbbf24]" /> قراءات عداد جيجر - مولر للأشعة:
            </span>
            <div className="grid grid-cols-2 gap-y-1.5 text-left font-mono text-[11px] border-t border-slate-900/50 pt-1.5">
              <span className="text-slate-500 text-right font-sans">عمر النصف للنظير T½:</span>
              <span className="text-rose-400 font-bold">{halfLifeText}</span>
              
              <span className="text-slate-500 text-right font-sans">الزمن المتصرم الكاشف:</span>
              <span className="text-cyan-400 font-bold">{time} {isotope === 'carbon' ? 'سنة' : 'مليار سنة'}</span>
              
              <span className="text-slate-500 text-right font-sans">الأنوية الوالدة المتبقية (🔴):</span>
              <span className="text-amber-400 font-bold">{parentCount}٪</span>

              <span className="text-slate-500 text-right font-sans">الأنوية الوليدة المستقرة (🟢):</span>
              <span className="text-emerald-400 font-black text-xs">{daughterCount}٪</span>
            </div>
          </div>

        </div>

        {/* مسرح المحاكاة بالـ SVG ثلاثي الأبعاد الكاشف */}
        <div className="lg:col-span-7 bg-[#0D110C] p-4 rounded-xl border border-[#4A6741]/20 flex flex-col justify-between gap-4 shadow-inner relative overflow-hidden min-h-[380px]">
          
          <div className="relative w-full h-72 bg-gradient-to-b from-[#040604] via-[#091107] to-[#111610] rounded-xl border border-[#212B1E] overflow-hidden flex items-center justify-center shadow-2xl">
            
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 300 240" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* حاضنة العينة الزجاجية المجسمة ثلاثية الأبعاد باليسار */}
              <rect x="20" y="45" width="100" height="150" rx="10" fill="url(#chamberGrad)" stroke="#475569" strokeWidth="2" opacity="0.9" />
              <rect x="25" y="50" width="90" height="140" rx="8" fill="#091107" />

              {/* شبكة الأنوية (١٠٠ نواة) مرصوصة ثلاثية الأبعاد بداخل الحاضنة */}
              <g transform="translate(30, 55)">
                {Array.from({ length: 100 }).map((_, idx) => {
                  const row = Math.floor(idx / 10);
                  const col = idx % 10;
                  const x = col * 9;
                  const y = row * 13;
                  const isDecayed = idx >= parentCount;

                  return (
                    <circle 
                      key={idx} 
                      cx={x} 
                      cy={y} 
                      r={isDecayed ? "2" : "2.5"} 
                      fill={isDecayed ? "url(#daughterGrad)" : "url(#parentGrad)"} 
                      className="transition-all duration-500" 
                    />
                  );
                })}
              </g>

              {/* مسبار عداد جيجر الفولاذي (Geiger Probe) متصل بخرطوم لليمين */}
              <g transform="translate(180, 110)">
                <rect x="0" y="0" width="80" height="20" rx="3" fill="url(#probeGrad)" stroke="#94a3b8" strokeWidth="1.5" />
                <rect x="-10" y="3" width="10" height="14" fill="#1e2937" />
                {/* شبكة مدخل المسبار */}
                <line x1="-10" y1="7" x2="0" y2="7" stroke="#fbbf24" strokeWidth="1" />
                <line x1="-10" y1="13" x2="0" y2="13" stroke="#fbbf24" strokeWidth="1" />

                {/* سلك مرن يربط المسبار بالعداد */}
                <path d="M 80,10 Q 110,30 110,60" stroke="#334155" strokeWidth="2.5" fill="none" />
              </g>

              {/* ومضات إشعاع غاما (Gamma rays) تنطلق ميكانيكياً عند التحلل */}
              {isPlaying && (
                <g>
                  {/* ومضات ونبضات نحو المسبار */}
                  <line x1="125" y1="110" x2="165" y2="115" stroke="#f59e0b" strokeWidth="2.5" strokeDasharray="3,2" className="animate-pulse" />
                  <circle cx="145" cy="112" r="6" fill="#f59e0b" opacity="0.5" className="animate-ping" />
                </g>
              )}

              <defs>
                <linearGradient id="chamberGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#475569" />
                  <stop offset="50%" stopColor="#94a3b8" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="#1e293b" />
                </linearGradient>
                <linearGradient id="probeGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#cbd5e1" />
                  <stop offset="50%" stopColor="#475569" />
                  <stop offset="100%" stopColor="#0f172a" />
                </linearGradient>
                <radialGradient id="parentGrad" cx="30%" cy="30%" r="70%">
                  <stop offset="0%" stopColor="#fca5a5" />
                  <stop offset="100%" stopColor="#ef4444" />
                </radialGradient>
                <radialGradient id="daughterGrad" cx="30%" cy="30%" r="70%">
                  <stop offset="0%" stopColor="#a7f3d0" />
                  <stop offset="100%" stopColor="#10b981" />
                </radialGradient>
              </defs>
            </svg>

            {/* تفاصيل كشفتها الأشعة */}
            <div className="absolute top-3 right-3 bg-slate-950/80 px-2 py-1 rounded-xl border border-slate-800 flex items-center gap-1">
              <span className="text-[9px] text-amber-400 font-bold">{"حركية التحلل الأسية: N(t) = N0 * (1/2)^(t/T)"}</span>
            </div>

          </div>

          {/* التفسير العلمي والبرهان ص ٦٨ */}
          <div className="w-full bg-[#111610] p-3 rounded-xl border border-[#4A6741]/10 text-center text-xs shadow-md font-semibold text-amber-300 leading-normal">
            {!isPlaying && parentCount === 100 ? (
              "💡 توجيه الملاحظة ص ٦٨: اختر النظير الإشعاعي (الكربون أو اليورانيوم)، ثم انقر على تشغيل رصد التحلل لتسجيل تراجع الأنوية الوالدة."
            ) : (
              <p className="text-[11px] leading-relaxed">
                📊 برهان التحلل ص ٦٨: بتتبع عينة 
                <span className="text-white font-mono font-bold mx-1">{isotope === 'carbon' ? 'الكربون-١٤' : 'اليورانيوم-٢٣٨'}</span>، 
                وجدنا أنه بمرور الزمن تتقلص الأنوية الوالدة إلى <span className="text-rose-400 font-mono font-black mx-1">{parentCount}٪</span> 
                بينما تولد ذرات مستقرة بنسبة <span className="text-emerald-400 font-mono font-black mx-1">{daughterCount}٪</span>. 
                ويبرهن ثبات معامل التنازل عبر الفترات الزمنية دقة تحديد تاريخ الحفريات والصخور الجيولوجية باستخدام عداد جيجر.
              </p>
            )}
          </div>

          {/* جدول كراسة رصد الأنشطة ص ٦٨ */}
          <div className="w-full pt-1 border-t border-slate-800/80">
            <span className="text-[10px] text-slate-400 font-bold block mb-1 flex items-center gap-1 justify-end">
              <Database className="w-3 h-3 text-emerald-400" /> جدول رصد كراسة عمر النصف واستقرار النواة ص ٦٨
            </span>
            <div className="max-h-24 overflow-y-auto text-[8px] font-mono border border-slate-900 rounded-lg bg-slate-950 p-1 shadow-inner">
              <div className="grid grid-cols-8 text-slate-500 pb-0.5 border-b border-slate-900 font-bold text-center">
                <span>اسم النظير</span>
                <span>فترة عمر النصف</span>
                <span>الزمن المنقضي</span>
                <span>فترات التحلل n</span>
                <span>الأنوية الوالدة 🔴</span>
                <span>الأنوية الوليدة 🟢</span>
                <span>مستوى النشاط الكشفي</span>
                <span>الاستدلال الميكانيكي ص٦٨</span>
              </div>
              {measurementLog.length === 0 ? (
                <div className="text-center py-2 text-slate-600 font-sans font-medium text-[9px]">لم يتم تسجيل قراءات بعد. ابدأ تشغيل المفاعل لتسجيل بيانات عمر النصف بدقة في الكراسة.</div>
              ) : (
                measurementLog.map((log) => (
                  <div key={log.id} className="grid grid-cols-8 text-center text-slate-300 py-1 border-b border-slate-900/30 items-center font-sans font-semibold">
                    <span className="text-amber-400 font-bold text-[8px]">{log.isotopeName}</span>
                    <span className="text-rose-400 font-mono text-[8px]">{log.halfLife}</span>
                    <span className="text-cyan-400 font-mono text-[8px] font-black">{log.elapsedTime}</span>
                    <span className="text-slate-400 font-mono text-[8.5px] font-bold">٣ فترات كاملة</span>
                    <span className="text-amber-500 font-mono text-[8px] font-black">{log.remainingParent}</span>
                    <span className="text-emerald-400 font-mono text-[8px] font-black">{log.formedDaughter}</span>
                    <span className="text-slate-400 text-[8px]">{log.activityLevel}</span>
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
