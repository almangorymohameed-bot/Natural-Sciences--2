import React, { useState, useEffect } from 'react';
import { Database, Activity, ClipboardCheck, Layers, HelpCircle, RefreshCw } from 'lucide-react';

interface InclinedPlaneLabProps {
  onComplete: () => void;
}

interface InclinedPlaneLogEntry {
  id: string;
  angleValue: string;
  cartWeight: string;
  pullForce: string;
  mechanicalAdvantage: string;
  verticalLift: string;
  travelDistance: string;
  inference: string;
}

export const InclinedPlaneLab: React.FC<InclinedPlaneLabProps> = ({ onComplete }) => {
  const [angle, setAngle] = useState<number>(30); // degrees
  const [weight, setWeight] = useState<number>(20); // N (weight of cart)
  const [effortForce, setEffortForce] = useState<number>(10); // pulling force
  const [mechanicalAdvantage, setMechanicalAdvantage] = useState<number>(2);
  const [isSlipping, setIsSlipping] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(0);
  const [measurementLog, setMeasurementLog] = useState<Array<InclinedPlaneLogEntry>>([]);

  useEffect(() => {
    // معامل الحساب الميكانيكي مع تداخل احتكاكي خفيف جداً
    const angleRad = (angle * Math.PI) / 180;
    const computedEffort = weight * Math.sin(angleRad) + 1.5;
    setEffortForce(Number(computedEffort.toFixed(1)));
    
    const ma = weight / computedEffort;
    setMechanicalAdvantage(Number(ma.toFixed(2)));
  }, [angle, weight]);

  useEffect(() => {
    if (measurementLog.length >= 2) {
      onComplete();
    }
  }, [measurementLog.length, onComplete]);

  const handlePull = () => {
    setIsSlipping(true);
    setProgress(0);
    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += 4;
      if (currentProgress >= 100) {
        clearInterval(interval);
        setProgress(100);
        setIsSlipping(false);

        // تدوين فوري للنتائج بكراسة الأنشطة ص ٤٢
        const newEntry: InclinedPlaneLogEntry = {
          id: Math.random().toString(36).substr(2, 9),
          angleValue: `${angle}°`,
          cartWeight: `${weight} نيوتن`,
          pullForce: `${effortForce} نيوتن`,
          mechanicalAdvantage: `${mechanicalAdvantage}x`,
          verticalLift: '1.0 متر',
          travelDistance: angle === 15 ? '3.8 متر' : angle === 30 ? '2.0 متر' : '1.4 متر',
          inference: angle === 15 
            ? 'توفير استثنائي للجهد العضلي على حساب سحب لمسافة أطول' 
            : angle === 30 
            ? 'اتزان مثالي بين طول مسار الحركة والجهد المبذول' 
            : 'اقترب الجهد من الوزن الكلي؛ تضاءل وفر القوة'
        };

        setMeasurementLog((prev) => {
          if (!prev.some(item => item.angleValue === newEntry.angleValue && item.cartWeight === newEntry.cartWeight)) {
            return [...prev, newEntry];
          }
          return prev;
        });
      } else {
        setProgress(currentProgress);
      }
    }, 40);
  };

  const handleResetLab = () => {
    setAngle(30);
    setWeight(20);
    setIsSlipping(false);
    setProgress(0);
    setMeasurementLog([]);
  };

  return (
    <div className="space-y-4 w-full text-right bg-[#141813] p-5 rounded-2xl border border-[#4A6741]/30 shadow-2xl" id="lab-inclined-plane">
      
      {/* ترويسة التجربة */}
      <div className="flex items-center gap-3 border-b border-[#4A6741]/30 pb-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#4A6741]/40 to-emerald-900/20 flex items-center justify-center border border-[#4A6741]/40 shadow-inner">
          <span className="text-2xl text-emerald-400">📐</span>
        </div>
        <div>
          <h4 className="text-sm font-black text-emerald-400 tracking-wide">القياس المخبري لميكانيكية السطح المائل وقوى الرفع المتزنة (ص ٤٢)</h4>
          <p className="text-[11px] text-slate-400">برهن تجريبياً أن السطح المائل يقلل قوة سحب الحمل الثقيل مقابل زيادة مسار السفر والحركة، وقس ميزان القوى بين مركبات الجاذبية الموازية والعمودية.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        
        {/* اللوحة اليمنى: أزرار التحكم بالمنحدر */}
        <div className="lg:col-span-5 bg-[#1A2219] p-4 rounded-xl border border-[#4A6741]/20 flex flex-col justify-between gap-4 shadow-lg">
          <div className="space-y-4">
            
            <h5 className="text-xs font-bold text-slate-400 border-b border-[#4A6741]/10 pb-1.5 flex items-center gap-1 justify-end">
              ⚙️ لوحة معايرة زاوية الميل وحمل العربة
            </h5>

            {/* زاوية الارتفاع */}
            <div>
              <span className="text-[11px] text-[#A3B899] font-bold block mb-1.5">📐 اختر زاوية ميل اللوح المائل:</span>
              <div className="grid grid-cols-3 gap-2">
                {[15, 30, 45].map((a) => (
                  <button
                    key={a}
                    type="button"
                    onClick={() => setAngle(a)}
                    disabled={isSlipping}
                    className={`py-2 px-1 rounded-xl text-xs font-black transition-all border text-center ${
                      angle === a
                        ? 'bg-gradient-to-r from-emerald-700 to-emerald-600 text-white border-emerald-400 shadow-md'
                        : 'bg-[#0F140E] text-slate-300 border-slate-900 hover:text-slate-100'
                    }`}
                  >
                    {a}° {a === 15 ? '(يسير)' : a === 30 ? '(معتدل)' : '(حاد)'}
                  </button>
                ))}
              </div>
            </div>

            {/* وزن العربة */}
            <div>
              <div className="flex justify-between items-center text-xs mb-1.5">
                <span className="text-slate-300 font-bold">🛒 وزن وعطالة العربة المرفوعة ($W$):</span>
                <span className="text-cyan-400 font-mono font-black bg-slate-950 px-2 py-0.5 rounded border border-cyan-950/40">{weight} نيوتن</span>
              </div>
              <input
                type="range"
                min="10"
                max="50"
                step="10"
                value={weight}
                disabled={isSlipping}
                onChange={(e) => setWeight(Number(e.target.value))}
                className="w-full accent-cyan-500 h-1.5 bg-slate-950 rounded cursor-pointer disabled:opacity-40"
              />
            </div>

            {/* أزرار السحب والرفع */}
            <div className="pt-1 flex gap-2">
              <button
                type="button"
                onClick={handlePull}
                disabled={isSlipping}
                className="flex-1 bg-gradient-to-b from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-slate-950 text-xs font-black py-3 rounded-xl transition-all shadow-md flex items-center justify-center gap-1"
              >
                {isSlipping ? 'جاري سحب العربة بحساس القياس... 🔄' : 'اسحب العربة صعوداً لقياس الجهد ⚡'}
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

          {/* لوحة القراءات الرقمية المباشرة */}
          <div className="bg-[#0F140E] p-3 rounded-xl border border-[#4A6741]/10 text-xs text-slate-300 space-y-1.5">
            <span className="text-[10px] text-slate-400 font-bold block mb-1 flex items-center gap-1 justify-end">
              <Layers className="w-3.5 h-3.5 text-amber-500" /> تحليل ميزان القوى الفعلي:
            </span>
            <div className="grid grid-cols-2 gap-y-1.5 text-left font-mono text-[11px] border-t border-slate-900/50 pt-1.5">
              <span className="text-slate-500 text-right font-sans">ثقل وزن العربة الرأسي (W):</span>
              <span className="text-rose-400 font-bold">{weight} نيوتن</span>
              
              <span className="text-slate-500 text-right font-sans">قوة السحب الموازية (F):</span>
              <span className="text-emerald-400 font-bold">{effortForce} نيوتن</span>
              
              <span className="text-slate-500 text-right font-sans">المكسب الميكانيكي الفعلي:</span>
              <span className="text-cyan-400 font-black">{mechanicalAdvantage}x</span>

              <span className="text-slate-500 text-right font-sans">توفير القوة المكتسبة:</span>
              <span className="text-amber-400 font-black text-xs">{((1 - effortForce / weight) * 100).toFixed(0)}%</span>
            </div>
          </div>

        </div>

        {/* مسرح المحاكاة ثلاثي الأبعاد المطور بالـ SVG */}
        <div className="lg:col-span-7 bg-[#0D110C] p-4 rounded-xl border border-[#4A6741]/20 flex flex-col justify-between gap-4 shadow-inner relative overflow-hidden min-h-[380px]">
          
          <div className="relative w-full h-72 bg-gradient-to-b from-[#040604] via-[#091107] to-[#111610] rounded-xl border border-[#212B1E] overflow-hidden flex items-center justify-center shadow-2xl">
            
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 300 240" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* طاولة المعمل */}
              <polygon points="10,210 290,210 270,235 30,235" fill="#1e293b" opacity="0.1" />
              <line x1="5" y1="210" x2="295" y2="210" stroke="#4a5568" strokeWidth="1.5" opacity="0.3" />

              {/* مجسم السطح المائل ثلاثي الأبعاد */}
              {/* الارتفاع ثابت h=1م (يمثل 50px)، الطول يتباين تبعا للزاوية المحددة */}
              {(() => {
                const heightY = 70; // ارتفاع قمة المنحدر عمودياً
                const startX = 60;
                const endX = 220;
                
                return (
                  <g>
                    {/* المنحدر الخشبي المجسم */}
                    <polygon points={`${startX},200 ${endX},${200 - angle * 2.5} ${endX},200`} fill="url(#rampBodyGrad)" stroke="#475569" strokeWidth="1.5" />
                    <polygon points={`${endX},${200 - angle * 2.5} ${endX + 15},${208 - angle * 2.5} ${endX + 15},208 ${endX},200`} fill="#1e293b" opacity="0.7" />
                    
                    {/* سطح المنزلق العلوي الناعم */}
                    <polygon points={`${startX},200 ${endX},${200 - angle * 2.5} ${endX + 15},${208 - angle * 2.5} ${startX + 15},208`} fill="url(#rampSurfaceGrad)" stroke="#64748b" strokeWidth="1" />

                    {/* العربة المرفوعة تصعد صعوداً تبعا لـ progress */}
                    {(() => {
                      const currentProgressX = startX + (progress / 100) * (endX - startX);
                      const currentProgressY = 200 - (progress / 100) * (angle * 2.5);

                      return (
                        <g transform={`translate(${currentProgressX + 8}, ${currentProgressY}) rotate(${-angle})`}>
                          {/* هيكل العربة المعدني */}
                          <rect x="-14" y="-12" width="28" height="12" fill="#0284c7" stroke="#0369a1" strokeWidth="1.5" rx="1" />
                          <circle cx="-8" cy="2" r="3.5" fill="#e2e8f0" stroke="#475569" strokeWidth="1" />
                          <circle cx="8" cy="2" r="3.5" fill="#e2e8f0" stroke="#475569" strokeWidth="1" />

                          {/* الثقل الحديدي المحمل داخل العربة */}
                          <rect x="-8" y="-18" width="16" height="8" fill="#1e293b" stroke="#0f172a" strokeWidth="1" rx="1" />

                          {/* نواقل ومحاور القوى الفيزيائية المخططة بشكل تفاعلي */}
                          <g className="opacity-80">
                            {/* ناقل وزن الجاذبية العمودي للأسفل مباشرة */}
                            <line x1="0" y1="-6" x2="0" y2="25" stroke="#ef4444" strokeWidth="2" strokeDasharray="3,1" />
                            <polygon points="0,25 -3,20 3,20" fill="#ef4444" />
                            <text x="14" y="24" fill="#ef4444" fontSize="6.5" fontWeight="black" transform="rotate(0)">الوزن W</text>

                            {/* ناقل قوة السحب موازي للمنحدر */}
                            <line x1="14" y1="-6" x2="38" y2="-6" stroke="#10b981" strokeWidth="2" />
                            <polygon points="38,-6 33,-9 33,-3" fill="#10b981" />
                            <text x="26" y="-12" fill="#10b981" fontSize="7" fontWeight="black">الجهد F</text>
                          </g>
                        </g>
                      );
                    })()}
                  </g>
                );
              })()}

              <defs>
                <linearGradient id="rampBodyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#1e293b" />
                  <stop offset="100%" stopColor="#0f172a" />
                </linearGradient>
                <linearGradient id="rampSurfaceGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#475569" />
                  <stop offset="100%" stopColor="#94a3b8" />
                </linearGradient>
              </defs>
            </svg>

            {/* تلميح ميزان مركبة الجاذبية */}
            <div className="absolute top-3 right-3 bg-slate-950/80 px-2.5 py-1.5 rounded-xl border border-slate-800 flex items-center gap-1">
              <span className="text-[9px] text-amber-400 font-bold">قوة السحب المثالية: الوزن × جايب الزاوية $W \cdot \sin(\theta)$</span>
            </div>

          </div>

          {/* التفسير العلمي الكلي ص ٤٢ */}
          <div className="w-full bg-[#111610] p-3 rounded-xl border border-[#4A6741]/10 text-center text-xs shadow-md font-semibold text-amber-300 leading-normal">
            {!isSlipping && progress === 0 ? (
              "💡 توجيه الملاحظة ص ٤٢: اختر زاوية ميل لوح السطح ومقاومة الوزن، ثم انقر على زر السحب لمراقبة انقسام مركبات الجاذبية."
            ) : (
              <p className="text-[11px] leading-relaxed">
                📊 برهان ص ٤٢: عند سحب العربة ذات الثقل {weight} نيوتن على مسار بزاوية 
                <span className="text-white font-mono font-bold mx-1">{angle}°</span>، 
                فإن قوة السحب اللازمة تعادل <span className="text-rose-400 font-mono font-black mx-1">{effortForce} نيوتن</span> فقط. 
                {angle === 15 
                  ? " تمنح الزوايا الحادة الصغيرة ميزة ميكانيكية عملاقة (1.8x)؛ حيث تتحمل الطاولة معظم وزن العربة العمودي عليها، فنوفر الجهد على حساب سحبها لمسافة أطول." 
                  : " بينما برفع زاوية المنحدر تزداد مركبة الجاذبية الموازية للحركة، فنحتاج لجهد عضلي هائل ومضاعف لرفع نفس العربة وتتضاءل ميزة وفر الجهد."}
              </p>
            )}
          </div>

          {/* جدول كراسة رصد الأنشطة ص ٤٢ */}
          <div className="w-full pt-1 border-t border-slate-800/80">
            <span className="text-[10px] text-slate-400 font-bold block mb-1 flex items-center gap-1 justify-end">
              <Database className="w-3 h-3 text-emerald-400" /> جدول رصد كراسة السطح المائل وقرائن القوة ص ٤٢
            </span>
            <div className="max-h-24 overflow-y-auto text-[8px] font-mono border border-slate-900 rounded-lg bg-slate-950 p-1 shadow-inner">
              <div className="grid grid-cols-8 text-slate-500 pb-0.5 border-b border-slate-900 font-bold text-center">
                <span>زاوية الميل</span>
                <span>وزن العربة W</span>
                <span>قوة السحب F</span>
                <span>الميزة الآلية MA</span>
                <span>طول المسار</span>
                <span>الشغل المدخل</span>
                <span>الشغل الخارج</span>
                <span>الاستدلال الميكانيكي ص٤٢</span>
              </div>
              {measurementLog.length === 0 ? (
                <div className="text-center py-2 text-slate-600 font-sans font-medium text-[9px]">لم يتم رصد نتائج بعد. جرب كلا الزاويتين لتوثيق الفائدة الميكانيكية للسطوح المائلة.</div>
              ) : (
                measurementLog.map((log) => (
                  <div key={log.id} className="grid grid-cols-8 text-center text-slate-300 py-1 border-b border-slate-900/30 items-center font-sans font-semibold">
                    <span className="text-amber-400 font-bold text-[8px]">{log.angleValue}</span>
                    <span className="text-rose-400 font-mono text-[8px]">{log.cartWeight}</span>
                    <span className="text-emerald-400 font-mono text-[8px] font-black">{log.pullForce}</span>
                    <span className="text-cyan-400 font-mono text-[8.5px] font-black">{log.mechanicalAdvantage}</span>
                    <span className="text-slate-400 font-mono text-[8px]">{log.travelDistance}</span>
                    <span className="text-amber-500 font-mono text-[8px]">{(parseFloat(log.pullForce) * parseFloat(log.travelDistance)).toFixed(1)} J</span>
                    <span className="text-emerald-400 font-mono text-[8px]">20.0 J</span>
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
