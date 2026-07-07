import React, { useState, useEffect } from 'react';
import { Database, Activity, ClipboardCheck, Layers, HelpCircle, RefreshCw } from 'lucide-react';

interface PhloemFoodTransportLabProps {
  onComplete: () => void;
}

interface PhloemLogEntry {
  id: string;
  sucroseLoading: string;
  osmoticPressure: string;
  osmosisFlowRate: string;
  atpConsumption: string;
  deliveredSucrose: string;
  sievePlateStatus: string;
  inference: string;
}

export const PhloemFoodTransportLab: React.FC<PhloemFoodTransportLabProps> = ({ onComplete }) => {
  const [sucroseLoading, setSucroseLoading] = useState<number>(30); // % sucrose loading in source
  const [pressureDiff, setPressureDiff] = useState<number>(1.5); // atm
  const [translocationRate, setTranslocationRate] = useState<number>(0.5); // mm/sec rate
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [sucroseDelivered, setSucroseDelivered] = useState<number>(0);
  const [measurementLog, setMeasurementLog] = useState<Array<PhloemLogEntry>>([]);

  useEffect(() => {
    // نظرية السريان الكتلي والانسياب ص ١٠٧
    // تحميل عالي للسكروز بالورقة = ضغط أسموزي مرتفع يسحب الماء من الخشب ويدفع الغذاء بقوة
    const pressure = Number((sucroseLoading * 0.05).toFixed(1));
    setPressureDiff(pressure);
    
    const rate = Number((pressure * 0.45).toFixed(2));
    setTranslocationRate(rate);
  }, [sucroseLoading]);

  useEffect(() => {
    if (measurementLog.length >= 2) {
      onComplete();
    }
  }, [measurementLog.length, onComplete]);

  const handleRunSimulation = () => {
    setIsRunning(true);
    setSucroseDelivered(0);
    let currentDelivered = 0;

    const interval = setInterval(() => {
      currentDelivered = Math.min(currentDelivered + Math.round(translocationRate * 15 + 4), 100);
      if (currentDelivered >= 100) {
        clearInterval(interval);
        setSucroseDelivered(100);
        setIsRunning(false);

        // تدوين فوري لنتائج الانتقال ص ١٠٧
        const newEntry: PhloemLogEntry = {
          id: Math.random().toString(36).substr(2, 9),
          sucroseLoading: `${sucroseLoading}٪ (عالي المصدر)`,
          osmoticPressure: `${pressureDiff} ضغط جوي (atm)`,
          osmosisFlowRate: `${translocationRate} مم/ث`,
          atpConsumption: sucroseLoading > 50 ? 'عالٍ جداً (نقل نشط مكثف)' : 'متوسط (نظام منخفض)',
          deliveredSucrose: '١٠٠٪ (حمولة كاملة)',
          sievePlateStatus: 'مفتوحة (مرور من خلال الثقوب ص١٠٧)',
          inference: 'برهنت التجربة نظرية السريان الكتلي؛ حيث ارتفع الضغط الاسموزي بالمصدر مما سحب ماء الخشب ودفع محلول السكروز عبر الصفائح ص١٠٧'
        };
        setMeasurementLog(current => {
          if (!current.some(item => item.sucroseLoading === newEntry.sucroseLoading)) {
            return [...current, newEntry];
          }
          return current;
        });
      } else {
        setSucroseDelivered(currentDelivered);
      }
    }, 150);
  };

  const handleResetLab = () => {
    setSucroseLoading(30);
    setIsRunning(false);
    setSucroseDelivered(0);
    setMeasurementLog([]);
  };

  return (
    <div className="space-y-4 w-full text-right bg-[#141813] p-5 rounded-2xl border border-[#4A6741]/30 shadow-2xl" id="lab-phloem-transport">
      
      {/* ترويسة اللاب ص ١٠٧ */}
      <div className="flex items-center gap-3 border-b border-[#4A6741]/30 pb-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#4A6741]/40 to-emerald-900/20 flex items-center justify-center border border-[#4A6741]/40 shadow-inner">
          <span className="text-2xl text-emerald-400">🪵</span>
        </div>
        <div>
          <h4 className="text-sm font-black text-emerald-400 tracking-wide">نمذجة حركة وانسياب الغذاء باللحاء بنظرية السريان الكتلي (ص ١٠٧)</h4>
          <p className="text-[11px] text-slate-400">افحص آلية انتقال السكروز (الغذاء الجاهز) من مناطق التصنيع "المصدر" (الأوراق ص ١٠٧) إلى مناطق الاستهلاك "المصب" (الجذور ص ١٠٧) بالاعتماد على فرق الضغط الأسموزي.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        
        {/* اللوحة اليمنى */}
        <div className="lg:col-span-5 bg-[#1A2219] p-4 rounded-xl border border-[#4A6741]/20 flex flex-col justify-between gap-4 shadow-lg">
          <div className="space-y-4">
            
            <h5 className="text-xs font-bold text-slate-400 border-b border-[#4A6741]/10 pb-1.5 flex items-center gap-1 justify-end">
              ⚙️ لوحة شحن السكروز النشط ومعايرة الضغط الاسموزي
            </h5>

            {/* Sucrose slider */}
            <div>
              <div className="flex justify-between items-center text-xs mb-1">
                <span className="text-slate-300">🍃 تركيز السكروز المنتج بالأوراق ص ١٠٧:</span>
                <span className="text-amber-400 font-mono font-black">{sucroseLoading}٪</span>
              </div>
              <input
                type="range"
                min="20"
                max="80"
                step="10"
                value={sucroseLoading}
                onChange={(e) => setSucroseLoading(Number(e.target.value))}
                disabled={isRunning}
                className="w-full accent-amber-500 h-1.5 bg-slate-950 rounded cursor-pointer"
              />
            </div>

            {/* معطيات انتقال اللحاء */}
            <div className="space-y-2 text-xs text-slate-300">
              <div className="bg-[#0F140E] p-2.5 rounded-lg border border-[#4A6741]/10 flex justify-between items-center">
                <span className="text-slate-400">فرق الضغط الهيدروستاتيكي المتولد:</span>
                <span className="text-cyan-400 font-mono font-black">{pressureDiff} atm</span>
              </div>
              <div className="bg-[#0F140E] p-2.5 rounded-lg border border-[#4A6741]/10 flex justify-between items-center">
                <span className="text-slate-400">سرعة الانسياب المقدرة ص ١٠٧:</span>
                <span className="text-emerald-400 font-mono font-black">{translocationRate} مم/ثانية</span>
              </div>
            </div>

            {/* أزرار التجربة */}
            <div className="pt-1 flex gap-2">
              <button
                type="button"
                onClick={handleRunSimulation}
                disabled={isRunning}
                className={`flex-1 py-3 px-2 rounded-xl text-xs font-black transition-all border flex items-center justify-center gap-1.5 ${
                  isRunning
                    ? 'bg-slate-900 border-slate-800 text-slate-500 animate-pulse'
                    : 'bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white border-emerald-400 shadow-md'
                }`}
              >
                <span>{isRunning ? 'انسياب محلول الغذاء...' : 'شحن وتفعيل انسياب اللحاء ص١٠٧'}</span>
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

          {/* لوحة مراقبة الأسموزية */}
          <div className="bg-[#0F140E] p-3 rounded-xl border border-[#4A6741]/10 text-xs text-slate-300 space-y-2">
            <span className="text-[10px] text-slate-400 font-bold block mb-1 flex items-center gap-1 justify-end">
              <ClipboardCheck className="w-3.5 h-3.5 text-emerald-400" /> كراسة رصد نقل الكربوهيدرات ص ١٠٧:
            </span>
            <div className="flex justify-between items-center bg-slate-950 p-2 rounded border border-slate-900 font-sans text-[11px]">
              <span>الوصول للمصب (الجذور):</span>
              <span className="text-emerald-400 font-bold">{sucroseDelivered}٪</span>
              {measurementLog.length >= 2 ? (
                <span className="text-emerald-400 font-bold">✔️ مكتمل ص١٠٧</span>
              ) : (
                <span className="text-amber-400">دون نتيجتين بتركيزين مختلفين</span>
              )}
            </div>
          </div>

        </div>

        {/* مسرح المحاكاة بالـ SVG ثلاثي الأبعاد */}
        <div className="lg:col-span-7 bg-[#0D110C] p-4 rounded-xl border border-[#4A6741]/20 flex flex-col justify-between gap-4 shadow-inner relative overflow-hidden min-h-[380px]">
          
          <div className="relative w-full h-72 bg-gradient-to-b from-[#040604] via-[#091107] to-[#111610] rounded-xl border border-[#212B1E] overflow-hidden flex items-center justify-center shadow-2xl">
            
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 300 240" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* أنبوب الخشب اليساري (مجرى الماء) */}
              <g transform="translate(60, 20)">
                <rect x="0" y="10" width="35" height="180" fill="url(#xylemGrad)" rx="3" opacity="0.8" />
                <line x1="0" y1="10" x2="0" y2="190" stroke="#0284c7" strokeWidth="1.5" />
                <line x1="35" y1="10" x2="35" y2="190" stroke="#0284c7" strokeWidth="1.5" />
                <text x="17.5" y="180" fill="#38bdf8" fontSize="7.5" fontWeight="bold" textAnchor="middle">قناة الخشب</text>
                
                {/* أسهم سريان مياه الخشب الصاعدة */}
                <path d="M 17,140 L 17,80" stroke="#0ea5e9" strokeWidth="2.5" strokeLinecap="round" className="animate-pulse" />
                <polygon points="17,74 13,81 21,81" fill="#0ea5e9" />
              </g>

              {/* أنبوب اللحاء اليميني (مجرى السكروز عبر الصفائح الغربالية) */}
              <g transform="translate(180, 20)">
                <rect x="0" y="10" width="45" height="180" fill="url(#phloemGrad)" rx="3" opacity="0.9" />
                <line x1="0" y1="10" x2="0" y2="190" stroke="#059669" strokeWidth="1.5" />
                <line x1="45" y1="10" x2="45" y2="190" stroke="#059669" strokeWidth="1.5" />
                <text x="22.5" y="180" fill="#34d399" fontSize="7.5" fontWeight="bold" textAnchor="middle">أنبوب منخلي</text>

                {/* صفائح غربالية مثقبة مجهرياً ص ١٠٧ */}
                <line x1="0" y1="60" x2="45" y2="60" stroke="#fbbf24" strokeWidth="2.5" strokeDasharray="3,2" />
                <line x1="0" y1="110" x2="45" y2="110" stroke="#fbbf24" strokeWidth="2.5" strokeDasharray="3,2" />
                <line x1="0" y1="150" x2="45" y2="150" stroke="#fbbf24" strokeWidth="2.5" strokeDasharray="3,2" />
                <text x="50" y="62" fill="#fbbf24" fontSize="5.5">صفيحة منخلية</text>

                {/* جزيئات السكروز المستديرة الذائبة تتدفق لأسفل بالانسياب */}
                {isRunning && (
                  <g className="animate-pulse">
                    <circle cx="15" cy={35 + (sucroseDelivered * 1.2)} r="4" fill="#fbbf24" />
                    <circle cx="30" cy={45 + (sucroseDelivered * 1.2)} r="3" fill="#f59e0b" />
                    <circle cx="20" cy={55 + (sucroseDelivered * 1.2)} r="3.5" fill="#fbbf24" />
                  </g>
                )}
              </g>

              {/* انتقال اسموزي جانبي للماء من الخشب إلى اللحاء ص ١٠٧ */}
              <g transform="translate(100, 70)">
                <path d="M 0,15 L 75,15" stroke="#38bdf8" strokeWidth="2.5" strokeDasharray="4,2" className="animate-bounce" />
                <polygon points="78,15 71,11 71,19" fill="#38bdf8" />
                <text x="35" y="8" fill="#38bdf8" fontSize="6.5" textAnchor="middle" fontWeight="bold">أسموزية الماء ص١٠٧</text>
              </g>

              {/* الخلايا المرافقة التي تستهلك الـ ATP لشحن السكروز ص ١٠٧ */}
              <g transform="translate(235, 40)">
                <rect x="0" y="0" width="20" height="30" rx="3" fill="#1e293b" stroke="#059669" strokeWidth="1" />
                <text x="10" y="12" fill="#34d399" fontSize="5" textAnchor="middle" fontWeight="bold">خلية</text>
                <text x="10" y="20" fill="#34d399" fontSize="5" textAnchor="middle" fontWeight="bold">مرافقة</text>
                <circle cx="10" cy="25" r="2.5" fill="#ef4444" className="animate-ping" />
                <text x="-15" y="-5" fill="#f87171" fontSize="5.5" fontWeight="black">مضخات شحن ATP ص١٠٧</text>
              </g>

              <defs>
                <linearGradient id="xylemGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#075985" />
                  <stop offset="50%" stopColor="#0284c7" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#0c4a6e" />
                </linearGradient>
                <linearGradient id="phloemGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#065f46" />
                  <stop offset="50%" stopColor="#059669" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#064e3b" />
                </linearGradient>
              </defs>
            </svg>

            {/* تفاصيل الانتقال */}
            <div className="absolute bottom-4 right-4 bg-slate-950/80 px-2 py-1 rounded-xl border border-slate-800 flex items-center gap-1">
              <span className="text-[9px] text-emerald-400 font-bold">الصفائح الغربالية ص ١٠٧: ثقوب مجهرية تنظم ضغط وسريان المغذيات السكرية للأنسجة</span>
            </div>

          </div>

          {/* التفسير العلمي الكلي ص ١٠٧ */}
          <div className="w-full bg-[#111610] p-3 rounded-xl border border-[#4A6741]/10 text-center text-xs shadow-md font-semibold text-amber-300 leading-normal">
            {measurementLog.length === 0 ? (
              "💡 توجيه الملاحظة ص ١٠٧: عاير مستوى تحميل السكروز بالأوراق لتوليد الضغط، ثم انقر على بدء النقل لمراقبة أسموزية الماء والانسداد والتدفق للثمار."
            ) : (
              <p className="text-[11px] leading-relaxed">
                📊 برهان السريان الكتلي ص ١٠٧: بتتبع حمولة سكروز تبلغ 
                <span className="text-white font-mono font-bold mx-1">{sucroseLoading}٪</span>، 
                سجل المقياس ضغطاً اسموزياً يعادل <span className="text-cyan-400 font-mono font-black mx-1">{pressureDiff} atm</span>. 
                وتثبت الفيزياء الحيوية أن تدفق السكر المرتفع يسحب جزيئات الماء قسرياً من الخشب، مما يولد دفعاً هيدروستاتيكياً ينساب عبر الثقوب الغربالية ص١٠٧ لتغذية المصبات الجذري والثمري.
              </p>
            )}
          </div>

          {/* جدول كراسة رصد الأنشطة ص ١٠٧ */}
          <div className="w-full pt-1 border-t border-slate-800/80">
            <span className="text-[10px] text-slate-400 font-bold block mb-1 flex items-center gap-1 justify-end">
              <Database className="w-3 h-3 text-emerald-400" /> جدول رصد كراسة انسياب اللحاء ص ١٠٧
            </span>
            <div className="max-h-24 overflow-y-auto text-[8px] font-mono border border-slate-900 rounded-lg bg-slate-950 p-1 shadow-inner">
              <div className="grid grid-cols-8 text-slate-500 pb-0.5 border-b border-slate-900 font-bold text-center">
                <span>تحميل السكروز</span>
                <span>الضغط الأسموزي المتولد</span>
                <span>سرعة التدفق ص١٠٧</span>
                <span>استهلاك الـ ATP</span>
                <span>تفريغ السكر بالمصب</span>
                <span>ثقوب الصفائح ص١٠٧</span>
                <span>حالة الانسياب</span>
                <span>الاستدلال الميكانيكي ص١٠٧</span>
              </div>
              {measurementLog.length === 0 ? (
                <div className="text-center py-2 text-slate-600 font-sans font-medium text-[9px]">لم يتم تسجيل قياسات بعد. غير تركيز السكروز وشغل النقل النشط لحفظ القراءة بالكراسة.</div>
              ) : (
                measurementLog.map((log) => (
                  <div key={log.id} className="grid grid-cols-8 text-center text-slate-300 py-1 border-b border-slate-900/30 items-center font-sans font-semibold">
                    <span className="text-amber-400 font-bold text-[8.5px]">{log.sucroseLoading}</span>
                    <span className="text-cyan-400 text-[8px]">{log.osmoticPressure}</span>
                    <span className="text-slate-400 font-mono text-[8px]">{log.osmosisFlowRate}</span>
                    <span className="text-slate-400 font-mono text-[8px]">{log.atpConsumption}</span>
                    <span className="text-rose-400 font-mono text-[8px] font-bold">{log.deliveredSucrose}</span>
                    <span className="text-emerald-400 font-mono text-[8.5px] font-black">{log.sievePlateStatus}</span>
                    <span className="text-amber-400 text-[8px]">انسياب كتلي منتظم</span>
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
