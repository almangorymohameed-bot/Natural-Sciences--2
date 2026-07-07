import React, { useState, useEffect } from 'react';
import { Database, Activity, ClipboardCheck, Layers, HelpCircle, RefreshCw, Scale } from 'lucide-react';

interface LeverPrinciplesLabProps {
  onComplete: () => void;
}

interface LeverLogEntry {
  id: string;
  leverType: string;
  loadForce: string;
  loadArm: string;
  effortArm: string;
  requiredEffort: string;
  torqueLoad: string;
  torqueEffort: string;
  inference: string;
}

export const LeverPrinciplesLab: React.FC<LeverPrinciplesLabProps> = ({ onComplete }) => {
  const [leverClass, setLeverClass] = useState<1 | 2 | 3>(1);
  const [effortArm, setEffortArm] = useState<number>(40); // cm
  const [loadArm, setLoadArm] = useState<number>(20); // cm
  const [load, setLoad] = useState<number>(10); // N
  const [effortNeeded, setEffortNeeded] = useState<number>(5); // N
  const [measurementLog, setMeasurementLog] = useState<Array<LeverLogEntry>>([]);
  const [isBalanced, setIsBalanced] = useState<boolean>(false);

  useEffect(() => {
    // قانون الروافع: القوة × ذراعها = المقاومة × ذراعها
    let force = 0;
    if (leverClass === 1) {
      force = (load * loadArm) / effortArm;
    } else if (leverClass === 2) {
      // المقاومة بالمنتصف. ذراع القوة أكبر دائماً من ذراع المقاومة
      // للتصميم: ذراع القوة ثابت عند 50 سم وذراع المقاومة متغير
      force = (load * loadArm) / 50;
    } else {
      // القوة بالمنتصف. ذراع المقاومة أكبر دائماً من ذراع القوة
      // للتصميم: ذراع المقاومة ثابت عند 50 سم وذراع القوة متغير
      force = (load * 50) / effortArm;
    }
    setEffortNeeded(Number(force.toFixed(1)));
    setIsBalanced(false);
  }, [leverClass, effortArm, loadArm, load]);

  const handleApplyForce = () => {
    setIsBalanced(true);
    
    // تدوين فوري لبيانات التلميذ بكراسة العلوم ص ٣٢
    const torqueL = load * (leverClass === 3 ? 50 : loadArm);
    const torqueE = effortNeeded * (leverClass === 2 ? 50 : effortArm);
    
    const newEntry: LeverLogEntry = {
      id: Math.random().toString(36).substr(2, 9),
      leverType: leverClass === 1 ? 'النوع الأول (أرجوحة)' : leverClass === 2 ? 'النوع الثاني (عربة)' : 'النوع الثالث (ملقط)',
      loadForce: `${load} نيوتن`,
      loadArm: `${leverClass === 3 ? 50 : loadArm} سم`,
      effortArm: `${leverClass === 2 ? 50 : effortArm} سم`,
      requiredEffort: `${effortNeeded} نيوتن`,
      torqueLoad: `${torqueL.toFixed(0)} N.cm`,
      torqueEffort: `${torqueE.toFixed(0)} N.cm`,
      inference: effortNeeded < load 
        ? 'توفر الجهد (القوة < المقاومة)' 
        : 'لا توفر الجهد، تكتسب دقة أو مسافة'
    };

    if (!measurementLog.some(item => item.leverType === newEntry.leverType && item.loadArm === newEntry.loadArm && item.effortArm === newEntry.effortArm)) {
      const updated = [...measurementLog, newEntry];
      setMeasurementLog(updated);
      if (updated.length >= 2) {
        onComplete();
      }
    }
  };

  const handleResetLab = () => {
    setLeverClass(1);
    setEffortArm(40);
    setLoadArm(20);
    setLoad(10);
    setIsBalanced(false);
    setMeasurementLog([]);
  };

  return (
    <div className="space-y-4 w-full text-right bg-[#141813] p-5 rounded-2xl border border-[#4A6741]/30 shadow-2xl" id="lab-lever-principles">
      
      {/* ترويسة المعمل التفاعلية الفائقة ص ٣٢ */}
      <div className="flex items-center gap-3 border-b border-[#4A6741]/30 pb-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#4A6741]/40 to-emerald-900/20 flex items-center justify-center border border-[#4A6741]/40 shadow-inner">
          <span className="text-2xl text-emerald-400">⚖️</span>
        </div>
        <div>
          <h4 className="text-sm font-black text-emerald-400 tracking-wide">التحقق التجريبي من قانون الروافع الميكانيكي وعزوم القوى (ص ٣٢)</h4>
          <p className="text-[11px] text-slate-400">تحقق ميكانيكياً من أن القوة × ذراعها = المقاومة × ذراعها، واختبر الميزة الميكانيكية لكل صنف من الأنواع الثلاثة للروافع.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        
        {/* اللوحة اليمنى: أدوات التحكم والمؤشرات */}
        <div className="lg:col-span-5 bg-[#1A2219] p-4 rounded-xl border border-[#4A6741]/20 flex flex-col justify-between gap-4 shadow-lg">
          <div className="space-y-4">
            
            {/* اختيار نوع الرافعة */}
            <div>
              <span className="text-[11px] text-[#A3B899] font-bold block mb-2">🏷️ حدد نوع الرافعة الميكانيكية للتحليل:</span>
              <div className="grid grid-cols-3 gap-2">
                {[1, 2, 3].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => {
                      setLeverClass(num as any);
                      if (num === 2) { setEffortArm(50); setLoadArm(20); }
                      if (num === 3) { setEffortArm(20); setLoadArm(50); }
                    }}
                    className={`py-2.5 px-1 rounded-xl text-[11px] font-black transition-all border duration-300 flex flex-col items-center gap-0.5 ${
                      leverClass === num 
                        ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 border-amber-400 shadow-md' 
                        : 'bg-[#0F140E] text-slate-400 border-slate-900 hover:text-slate-100'
                    }`}
                  >
                    <span>النوع {num === 1 ? 'الأول' : num === 2 ? 'الثاني' : 'الثالث'}</span>
                    <span className="text-[9px] opacity-75">{num === 1 ? 'نقطة الوسط' : num === 2 ? 'الحمل بالوسط' : 'القوة بالوسط'}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* ذراع القوة */}
            <div>
              <div className="flex justify-between items-center text-xs mb-1.5">
                <span className="text-slate-300 font-bold">📏 طول ذراع القوة المؤثرة ($d_1$):</span>
                <span className="text-emerald-400 font-mono font-black bg-slate-950 px-2 py-0.5 rounded border border-emerald-950/40">
                  {leverClass === 2 ? 50 : effortArm} سم
                </span>
              </div>
              <input
                type="range"
                min="10"
                max="50"
                step="5"
                value={effortArm}
                disabled={leverClass === 2}
                onChange={(e) => setEffortArm(Number(e.target.value))}
                className="w-full accent-emerald-500 h-1.5 bg-slate-950 rounded cursor-pointer disabled:opacity-40"
              />
            </div>

            {/* ذراع المقاومة */}
            <div>
              <div className="flex justify-between items-center text-xs mb-1.5">
                <span className="text-slate-300 font-bold">📏 طول ذراع المقاومة والحمل ($d_2$):</span>
                <span className="text-rose-400 font-mono font-black bg-slate-950 px-2 py-0.5 rounded border border-rose-950/40">
                  {leverClass === 3 ? 50 : loadArm} / 50 سم
                </span>
              </div>
              <input
                type="range"
                min="10"
                max="50"
                step="5"
                value={loadArm}
                disabled={leverClass === 3}
                onChange={(e) => setLoadArm(Number(e.target.value))}
                className="w-full accent-rose-500 h-1.5 bg-slate-950 rounded cursor-pointer disabled:opacity-40"
              />
            </div>

            {/* مقدار الحمل المقاوم */}
            <div>
              <div className="flex justify-between items-center text-xs mb-1.5">
                <span className="text-slate-300 font-bold">🗳️ مقدار ثقل المقاومة (الحمل $R$):</span>
                <span className="text-amber-400 font-mono font-black bg-slate-950 px-2 py-0.5 rounded border border-amber-950/40">{load} نيوتن</span>
              </div>
              <input
                type="range"
                min="10"
                max="50"
                step="5"
                value={load}
                onChange={(e) => setLoad(Number(e.target.value))}
                className="w-full accent-amber-500 h-1.5 bg-slate-950 rounded cursor-pointer"
              />
            </div>

            {/* أزرار التشغيل والتصفير */}
            <div className="pt-1 flex gap-2">
              <button
                type="button"
                onClick={handleApplyForce}
                className="flex-1 bg-gradient-to-b from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-slate-950 text-xs font-black py-3 rounded-xl transition-all shadow-md active:scale-[0.99] flex items-center justify-center gap-1"
              >
                تطبيق القوة وإثبات الاتزان وعزم الدوران ⚡
              </button>

              <button
                type="button"
                onClick={handleResetLab}
                title="إعادة تهيئة المعمل"
                className="p-3 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-xl text-slate-400 hover:text-slate-200 transition"
              >
                <RefreshCw className="h-4 w-4" />
              </button>
            </div>

          </div>

          {/* صندوق المعطيات الفسيولوجية الفورية */}
          <div className="bg-[#0F140E] p-3 rounded-xl border border-[#4A6741]/10 text-xs text-slate-300 space-y-1.5">
            <span className="text-[10px] text-slate-400 font-bold block mb-1 flex items-center gap-1 justify-end">
              <Layers className="w-3.5 h-3.5 text-emerald-400" /> عزوم الدوران والقوة المطلوبة:
            </span>
            <div className="grid grid-cols-2 gap-y-1.5 text-left font-mono text-[11px] border-t border-slate-900/50 pt-1.5">
              <span className="text-slate-500 text-right font-sans">القوة اللازمة للاتزان (Effort):</span>
              <span className="text-emerald-400 font-bold">{effortNeeded} نيوتن</span>
              
              <span className="text-slate-500 text-right font-sans">عزم المقاومة (Load Torque):</span>
              <span className="text-rose-400 font-bold">{(load * (leverClass === 3 ? 50 : loadArm)).toFixed(0)} N.cm</span>
              
              <span className="text-slate-500 text-right font-sans">عزم القوة (Effort Torque):</span>
              <span className="text-emerald-400 font-bold">{(effortNeeded * (leverClass === 2 ? 50 : effortArm)).toFixed(0)} N.cm</span>

              <span className="text-slate-500 text-right font-sans">الميزة الميكانيكية (MA):</span>
              <span className="text-amber-400 font-black">{(load / effortNeeded).toFixed(2)}</span>
            </div>
          </div>

        </div>

        {/* اللوحة اليسرى: مسرح المحاكاة الحركي ثلاثي الأبعاد بالـ SVG */}
        <div className="lg:col-span-7 bg-[#0D110C] p-4 rounded-xl border border-[#4A6741]/20 flex flex-col justify-between gap-4 shadow-inner relative overflow-hidden min-h-[380px]">
          
          <div className="relative w-full h-72 bg-gradient-to-b from-[#040604] via-[#091107] to-[#111610] rounded-xl border border-[#212B1E] overflow-hidden flex items-center justify-center shadow-2xl">
            
            {/* المحاكاة الحية لمسرح الروافع المجسم */}
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 300 240" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* أرضية معمل الفيزياء ثلاثية الأبعاد */}
              <polygon points="10,210 290,210 270,235 30,235" fill="#1e293b" opacity="0.1" />
              <line x1="5" y1="210" x2="295" y2="210" stroke="#4a5568" strokeWidth="1.5" opacity="0.3" />

              {/* تحديد موقع نقطة الارتكاز والعتلة والكتل تبعا للنوع */}
              {/* محور الدوران (الارتكاز): الأول في المنتصف (150)، الثاني عند الطرف الأيسر (50)، الثالث عند الطرف الأيمن (250) */}
              {/* عتلة الرافعة - لوحة قياس فولاذية ثلاثية الأبعاد */}
              {/* زاوية ميلان الرافعة عند تشغيلها للاتزان */}
              <g transform={isBalanced ? "rotate(-4, 150, 140)" : "rotate(3, 150, 140)"} className="transition-transform duration-1000 ease-in-out">
                {/* قضيب الرافعة المعدني المدرج */}
                <rect x="40" y="136" width="220" height="8" rx="2" fill="url(#metalBarGrad)" stroke="#475569" strokeWidth="1" />
                <line x1="40" y1="140" x2="260" y2="140" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="6,4" />

                {/* ثقوب الترقيم والتدريج المدرج */}
                {[50, 70, 90, 110, 130, 150, 170, 190, 210, 230, 250].map((cx, i) => (
                  <circle key={i} cx={cx} cy="140" r="1.5" fill="#000000" opacity="0.6" />
                ))}

                {/* كتلة الحمل المقاوم R */}
                {/* موقع الحمل يعتمد على نوع الرافعة */}
                <g transform={
                  leverClass === 1 
                    ? `translate(${150 + loadArm * 2}, 144)` 
                    : leverClass === 2 
                    ? `translate(${50 + loadArm * 2}, 144)` 
                    : `translate(250, 144)`
                } className="transition-all duration-700">
                  {/* كتلة حديدية ثلاثية الأبعاد حمراء اللون */}
                  <polygon points="-12,0 12,0 8,24 -8,24" fill="#ef4444" stroke="#f87171" strokeWidth="1" />
                  <polygon points="-12,0 12,0 0,-6" fill="#b91c1c" />
                  {/* خطاف التعليق */}
                  <path d="M0,0 L0,-12 C0,-16 4,-16 4,-12" stroke="#e2e8f0" strokeWidth="1.5" fill="none" />
                  <text x="0" y="16" fill="#ffffff" fontSize="7" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">{load}N</text>
                </g>

                {/* كفة القوة المؤثرة E */}
                {/* موقع القوة يعتمد على نوع الرافعة */}
                <g transform={
                  leverClass === 1 
                    ? `translate(${150 - effortArm * 2}, 144)` 
                    : leverClass === 2 
                    ? `translate(250, 144)` 
                    : `translate(${250 - effortArm * 2}, 144)`
                } className="transition-all duration-700">
                  {/* كفة معلقة أو ثقل لونه أخضر مميز للقوة المطبقة */}
                  <polygon points="-10,0 10,0 6,20 -6,20" fill="#10b981" stroke="#34d399" strokeWidth="1" />
                  <polygon points="-10,0 10,0 0,-5" fill="#047857" />
                  {/* خطاف التعليق */}
                  <path d="M0,0 L0,-12 C0,-16 4,-16 4,-12" stroke="#e2e8f0" strokeWidth="1.5" fill="none" />
                  <text x="0" y="14" fill="#ffffff" fontSize="7" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">{effortNeeded}N</text>
                </g>
              </g>

              {/* الارتكاز الثابت (المجسم المثلثي) */}
              {/* يعتمد موقعه على نوع الرافعة */}
              <g transform={
                leverClass === 1 
                  ? "translate(150, 142)" 
                  : leverClass === 2 
                  ? "translate(46, 142)" 
                  : "translate(254, 142)"
              } className="transition-all duration-700">
                {/* هرم ارتكاز ميكانيكي بلون برونزي ثلاثي أبعاد */}
                <polygon points="0,0 -16,36 16,36" fill="url(#bronzeGrad)" stroke="#b45309" strokeWidth="1.5" />
                <polygon points="0,0 16,36 8,38" fill="#78350f" opacity="0.5" />
                <circle cx="0" cy="0" r="3" fill="#fbbf24" stroke="#78350f" strokeWidth="1" />
                <text x="0" y="48" fill="#fbbf24" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">الارتكاز</text>
              </g>

              <defs>
                <linearGradient id="metalBarGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#cbd5e1" />
                  <stop offset="50%" stopColor="#64748b" />
                  <stop offset="100%" stopColor="#334155" />
                </linearGradient>
                <linearGradient id="bronzeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#f59e0b" />
                  <stop offset="100%" stopColor="#78350f" />
                </linearGradient>
              </defs>
            </svg>

            {/* تلميحات الرافعة النشطة في الأعلى */}
            <div className="absolute top-3 left-3 bg-slate-950/80 px-2.5 py-1.5 rounded-xl border border-slate-800 flex items-center gap-1">
              <span className="text-[9px] text-amber-400 font-bold">
                {leverClass === 1 ? 'نقطة الارتكاز بالمنتصف (توفر الجهد أحياناً)' :
                 leverClass === 2 ? 'المقاومة بالمنتصف (توفر الجهد دائماً ⚡)' :
                 'القوة بالمنتصف (لا توفر الجهد أبداً، تكتسب دقة)'}
              </span>
            </div>

          </div>

          {/* التفسير العلمي العميق والبرهان ص ٣٢ */}
          <div className="w-full bg-[#111610] p-3 rounded-xl border border-[#4A6741]/10 text-center text-xs shadow-md font-semibold text-amber-300 leading-normal">
            {!isBalanced ? (
              "💡 توجيه الملاحظة ص ٣٢: قبل تطبيق القوة، تأكد من قياس أطوال الأذرع بدقة بالمخبار لضمان قانون الاتزان الدوراني."
            ) : (
              <p className="text-[11px] leading-relaxed">
                📊 برهان الاتزان ص ٣٢: يتضح توازن الرافعة حسابياً نتيجة تعادل عزم الدوران على الطرفين: 
                <span className="text-white font-mono font-bold mx-1">
                  ({effortNeeded} N × {leverClass === 2 ? 50 : effortArm} cm) = ({load} N × {leverClass === 3 ? 50 : loadArm} cm) = {((leverClass === 3 ? load * 50 : load * loadArm)).toFixed(0)} N.cm
                </span>. 
                {leverClass === 2 
                  ? " الرافعة من النوع الثاني ذات فائدة آلية جبارة دوماً، لأن ذراع القوة أكبر من ذراع المقاومة." 
                  : leverClass === 3 
                  ? " الرافعة من النوع الثالث تتطلب قوة إدخال أكبر من الحمل، ولكنها تضاعف الدقة والسرعة."
                  : " الرافعة من النوع الأول متوازنة تماماً وتغير اتجاه القوة بمرونة عالية."}
              </p>
            )}
          </div>

          {/* جدول كراسة رصد الأنشطة ص ٣٢ */}
          <div className="w-full pt-1 border-t border-slate-800/80">
            <span className="text-[10px] text-slate-400 font-bold block mb-1 flex items-center gap-1 justify-end">
              <Database className="w-3 h-3 text-emerald-400" /> جدول رصد كراسة الروافع والعزوم ص ٣٢
            </span>
            <div className="max-h-24 overflow-y-auto text-[8px] font-mono border border-slate-900 rounded-lg bg-slate-950 p-1 shadow-inner">
              <div className="grid grid-cols-9 text-slate-500 pb-0.5 border-b border-slate-900 font-bold text-center">
                <span>الصنف</span>
                <span>المقاومة R</span>
                <span>ذراع المقاومة</span>
                <span>ذراع القوة</span>
                <span>القوة اللازمة</span>
                <span>عزم المقاومة</span>
                <span>عزم القوة</span>
                <span>مؤشر الميزة</span>
                <span>الاستدلال المنهجي ص٣٢</span>
              </div>
              {measurementLog.length === 0 ? (
                <div className="text-center py-2 text-slate-600 font-sans font-medium text-[9px]">لم يتم رصد عزوم بعد. اختبر ميزتين مختلفتين لتوثيق قانون الروافع بنجاح.</div>
              ) : (
                measurementLog.map((log) => (
                  <div key={log.id} className="grid grid-cols-9 text-center text-slate-300 py-1 border-b border-slate-900/30 items-center font-sans font-semibold">
                    <span className="text-amber-400 font-bold text-[8px]">{log.leverType}</span>
                    <span className="text-emerald-400 font-mono text-[8px]">{log.loadForce}</span>
                    <span className="text-slate-400 font-mono text-[8px]">{log.loadArm}</span>
                    <span className="text-slate-400 font-mono text-[8px]">{log.effortArm}</span>
                    <span className="text-cyan-400 font-mono text-[8px] font-bold">{log.requiredEffort}</span>
                    <span className="text-rose-400 font-mono text-[8px]">{log.torqueLoad}</span>
                    <span className="text-emerald-400 font-mono text-[8px]">{log.torqueEffort}</span>
                    <span className="text-amber-400 font-mono text-[8px] font-black">{(load/effortNeeded).toFixed(1)}</span>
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
