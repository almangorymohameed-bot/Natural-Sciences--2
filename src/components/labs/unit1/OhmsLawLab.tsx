import React, { useState, useEffect } from 'react';
import { Database, Activity, ClipboardCheck, Layers } from 'lucide-react';

interface OhmsLawLabProps {
  onComplete: () => void;
}

export const OhmsLawLab: React.FC<OhmsLawLabProps> = ({ onComplete }) => {
  const [voltage, setVoltage] = useState<number>(6); // Volts
  const [resistorValue, setResistorValue] = useState<number>(100); // Ohms
  const [current, setCurrent] = useState<number>(60); // mA
  const [dataLog, setDataLog] = useState<Array<{ v: number; r: number; i: number; calcR: number }>>([]);

  useEffect(() => {
    // قانون أوم: V = I * R => I = V / R
    const computedI = (voltage / resistorValue) * 1000; // بالملي أمبير
    setCurrent(Number(computedI.toFixed(1)));
  }, [voltage, resistorValue]);

  const handleRecord = () => {
    if (!dataLog.some(item => item.v === voltage && item.r === resistorValue)) {
      const updatedLog = [
        ...dataLog,
        { v: voltage, r: resistorValue, i: current, calcR: Math.round((voltage / (current / 1000))) }
      ];
      setDataLog(updatedLog);
      
      // يكتمل المعمل بنجاح عند تسجيل ٣ قياسات بجهود مختلفة لإثبات ثبات المقاومة
      if (updatedLog.length >= 3) {
        onComplete();
      }
    }
  };

  return (
    <div className="space-y-4 w-full text-right bg-[#141813] p-5 rounded-2xl border border-[#4A6741]/30 shadow-2xl" id="lab-ohms-law">
      
      {/* ترويسة المعمل الأكاديمي */}
      <div className="flex items-center gap-3 border-b border-[#4A6741]/30 pb-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#4A6741]/40 to-emerald-900/20 flex items-center justify-center border border-[#4A6741]/40 shadow-inner">
          <span className="text-2xl text-amber-400">⚡</span>
        </div>
        <div>
          <h4 className="text-sm font-black text-emerald-400 tracking-wide">التحقق التجريبي من قانون أوم الكهربائي وثبات المقاومة</h4>
          <p className="text-[11px] text-slate-400">تحكّم في فرق جهد المصدر وقيم المقاومة الكربونية، وراقب نبض وسرعة التيار الكهربائي داخل أنابيب التوصيل.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        
        {/* اللوحة اليمنى الموسعة لمنع حشرة المدخلات وانكسار النصوص */}
        <div className="lg:col-span-5 bg-[#1A2219] p-4 rounded-xl border border-[#4A6741]/20 flex flex-col justify-between gap-4 shadow-lg">
          <div className="space-y-4">
            
            {/* منزلق فرق الجهد */}
            <div>
              <div className="flex justify-between items-center text-xs mb-1.5">
                <span className="text-slate-300 font-bold">🔋 ضبط فرق جهد مصدر الطاقة (V):</span>
                <span className="text-amber-400 font-mono font-black bg-[#0D110C] px-2 py-0.5 rounded border border-amber-900/30">{voltage} V</span>
              </div>
              <input
                type="range"
                min="2"
                max="12"
                step="2"
                value={voltage}
                onChange={(e) => setVoltage(Number(e.target.value))}
                className="w-full accent-emerald-500 h-1.5 bg-[#0D110C] rounded cursor-pointer"
              />
              <div className="flex justify-between text-[8px] text-slate-500 font-mono mt-0.5">
                <span>١٢ فولت (جهد مكثف)</span>
                <span>٢ فولت (جهد منخفض)</span>
              </div>
            </div>

            {/* أزرار اختيار المقاومة الاسمية */}
            <div>
              <span className="text-[11px] text-[#A3B899] font-bold block mb-2">〰️ اختر قيمة المقاومة الكربونية الثابتة (R):</span>
              <div className="grid grid-cols-3 gap-2">
                {[100, 220, 470].map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setResistorValue(r)}
                    className={`py-2 px-1 rounded-xl text-[11px] font-black transition-all border duration-300 ${
                      resistorValue === r 
                        ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 border-amber-400 shadow-md shadow-amber-950/40' 
                        : 'bg-[#0F140E] text-slate-300 border-slate-900 hover:text-slate-100'
                    }`}
                  >
                    {r} Ω
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-1">
              <button
                type="button"
                onClick={handleRecord}
                className="w-full bg-gradient-to-b from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-slate-950 text-xs font-black py-2.5 rounded-xl transition-all shadow-md active:scale-[0.99] flex items-center justify-center gap-1.5"
              >
                <ClipboardCheck className="h-4 w-4" />
                <span>سجل القياسات الكهربائية في الجدول 📋</span>
              </button>
            </div>
          </div>

          {/* لوحة قياس المالتيميتر الرقمية */}
          <div className="bg-[#0F140E] p-3 rounded-xl border border-[#4A6741]/10 text-xs text-slate-300">
            <span className="text-[10px] text-slate-400 font-bold block mb-1.5 flex items-center gap-1 justify-end">
              <Layers className="w-3.5 h-3.5 text-amber-500" /> قراءة أجهزة القياس الرقمية للدائرة:
            </span>
            <div className="grid grid-cols-2 gap-y-1.5 text-left font-mono text-[11px] border-t border-slate-900 pt-1.5">
              <span className="text-slate-500 text-right font-sans">الفولتميتر بالتوازي (V):</span>
              <span className="text-amber-400 font-black">{voltage.toFixed(2)} V</span>
              <span className="text-slate-500 text-right font-sans">الأميتر بالتوالي (I):</span>
              <span className="text-emerald-400 font-black">{current.toFixed(1)} mA</span>
            </div>
          </div>
        </div>

        {/* اللوحة اليسرى: مسرح الدائرة الكهربائية الموحد بالـ SVG المتكامل والمثبت هندسياً 100% */}
        <div className="lg:col-span-7 bg-[#0D110C] p-4 rounded-xl border border-[#4A6741]/20 flex flex-col justify-between gap-4 shadow-inner relative overflow-hidden min-h-[360px]">
          
          <div className="relative w-full h-64 bg-gradient-to-b from-[#040604] via-[#091107] to-[#121911] rounded-xl border border-[#212B1E] overflow-hidden flex items-center justify-center shadow-2xl">
            
            {/* بناء أسلاك ومكونات الدائرة بالـ SVG الشامل لحساب القفل الهندسي */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 240 240" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* خطوط الأسلاك النحاسية الموصلة للدائرة المغلقة */}
              <path d="M40,50 L200,50 V190 H40 Z" stroke="#475569" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              
              {/* مجسم البطارية ومصدر الجهد المستمر يسار الدائرة */}
              <rect x="25" y="100" width="30" height="40" fill="#1e293b" stroke="#475569" strokeWidth="1.5" rx="4" />
              <rect x="32" y="94" width="16" height="6" fill="#ef4444" rx="1" />
              <text x="31" y="124" fill="#ef4444" fontSize="10" fontWeight="bold" fontFamily="monospace">DC</text>

              {/* مجسم المقاومة الكربونية المخططة يمين الدائرة */}
              <rect x="185" y="100" width="30" height="45" fill="#fef08a" stroke="#d97706" strokeWidth="1" rx="6" />
              {/* حلقات الألوان المتغيرة مع قيمة المقاومة */}
              <rect x="185" y="108" width="30" height="4" fill={resistorValue === 100 ? "#78350f" : resistorValue === 220 ? "#b91c1c" : "#f59e0b"} />
              <rect x="185" y="118" width="30" height="4" fill={resistorValue === 100 ? "#black" : resistorValue === 220 ? "#b91c1c" : "#fef08a"} />
              <rect x="185" y="128" width="30" height="4" fill="#b91c1c" />

              {/* جزيئات تيار الإلكترونات الكهربائية الزرقاء المتحركة جوة مسار النحاس */}
              <g fill="#38BDF8" className="animate-pulse">
                {/* النبضات الحركية للتيار في المسارات الأربعة */}
                <circle cx="90" cy="50" r="2.5" className="animate-ping" />
                <circle cx="150" cy="50" r="2.5" className="animate-ping" style={{ animationDelay: '0.2s' }} />
                <circle cx="40" cy="90" r="2.5" className="animate-ping" style={{ animationDelay: '0.4s' }} />
                <circle cx="200" cy="155" r="2.5" className="animate-ping" style={{ animationDelay: '0.5s' }} />
              </g>

              {/* خطوط مائلة للأسهم التوجيهية لمسار التيار التقليدي */}
              <path d="M115,46 L125,50 L115,54 Z" fill="#4ade80" />
            </svg>

            {/* شاشة عداد الفولتميتر بالتوازي المعلق مجهرياً */}
            <div 
              className="absolute bg-[#050704] border border-[#4A6741]/20 rounded-xl p-2 font-mono flex flex-col items-center justify-center shadow-2xl"
              style={{ top: '16px', left: '85px', width: '74px', height: '42px', boxShadow: 'inset 0 4px 10px rgba(0,0,0,0.9)' }}
            >
              <span className="text-[7px] text-slate-500 font-sans font-bold uppercase tracking-wider">Volts (V)</span>
              <span className="text-xs font-black text-amber-400 filter drop-shadow-[0_0_3px_rgba(245,158,11,0.5)]">
                {voltage.toFixed(2)} V
              </span>
            </div>

            {/* شاشة عداد الأميتر بالتوالي المعلق مجهرياً في مسار الشحنات */}
            <div 
              className="absolute bg-[#050704] border border-[#4A6741]/20 rounded-xl p-2 font-mono flex flex-col items-center justify-center shadow-2xl"
              style={{ bottom: '16px', left: '85px', width: '74px', height: '42px', boxShadow: 'inset 0 4px 10px rgba(0,0,0,0.9)' }}
            >
              <span className="text-[7px] text-slate-500 font-sans font-bold uppercase tracking-wider">Amps (I)</span>
              <span className="text-xs font-black text-emerald-400 filter drop-shadow-[0_0_3px_rgba(52,211,153,0.5)]">
                {current.toFixed(0)} mA
              </span>
            </div>

            {/* ملصقات توضيحية خفيفة عائمة فوق الدائرة */}
            <span className="absolute left-16 top-1/2 -translate-y-1/2 text-[8px] font-bold bg-[#0D110C] px-1 rounded border border-[#4A6741]/20 text-red-400 font-mono">المصدر {voltage}V</span>
            <span className="absolute right-[44px] top-1/2 -translate-y-1/2 text-[8px] font-bold bg-[#0D110C] px-1 rounded border border-[#4A6741]/20 text-sky-400 font-mono">المقاومة {resistorValue}Ω</span>
          </div>

          {/* نص المقارنة الفلسفية العميقة المستخلص والمطابق تماماً لكتاب نقلة للمناهج الالكترونية */}
          <div className="w-full bg-[#111610] p-4 rounded-xl border border-[#4A6741]/10 text-xs shadow-md font-semibold text-justify leading-relaxed">
            <h5 className="text-amber-400 font-bold mb-1 flex items-center gap-1 justify-end">📋 التفسير والتحليل العلمي المنهجي:</h5>
            <p className="text-slate-300">
              • <strong className="text-emerald-400">القانون العلمي (Ohm's Law):</strong> يصف صياغة العلاقة الرياضية الثابتة بين المتغيرات؛ حيث ينص على أن شدة تيار الموصل تتناسب طردياً مع فرق الجهد عند ثبوت الحرارة ($V = I \times R$). القانون يخبرنا بدقة "ماذا" سيحدث للتيار، ولكنه لا يعلل سبب الممانعة.
              <br />
              • <strong className="text-cyan-400">النظرية العلمية:</strong> تفسر "لماذا" يبدي السلك ممانعة؛ حيث توضح النظرية الذرية ونموذج الإلكترونات الحرة أن ذرات الفلز تهتز في مكانها، وعند اندفاع الإلكترونات بفعل فرق الجهد، تصطدم باستمرار مع ذرات الفلز المهتزة وشوائبه، فتفقد قسماً من طاقتها الحركية في صورة طاقة حرارية مسببة المقاومة الكهربائية.
            </p>
          </div>

          {/* جدول مخطط رصد ثبات المقاومة وتوثيق القراءات */}
          <div className="w-full pt-1 border-t border-[#4A6741]/20/80">
            <span className="text-[10px] text-slate-400 font-bold block mb-1.5 flex items-center gap-1 justify-end">
              <Database className="w-3 h-3 text-emerald-400" /> جدول رصد ثبات نسبة قانون أوم الكهربائي (V / I = R)
            </span>
            <div className="max-h-24 overflow-y-auto text-[8px] font-mono border border-slate-900 rounded-lg bg-[#0D110C] p-2 shadow-inner">
              <div className="grid grid-cols-4 text-slate-500 pb-1 border-b border-slate-900 font-bold text-center">
                <span>فرق الجهد (V)</span>
                <span>شدة التيار (I)</span>
                <span>المقاومة الاسمية</span>
                <span>R المحسوبة عملياً</span>
              </div>
              {dataLog.length === 0 ? (
                <div className="text-center py-3 text-slate-600 font-sans font-medium text-[9px]">سجل ٣ قياسات بجهود مختلفة لتأكيد التطابق الميكانيكي وإكمال اللاب.</div>
              ) : (
                dataLog.map((log, idx) => (
                  <div key={idx} className="grid grid-cols-4 text-center text-slate-300 py-1.5 border-b border-slate-900/30 items-center font-sans font-semibold">
                    <span className="text-amber-400 font-mono font-bold">{log.v} V</span>
                    <span className="text-emerald-400 font-mono font-bold">{log.i} mA</span>
                    <span className="text-sky-400 font-mono font-bold">{log.r} Ω</span>
                    <span className="text-white font-mono font-black">{log.calcR} Ω</span>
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