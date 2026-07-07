import React, { useState, useEffect } from 'react';
import { Database, Activity, ClipboardCheck, Layers, HelpCircle, RefreshCw } from 'lucide-react';

interface XylemWaterTransportLabProps {
  onComplete: () => void;
}

interface XylemLogEntry {
  id: string;
  ambientTemp: string;
  relativeHumidity: string;
  transpirationRate: string;
  dyeAscentHeight: string;
  cohesionTensionStatus: string;
  ascentSuccess: string;
  inference: string;
}

export const XylemWaterTransportLab: React.FC<XylemWaterTransportLabProps> = ({ onComplete }) => {
  const [temperature, setTemperature] = useState<number>(25); // °C
  const [humidity, setHumidity] = useState<number>(50); // %
  const [isMeasuring, setIsMeasuring] = useState<boolean>(false);
  const [waterFlowRate, setWaterFlowRate] = useState<number>(1.2); // ml/hour
  const [progress, setProgress] = useState<number>(0);
  const [dyeHeight, setDyeHeight] = useState<number>(10); // % height dye ascended in stem
  const [measurementLog, setMeasurementLog] = useState<Array<XylemLogEntry>>([]);

  useEffect(() => {
    // حساب معدل النتح وسرعة صعود العصارة ص ١٠٥
    // حرارة عالية ورطوبة منخفضة = تبخر سريع يولد قوة سحب شديدة تسحب عمود الماء
    const tempFactor = temperature / 25;
    const humidityFactor = (100 - humidity) / 50;
    const rate = Number((1.25 * tempFactor * humidityFactor).toFixed(2));
    setWaterFlowRate(Math.max(rate, 0.1));
  }, [temperature, humidity]);

  const handleRunSimulation = () => {
    setIsRunningSimulation();
  };

  const setIsRunningSimulation = () => {
    setIsMeasuring(true);
    setProgress(0);
    setDyeHeight(10);

    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsMeasuring(false);
          const finalHeight = Math.min(Math.round(waterFlowRate * 35), 100);
          setDyeHeight(finalHeight);

          // تدوين فوري للنتائج ص ١٠٥
          const isSuccess = finalHeight >= 45;
          const newEntry: XylemLogEntry = {
            id: Math.random().toString(36).substr(2, 9),
            ambientTemp: `${temperature}°م`,
            relativeHumidity: `${humidity}٪`,
            transpirationRate: `${waterFlowRate} مل/ساعة`,
            dyeAscentHeight: `${finalHeight}٪ من ارتفاع الساق`,
            cohesionTensionStatus: 'قوى تماسك وتلاصق تامة ص١٠٥',
            ascentSuccess: isSuccess ? 'صعود ممتاز وسريع' : 'صعود ضئيل خامل',
            inference: `تبخر الماء من ثغور أوراق الكرفس ولد قوة شد (سحب النتح ص١٠٥) سحبت محلول الصبغة بمقدار ${finalHeight}٪ بفضل تماسك عمود الماء وتلاصقه بجدر الخشب`
          };

          setMeasurementLog(current => {
            if (!current.some(item => item.ambientTemp === newEntry.ambientTemp && item.relativeHumidity === newEntry.relativeHumidity)) {
              const nextLog = [...current, newEntry];
              if (nextLog.length >= 2) {
                onComplete();
              }
              return nextLog;
            }
            return current;
          });

          return 100;
        }
        return prev + 10;
      });
    }, 150);
  };

  const handleResetLab = () => {
    setTemperature(25);
    setHumidity(50);
    setIsMeasuring(false);
    setProgress(0);
    setDyeHeight(10);
    setMeasurementLog([]);
  };

  return (
    <div className="space-y-4 w-full text-right bg-[#141813] p-5 rounded-2xl border border-[#4A6741]/30 shadow-2xl" id="lab-xylem-transport">
      
      {/* ترويسة التجربة ص ١٠٥ */}
      <div className="flex items-center gap-3 border-b border-[#4A6741]/30 pb-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#4A6741]/40 to-emerald-900/20 flex items-center justify-center border border-[#4A6741]/40 shadow-inner">
          <span className="text-2xl text-emerald-400">🌊</span>
        </div>
        <div>
          <h4 className="text-sm font-black text-emerald-400 tracking-wide">آلية سحب النتح وصعود الماء والمعادن بأوعية الخشب (ص ١٠٥)</h4>
          <p className="text-[11px] text-slate-400">تحقق ميكانيكياً من صعود العصارة النيئة في الساق عبر قنوات الخشب بالتماسك والتلاصق ص ١٠٥، وراقب كيف يسرع تبخر الماء من الثغور صعود صبغة حمراء كاشفة.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        
        {/* اللوحة اليمنى */}
        <div className="lg:col-span-5 bg-[#1A2219] p-4 rounded-xl border border-[#4A6741]/20 flex flex-col justify-between gap-4 shadow-lg">
          <div className="space-y-4">
            
            <h5 className="text-xs font-bold text-slate-400 border-b border-[#4A6741]/10 pb-1.5 flex items-center gap-1 justify-end">
              ⚙️ لوحة التحكم الجوي ومعايرة سحب النتح
            </h5>

            {/* Temperature Slider */}
            <div>
              <div className="flex justify-between items-center text-xs mb-1">
                <span className="text-slate-300">☀️ درجة حرارة الهواء المحيط:</span>
                <span className="text-amber-400 font-mono font-black">{temperature}°م</span>
              </div>
              <input
                type="range"
                min="10"
                max="45"
                step="5"
                value={temperature}
                onChange={(e) => setTemperature(Number(e.target.value))}
                disabled={isMeasuring}
                className="w-full accent-amber-500 h-1.5 bg-slate-950 rounded cursor-pointer"
              />
            </div>

            {/* Humidity Slider */}
            <div>
              <div className="flex justify-between items-center text-xs mb-1">
                <span className="text-slate-300">💦 الرطوبة النسبية للجو ص ١٠٥:</span>
                <span className="text-cyan-400 font-mono font-black">{humidity}٪</span>
              </div>
              <input
                type="range"
                min="10"
                max="90"
                step="10"
                value={humidity}
                onChange={(e) => setHumidity(Number(e.target.value))}
                disabled={isMeasuring}
                className="w-full accent-cyan-500 h-1.5 bg-slate-950 rounded cursor-pointer"
              />
            </div>

            {/* معطيات السحب والتدفق */}
            <div className="space-y-2 text-xs text-slate-300">
              <div className="bg-[#0F140E] p-2.5 rounded-lg border border-[#4A6741]/10 flex justify-between items-center">
                <span className="text-slate-400">معدل تبخر الماء وسحب النتح ص١٠٥:</span>
                <span className="text-emerald-400 font-mono font-black">{waterFlowRate} مل/ساعة</span>
              </div>
              <div className="bg-[#0F140E] p-2.5 rounded-lg border border-[#4A6741]/10 flex justify-between items-center">
                <span className="text-slate-400">ارتفاع عمود الصبغة بالساق ص١٠٥:</span>
                <span className="text-rose-400 font-mono font-black">{isMeasuring ? 'صعود نشط...' : `${dyeHeight}٪`}</span>
              </div>
            </div>

            {/* أزرار الإجراء */}
            <div className="pt-1 flex gap-2">
              <button
                type="button"
                onClick={handleRunSimulation}
                disabled={isMeasuring}
                className={`flex-1 py-3 px-2 rounded-xl text-xs font-black transition-all border flex items-center justify-center gap-1.5 ${
                  isMeasuring
                    ? 'bg-slate-900 border-slate-800 text-slate-500 animate-pulse'
                    : 'bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white border-emerald-400 shadow-md'
                }`}
              >
                <span>{isMeasuring ? 'صعود ميكانيكي للعصارة...' : 'بدء النتح وصعود العصارة الخشبية ص١٠٥'}</span>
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

          {/* التقدم والتقييم */}
          <div className="bg-[#0F140E] p-3 rounded-xl border border-[#4A6741]/10 text-xs text-slate-300 space-y-2">
            <span className="text-[10px] text-slate-400 font-bold block mb-1 flex items-center gap-1 justify-end">
              <ClipboardCheck className="w-3.5 h-3.5 text-emerald-400" /> كراسة أبحاث النقل الوعائي:
            </span>
            <div className="flex justify-between items-center bg-slate-950 p-2 rounded border border-slate-900 font-sans text-[11px]">
              <span>التجربة والمنحنى المائي:</span>
              <span className={dyeHeight >= 45 ? 'text-emerald-400 font-bold' : 'text-amber-400'}>
                {dyeHeight >= 45 ? '✔️ تدفق مثالي ونتح عالٍ' : 'محدود (ارفع الحرارة وجفف الجو)'}
              </span>
              {measurementLog.length >= 2 ? (
                <span className="text-emerald-400 font-bold">✔️ مكتمل ص١٠٥</span>
              ) : (
                <span className="text-amber-400">دون قراءتين للمقارنة</span>
              )}
            </div>
          </div>

        </div>

        {/* مسرح المحاكاة بالـ SVG ثلاثي الأبعاد لعمود الخشب والكرفس */}
        <div className="lg:col-span-7 bg-[#0D110C] p-4 rounded-xl border border-[#4A6741]/20 flex flex-col justify-between gap-4 shadow-inner relative overflow-hidden min-h-[380px]">
          
          <div className="relative w-full h-72 bg-gradient-to-b from-[#040604] via-[#091107] to-[#111610] rounded-xl border border-[#212B1E] overflow-hidden flex items-center justify-center shadow-2xl">
            
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 300 240" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* كأس محلول الصبغة ص ١٠٥ */}
              <g transform="translate(60, 110)">
                <rect x="0" y="20" width="45" height="90" fill="url(#dyeBeakerWater)" rx="3" />
                <rect x="0" y="20" width="45" height="90" fill="none" stroke="#64748b" strokeWidth="1.5" />
                <line x1="0" y1="25" x2="45" y2="25" stroke="#f43f5e" strokeWidth="1.2" />
                <text x="22.5" y="80" fill="#fca5a5" fontSize="6.5" textAnchor="middle" fontWeight="bold">محلول صبغة</text>
              </g>

              {/* الكرفس الوعائي الواقف ص ١٠٥ */}
              <g transform="translate(130, 30)">
                {/* ساق الكرفس الأخضر المجسم */}
                <path d="M 10,20 Q 30,20 25,180 L -15,180 Q -10,20 10,20 Z" fill="url(#celeryStem)" stroke="#059669" strokeWidth="1" />

                {/* أوعية الخشب الرأسية بداخل الساق ص ١٠٥ */}
                <g transform="translate(5, 0)">
                  {/* قناة خشب يسار */}
                  <rect x="-10" y="30" width="4" height="150" fill="#1e293b" rx="1" />
                  <rect 
                    x="-10" 
                    y={180 - (isMeasuring ? progress * 1.5 : dyeHeight * 1.5)} 
                    width="4" 
                    height={isMeasuring ? progress * 1.5 : dyeHeight * 1.5} 
                    fill="#f43f5e" 
                    className="transition-all duration-300"
                  />

                  {/* قناة خشب يمين */}
                  <rect x="10" y="30" width="4" height="150" fill="#1e293b" rx="1" />
                  <rect 
                    x="10" 
                    y={180 - (isMeasuring ? progress * 1.5 : dyeHeight * 1.5)} 
                    width="4" 
                    height={isMeasuring ? progress * 1.5 : dyeHeight * 1.5} 
                    fill="#f43f5e" 
                    className="transition-all duration-300"
                  />
                </g>

                {/* تبخر جزيئات الماء من أوراق القمة (سحب النتح ص ١٠٥) */}
                <g transform="translate(10, 10)">
                  {/* أوراق خضراء */}
                  <path d="M 0,0 Q -25,-25 0,-40 Q 25,-25 0,0" fill="#10b981" />
                  <path d="M -5,-10 Q -35,5 -20,25" fill="#059669" />
                  
                  {/* قطرات ماء تتبخر بفعل النتح الحراري ص١٠٥ */}
                  {isMeasuring && (
                    <g className="animate-pulse">
                      <circle cx="-15" cy="-25" r="2.5" fill="#38bdf8" opacity="0.6" className="animate-ping" />
                      <circle cx="15" cy="-30" r="2" fill="#38bdf8" opacity="0.6" className="animate-ping" />
                      <text x="35" y="-15" fill="#38bdf8" fontSize="6.5" fontWeight="bold">تبخر النتح ص١٠٥</text>
                    </g>
                  )}
                </g>
              </g>

              {/* قوة الشد والتماص الجانبي بالأبهر ص ١٠٥ */}
              <g transform="translate(200, 105)">
                <path d="M 15,40 Q -30,0 15,-40" stroke="#fbbf24" strokeWidth="2" strokeDasharray="3,2" className="animate-bounce" />
                <text x="15" y="-55" fill="#fbbf24" fontSize="6" textAnchor="middle" fontWeight="bold">تماسك هيدروجيني ص١٠٥</text>
                <text x="15" y="55" fill="#34d399" fontSize="6" textAnchor="middle" fontWeight="bold">تلاصق سليلوزي ص١٠٥</text>
              </g>

              <defs>
                <linearGradient id="dyeBeakerWater" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#ef4444" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#991b1b" stopOpacity="0.8" />
                </linearGradient>
                <linearGradient id="celeryStem" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#065f46" />
                  <stop offset="50%" stopColor="#10b981" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="#047857" />
                </linearGradient>
              </defs>
            </svg>

            {/* تفاصيل الميكانيكا المائية ص ١٠٥ */}
            <div className="absolute top-3 right-3 bg-slate-950/80 px-2 py-1 rounded-xl border border-slate-800 flex items-center gap-1">
              <span className="text-[9px] text-emerald-400 font-bold">التماسك والتلاصق ص ١٠٥: تفاعل كيميائي بين جزيئات الماء (هيدروجينياً) وجدران السليلوز الخشبية</span>
            </div>

          </div>

          {/* التفسير العلمي الكلي ص ١٠٥ */}
          <div className="w-full bg-[#111610] p-3 rounded-xl border border-[#4A6741]/10 text-center text-xs shadow-md font-semibold text-amber-300 leading-normal">
            {measurementLog.length === 0 ? (
              "💡 توجيه الملاحظة ص ١٠٥: وازن درجات الحرارة والرطوبة لتهيئة قوة سحب النتح، ثم شغل الفحص لمشاهدة اندفاع عمود الصبغة الحمراء ص١٠٥."
            ) : (
              <p className="text-[11px] leading-relaxed">
                📊 برهان سحب النتح ص ١٠٥: عند حرارة بلغت 
                <span className="text-white font-mono font-bold mx-1">{temperature}°م</span> ورطوبة 
                <span className="text-cyan-400 font-mono font-black mx-1">{humidity}٪</span>، 
                انطلقت العصارة الخشبية بسرعة <span className="text-emerald-400 font-mono font-black mx-1">{waterFlowRate} مل/ساعة</span> لتصعد الصبغة بنسبة 
                <span className="text-rose-400 font-mono font-black mx-1">{dyeHeight}٪</span>. 
                ويؤكد هذا دور "سحب النتح" كقوة ساحبة ميكانيكية أساسية تتغلب على الجاذبية الأرضية بفضل ثبات التماسك والتلاصق الجزيئي ص١٠٥.
              </p>
            )}
          </div>

          {/* جدول كراسة رصد الأنشطة ص ١٠٥ */}
          <div className="w-full pt-1 border-t border-slate-800/80">
            <span className="text-[10px] text-slate-400 font-bold block mb-1 flex items-center gap-1 justify-end">
              <Database className="w-3 h-3 text-emerald-400" /> جدول رصد كراسة انتقال الماء والأملاح بالخشب ص ١٠٥
            </span>
            <div className="max-h-24 overflow-y-auto text-[8px] font-mono border border-slate-900 rounded-lg bg-slate-950 p-1 shadow-inner">
              <div className="grid grid-cols-8 text-slate-500 pb-0.5 border-b border-slate-900 font-bold text-center">
                <span>حرارة الجو</span>
                <span>الرطوبة النسبية</span>
                <span>معدل نتح الأوراق</span>
                <span>ارتفاع صعود الصبغة</span>
                <span>قوى التماسك والتلاصق</span>
                <span>حالة صعود العصارة</span>
                <span>محلول الفحص ص١٠٥</span>
                <span>الاستدلال الميكانيكي ص١٠٥</span>
              </div>
              {measurementLog.length === 0 ? (
                <div className="text-center py-2 text-slate-600 font-sans font-medium text-[9px]">لم يتم تسجيل قياسات بعد. اضبط حرارة ورطوبة الجو المحددة ثم ابدأ الفحص لحفظ النتيجة بالكراسة.</div>
              ) : (
                measurementLog.map((log) => (
                  <div key={log.id} className="grid grid-cols-8 text-center text-slate-300 py-1 border-b border-slate-900/30 items-center font-sans font-semibold">
                    <span className="text-amber-400 font-bold text-[8.5px]">{log.ambientTemp}</span>
                    <span className="text-cyan-400 text-[8px]">{log.relativeHumidity}</span>
                    <span className="text-slate-400 font-mono text-[8px]">{log.transpirationRate}</span>
                    <span className="text-rose-400 font-mono text-[8px] font-bold">{log.dyeAscentHeight}</span>
                    <span className="text-emerald-400 font-mono text-[8.5px] font-black">{log.cohesionTensionStatus}</span>
                    <span className="text-amber-400 text-[8px]">{log.ascentSuccess}</span>
                    <span className="text-slate-400 text-[8px]">صبغة حمراء مائية</span>
                    <span className="text-slate-400 text-[7px] text-right truncate px-0.5" title={log.inference}>{log.inference}</span>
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
