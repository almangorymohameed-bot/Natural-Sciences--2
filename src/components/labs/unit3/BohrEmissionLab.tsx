import React, { useState, useEffect } from 'react';
import { Database, Activity, ClipboardCheck, Layers, HelpCircle, RefreshCw } from 'lucide-react';

interface BohrEmissionLabProps {
  onComplete: () => void;
}

interface SpectralLogEntry {
  id: string;
  elementName: string;
  initialLevel: string;
  excitedLevel: string;
  transitionType: string;
  wavelength: string;
  emittedColor: string;
  inference: string;
}

export const BohrEmissionLab: React.FC<BohrEmissionLabProps> = ({ onComplete }) => {
  const [element, setElement] = useState<'hydrogen' | 'sodium' | 'copper'>('hydrogen');
  const [energyLevel, setEnergyLevel] = useState<number>(3); // orbit level excited to
  const [isExciting, setIsExciting] = useState<boolean>(false);
  const [photonColor, setPhotonColor] = useState<string>('text-red-500');
  const [photonText, setPhotonText] = useState<string>('فوتون أحمر لامر (656 نانومتر)');
  const [hexColor, setHexColor] = useState<string>('#ef4444');
  const [transitionProgress, setTransitionProgress] = useState<number>(0);
  const [measurementLog, setMeasurementLog] = useState<Array<SpectralLogEntry>>([]);

  useEffect(() => {
    // تحديد لون الفوتون وقيمته الفيزيائية تبعا للعنصر ومستويات الطاقة
    if (element === 'hydrogen') {
      if (energyLevel === 3) {
        setPhotonColor('text-red-500');
        setHexColor('#f87171');
        setPhotonText('فوتون أحمر مرئي (656 نانومتر) - سلسلة بالمر');
      } else {
        setPhotonColor('text-purple-400');
        setHexColor('#c084fc');
        setPhotonText('فوتون بنفسجي عالي الطاقة (410 نانومتر) - طيف بالمر');
      }
    } else if (element === 'sodium') {
      setPhotonColor('text-yellow-400');
      setHexColor('#facc15');
      setPhotonText('فوتون أصفر وهاج (589 نانومتر) - خط طيف صوديوم D');
    } else {
      setPhotonColor('text-emerald-400');
      setHexColor('#34d399');
      setPhotonText('فوتون أخضر مزرق (510 نانومتر) - انبعاث نحاسي مميز');
    }
  }, [element, energyLevel]);

  useEffect(() => {
    if (measurementLog.length >= 2) {
      onComplete();
    }
  }, [measurementLog.length, onComplete]);

  const handleExcite = () => {
    setIsExciting(true);
    setTransitionProgress(0);
    let currentProgress = 0;

    // محاكاة حركية لامتصاص الطاقة وإطلاق الفوتون
    const interval = setInterval(() => {
      currentProgress += 5;
      if (currentProgress >= 100) {
        clearInterval(interval);
        setTransitionProgress(100);
        setIsExciting(false);

        // تدوين فوري لنتائج الطيف في كراسة الأنشطة ص ٧٦
        const newEntry: SpectralLogEntry = {
          id: Math.random().toString(36).substr(2, 9),
          elementName: element === 'hydrogen' ? 'هيدروجين (H)' : element === 'sodium' ? 'صوديوم (Na)' : 'نحاس (Cu)',
          initialLevel: 'N=1',
          excitedLevel: `N=${energyLevel}`,
          transitionType: `عودة مكممة N=${energyLevel} ➜ N=1`,
          wavelength: element === 'hydrogen' ? (energyLevel === 3 ? '656 nm' : '410 nm') : element === 'sodium' ? '589 nm' : '510 nm',
          emittedColor: element === 'hydrogen' ? (energyLevel === 3 ? 'أحمر' : 'بنفسجي') : element === 'sodium' ? 'أصفر دافئ' : 'أخضر وهاج',
          inference: element === 'hydrogen' 
            ? 'تطابق مع سلسلة بالمر الكوانتية لنموذج بور' 
            : element === 'sodium' 
            ? 'بصمة طيفية صوديومية حادة ناتجة عن التذبذب المزدوج' 
            : 'طيف ذري مميز يعكس انتقالات النحاس المستثارة'
        };

        setMeasurementLog((prev) => {
          if (!prev.some(item => item.elementName === newEntry.elementName && item.wavelength === newEntry.wavelength)) {
            return [...prev, newEntry];
          }
          return prev;
        });
      } else {
        setTransitionProgress(currentProgress);
      }
    }, 50);
  };

  const handleResetLab = () => {
    setElement('hydrogen');
    setEnergyLevel(3);
    setIsExciting(false);
    setTransitionProgress(0);
    setMeasurementLog([]);
  };

  return (
    <div className="space-y-4 w-full text-right bg-[#141813] p-5 rounded-2xl border border-[#4A6741]/30 shadow-2xl" id="lab-bohr-emission">
      
      {/* ترويسة اللاب ص ٧٦ */}
      <div className="flex items-center gap-3 border-b border-[#4A6741]/30 pb-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#4A6741]/40 to-emerald-900/20 flex items-center justify-center border border-[#4A6741]/40 shadow-inner">
          <span className="text-2xl text-emerald-400">🌈</span>
        </div>
        <div>
          <h4 className="text-sm font-black text-emerald-400 tracking-wide">التحليل الطيفي لإثارة الإلكترونات وانبعاث الفوتونات المكممة (نموذج بور ص ٧٦)</h4>
          <p className="text-[11px] text-slate-400">افحص حركية قفزات الإلكترونات عبر مستويات الطاقة المستثارة تبعا لمعادلة بالمر ($E_2 - E_1 = h \cdot \nu$)، وافصل الضوء المنبعث بموشور زجاجي لقراءة البصمة الطيفية المميزة.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        
        {/* اللوحة اليمنى */}
        <div className="lg:col-span-5 bg-[#1A2219] p-4 rounded-xl border border-[#4A6741]/20 flex flex-col justify-between gap-4 shadow-lg">
          <div className="space-y-4">
            
            <div>
              <span className="text-[11px] text-[#A3B899] font-bold block mb-2">🧪 اختر غاز وعنصر الفحص الطيفي:</span>
              <div className="flex flex-col gap-2">
                
                <button
                  type="button"
                  onClick={() => setElement('hydrogen')}
                  disabled={isExciting}
                  className={`py-3 px-3 rounded-xl text-xs font-black transition-all border flex items-center justify-between text-right ${
                    element === 'hydrogen'
                      ? 'bg-gradient-to-r from-emerald-700 to-emerald-600 text-white border-emerald-400 shadow-md'
                      : 'bg-[#0F140E] text-slate-300 border-slate-900 hover:text-slate-100'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span className="text-base">🔴</span>
                    <span>غاز الهيدروجين الحركي (H)</span>
                  </span>
                  <span className="text-[9px] text-emerald-400">سلسلة بالمر</span>
                </button>

                <button
                  type="button"
                  onClick={() => setElement('sodium')}
                  disabled={isExciting}
                  className={`py-3 px-3 rounded-xl text-xs font-black transition-all border flex items-center justify-between text-right ${
                    element === 'sodium'
                      ? 'bg-gradient-to-r from-amber-600 to-amber-500 text-slate-950 border-amber-400 shadow-md'
                      : 'bg-[#0F140E] text-slate-300 border-slate-900 hover:text-slate-100'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span className="text-base">🟡</span>
                    <span>بخار الصوديوم الوهّاج (Na)</span>
                  </span>
                  <span className="text-[9px] text-amber-500">طيف مزدوج حاد</span>
                </button>

                <button
                  type="button"
                  onClick={() => setElement('copper')}
                  disabled={isExciting}
                  className={`py-3 px-3 rounded-xl text-xs font-black transition-all border flex items-center justify-between text-right ${
                    element === 'copper'
                      ? 'bg-gradient-to-r from-cyan-700 to-cyan-600 text-white border-cyan-400 shadow-md'
                      : 'bg-[#0F140E] text-slate-300 border-slate-900 hover:text-slate-100'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span className="text-base">🟢</span>
                    <span>نحاس مستثار كيميائياً (Cu)</span>
                  </span>
                  <span className="text-[9px] text-cyan-400">أخضر وهاج</span>
                </button>

              </div>
            </div>

            {/* مستوى الإثارة */}
            <div>
              <span className="text-[11px] text-[#A3B899] font-bold block mb-1.5">📐 حدد مدار ومستوى الطاقة المثار المستهدف:</span>
              <div className="grid grid-cols-2 gap-2">
                {[2, 3].map((level) => (
                  <button
                    key={level}
                    type="button"
                    onClick={() => setEnergyLevel(level)}
                    disabled={isExciting}
                    className={`py-2 rounded-xl text-xs font-black transition-all border ${
                      energyLevel === level
                        ? 'bg-gradient-to-r from-sky-600 to-sky-500 text-white border-sky-400'
                        : 'bg-[#0F140E] text-slate-300 border-slate-900 hover:text-slate-100'
                    }`}
                  >
                    N = {level} {level === 2 ? '(مدار منخفض)' : '(مدار مرتفع)'}
                  </button>
                ))}
              </div>
            </div>

            {/* تشغيل الإثارة */}
            <div className="pt-1 flex gap-2">
              <button
                type="button"
                onClick={handleExcite}
                disabled={isExciting}
                className="flex-1 bg-gradient-to-b from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-slate-950 text-xs font-black py-3 rounded-xl transition-all shadow-md flex items-center justify-center gap-1"
              >
                {isExciting ? 'جاري شحن وتأيين الغاز... ⚡' : 'أثر الغاز بالمجهر الطيفي لقراءة الفوتون 🔬'}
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

          {/* لوحة القراءات الطيفية */}
          <div className="bg-[#0F140E] p-3 rounded-xl border border-[#4A6741]/10 text-xs text-slate-300 space-y-1.5">
            <span className="text-[10px] text-slate-400 font-bold block mb-1 flex items-center gap-1 justify-end">
              <Layers className="w-3.5 h-3.5 text-amber-500" /> موازين مستويات كوانتوم الطاقة:
            </span>
            <div className="grid grid-cols-2 gap-y-1.5 text-left font-mono text-[11px] border-t border-slate-900/50 pt-1.5">
              <span className="text-slate-500 text-right font-sans">مستوى الهبوط المستهدف:</span>
              <span className="text-emerald-400 font-bold">N = 1 (المستقر)</span>
              
              <span className="text-slate-500 text-right font-sans">مستوى الإثارة المثار إليه:</span>
              <span className="text-cyan-400 font-bold">N = {energyLevel}</span>
              
              <span className="text-slate-500 text-right font-sans">الطول الموجي للفوتون:</span>
              <span className="text-amber-400 font-bold">
                {element === 'hydrogen' ? (energyLevel === 3 ? '656 nm' : '410 nm') : element === 'sodium' ? '589 nm' : '510 nm'}
              </span>

              <span className="text-slate-500 text-right font-sans">اللون والطيف المكتشف:</span>
              <span className={`${photonColor} font-black text-xs`}>
                {element === 'hydrogen' ? (energyLevel === 3 ? 'أحمر مرئي' : 'بنفسجي عالي') : element === 'sodium' ? 'أصفر حاد' : 'أخضر وهاج'}
              </span>
            </div>
          </div>

        </div>

        {/* مسرح المحاكاة بالـ SVG */}
        <div className="lg:col-span-7 bg-[#0D110C] p-4 rounded-xl border border-[#4A6741]/20 flex flex-col justify-between gap-4 shadow-inner relative overflow-hidden min-h-[380px]">
          
          <div className="relative w-full h-72 bg-gradient-to-b from-[#040604] via-[#091107] to-[#111610] rounded-xl border border-[#212B1E] overflow-hidden flex items-center justify-center shadow-2xl">
            
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 300 240" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* أنبوب التفريغ الغازي المجسم ثلاثي الأبعاد باليسار */}
              <rect x="25" y="40" width="30" height="150" rx="15" fill="url(#dischargeTubeGrad)" stroke="#475569" strokeWidth="2" opacity="0.8" />
              
              {/* الأقطاب السلكية (الكاثود والأنود) */}
              <line x1="40" y1="20" x2="40" y2="50" stroke="#94a3b8" strokeWidth="2" />
              <line x1="40" y1="180" x2="40" y2="210" stroke="#94a3b8" strokeWidth="2" />

              {/* غلاف توهج الشحنة داخل الأنبوب يضاء أثناء الإثارة باللون الخاص بكل عنصر */}
              {isExciting && (
                <rect x="27" y="45" width="26" height="140" rx="13" fill={hexColor} opacity="0.45" className="animate-pulse" />
              )}

              {/* المنشور الزجاجي (Prism) ثلاثي الأبعاد في المنتصف يحلل الضوء */}
              <polygon points="120,130 160,100 150,160" fill="url(#prismGrad)" stroke="#94a3b8" strokeWidth="1.5" />
              <polygon points="160,100 175,108 165,168 150,160" fill="#cbd5e1" opacity="0.3" />

              {/* شعاع الضوء الصادر من الأنبوب ليدخل المنشور */}
              {isExciting ? (
                <line x1="55" y1="115" x2="135" y2="125" stroke="#ffffff" strokeWidth="2.5" className="animate-pulse" />
              ) : (
                <line x1="55" y1="115" x2="135" y2="125" stroke="#475569" strokeWidth="1" opacity="0.2" />
              )}

              {/* تشتت الطيف وانحراف فوتونات الألوان الخارجة من المنشور لليمين تبعا للنوع */}
              {isExciting && (
                <g>
                  {/* شعاع مائل يعبر الطول الموجي */}
                  <path d="M 145,130 Q 180,110 240,80" stroke={hexColor} strokeWidth="3" fill="none" className="animate-bounce" />
                  <path d="M 145,130 Q 190,130 240,140" stroke="#3b82f6" strokeWidth="1" strokeDasharray="3,3" opacity="0.2" />
                  
                  {/* موجات كوانتية فوتونية منبعثة لليمين */}
                  <path d="M 220,80 Q 230,70 240,80 T 260,80" stroke={hexColor} strokeWidth="2" fill="none" className="animate-pulse" />
                </g>
              )}

              {/* رسم مجسم بور للإلكترون في الزاوية اليمنى السفلية لتوضيح القفزات الذاتية */}
              <g transform="translate(230, 160)">
                <circle cx="0" cy="0" r="28" fill="none" stroke="#334155" strokeWidth="1" strokeDasharray="4,2" />
                <circle cx="0" cy="0" r="16" fill="none" stroke="#334155" strokeWidth="1" strokeDasharray="3,1" />
                <circle cx="0" cy="0" r="6" fill="#ef4444" />

                {/* الإلكترون يغير موقعه حركياً */}
                {(() => {
                  const r = isExciting ? 28 : 16;
                  return (
                    <circle cx={r * Math.cos(0.5)} cy={r * Math.sin(0.5)} r="3" fill="#38bdf8" className="animate-bounce" />
                  );
                })()}
                
                {/* أسهم القفز */}
                {isExciting && (
                  <path d="M -10,-12 L -18,-20" stroke="#f59e0b" strokeWidth="1.5" markerEnd="url(#arrow)" />
                )}
              </g>

              <defs>
                <linearGradient id="dischargeTubeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#475569" />
                  <stop offset="30%" stopColor="#94a3b8" />
                  <stop offset="70%" stopColor="#cbd5e1" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#334155" />
                </linearGradient>
                <linearGradient id="prismGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#e2e8f0" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#94a3b8" stopOpacity="0.2" />
                </linearGradient>
              </defs>
            </svg>

            {/* معايرة كوانتية */}
            <div className="absolute top-3 left-3 bg-slate-950/80 px-2 py-1 rounded-xl border border-slate-800 flex items-center gap-1">
              <span className="text-[9px] text-amber-400 font-bold">بصمة الطيف الذرية = طاقة المدار العالي - طاقة المدار المستقر</span>
            </div>

          </div>

          {/* التفسير العلمي ص ٧٦ */}
          <div className="w-full bg-[#111610] p-3 rounded-xl border border-[#4A6741]/10 text-center text-xs shadow-md font-semibold text-amber-300 leading-normal">
            {transitionProgress < 100 ? (
              "💡 توجيه الملاحظة ص ٧٦: حدد مادة الغاز، ثم انقر على زر القياس لملاحظة ومضة التوهج داخل الأنبوب وتحلل الضوء في الموشور."
            ) : (
              <p className="text-[11px] leading-relaxed">
                📊 برهان كوانتوم ص ٧٦: بتأيين ذرات غاز 
                <span className="text-white font-mono font-bold mx-1">{element === 'hydrogen' ? 'الهيدروجين' : element === 'sodium' ? 'الصوديوم' : 'النحاس'}</span>، 
                يمتص الإلكترون طاقة مكممة فيقفز للأعلى، وبمجرد عودته يطلق فوتون طيف بطول 
                <span className="text-emerald-400 font-mono font-black mx-1">{element === 'hydrogen' ? (energyLevel === 3 ? '656 nm' : '410 nm') : element === 'sodium' ? '589 nm' : '510 nm'}</span>. 
                يقوم الموشور بتحليل مسار الفوتون بوضوح ليعطي بصمة ذريّة متميزة ومنفردة تثبت فرضيات نموذج بور الكوانتي بدقة.
              </p>
            )}
          </div>

          {/* جدول كراسة رصد الأنشطة ص ٧٦ */}
          <div className="w-full pt-1 border-t border-slate-800/80">
            <span className="text-[10px] text-slate-400 font-bold block mb-1 flex items-center gap-1 justify-end">
              <Database className="w-3 h-3 text-emerald-400" /> جدول رصد كراسة الفحص الطيفي وانبعاثات بور ص ٧٦
            </span>
            <div className="max-h-24 overflow-y-auto text-[8px] font-mono border border-slate-900 rounded-lg bg-slate-950 p-1 shadow-inner">
              <div className="grid grid-cols-8 text-slate-500 pb-0.5 border-b border-slate-900 font-bold text-center">
                <span>اسم الغاز</span>
                <span>المدار المستقر</span>
                <span>مدار الإثارة</span>
                <span>نوع قفزة الهبوط</span>
                <span>طاقة الفرق ΔE</span>
                <span>طول الفوتون</span>
                <span>اللون المرصود</span>
                <span>الاستدلال الكوانتي ص٧٦</span>
              </div>
              {measurementLog.length === 0 ? (
                <div className="text-center py-2 text-slate-600 font-sans font-medium text-[9px]">لم يتم تسجيل قياسات بعد. اختبر عنصرين طيفيين مختلفين لتوثيق الفرضية بكراسة العلوم.</div>
              ) : (
                measurementLog.map((log) => (
                  <div key={log.id} className="grid grid-cols-8 text-center text-slate-300 py-1 border-b border-slate-900/30 items-center font-sans font-semibold">
                    <span className="text-amber-400 font-bold text-[8px]">{log.elementName}</span>
                    <span className="text-slate-400 font-mono text-[8px]">{log.initialLevel}</span>
                    <span className="text-cyan-400 font-mono text-[8px]">{log.excitedLevel}</span>
                    <span className="text-slate-400 font-mono text-[7px]">{log.transitionType}</span>
                    <span className="text-emerald-400 font-mono text-[8px]">
                      {log.elementName.includes('هيدروجين') ? (log.excitedLevel.includes('3') ? '1.89 eV' : '3.02 eV') : '2.11 eV'}
                    </span>
                    <span className="text-amber-400 font-mono text-[8.5px] font-bold">{log.wavelength}</span>
                    <span className="text-emerald-400 font-black text-[8px]">{log.emittedColor}</span>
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
