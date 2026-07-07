import React, { useState, useEffect } from 'react';
import { Database, Activity, ClipboardCheck, Layers, Lightbulb } from 'lucide-react';

interface SolarCellEfficiencyLabProps {
  onComplete: () => void;
}

export const SolarCellEfficiencyLab: React.FC<SolarCellEfficiencyLabProps> = ({ onComplete }) => {
  const [angle, setAngle] = useState<number>(45); // degrees
  const [intensity, setIntensity] = useState<'low' | 'med' | 'high'>('med');
  const [voltage, setVoltage] = useState<number>(0);
  const [current, setCurrent] = useState<number>(0);
  const [power, setPower] = useState<number>(0);
  const [dataLog, setDataLog] = useState<Array<{ angle: number; lux: string; v: string; i: string; p: string }>>([]);

  useEffect(() => {
    // الحسابات الكهروضوئية تماشياً مع زاوية السقوط والسطوع:
    const angleRad = (angle * Math.PI) / 180;
    const sineFactor = Math.sin(angleRad);
    const intFactor = intensity === 'low' ? 1.5 : intensity === 'med' ? 3.5 : 6.0;

    const baseV = 2.4 * sineFactor;
    const computedV = baseV * (intensity === 'low' ? 0.8 : intensity === 'med' ? 1.0 : 1.2);
    const computedI = 15.0 * sineFactor * intFactor; // بالملي أمبير
    const computedPower = computedV * computedI; // بالملي واط

    setVoltage(Number(computedV.toFixed(2)));
    setCurrent(Number(computedI.toFixed(1)));
    setPower(Number(computedPower.toFixed(1)));
  }, [angle, intensity]);

  const handleRecord = () => {
    if (!dataLog.some(item => item.angle === angle && item.lux === intensity)) {
      const updatedLog = [
        ...dataLog,
        {
          angle: angle,
          lux: intensity === 'low' ? 'ضعيفة' : intensity === 'med' ? 'معتدلة' : 'قوية جداً',
          v: voltage.toFixed(2),
          i: current.toFixed(1),
          p: power.toFixed(1)
        }
      ];
      setDataLog(updatedLog);
      
      // يكتمل اللاب بنجاح عند تسجيل ٣ قراءات مختلفة لإثبات أثر الزاوية على الكفاءة
      if (updatedLog.length >= 3) {
        onComplete();
      }
    }
  };

  return (
    <div className="space-y-4 w-full text-right bg-[#141813] p-5 rounded-2xl border border-[#4A6741]/30 shadow-2xl" id="lab-solar-efficiency">
      
      {/* ترويسة المعمل السينمائي */}
      <div className="flex items-center gap-3 border-b border-[#4A6741]/30 pb-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#4A6741]/40 to-emerald-900/20 flex items-center justify-center border border-[#4A6741]/40 shadow-inner">
          <span className="text-2xl text-amber-400">☀️</span>
        </div>
        <div>
          <h4 className="text-sm font-black text-emerald-400 tracking-wide">تصميم واختبار كفاءة توليد الخلايا الشمسية (التأثير الكهروضوئي)</h4>
          <p className="text-[11px] text-slate-400">حرّك زاوية ميل الإشعاع الضوئي وغيّر سطوع المنبع، وتابع توليد إلكترونات السيليكون عبر شاشات القياس الرقمية.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        
        {/* اللوحة اليمنى الموسعة لمنع حشرة الكلمات وضغط المنزلقات */}
        <div className="lg:col-span-5 bg-[#1A2219] p-4 rounded-xl border border-[#4A6741]/20 flex flex-col justify-between gap-4 shadow-lg">
          <div className="space-y-4">
            
            {/* منزلق زاوية الميل */}
            <div>
              <div className="flex justify-between items-center text-xs mb-1.5">
                <span className="text-slate-300 font-bold">📐 زاوية ميل الإشعاع الفوتوني:</span>
                <span className="text-amber-400 font-mono font-black bg-[#0D110C] px-2 py-0.5 rounded border border-amber-900/30">{angle}°</span>
              </div>
              <input
                type="range"
                min="15"
                max="90"
                step="15"
                value={angle}
                onChange={(e) => setAngle(Number(e.target.value))}
                className="w-full accent-emerald-500 h-1.5 bg-[#0D110C] rounded cursor-pointer"
              />
              <div className="flex justify-between text-[8px] text-slate-500 font-mono mt-0.5">
                <span>٩٠° (عمودي - تركيز كامل)</span>
                <span>١٥° (ميل حاد - تشتت فوتوني)</span>
              </div>
            </div>

            {/* أزرار شدة السطوع */}
            <div>
              <span className="text-[11px] text-[#A3B899] font-bold block mb-2">💡 شدة سيل الإضاءة المنبعثة (Lux):</span>
              <div className="grid grid-cols-3 gap-1.5">
                <button
                  type="button"
                  onClick={() => setIntensity('low')}
                  className={`py-2 px-1 rounded-xl text-[10px] font-black transition-all border duration-300 ${
                    intensity === 'low' 
                      ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 border-amber-400 shadow-md shadow-amber-950/40' 
                      : 'bg-[#0F140E] text-slate-300 border-slate-900 hover:text-slate-100'
                  }`}
                >
                  ضعيفة 🔅
                </button>
                <button
                  type="button"
                  onClick={() => setIntensity('med')}
                  className={`py-2 px-1 rounded-xl text-[10px] font-black transition-all border duration-300 ${
                    intensity === 'med' 
                      ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 border-amber-400 shadow-md shadow-amber-950/40' 
                      : 'bg-[#0F140E] text-slate-300 border-slate-900 hover:text-slate-100'
                  }`}
                >
                  معتدلة 🔆
                </button>
                <button
                  type="button"
                  onClick={() => setIntensity('high')}
                  className={`py-2 px-1 rounded-xl text-[10px] font-black transition-all border duration-300 ${
                    intensity === 'high' 
                      ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 border-amber-400 shadow-md shadow-amber-950/40' 
                      : 'bg-[#0F140E] text-slate-300 border-slate-900 hover:text-slate-100'
                  }`}
                >
                  قوية 🔥
                </button>
              </div>
            </div>

            <div className="pt-1">
              <button
                type="button"
                onClick={handleRecord}
                className="w-full bg-gradient-to-b from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-slate-950 text-xs font-black py-2.5 rounded-xl transition-all shadow-md active:scale-[0.99] flex items-center justify-center gap-1.5"
              >
                <ClipboardCheck className="h-4 w-4" />
                <span>سجل قراءة الكفاءة الحالية للخلية 📊</span>
              </button>
            </div>
          </div>

          {/* عداد القراءة الرقمية الموحد */}
          <div className="bg-[#0F140E] p-3 rounded-xl border border-[#4A6741]/10 text-xs text-slate-300 space-y-1.5 font-mono">
            <span className="text-[10px] text-slate-400 font-bold block mb-0.5 flex items-center gap-1 justify-end font-sans">
              <Layers className="w-3.5 h-3.5 text-amber-500" /> عداد الطاقة المتولدة بالملتيميتر:
            </span>
            <div className="flex justify-between border-t border-slate-900 pt-1.5">
              <span className="text-slate-500 font-sans">الجهد المستمر (V):</span>
              <span className="text-slate-200 font-bold">{voltage.toFixed(2)} V</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500 font-sans">تيار الإلكترونات (I):</span>
              <span className="text-emerald-400 font-bold">{current.toFixed(1)} mA</span>
            </div>
            <div className="flex justify-between border-t border-slate-900/40 pt-1">
              <span className="text-slate-400 font-black font-sans">القدرة الكلية (Power):</span>
              <span className="text-amber-400 font-black">{power.toFixed(1)} mW</span>
            </div>
          </div>
        </div>

        {/* اللوحة اليسرى: مسرح العرض الهندسي بالـ SVG المتكامل والمثبت الأبعاد 100% */}
        <div className="lg:col-span-7 bg-[#0D110C] p-4 rounded-xl border border-[#4A6741]/20 flex flex-col justify-between gap-4 shadow-inner relative overflow-hidden min-h-[360px]">
          
          <div className="relative w-full h-64 bg-gradient-to-b from-[#040604] via-[#091107] to-[#111610] rounded-xl border border-[#212B1E] overflow-hidden flex items-center justify-center shadow-2xl">
            
            {/* بناء هندسي ثابت للخلية والمنبع الضوئي بالـ SVG النظيف الموزون */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 240 240" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* حامل وقاعدة لوحة الخلية الشمسية في القاع */}
              <rect x="20" y="210" width="200" height="15" fill="#334155" opacity="0.6" rx="2" />
              <line x1="20" y1="210" x2="220" y2="210" stroke="#475569" strokeWidth="2" />

              {/* خطوط الدائرة الوهمية لقياس زاوية السقوط مجهرياً */}
              <path d="M40,210 A80,80 0 0,1 200,210" stroke="#1e293b" strokeWidth="1" strokeDasharray="4,4" />

              {/* لوحة الخلية الشمسية المصنوعة من السيليكون المائل هندسياً بشكل ثابت ومتزن */}
              <g transform="translate(70, 185)">
                <rect x="0" y="0" width="100" height="20" fill="#1e1b4b" stroke="#3b82f6" strokeWidth="1.5" rx="3" />
                {/* شبكة بلورات السيليكون الداخلية المقسمة بدقة */}
                <line x1="25" y1="0" x2="25" y2="20" stroke="#1d4ed8" strokeWidth="1" />
                <line x1="50" y1="0" x2="50" y2="20" stroke="#1d4ed8" strokeWidth="1" />
                <line x1="75" y1="0" x2="75" y2="20" stroke="#1d4ed8" strokeWidth="1" />
                <line x1="0" y1="10" x2="100" y2="10" stroke="#1d4ed8" strokeWidth="0.5" />
              </g>

              {/* مخروط حزم الإشعاع الفوتوني المتغير الزاوية بدقة هندسية كاملة */}
              <g transform="translate(120, 200)">
                <line 
                  x1="0" y1="0" 
                  x2={-150 * Math.cos((angle * Math.PI) / 180)} 
                  y2={-150 * Math.sin((angle * Math.PI) / 180)} 
                  stroke="#facc15" 
                  strokeWidth={intensity === 'low' ? "2" : intensity === 'med' ? "4" : "7"}
                  strokeOpacity={intensity === 'low' ? "0.2" : intensity === 'med' ? "0.4" : "0.6"}
                  strokeLinecap="round"
                  className="transition-all duration-500 ease-out"
                />
              </g>

              {/* تحريك تيار تدفق شحنات الإلكترونات الزرقاء التفاعلية فوق سطح بلورة السيليكون عند زيادة القدرة */}
              {power > 0 && (
                <g fill="#38BDF8" className="animate-pulse">
                  <circle cx="85" cy="195" r="1.5" className="animate-ping" />
                  <circle cx="120" cy="195" r="1.5" className="animate-ping" style={{ animationDelay: '0.2s' }} />
                  <circle cx="155" cy="195" r="1.5" className="animate-ping" style={{ animationDelay: '0.4s' }} />
                </g>
              )}
            </svg>

            {/* مجسم مصباح الفحص المتحرك أفقياً ودائرياً بانسجام تام مع الزاوية */}
            <div 
              className="absolute transition-all duration-500 ease-out z-10 flex flex-col items-center justify-center p-1.5 bg-[#1A2219] border border-[#4A6741]/30 rounded-full shadow-2xl"
              style={{
                // استخدام علاقات المثلثات لتدوير موضع المصباح حول المركز ثابت الأبعاد
                bottom: `${14 + 140 * Math.sin((angle * Math.PI) / 180)}px`,
                right: `${100 + 110 * Math.cos((angle * Math.PI) / 180)}px`,
              }}
            >
              <Lightbulb className={`h-6 w-6 text-yellow-400 filter drop-shadow-[0_0_8px_rgba(250,204,21,0.7)] ${intensity === 'high' ? 'animate-pulse' : ''}`} />
            </div>

            {/* قفل قراءة مؤشر الزاوية العائم الجانبي */}
            <span className="absolute bottom-2 left-3 text-[8px] font-bold font-mono bg-[#0D110C] px-2 py-0.5 rounded border border-[#4A6741]/20 text-sky-400 shadow">
              Angle of Incidence: {angle}°
            </span>
          </div>

          {/* نص التحليل والتعليق الصوتي المنهجي الدقيق المستخلص من كتاب نقلة للمناهج الالكترونية */}
          <div className="w-full bg-[#111610] p-3 rounded-xl border border-[#4A6741]/10 text-center text-xs shadow-md font-semibold text-amber-300 leading-normal">
            <p>
              {angle === 90 ? (
                `🟢 برهان الكفاءة القصوى ص ٢٢: عندما تسقط أشعة المنبع بزاوية عمودية تماماً (${angle}°)، تتركز الفوتونات بأقصى كثافة، مما يحرر أكبر سيل من إلكترونات السيليكون لتسجل الخلية أعلى قدرة انتاجية وهي (${power} mW) حلاوة!`
              ) : (
                `📊 برهان التأثير الكهروضوئي ص ٢٢: عند زاوية ميل مائلة قدرها (${angle}°)، تتشتت حزم الإشعاع على مساحة أوسع، مما يقلل من كثافة الضوء الممتص، فتتراجع كفاءة توليد تيار الطاقة الكهربائية.`
              )}
            </p>
          </div>

          {/* جدول مخطط رصد وتوثيق كفاءة الخلايا ص ٢٤ */}
          <div className="w-full pt-1 border-t border-[#4A6741]/20/80">
            <span className="text-[10px] text-slate-400 font-bold block mb-1.5 flex items-center gap-1 justify-end">
              <Database className="w-3 h-3 text-emerald-400" /> كراسة رصد وتوثيق توليد الطاقة الكهروضوئية (ص ٢٤)
            </span>
            <div className="max-h-20 overflow-y-auto text-[8px] font-mono border border-slate-900 rounded-lg bg-[#0D110C] p-1.5 shadow-inner">
              <div className="grid grid-cols-5 text-slate-500 pb-0.5 border-b border-slate-900 font-bold text-center">
                <span>زاوية الميل</span>
                <span>شدة السطوع</span>
                <span>الجهد (V)</span>
                <span>التيار (mA)</span>
                <span>القدرة (mW)</span>
              </div>
              {dataLog.length === 0 ? (
                <div className="text-center py-2 text-slate-600 font-sans font-medium text-[9px]">لم يتم تدوين قراءات بعد. غيّر الزوايا والسطوع واضغط رصد لتسجيل المنحنى بكراسة العلوم.</div>
              ) : (
                dataLog.map((log, idx) => (
                  <div key={idx} className="grid grid-cols-5 text-center text-slate-300 py-1 border-b border-slate-900/30 items-center font-sans font-semibold">
                    <span className="text-sky-400 font-mono font-bold">{log.angle}°</span>
                    <span className="text-slate-300 font-medium">{log.lux}</span>
                    <span className="text-slate-400 font-mono">{log.v} V</span>
                    <span className="text-emerald-400 font-mono font-bold">{log.i} mA</span>
                    <span className="text-amber-400 font-mono font-black">{log.p} mW</span>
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