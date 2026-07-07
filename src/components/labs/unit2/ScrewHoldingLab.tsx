import React, { useState, useEffect } from 'react';
import { Database, Activity, ClipboardCheck, Layers, HelpCircle, RefreshCw } from 'lucide-react';

interface ScrewHoldingLabProps {
  onComplete: () => void;
}

interface ScrewLogEntry {
  id: string;
  screwType: string;
  pitchSize: string;
  torqueNeeded: string;
  pullForceNeeded: string;
  mechanicalAdvantage: string;
  inference: string;
}

export const ScrewHoldingLab: React.FC<ScrewHoldingLabProps> = ({ onComplete }) => {
  const [pitch, setPitch] = useState<'fine' | 'coarse'>('fine');
  const [isPulling, setIsPulling] = useState<boolean>(false);
  const [holdingPower, setHoldingPower] = useState<number>(150); // N required to pull out
  const [torqueNeeded, setTorqueNeeded] = useState<number>(1.5); // N.m torque to drive
  const [rotation, setRotation] = useState<number>(0);
  const [measurementLog, setMeasurementLog] = useState<Array<ScrewLogEntry>>([]);

  useEffect(() => {
    if (pitch === 'fine') {
      setHoldingPower(150);
      setTorqueNeeded(1.5);
    } else {
      setHoldingPower(60);
      setTorqueNeeded(4.0);
    }
    setRotation(0);
  }, [pitch]);

  const handleTest = () => {
    setIsPulling(true);
    let rot = 0;
    const interval = setInterval(() => {
      rot += 30;
      setRotation(rot);
      if (rot >= 360) {
        clearInterval(interval);
        setIsPulling(false);

        // تدوين فوري لنتائج الفحص الاستقصائي ص ٥٠
        const newEntry: ScrewLogEntry = {
          id: Math.random().toString(36).substr(2, 9),
          screwType: pitch === 'fine' ? 'مسمار لولبي ضيق السن' : 'مسمار لولبي واسع السن',
          pitchSize: pitch === 'fine' ? 'خطوة ضيقة (1.2 ملم)' : 'خطوة عريضة (3.0 ملم)',
          torqueNeeded: `${torqueNeeded} نيوتن.متر`,
          pullForceNeeded: `${holdingPower} نيوتن`,
          mechanicalAdvantage: pitch === 'fine' ? 'عالية جداً (MA=10)' : 'منخفضة (MA=4)',
          inference: pitch === 'fine' 
            ? 'يتطلب عزم دوران خفيف للربط، ويمتلك مقاومة خلع أسطورية' 
            : 'يتطلب عزم دوران كبير للربط، ومقاومة خلع ضعيفة وسريعة'
        };

        if (!measurementLog.some(item => item.screwType === newEntry.screwType)) {
          const updated = [...measurementLog, newEntry];
          setMeasurementLog(updated);
          if (updated.length >= 2) {
            onComplete();
          }
        }
      }
    }, 100);
  };

  const handleResetLab = () => {
    setPitch('fine');
    setIsPulling(false);
    setRotation(0);
    setMeasurementLog([]);
  };

  return (
    <div className="space-y-4 w-full text-right bg-[#141813] p-5 rounded-2xl border border-[#4A6741]/30 shadow-2xl" id="lab-screw-holding">
      
      {/* ترويسة التجربة */}
      <div className="flex items-center gap-3 border-b border-[#4A6741]/30 pb-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#4A6741]/40 to-emerald-900/20 flex items-center justify-center border border-[#4A6741]/40 shadow-inner">
          <span className="text-2xl text-emerald-400">🔩</span>
        </div>
        <div>
          <h4 className="text-sm font-black text-emerald-400 tracking-wide">التحليل التجريبي لخطوة المسمار اللولبي وقوى التثبيت الميكانيكية (ص ٥٠)</h4>
          <p className="text-[11px] text-slate-400">ادرس كيف يعمل المسمار اللولبي كمستوى مائل ملتف دائرياً لتضخيم القوة، واختبر تباين مقاومة الخلع وعزوم التدوير بين الخطوات الضيقة والعريضة.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        
        {/* اللوحة اليمنى: أزرار ضبط المسمار */}
        <div className="lg:col-span-5 bg-[#1A2219] p-4 rounded-xl border border-[#4A6741]/20 flex flex-col justify-between gap-4 shadow-lg">
          <div className="space-y-4">
            
            <div>
              <span className="text-[11px] text-[#A3B899] font-bold block mb-2">📐 حدد نوع خطوة المسمار اللولبي وعدد أسنان التثبيت:</span>
              <div className="flex flex-col gap-2">
                
                <button
                  type="button"
                  onClick={() => setPitch('fine')}
                  disabled={isPulling}
                  className={`py-3 px-3 rounded-xl text-xs font-black transition-all border flex items-center justify-between text-right ${
                    pitch === 'fine'
                      ? 'bg-gradient-to-r from-emerald-700 to-emerald-600 text-white border-emerald-400 shadow-md'
                      : 'bg-[#0F140E] text-slate-300 border-slate-900 hover:text-slate-100'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span className="text-base">🔩</span>
                    <span>خطوة ضيقة (Fine Pitch)</span>
                  </span>
                  <span className="text-[9px] text-emerald-400">تثبيت فائق القوة</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPitch('coarse')}
                  disabled={isPulling}
                  className={`py-3 px-3 rounded-xl text-xs font-black transition-all border flex items-center justify-between text-right ${
                    pitch === 'coarse'
                      ? 'bg-gradient-to-r from-amber-600 to-amber-500 text-slate-950 border-amber-400 shadow-md'
                      : 'bg-[#0F140E] text-slate-300 border-slate-900 hover:text-slate-100'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span className="text-base">⚙️</span>
                    <span>خطوة عريضة (Coarse Pitch)</span>
                  </span>
                  <span className="text-[9px] text-amber-400">تثبيت منخفض وسريع</span>
                </button>

              </div>
            </div>

            {/* تشغيل القياس الفكي وقوة التدوير */}
            <div className="pt-1 flex gap-2">
              <button
                type="button"
                onClick={handleTest}
                disabled={isPulling}
                className="flex-1 bg-gradient-to-b from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-slate-950 text-xs font-black py-3 rounded-xl transition-all shadow-md flex items-center justify-center gap-1"
              >
                {isPulling ? 'جاري تدوير وخلع المسمار اللولبي... 🔄' : 'اختبر قوة تثبيت البرغي ومقاومة الخلع 🏗️'}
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

          {/* المعطيات الرقمية المباشرة */}
          <div className="bg-[#0F140E] p-3 rounded-xl border border-[#4A6741]/10 text-xs text-slate-300 space-y-1.5">
            <span className="text-[10px] text-slate-400 font-bold block mb-1 flex items-center gap-1 justify-end">
              <Layers className="w-3.5 h-3.5 text-amber-500" /> مخرجات قياس التثبيت والتدوير الفعلي:
            </span>
            <div className="grid grid-cols-2 gap-y-1.5 text-left font-mono text-[11px] border-t border-slate-900/50 pt-1.5">
              <span className="text-slate-500 text-right font-sans">عزم التدوير للدفع (Torque):</span>
              <span className="text-rose-400 font-bold">{torqueNeeded} N.m</span>
              
              <span className="text-slate-500 text-right font-sans">خطوة اللولب الفعلي:</span>
              <span className="text-cyan-400 font-bold">{pitch === 'fine' ? 'متقاربة (1.2 مم)' : 'متباعدة (3 مم)'}</span>
              
              <span className="text-slate-500 text-right font-sans">المكسب الميكانيكي النظري:</span>
              <span className="text-emerald-400 font-black">{pitch === 'fine' ? '10.0x' : '4.0x'}</span>

              <span className="text-slate-500 text-right font-sans">مقاومة خلع المسمار (Holding):</span>
              <span className="text-amber-400 font-black text-xs">{holdingPower} نيوتن</span>
            </div>
          </div>

        </div>

        {/* اللوحة اليسرى: مسرح المحاكاة ثلاثي الأبعاد بالـ SVG */}
        <div className="lg:col-span-7 bg-[#0D110C] p-4 rounded-xl border border-[#4A6741]/20 flex flex-col justify-between gap-4 shadow-inner relative overflow-hidden min-h-[380px]">
          
          <div className="relative w-full h-72 bg-gradient-to-b from-[#040604] via-[#091107] to-[#111610] rounded-xl border border-[#212B1E] overflow-hidden flex items-center justify-center shadow-2xl">
            
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 300 240" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* أرضية وطاولة المعمل */}
              <polygon points="10,210 290,210 270,235 30,235" fill="#1e293b" opacity="0.1" />
              <line x1="5" y1="210" x2="295" y2="210" stroke="#4a5568" strokeWidth="1.5" opacity="0.3" />

              {/* قالب الخشب المصمت ثلاثي الأبعاد المدمج */}
              <rect x="70" y="140" width="160" height="60" fill="url(#woodBlockGrad)" stroke="#78350f" strokeWidth="2" rx="4" />
              <polygon points="70,140 230,140 210,130 90,130" fill="#a16207" opacity="0.6" />

              {/* المسمار اللولبي مغروز داخل قالب الخشب */}
              <g transform="translate(150, 100)">
                
                {/* رأس المسمار لتدوير المفك */}
                <ellipse cx="0" cy="0" rx="16" ry="6" fill="#94a3b8" stroke="#475569" strokeWidth="1.5" />
                <rect x="-10" y="-2" width="20" height="4" fill="#334155" transform={`rotate(${rotation})`} />

                {/* الساق الأسطوانية المغروزة في الخشب */}
                <rect x="-5" y="3" width="10" height="50" fill="#cbd5e1" stroke="#475569" strokeWidth="1" />

                {/* سنون البرغي (الحلزونات) تظهر بوضوح تبعا لنوع المسمار */}
                {pitch === 'fine' ? (
                  // سنون دقيقة متقاربة جداً
                  <g stroke="#64748b" strokeWidth="1.5">
                    <line x1="-8" y1="12" x2="8" y2="15" />
                    <line x1="-8" y1="20" x2="8" y2="23" />
                    <line x1="-8" y1="28" x2="8" y2="31" />
                    <line x1="-8" y1="36" x2="8" y2="39" />
                    <line x1="-8" y1="44" x2="8" y2="47" />
                  </g>
                ) : (
                  // سنون عريضة متباعدة
                  <g stroke="#4a5568" strokeWidth="2.5">
                    <line x1="-8" y1="15" x2="8" y2="19" />
                    <line x1="-8" y1="28" x2="8" y2="32" />
                    <line x1="-8" y1="41" x2="8" y2="45" />
                  </g>
                )}

                {/* مفك تدوير لولبي وهمي يظهر أثناء التدوير */}
                {isPulling && (
                  <g transform="translate(0, -50)">
                    <g className="animate-bounce">
                      <rect x="-3" y="0" width="6" height="46" fill="#10b981" rx="1" />
                      <rect x="-6" y="-30" width="12" height="30" fill="#f59e0b" rx="2" />
                    </g>
                  </g>
                )}
              </g>

              {/* عدسة التكبير لعرض أسنان البرغي */}
              <g transform="translate(60, 60)">
                <circle cx="0" cy="0" r="30" fill="#020617" stroke="#fbbf24" strokeWidth="2.5" />
                {pitch === 'fine' ? (
                  // زوم سنون دقيقة متقاربة
                  <g stroke="#10b981" strokeWidth="2.5" fill="none">
                    <path d="M-15,-15 L15,-12 M-15,-5 L15,-2 M-15,5 L15,8 M-15,15 L15,18" />
                  </g>
                ) : (
                  // زوم سنون عريضة متباعدة
                  <g stroke="#f43f5e" strokeWidth="4.5" fill="none">
                    <path d="M-15,-12 L15,-6 M-15,8 L15,14" />
                  </g>
                )}
                <text x="0" y="24" fill="#fbbf24" fontSize="7" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">تفصيل الخيوط</text>
              </g>

              <defs>
                <linearGradient id="woodBlockGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#b45309" />
                  <stop offset="100%" stopColor="#451a03" />
                </linearGradient>
              </defs>
            </svg>

            {/* تلميح الألياف وخلع المسمار */}
            <div className="absolute top-3 right-3 bg-slate-950/80 px-2.5 py-1.5 rounded-xl border border-slate-800 flex items-center gap-1">
              <span className="text-[9px] text-amber-400 font-bold">الفائدة الميكانيكية للولب = محيط رأس البرغي / خطوة السن</span>
            </div>

          </div>

          {/* التفسير العلمي الكلي ص ٥٠ */}
          <div className="w-full bg-[#111610] p-3 rounded-xl border border-[#4A6741]/10 text-center text-xs shadow-md font-semibold text-amber-300 leading-normal">
            {!isPulling && rotation === 0 ? (
              "💡 توجيه الملاحظة ص ٥٠: اختر نوع خطوة المسمار، ثم انقر على زر الاختبار لتوليد عزم التدوير ومراقبة قوى المقاومة لخلع الساق."
            ) : (
              <p className="text-[11px] leading-relaxed">
                📊 برهان ص ٥٠: بتدوير المسمار اللولبي بـ 
                <span className="text-white font-mono font-bold mx-1">{pitch === 'fine' ? 'السن الضيق' : 'السن العريض'}</span>، 
                فإن عزم التدوير المطلوب لغرزه يعادل <span className="text-rose-400 font-mono font-black mx-1">{torqueNeeded} نيوتن.متر</span>. 
                {pitch === 'fine' 
                  ? " تمنح السنون المتقاربة ميزة ميكانيكية عملاقة (MA=10) فتربط المسمار بجهد عضلي خفيف، وتلتصق أسنانها الوفيرة جداً بألياف الخشب لتحقق تثبيتاً فولاذياً خارقاً يقاوم الخلع لغاية 150 نيوتن." 
                  : " بينما السنون المتباعدة تتطلب عزم تدوير كبير جداً (4.0 نيوتن.متر) نظراً لقصر مسافة الالتفاف المائل، وتكون مقاومة التثبيت ضعيفة وسهلة الخلع لعدم كفاية أسنان التمسك بالخشب."}
              </p>
            )}
          </div>

          {/* جدول كراسة رصد الأنشطة ص ٥٠ */}
          <div className="w-full pt-1 border-t border-slate-800/80">
            <span className="text-[10px] text-slate-400 font-bold block mb-1 flex items-center gap-1 justify-end">
              <Database className="w-3 h-3 text-emerald-400" /> جدول رصد كراسة المسمار اللولبي ومقاومة الخلع ص ٥٠
            </span>
            <div className="max-h-24 overflow-y-auto text-[8px] font-mono border border-slate-900 rounded-lg bg-slate-950 p-1 shadow-inner">
              <div className="grid grid-cols-7 text-slate-500 pb-0.5 border-b border-slate-900 font-bold text-center">
                <span>نوع المسمار</span>
                <span>خطوة السن Pitch</span>
                <span>عزم الدوران المطلوب</span>
                <span>مقاومة الخلع (التثبيت)</span>
                <span>الميزة الآلية MA</span>
                <span>عمق الغرز الفعلي</span>
                <span>الاستدلال الميكانيكي ص٥٠</span>
              </div>
              {measurementLog.length === 0 ? (
                <div className="text-center py-2 text-slate-600 font-sans font-medium text-[9px]">لم يتم رصد نتائج بعد. جرب كلا المسمارين لتوثيق قانون المزايا اللولبية المكتسبة.</div>
              ) : (
                measurementLog.map((log) => (
                  <div key={log.id} className="grid grid-cols-7 text-center text-slate-300 py-1 border-b border-slate-900/30 items-center font-sans font-semibold">
                    <span className="text-amber-400 font-bold text-[8px]">{log.screwType}</span>
                    <span className="text-slate-400 font-mono text-[8px]">{log.pitchSize}</span>
                    <span className="text-rose-400 font-mono text-[8px]">{log.torqueNeeded}</span>
                    <span className="text-emerald-400 font-mono text-[8px] font-bold">{log.pullForceNeeded}</span>
                    <span className="text-cyan-400 font-mono text-[8px]">{log.mechanicalAdvantage}</span>
                    <span className="text-slate-400 font-mono text-[8px]">50 ملم</span>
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
