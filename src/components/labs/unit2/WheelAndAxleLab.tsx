import React, { useState, useEffect } from 'react';
import { Database, Activity, ClipboardCheck, Layers, HelpCircle, RefreshCw } from 'lucide-react';

interface WheelAndAxleLabProps {
  onComplete: () => void;
}

interface WheelLogEntry {
  id: string;
  wheelSize: string;
  axleSize: string;
  loadForce: string;
  effortForce: string;
  mechanicalAdvantage: string;
  inference: string;
}

export const WheelAndAxleLab: React.FC<WheelAndAxleLabProps> = ({ onComplete }) => {
  const [wheelRadius, setWheelRadius] = useState<number>(12); // cm (R)
  const [axleRadius, setAxleRadius] = useState<number>(4); // cm (r)
  const [load, setLoad] = useState<number>(30); // N (weight on axle)
  const [effort, setEffort] = useState<number>(10); // N (effort on wheel)
  const [isRotating, setIsRotating] = useState<boolean>(false);
  const [rotationAngle, setRotationAngle] = useState<number>(0);
  const [measurementLog, setMeasurementLog] = useState<Array<WheelLogEntry>>([]);

  useEffect(() => {
    // الفائدة الآلية النظري = R / r
    // الجهد المطلوب = الحمل / الفائدة الآلية
    const computedEffort = load * (axleRadius / wheelRadius);
    setEffort(Number(computedEffort.toFixed(1)));
  }, [wheelRadius, axleRadius, load]);

  const handleRunRotation = () => {
    setIsRotating(true);
    setRotationAngle(0);
    const interval = setInterval(() => {
      setRotationAngle((angle) => {
        if (angle >= 360) {
          clearInterval(interval);
          setIsRotating(false);

          // تدوين فوري في كراسة الأنشطة ص ٥٦
          const ma = (wheelRadius / axleRadius).toFixed(1);
          const newEntry: WheelLogEntry = {
            id: Math.random().toString(36).substr(2, 9),
            wheelSize: `${wheelRadius} سم`,
            axleSize: `${axleRadius} سم`,
            loadForce: `${load} نيوتن`,
            effortForce: `${effort} نيوتن`,
            mechanicalAdvantage: `${ma}x`,
            inference: wheelRadius / axleRadius >= 3 
              ? 'فائدة آلية مذهلة؛ سحب حمولة ثقيلة بقوة ضئيلة جداً' 
              : 'فائدة ميكانيكية معتدلة؛ توفير جزئي للجهد العضلي'
          };

          if (!measurementLog.some(item => item.wheelSize === newEntry.wheelSize && item.axleSize === newEntry.axleSize && item.loadForce === newEntry.loadForce)) {
            const updated = [...measurementLog, newEntry];
            setMeasurementLog(updated);
            if (updated.length >= 2) {
              onComplete();
            }
          }

          return 360;
        }
        return angle + 10;
      });
    }, 40);
  };

  const handleResetLab = () => {
    setWheelRadius(12);
    setAxleRadius(4);
    setLoad(30);
    setIsRotating(false);
    setRotationAngle(0);
    setMeasurementLog([]);
  };

  return (
    <div className="space-y-4 w-full text-right bg-[#141813] p-5 rounded-2xl border border-[#4A6741]/30 shadow-2xl" id="lab-wheel-axle">
      
      {/* ترويسة التجربة */}
      <div className="flex items-center gap-3 border-b border-[#4A6741]/30 pb-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#4A6741]/40 to-emerald-900/20 flex items-center justify-center border border-[#4A6741]/40 shadow-inner">
          <span className="text-2xl text-emerald-400">🔄</span>
        </div>
        <div>
          <h4 className="text-sm font-black text-emerald-400 tracking-wide">القياس المعملي للفائدة الآلية لآلة العجلة والمحور المزدوجة (ص ٤٦)</h4>
          <p className="text-[11px] text-slate-400">تعرّف على كيفية عمل العجلة والمحور كرافعة دائرية تدور 360 درجة حول مركز ثابت، واحسب كيف تتضاعف عزوم القوى مع اتساع نصف القطر.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        
        {/* لوحة التحكم */}
        <div className="lg:col-span-5 bg-[#1A2219] p-4 rounded-xl border border-[#4A6741]/20 flex flex-col justify-between gap-4 shadow-lg">
          <div className="space-y-4">
            
            <h5 className="text-xs font-bold text-slate-400 border-b border-[#4A6741]/10 pb-1.5 flex items-center gap-1 justify-end">
              ⚙️ لوحة معايرة نصف القطر وحمل الأوزان
            </h5>

            {/* Wheel Radius */}
            <div>
              <div className="flex justify-between items-center text-xs mb-1.5">
                <span className="text-slate-300 font-bold">🔘 نصف قطر العجلة الكبرى ($R$):</span>
                <span className="text-sky-400 font-mono font-black bg-slate-950 px-2 py-0.5 rounded border border-sky-950/40">{wheelRadius} سم</span>
              </div>
              <input
                type="range"
                min="8"
                max="16"
                step="2"
                value={wheelRadius}
                disabled={isRotating}
                onChange={(e) => setWheelRadius(Number(e.target.value))}
                className="w-full accent-sky-500 h-1.5 bg-slate-950 rounded cursor-pointer disabled:opacity-40"
              />
            </div>

            {/* Axle Radius */}
            <div>
              <div className="flex justify-between items-center text-xs mb-1.5">
                <span className="text-slate-300 font-bold">🌀 نصف قطر المحور الصغير ($r$):</span>
                <span className="text-amber-500 font-mono font-black bg-slate-950 px-2 py-0.5 rounded border border-amber-950/40">{axleRadius} سم</span>
              </div>
              <input
                type="range"
                min="2"
                max="6"
                step="1"
                value={axleRadius}
                disabled={isRotating}
                onChange={(e) => setAxleRadius(Number(e.target.value))}
                className="w-full accent-amber-500 h-1.5 bg-slate-950 rounded cursor-pointer disabled:opacity-40"
              />
            </div>

            {/* Load */}
            <div>
              <div className="flex justify-between items-center text-xs mb-1.5">
                <span className="text-slate-300 font-bold">📦 المقاومة المعلقة بالمحور (الحمل):</span>
                <span className="text-emerald-400 font-mono font-black bg-slate-950 px-2 py-0.5 rounded border border-emerald-950/40">{load} نيوتن</span>
              </div>
              <input
                type="range"
                min="10"
                max="40"
                step="10"
                value={load}
                disabled={isRotating}
                onChange={(e) => setLoad(Number(e.target.value))}
                className="w-full accent-emerald-500 h-1.5 bg-slate-950 rounded cursor-pointer disabled:opacity-40"
              />
            </div>

            {/* أزرار السحب والدوران */}
            <div className="pt-1 flex gap-2">
              <button
                type="button"
                onClick={handleRunRotation}
                disabled={isRotating}
                className="flex-1 bg-gradient-to-b from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-slate-950 text-xs font-black py-3 rounded-xl transition-all shadow-md flex items-center justify-center gap-1"
              >
                {isRotating ? 'جاري تدوير العزم الآلي... 🔄' : 'دوّر العجلة بقوة سحب متزنة ⚡'}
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

          {/* القراءات الميكانيكية الدقيقة */}
          <div className="bg-[#0F140E] p-3 rounded-xl border border-[#4A6741]/10 text-xs text-slate-300 space-y-1.5">
            <span className="text-[10px] text-slate-400 font-bold block mb-1 flex items-center gap-1 justify-end">
              <Layers className="w-3.5 h-3.5 text-amber-500" /> تحليل موازين العجلة والمحور:
            </span>
            <div className="grid grid-cols-2 gap-y-1.5 text-left font-mono text-[11px] border-t border-slate-900/50 pt-1.5">
              <span className="text-slate-500 text-right font-sans">ثقل المقاومة (Load):</span>
              <span className="text-emerald-400 font-bold">{load} نيوتن</span>
              
              <span className="text-slate-500 text-right font-sans">قوة الجهد المطلوبة (Effort):</span>
              <span className="text-rose-400 font-bold">{effort} نيوتن</span>
              
              <span className="text-slate-500 text-right font-sans">الفائدة الميكانيكية الكلية:</span>
              <span className="text-cyan-400 font-black">{(wheelRadius / axleRadius).toFixed(2)}x</span>

              <span className="text-slate-500 text-right font-sans">وفر الطاقة المحسوب:</span>
              <span className="text-amber-400 font-black text-xs">{((1 - (effort / load)) * 100).toFixed(0)}%</span>
            </div>
          </div>

        </div>

        {/* مسرح المحاكاة ثلاثي الأبعاد المطور بالـ SVG */}
        <div className="lg:col-span-7 bg-[#0D110C] p-4 rounded-xl border border-[#4A6741]/20 flex flex-col justify-between gap-4 shadow-inner relative overflow-hidden min-h-[380px]">
          
          <div className="relative w-full h-72 bg-gradient-to-b from-[#040604] via-[#091107] to-[#111610] rounded-xl border border-[#212B1E] overflow-hidden flex items-center justify-center shadow-2xl">
            
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 300 240" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* حامل السقف ومحامل الجوانب الفولاذية */}
              <rect x="50" y="30" width="200" height="8" fill="#1e293b" opacity="0.6" />
              <line x1="150" y1="30" x2="150" y2="120" stroke="#475569" strokeWidth="2" opacity="0.3" strokeDasharray="4,2" />

              {/* مجسم العجلة والمحور بإنشاء أقراص متداخلة ثلاثية الأبعاد تدور تبعا لـ rotationAngle */}
              <g transform="translate(150, 110)">
                
                {/* 1. العجلة الخارجية الكبرى (R) */}
                {/* نستخدم التدوير تبعا للمستشعر الحركي */}
                <g transform={`rotate(${rotationAngle})`}>
                  {/* القرص الخارجي الكبير للعجلة */}
                  <circle cx="0" cy="0" r={wheelRadius * 5.5} fill="url(#wheelDiscGrad)" stroke="#38bdf8" strokeWidth="2" strokeDasharray="6,4" />
                  <circle cx="0" cy="0" r={wheelRadius * 5.5 - 4} fill="#0d1527" stroke="#0369a1" strokeWidth="1" />
                  
                  {/* خطوط القطر لبيان حركة الدوران الميكانيكية بوضوح */}
                  <line x1="0" y1={-wheelRadius * 5.5} x2="0" y2={wheelRadius * 5.5} stroke="#0284c7" strokeWidth="1" opacity="0.4" />
                  <line x1={-wheelRadius * 5.5} y1="0" x2={wheelRadius * 5.5} y2="0" stroke="#0284c7" strokeWidth="1" opacity="0.4" />
                </g>

                {/* حبل السحب للعجلة الكبرى يتدلى للأسفل من المماس الأيمن */}
                <line 
                  x1={wheelRadius * 5.5} 
                  y1="0" 
                  x2={wheelRadius * 5.5} 
                  y2={100 + (rotationAngle / 360) * 15} 
                  stroke="#fbbf24" 
                  strokeWidth="2" 
                />
                
                {/* يد سحب لقوة الجهد بالأسفل */}
                <g transform={`translate(${wheelRadius * 5.5}, ${100 + (rotationAngle / 360) * 15})`}>
                  <circle cx="0" cy="0" r="5" fill="#f59e0b" />
                  <text x="14" y="3" fill="#fbbf24" fontSize="7.5" fontWeight="bold">الجهد F</text>
                </g>

                {/* 2. المحور الصغير المتداخل متحد المركز (r) */}
                <g transform={`rotate(${-rotationAngle})`}>
                  <circle cx="0" cy="0" r={axleRadius * 6} fill="url(#axleDiscGrad)" stroke="#e11d48" strokeWidth="1.5" />
                  <circle cx="0" cy="0" r={axleRadius * 6 - 3} fill="#1e1b1c" stroke="#9f1239" strokeWidth="1" />
                  
                  {/* خطوط قطر ميكانيكية للمحور الصغير */}
                  <line x1="0" y1={-axleRadius * 6} x2="0" y2={axleRadius * 6} stroke="#be123c" strokeWidth="1" opacity="0.4" />
                </g>

                {/* حبل الثقل المعلق بالمحور الصغير يتدلى من المماس الأيسر ويرتفع مع الدوران */}
                <line 
                  x1={-axleRadius * 6} 
                  y1="0" 
                  x2={-axleRadius * 6} 
                  y2={80 - (rotationAngle / 360) * 25} 
                  stroke="#ef4444" 
                  strokeWidth="2" 
                />

                {/* المقاومة (الحمل المعلق بوزن) */}
                <g transform={`translate(${-axleRadius * 6}, ${80 - (rotationAngle / 360) * 25})`}>
                  <rect x="-10" y="0" width="20" height="18" fill="#1d4ed8" stroke="#1e40af" strokeWidth="1" rx="2" />
                  <text x="0" y="11" fill="#ffffff" fontSize="7" fontWeight="bold" textAnchor="middle">{load}N</text>
                </g>

                {/* برغي المركز المعدني */}
                <circle cx="0" cy="0" r="4" fill="#64748b" />
              </g>

              <defs>
                <linearGradient id="wheelDiscGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#0369a1" stopOpacity="0.1" />
                </linearGradient>
                <linearGradient id="axleDiscGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#f43f5e" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="#be123c" stopOpacity="0.1" />
                </linearGradient>
              </defs>
            </svg>

            {/* معايرة ميكانيكية */}
            <div className="absolute top-3 right-3 bg-slate-950/80 px-2.5 py-1.5 rounded-xl border border-slate-800 flex items-center gap-1">
              <span className="text-[9px] text-amber-400 font-bold">الفائدة الآلية للعجلة والمحور = نصف قطر العجلة R / نصف قطر المحور r</span>
            </div>

          </div>

          {/* التفسير العلمي الكلي ص ٤٦ */}
          <div className="w-full bg-[#111610] p-3 rounded-xl border border-[#4A6741]/10 text-center text-xs shadow-md font-semibold text-amber-300 leading-normal">
            {!isRotating && rotationAngle === 0 ? (
              "💡 توجيه الملاحظة ص ٤٦: اختر أقطار العجلة والمحور المطلوبين والأوزان، ثم دوّر العجلة لمراقبة تولد العزوم الدائرية المضاعفة."
            ) : (
              <p className="text-[11px] leading-relaxed">
                📊 برهان ص ٤٦: سحب الحمل {load} نيوتن المعلق بالمحور الصغير تطلب بذل جهد مقداره 
                <span className="text-rose-400 font-mono font-black mx-1">{effort} نيوتن</span> فقط على حبل العجلة الكبرى. 
                يرجع هذا التوفير الهائل للعزوم الدائرية؛ حيث تمنحنا هندسة الأقطار ميزة آلية تبلغ 
                <span className="text-emerald-400 font-mono font-black mx-1">{(wheelRadius / axleRadius).toFixed(2)}x</span>، 
                فبذلنا طاقة سحب بسيطة على محيط دوران العجلة الأوسع لتكبير العزم الميكانيكي داخل أسطوانة المحور.
              </p>
            )}
          </div>

          {/* جدول كراسة رصد الأنشطة ص ٤٦ */}
          <div className="w-full pt-1 border-t border-slate-800/80">
            <span className="text-[10px] text-slate-400 font-bold block mb-1 flex items-center gap-1 justify-end">
              <Database className="w-3 h-3 text-emerald-400" /> جدول رصد كراسة العجلة والمحور ص ٤٦
            </span>
            <div className="max-h-24 overflow-y-auto text-[8px] font-mono border border-slate-900 rounded-lg bg-slate-950 p-1 shadow-inner">
              <div className="grid grid-cols-7 text-slate-500 pb-0.5 border-b border-slate-900 font-bold text-center">
                <span>نصف قطر العجلة R</span>
                <span>نصف قطر المحور r</span>
                <span>الحمل المرفوع L</span>
                <span>قوة الجهد F</span>
                <span>المكسب الآلي IMA</span>
                <span>نسبة وفر الجهد</span>
                <span>الاستدلال الميكانيكي ص٤٦</span>
              </div>
              {measurementLog.length === 0 ? (
                <div className="text-center py-2 text-slate-600 font-sans font-medium text-[9px]">لم يتم رصد نتائج بعد. اختبر توليفات مختلفة من الأقطار لتوثيق قوانين العزوم الدائرية.</div>
              ) : (
                measurementLog.map((log) => (
                  <div key={log.id} className="grid grid-cols-7 text-center text-slate-300 py-1 border-b border-slate-900/30 items-center font-sans font-semibold">
                    <span className="text-sky-400 font-bold font-mono text-[8.5px]">{log.wheelSize}</span>
                    <span className="text-amber-500 font-bold font-mono text-[8.5px]">{log.axleSize}</span>
                    <span className="text-emerald-400 font-mono text-[8px]">{log.loadForce}</span>
                    <span className="text-rose-400 font-mono text-[8px] font-black">{log.effortForce}</span>
                    <span className="text-cyan-400 font-mono text-[8px] font-bold">{log.mechanicalAdvantage}</span>
                    <span className="text-amber-400 font-mono text-[8px]">{( (1 - parseFloat(log.effortForce) / parseFloat(log.loadForce)) * 100).toFixed(0)}%</span>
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
