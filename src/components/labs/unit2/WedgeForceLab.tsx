import React, { useState, useEffect } from 'react';
import { Database, Activity, ClipboardCheck, Layers, HelpCircle, RefreshCw } from 'lucide-react';

interface WedgeForceLabProps {
  onComplete: () => void;
}

interface WedgeLogEntry {
  id: string;
  angleValue: string;
  wedgeType: string;
  inputForce: string;
  lateralSplittingForce: string;
  mechanicalAdvantage: string;
  inference: string;
}

export const WedgeForceLab: React.FC<WedgeForceLabProps> = ({ onComplete }) => {
  const [angle, setAngle] = useState<number>(15); // degrees
  const [isSplitting, setIsSplitting] = useState<boolean>(false);
  const [splitProgress, setSplitProgress] = useState<number>(0);
  const [splittingForce, setSplittingForce] = useState<number>(38.6); // output lateral force
  const [measurementLog, setMeasurementLog] = useState<Array<WedgeLogEntry>>([]);

  useEffect(() => {
    // قانون الميكانيكا للإسفين: القوة الجانبية = القوة الرأسية / جايب الزاوية (f_lat = f_in / sin(theta))
    const angleRad = (angle * Math.PI) / 180;
    const force = 10 / Math.sin(angleRad);
    setSplittingForce(Number(force.toFixed(1)));
  }, [angle]);

  const handleSplit = () => {
    setIsSplitting(true);
    setSplitProgress(0);
    const interval = setInterval(() => {
      setSplitProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          setIsSplitting(false);

          // تدوين فوري للبيانات في كراسة الأنشطة ص ٥٢
          const ma = (splittingForce / 10).toFixed(1);
          const newEntry: WedgeLogEntry = {
            id: Math.random().toString(36).substr(2, 9),
            angleValue: `${angle}°`,
            wedgeType: angle === 15 ? 'إسفين حاد نحيف' : angle === 30 ? 'إسفين متوسط' : 'إسفين عريض متين',
            inputForce: '10 نيوتن',
            lateralSplittingForce: `${splittingForce} نيوتن`,
            mechanicalAdvantage: `${ma}x`,
            inference: angle === 15 
              ? 'تضاعف جبار للقوة الجانبية؛ يسهل الفلق جداً' 
              : angle === 30 
              ? 'توزيع معتدل ومناسب لأغلب أنواع القطع الخشبي' 
              : 'مقاومة عالية وضياع للميزة؛ يحتاج ضربات بالغة العنف'
          };

          if (!measurementLog.some(item => item.angleValue === newEntry.angleValue)) {
            const updated = [...measurementLog, newEntry];
            setMeasurementLog(updated);
            if (updated.length >= 2) {
              onComplete();
            }
          }

          return 100;
        }
        return p + 10;
      });
    }, 80);
  };

  const handleResetLab = () => {
    setAngle(15);
    setIsSplitting(false);
    setSplitProgress(0);
    setMeasurementLog([]);
  };

  return (
    <div className="space-y-4 w-full text-right bg-[#141813] p-5 rounded-2xl border border-[#4A6741]/30 shadow-2xl" id="lab-wedge-force">
      
      {/* ترويسة التجربة */}
      <div className="flex items-center gap-3 border-b border-[#4A6741]/30 pb-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#4A6741]/40 to-emerald-900/20 flex items-center justify-center border border-[#4A6741]/40 shadow-inner">
          <span className="text-2xl text-emerald-400">🪓</span>
        </div>
        <div>
          <h4 className="text-sm font-black text-emerald-400 tracking-wide">القياس المخبري لقوى الشق وميكانيكية الرأس في الإسفين الصلب (ص ٥٢)</h4>
          <p className="text-[11px] text-slate-400">تحقق ميكانيكياً من أن زاوية رأس الإسفين هي المسؤولة عن تحويل كبس القوة الرأسية إلى طاقة تفرقة عملاقة وتفجير تماسك الألياف الصلبة.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        
        {/* التحكم بالزاوية */}
        <div className="lg:col-span-5 bg-[#1A2219] p-4 rounded-xl border border-[#4A6741]/20 flex flex-col justify-between gap-4 shadow-lg">
          <div className="space-y-4">
            
            <div>
              <span className="text-[11px] text-[#A3B899] font-bold block mb-2">⚙️ حدد زاوية انحراف وميل الإسفين المعدني:</span>
              <div className="flex flex-col gap-2">
                
                <button
                  type="button"
                  onClick={() => setAngle(15)}
                  disabled={isSplitting}
                  className={`py-3 px-3 rounded-xl text-xs font-black transition-all border flex items-center justify-between text-right ${
                    angle === 15
                      ? 'bg-gradient-to-r from-emerald-700 to-emerald-600 text-white border-emerald-400 shadow-md'
                      : 'bg-[#0F140E] text-slate-300 border-slate-900 hover:text-slate-100'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span className="text-base">⚔️</span>
                    <span>زاوية حادة بالغة النحافة (15°)</span>
                  </span>
                  <span className="text-[9px] text-emerald-400">MA = 3.9</span>
                </button>

                <button
                  type="button"
                  onClick={() => setAngle(30)}
                  disabled={isSplitting}
                  className={`py-3 px-3 rounded-xl text-xs font-black transition-all border flex items-center justify-between text-right ${
                    angle === 30
                      ? 'bg-gradient-to-r from-amber-600 to-amber-500 text-slate-950 border-amber-400 shadow-md'
                      : 'bg-[#0F140E] text-slate-300 border-slate-900 hover:text-slate-100'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span className="text-base">🗡️</span>
                    <span>زاوية متوسطة الشق المتوازنة (30°)</span>
                  </span>
                  <span className="text-[9px] text-amber-400">MA = 2.0</span>
                </button>

                <button
                  type="button"
                  onClick={() => setAngle(45)}
                  disabled={isSplitting}
                  className={`py-3 px-3 rounded-xl text-xs font-black transition-all border flex items-center justify-between text-right ${
                    angle === 45
                      ? 'bg-gradient-to-r from-rose-700 to-rose-600 text-white border-rose-400 shadow-md'
                      : 'bg-[#0F140E] text-slate-300 border-slate-900 hover:text-slate-100'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span className="text-base">🪓</span>
                    <span>زاوية عريضة ومنفرجة (45°)</span>
                  </span>
                  <span className="text-[9px] text-rose-400">MA = 1.4</span>
                </button>

              </div>
            </div>

            {/* تشغيل القياس */}
            <div className="pt-1 flex gap-2">
              <button
                type="button"
                onClick={handleSplit}
                disabled={isSplitting}
                className="flex-1 bg-gradient-to-b from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-slate-950 text-xs font-black py-3 rounded-xl transition-all shadow-md flex items-center justify-center gap-1"
              >
                {isSplitting ? 'جاري كبس الإسفين وفلق ألياف الخشب... 🔄' : 'اضغط المكبس وكبّس الإسفين بقوة رأسية ⚡'}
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

          {/* لوحة القراءات */}
          <div className="bg-[#0F140E] p-3 rounded-xl border border-[#4A6741]/10 text-xs text-slate-300 space-y-1.5">
            <span className="text-[10px] text-slate-400 font-bold block mb-1 flex items-center gap-1 justify-end">
              <Layers className="w-3.5 h-3.5 text-rose-500" /> لوحة فحص النواقل والمستويات:
            </span>
            <div className="grid grid-cols-2 gap-y-1.5 text-left font-mono text-[11px] border-t border-slate-900/50 pt-1.5">
              <span className="text-slate-500 text-right font-sans">قوة الكبس الرأسية (Input):</span>
              <span className="text-emerald-400 font-bold">10 نيوتن</span>
              
              <span className="text-slate-500 text-right font-sans">زاوية الإسفين المطبقة:</span>
              <span className="text-cyan-400 font-bold">{angle}°</span>
              
              <span className="text-slate-500 text-right font-sans">معامل مضاعفة القوة الجانبية:</span>
              <span className="text-emerald-400 font-black">{(splittingForce / 10).toFixed(2)}x</span>

              <span className="text-slate-500 text-right font-sans">قوة الشق الجانبية الكلية:</span>
              <span className="text-rose-400 font-black text-xs">{splittingForce} نيوتن</span>
            </div>
          </div>

        </div>

        {/* اللوحة اليسرى: مسرح المحاكاة ثلاثي الأبعاد بالـ SVG */}
        <div className="lg:col-span-7 bg-[#0D110C] p-4 rounded-xl border border-[#4A6741]/20 flex flex-col justify-between gap-4 shadow-inner relative overflow-hidden min-h-[380px]">
          
          <div className="relative w-full h-72 bg-gradient-to-b from-[#040604] via-[#091107] to-[#111610] rounded-xl border border-[#212B1E] overflow-hidden flex items-center justify-center shadow-2xl">
            
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 300 240" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* طاولة المعمل */}
              <polygon points="10,210 290,210 270,235 30,235" fill="#1e293b" opacity="0.1" />
              <line x1="5" y1="210" x2="295" y2="210" stroke="#4a5568" strokeWidth="1.5" opacity="0.3" />

              {/* قالب الخشب الصلب ينقسم لفلقتين تبتعدان عن الوسط تبعا لـ progress */}
              <g>
                {/* الفلقة اليسرى من الخشب */}
                <path 
                  d={`M ${110 - (splitProgress / 100) * 16} 140 L 50 140 L 50 200 L ${110 - (splitProgress / 100) * 16} 200 Z`} 
                  fill="url(#woodGrainL)" 
                  stroke="#78350f" 
                  strokeWidth="1.5"
                  className="transition-all duration-75"
                />
                
                {/* الفلقة اليمنى من الخشب */}
                <path 
                  d={`M ${190 + (splitProgress / 100) * 16} 140 L 250 140 L 250 200 L ${190 + (splitProgress / 100) * 16} 200 Z`} 
                  fill="url(#woodGrainR)" 
                  stroke="#78350f" 
                  strokeWidth="1.5"
                  className="transition-all duration-75"
                />
              </g>

              {/* الإسفين الفولاذي المجسم ينزل لأسفل من الوسط */}
              {/* يتغير شكل الإسفين وعرضه تبعاً للزاوية المحددة */}
              <g 
                transform={`translate(150, ${100 + (splitProgress / 100) * 50})`} 
                className="transition-all duration-75"
              >
                {/* الإسفين المعدني */}
                <polygon 
                  points={
                    angle === 15 
                      ? '-8,-20 8,-20 0,25' 
                      : angle === 30 
                      ? '-15,-20 15,-20 0,25' 
                      : '-22,-20 22,-20 0,25'
                  } 
                  fill="url(#steelWedgeGrad)" 
                  stroke="#94a3b8" 
                  strokeWidth="1" 
                />
                <line x1="0" y1="-20" x2="0" y2="25" stroke="#cbd5e1" strokeWidth="1" opacity="0.4" />

                {/* ناقل قوة كبس رأسية لأسفل */}
                <line x1="0" y1="-34" x2="0" y2="-22" stroke="#fbbf24" strokeWidth="3.5" markerEnd="url(#arrow)" />
                <circle cx="0" cy="-38" r="4" fill="#fbbf24" />
              </g>

              {/* نواقل القوى الجانبية (الألياف تنشق جانباً) */}
              {isSplitting && (
                <g className="animate-pulse">
                  {/* يسار */}
                  <line x1="120" y1="170" x2="80" y2="170" stroke="#ef4444" strokeWidth="2.5" />
                  <polygon points="80,170 86,166 86,174" fill="#ef4444" />
                  <text x="100" y="162" fill="#ef4444" fontSize="8" fontWeight="bold" textAnchor="middle">{splittingForce}N</text>

                  {/* يمين */}
                  <line x1="180" y1="170" x2="220" y2="170" stroke="#ef4444" strokeWidth="2.5" />
                  <polygon points="220,170 214,166 214,174" fill="#ef4444" />
                  <text x="200" y="162" fill="#ef4444" fontSize="8" fontWeight="bold" textAnchor="middle">{splittingForce}N</text>
                </g>
              )}

              <defs>
                <linearGradient id="steelWedgeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#cbd5e1" />
                  <stop offset="50%" stopColor="#64748b" />
                  <stop offset="100%" stopColor="#334155" />
                </linearGradient>
                <linearGradient id="woodGrainL" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#b45309" />
                  <stop offset="100%" stopColor="#78350f" />
                </linearGradient>
                <linearGradient id="woodGrainR" x1="100%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#b45309" />
                  <stop offset="100%" stopColor="#78350f" />
                </linearGradient>
              </defs>
            </svg>

            {/* وهج معامل الشق الفائق */}
            <div className="absolute bottom-4 left-4 bg-slate-950/80 px-2.5 py-1.5 rounded-xl border border-slate-800 flex items-center gap-1">
              <span className="text-[9px] text-amber-400 font-bold">الفائدة الميكانيكية = طول المائل / سمك الرأس</span>
            </div>

          </div>

          {/* التفسير والبرهان ص ٥٢ */}
          <div className="w-full bg-[#111610] p-3 rounded-xl border border-[#4A6741]/10 text-center text-xs shadow-md font-semibold text-amber-300 leading-normal">
            {splitProgress < 100 ? (
              "💡 توجيه الملاحظة ص ٥٢: انقر على زر كبس المكبس لمشاهدة كيف يفجر الإسفين الألياف الخشبية وينشر قوى الدفع الجانبية."
            ) : (
              <p className="text-[11px] leading-relaxed">
                📊 برهان ص ٥٢: تطبيق قوة كبس 10 نيوتن على إسفين بزاوية 
                <span className="text-white font-mono font-bold mx-1">{angle}°</span> 
                أنتج قوة شق جانبية هائلة تعادل 
                <span className="text-rose-400 font-mono font-black mx-1">{splittingForce} نيوتن</span>. 
                {angle === 15 
                  ? " إن النحافة البالغة للإسفين تجعل ميله منخفضاً جداً، مما يمنحه ميزة ميكانيكية استثنائية (3.9x) تفلق أعتى ألياف الأشجار بيسر شديد." 
                  : " ونظراً لاتساع زاوية الإسفين تقل الميزة الميكانيكية، فنحتاج لجهد رأسي جبار للحصول على نفس قوة الفلق الجانبية."}
              </p>
            )}
          </div>

          {/* جدول كراسة رصد الأنشطة ص ٥٢ */}
          <div className="w-full pt-1 border-t border-slate-800/80">
            <span className="text-[10px] text-slate-400 font-bold block mb-1 flex items-center gap-1 justify-end">
              <Database className="w-3 h-3 text-emerald-400" /> جدول رصد كراسة الإسفين وقوى الشق الجانبية ص ٥٢
            </span>
            <div className="max-h-24 overflow-y-auto text-[8px] font-mono border border-slate-900 rounded-lg bg-slate-950 p-1 shadow-inner">
              <div className="grid grid-cols-7 text-slate-500 pb-0.5 border-b border-slate-900 font-bold text-center">
                <span>زاوية الرأس</span>
                <span>نوع الإسفين</span>
                <span>القوة الرأسية المكبوسة</span>
                <span>قوة الشق الجانبية</span>
                <span>الميزة الآلية MA</span>
                <span>مسافة التفرقة</span>
                <span>الاستدلال الميكانيكي ص٥٢</span>
              </div>
              {measurementLog.length === 0 ? (
                <div className="text-center py-2 text-slate-600 font-sans font-medium text-[9px]">لم يتم رصد قراءات بعد. غير زاوية الإسفين لتوثيق قانون تحويل القوى الميكانيكية.</div>
              ) : (
                measurementLog.map((log) => (
                  <div key={log.id} className="grid grid-cols-7 text-center text-slate-300 py-1 border-b border-slate-900/30 items-center font-sans font-semibold">
                    <span className="text-amber-400 font-bold text-[8.5px]">{log.angleValue}</span>
                    <span className="text-slate-400 font-mono text-[8px]">{log.wedgeType}</span>
                    <span className="text-emerald-400 font-mono text-[8px]">{log.inputForce}</span>
                    <span className="text-rose-400 font-mono text-[8px] font-black">{log.lateralSplittingForce}</span>
                    <span className="text-cyan-400 font-mono text-[8px] font-bold">{log.mechanicalAdvantage}</span>
                    <span className="text-slate-400 font-mono text-[8px]">16 ملم</span>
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
