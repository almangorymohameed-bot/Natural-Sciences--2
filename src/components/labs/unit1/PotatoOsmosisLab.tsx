import React, { useState, useEffect } from 'react';
import { Activity, Database, ClipboardCheck, Layers } from 'lucide-react';

interface PotatoOsmosisLabProps {
  onComplete: () => void;
}

export const PotatoOsmosisLab: React.FC<PotatoOsmosisLabProps> = ({ onComplete }) => {
  const [salinity, setSalinity] = useState<number>(0); // % salt concentration
  const [status, setStatus] = useState<'dry' | 'immersed' | 'complete'>('dry');
  const [initialMass] = useState<number>(10.0); // grams
  const [finalMass, setFinalMass] = useState<number>(10.0);
  const [percentChange, setPercentChange] = useState<number>(0);
  const [texture, setTexture] = useState<string>('صلبة وعادية');
  const [timerLeft, setTimerLeft] = useState<number>(0);
  
  // كراسة الأنشطة لتوثيق التحولات الأسموزية
  const [osmosisLog, setOsmosisLog] = useState<Array<{ conc: string; initial: string; final: string; change: string; text: string }>>([]);

  const handleImmerse = () => {
    setStatus('immersed');
    setTimerLeft(4);

    let finalValue = 10.0;
    let txt = 'مرنة وعادية (متوازنة)';
    let pChange = 0;

    if (salinity === 0) {
      finalValue = 11.5; // +15% mass
      txt = 'صلبة جداً ومتوترة (انتفاخ كامل)';
      pChange = 15;
    } else if (salinity === 0.9) {
      finalValue = 10.0;
      txt = 'مرنة وعادية (اتزان مائي)';
      pChange = 0;
    } else {
      finalValue = 8.2; // -18% mass
      txt = 'طرية وذابلة تماماً (انكماش بلزمة)';
      pChange = -18;
    }

    const interval = setInterval(() => {
      setTimerLeft(prev => {
        if (prev <= 1) {
          clearInterval(interval);
          setStatus('complete');
          setFinalMass(finalValue);
          setPercentChange(pChange);
          setTexture(txt);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  // رصد القراءات في الجدول
  const handleRecordData = () => {
    if (status === 'complete') {
      const currentConc = salinity === 0 ? "0% (ماء مقطر)" : salinity === 0.9 ? "0.9% (متعادل)" : "10% (مركز)";
      const changeText = `${percentChange > 0 ? '+' : ''}${percentChange}%`;
      
      if (!osmosisLog.some(item => item.conc === currentConc)) {
        const updatedLog = [
          ...osmosisLog,
          { conc: currentConc, initial: "10.0 g", final: `${finalMass.toFixed(1)} g`, change: changeText, text: texture }
        ];
        setOsmosisLog(updatedLog);
        
        if (updatedLog.length >= 2) {
          onComplete();
        }
      }
    }
  };

  return (
    <div className="space-y-4 w-full text-right bg-[#141813] p-5 rounded-2xl border border-[#4A6741]/30 shadow-2xl" id="lab-potato-osmosis">
      
      {/* ترويسة المعمل السينمائي */}
      <div className="flex items-center gap-3 border-b border-[#4A6741]/30 pb-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#4A6741]/40 to-emerald-900/20 flex items-center justify-center border border-[#4A6741]/40 shadow-inner">
          <span className="text-2xl text-amber-400">🥔</span>
        </div>
        <div>
          <h4 className="text-sm font-black text-emerald-400 tracking-wide">دراسة الاتزان والضغط الأسموزي في الأنسجة الحية</h4>
          <p className="text-[11px] text-slate-400">تحكّم في ملوحة محلول الغمر الخارجي، وراقب بعين المجهر انتفاخ وبلزمة خلايا البطاطس التفاعلية.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        
        {/* اللوحة اليمنى المصلحة والموسعة لمنع الحشرة وانكسار النصوص */}
        <div className="lg:col-span-5 bg-[#1A2219] p-4 rounded-xl border border-[#4A6741]/20 flex flex-col justify-between gap-4 shadow-lg">
          <div className="space-y-4">
            
            <div className="space-y-2">
              <span className="text-[11px] text-[#A3B899] font-bold block">🔬 حدد تركيز محلول الغمر الخارجي:</span>
              <div className="flex flex-col gap-1.5">
                <button
                  type="button"
                  disabled={status === 'immersed'}
                  onClick={() => { setSalinity(0); if(status==='complete') setStatus('dry'); }}
                  className={`py-2 px-3 rounded-xl text-[11px] font-black transition-all border text-right flex justify-between items-center ${
                    salinity === 0 ? 'bg-gradient-to-r from-emerald-700 to-emerald-600 text-white border-emerald-400 shadow-md' : 'bg-[#0F140E] text-slate-400 border-slate-900'
                  }`}
                >
                  <span>💧 ماء مقطر عذب تماماً (0% ملح)</span>
                  {salinity === 0 && <span className="text-[9px] bg-sky-950 text-sky-300 px-2 py-0.5 rounded border border-sky-800/40">منخفض التركيز</span>}
                </button>

                <button
                  type="button"
                  disabled={status === 'immersed'}
                  onClick={() => { setSalinity(0.9); if(status==='complete') setStatus('dry'); }}
                  className={`py-2 px-3 rounded-xl text-[11px] font-black transition-all border text-right flex justify-between items-center ${
                    salinity === 0.9 ? 'bg-gradient-to-r from-emerald-700 to-emerald-600 text-white border-emerald-400 shadow-md' : 'bg-[#0F140E] text-slate-400 border-slate-900'
                  }`}
                >
                  <span>🧪 محلول فسيولوجي متوازن (0.9% ملح)</span>
                  {salinity === 0.9 && <span className="text-[9px] bg-emerald-950 text-emerald-300 px-2 py-0.5 rounded border border-emerald-800/40">متعادل التركيز</span>}
                </button>

                <button
                  type="button"
                  disabled={status === 'immersed'}
                  onClick={() => { setSalinity(10); if(status==='complete') setStatus('dry'); }}
                  className={`py-2 px-3 rounded-xl text-[11px] font-black transition-all border text-right flex justify-between items-center ${
                    salinity === 10 ? 'bg-gradient-to-r from-emerald-700 to-emerald-600 text-white border-emerald-400 shadow-md' : 'bg-[#0F140E] text-slate-400 border-slate-900'
                  }`}
                >
                  <span>🧂 محلول ملحي مركز جداً (10% ملح)</span>
                  {salinity === 10 && <span className="text-[9px] bg-red-950 text-red-300 px-2 py-0.5 rounded border border-red-800/40">عالي التركيز</span>}
                </button>
              </div>
            </div>

            <div className="pt-1">
              <button
                type="button"
                onClick={handleImmerse}
                disabled={status === 'immersed'}
                className="w-full bg-gradient-to-b from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-slate-950 text-xs font-black py-2.5 rounded-xl transition-all shadow-md disabled:from-slate-800 disabled:to-slate-800 disabled:text-slate-500 active:scale-[0.99]"
              >
                {status === 'dry' ? 'غمر أسطوانة البطاطس في المحلول 🧪' :
                 status === 'immersed' ? `⏳ جاري التبادل الأسموزي... (${timerLeft}ث)` : 'إعادة تجربة الفحص والاتزان 🔄'}
              </button>
            </div>
          </div>

          {/* لوحة مخرجات الميزان والقوام الجاري */}
          <div className="bg-[#0F140E] p-3 rounded-xl border border-[#4A6741]/10 text-xs text-slate-300 space-y-1.5 font-mono">
            <span className="text-[10px] text-slate-400 font-bold block mb-0.5 flex items-center gap-1 justify-end font-sans">
              <Layers className="w-3.5 h-3.5 text-amber-500" /> سجل ميزان النظام الداخلي:
            </span>
            <div className="flex justify-between border-t border-slate-900 pt-1">
              <span className="text-slate-500 font-sans">الكتلة الابتدائية:</span>
              <span className="text-slate-300 font-bold">{initialMass.toFixed(1)} g</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500 font-sans">الكتلة النهائية:</span>
              <span className="text-emerald-400 font-black">{status === 'complete' ? `${finalMass.toFixed(1)} g` : '---'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500 font-sans">نسبة التغير بالوزن:</span>
              <span className={`font-black ${percentChange > 0 ? 'text-green-400' : percentChange < 0 ? 'text-rose-400' : 'text-slate-500'}`}>
                {status === 'complete' ? `${percentChange > 0 ? '+' : ''}${percentChange}%` : '---'}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500 font-sans">حالة ونضارة النسيج:</span>
              <span className="text-amber-400 font-sans font-bold text-[10px] text-left truncate max-w-[140px]">{status === 'complete' ? texture : 'في انتظار الغمر'}</span>
            </div>
          </div>
        </div>

        {/* اللوحة اليسرى: مسرح الإنفوجرافيك المتكامل والمقسم تماماً مثل المخطط الوثائقي المتفق عليه */}
        <div className="lg:col-span-7 bg-[#0D110C] p-4 rounded-xl border border-[#4A6741]/20 flex flex-col justify-between gap-4 shadow-inner relative overflow-hidden min-h-[360px]">
          
          <div className="w-full flex-grow bg-gradient-to-b from-[#050704] via-[#091107] to-[#121610] rounded-xl border border-[#212B1E] p-3 flex flex-col md:flex-row gap-4 items-stretch justify-between shadow-2xl relative">
            
            {/* الجهة اليسرى للمسرح: أنبوب الفحص الزجاجي الحقيقي والأسطوانة المغمورة بالداخل بالـ SVG النظيف الثابت الأبعاد */}
            <div className="w-full md:w-5/12 h-64 relative bg-[#070b06]/40 border border-emerald-950 rounded-xl overflow-hidden flex items-center justify-center p-2 shadow-inner">
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 120 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* كأس الفحص المخبري الزجاجي الشفاف */}
                <rect x="30" y="40" width="60" height="130" fill="#38BDF8" fillOpacity="0.04" stroke="#475569" strokeWidth="2" rx="4" />
                
                {/* مستوى المحلول الكيميائي بالداخل يتغير لونه حسب نوع الملوحة */}
                <rect 
                  x="31.5" y="80" width="57" height="89" 
                  fill={salinity === 0 ? "#0284c7" : salinity === 0.9 ? "#0d9488" : "#b45309"} 
                  fillOpacity="0.2" rx="2" 
                />
                <line x1="31" y1="80" x2="89" y2="80" stroke="#38BDF8" strokeWidth="1" opacity="0.4" />
              </svg>

              {/* مجسم نسيج قطعة البطاطس العائم يتأثر حركياً وحجمياً بالـ CSS ثلاثي الأبعاد */}
              <div 
                className={`absolute rounded-xl border-2 flex flex-col items-center justify-center font-bold text-slate-900 transition-all ease-out shadow-2xl z-10 ${
                  status === 'dry' ? 'bottom-20 bg-amber-200 border-amber-400' :
                  status === 'immersed' ? 'bottom-12 bg-amber-300 border-amber-500 animate-bounce [animation-duration:1.5s]' :
                  salinity === 0 ? 'bottom-10 bg-sky-300 border-sky-400 scale-115 shadow-sky-500/20' :
                  salinity === 0.9 ? 'bottom-10 bg-emerald-300 border-emerald-400 scale-100' :
                  'bottom-10 bg-amber-600 border-amber-800 scale-85 opacity-70'
                }`}
                style={{ width: '64px', height: '42px', transitionDuration: '1000ms' }}
              >
                <span className="text-xl select-none">🥔</span>
                <span className="text-[8px] font-black -mt-1 uppercase tracking-wide">
                  {status === 'complete' ? (salinity === 0 ? 'منتفخة' : salinity === 0.9 ? 'متزنة' : 'منكمشة') : 'عينة ص٤'}
                </span>
              </div>
              
              <span className="absolute bottom-2 left-2 text-[8px] bg-[#0D110C] px-1.5 py-0.5 rounded text-slate-400 font-mono border border-slate-900">محلول {salinity}%</span>
            </div>

            {/* الجهة اليمنى للمسرح: التكبير المجهري الحقيقي الفردي للخلية الحية (مطابقة لصورتك حتة حتة) */}
            <div className="w-full md:w-7/12 flex flex-col justify-center items-stretch p-1 bg-[#070906]/60 border border-emerald-950 rounded-xl shadow-md min-h-[220px]">
              <span className="text-[10px] text-emerald-400 font-black block border-b border-emerald-950 pb-1 mb-2 tracking-wide text-center">🔬 الفحص الخلوي المجهري للغشاء والجدار (ص ٨)</span>
              
              <div className="flex items-center justify-center p-3 relative h-36 bg-[#0D110C] rounded-lg border border-slate-900/60 shadow-inner">
                {/* رسم خلية البطاطس الهندسية الـ 3D بالـ SVG النظيف والثابت */}
                <svg className="w-full h-full" viewBox="0 0 140 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* ١. الجدار الخلوي الصلب الخارجي الثابت (Cell Wall) */}
                  <rect x="15" y="10" width="110" height="80" fill="none" stroke="#4A6741" strokeWidth="3" rx="8" />
                  <text x="20" y="22" fill="#4A6741" fontSize="6" fontWeight="bold">جدار خلوي صلب</text>

                  {/* ٢. الغشاء البلازمي الداخلي والفجوة العصارية يتغيران تماثلاً مع الأسموزية */}
                  {status === 'complete' && salinity === 10 ? (
                    /* حالة البلزمة: انسحاب الغشاء تماماً وانكماشه لداخل المركز */
                    <g className="animate-pulse">
                      <rect x="40" y="30" width="60" height="40" fill="#b45309" fillOpacity="0.2" stroke="#ea580c" strokeWidth="1.5" strokeDasharray="3,1" rx="12" />
                      <ellipse cx="70" cy="50" rx="20" ry="12" fill="#78350f" fillOpacity="0.4" />
                      <text x="44" y="42" fill="#ea580c" fontSize="6" fontWeight="bold">بلزمة وانكماش ص٨</text>
                      {/* أسهم خروج المية للخارج المالح */}
                      <path d="M35,35 L10,25 M105,35 L130,25" stroke="#ef4444" strokeWidth="1.2" markerEnd="url(#arrowOut)" />
                    </g>
                  ) : status === 'complete' && salinity === 0 ? (
                    /* حالة الانتفاخ الكامل: تمدد الغشاء ليضغط ويلتصق بالجدار تماماً */
                    <g>
                      <rect x="17" y="12" width="106" height="76" fill="#0284c7" fillOpacity="0.15" stroke="#38BDF8" strokeWidth="2" rx="7" />
                      <ellipse cx="70" cy="50" rx="45" ry="30" fill="#0c4a6e" fillOpacity="0.3" stroke="#38BDF8" strokeWidth="1" />
                      <text x="48" y="52" fill="#38BDF8" fontSize="7" fontWeight="black">ضغط الامتلاء (ص٤)</text>
                      {/* أسهم دخول المية العذبة للداخل */}
                      <path d="M8,20 L22,28 M132,20 L118,28" stroke="#38BDF8" strokeWidth="1.5" markerEnd="url(#arrowIn)" />
                    </g>
                  ) : (
                    /* الحالة الطبيعية: اتزان وتعادل ضغطي مائي */
                    <g>
                      <rect x="22" y="16" width="96" height="68" fill="#115e59" fillOpacity="0.1" stroke="#0d9488" strokeWidth="1.5" rx="6" />
                      <ellipse cx="70" cy="50" rx="32" ry="20" fill="#115e59" fillOpacity="0.2" />
                      <text x="52" y="52" fill="#0d9488" fontSize="7" fontWeight="bold">اتزان غشائي مستقر</text>
                    </g>
                  )}

                  {/* رؤوس الأسهم لتوجيه حركة المية */}
                  <defs>
                    <marker id="arrowOut" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#ef4444" /></marker>
                    <marker id="arrowIn" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#38BDF8" /></marker>
                  </defs>
                </svg>
              </div>
            </div>

          </div>

          {/* نص التحليل والتعليق العلمي والفيزيائي المستخلص نصاً من كتاب نقلة للمناهج الالكترونية */}
          <div className="w-full bg-[#111610] p-2.5 rounded-xl border border-[#4A6741]/10 text-center text-xs shadow-md font-semibold text-amber-300 leading-normal">
            {status < 'complete' ? (
              "💡 التوجيه المخبري: اختر الملوحة المطلوبة واضغط غمر؛ المياه تتحرك دائماً عبر الغشاء من الوسط الأقل تركيزاً للأعلى تركيزاً للأملاح."
            ) : (
              <p>
                {salinity === 0 ? "📊 استنتاج ص ٤: الماء المقطر عذب تماماً، يتدفق لداخل نسيج البطاطس أسموزياً لارتفاع أملاح فجوته؛ مسبباً انتفاخاً خلويّاً كاملاً وزيادة في الكتلة." :
                 salinity === 0.9 ? "📊 استنتاج ص ٧: تركيز المحلول الفيزيولوجي يطابق تماماً تركيز الأملاح الداخلية لخلايا النبات، فحركة جزيئات المية متساوية ولا يطرأ أي تبدل بالوزن." :
                 "📊 استنتاج ص ٨: المحلول الخارجي مفرط الملوحة (١٠٪)، يسحب الموية من الفجوات العصارية للخارج؛ مما يترتب عليه انسحاب الغشاء البلازمي وبلزمته، ليصبح القوام طرياً للغاية وتفقد كتلتها."}
              </p>
            )}
          </div>

          {/* كراسة الأنشطة ص ١٠٧ لتوثيق نتائج الضغط الأسموزي */}
          <div className="w-full pt-1 border-t border-[#4A6741]/20/80">
            <span className="text-[10px] text-slate-400 font-bold block mb-1.5 flex items-center gap-1 justify-end">
              <Database className="w-3 h-3 text-emerald-400" /> مخطط كراسة رصد الأنشطة والاتزان الأسموزي (ص ١٠٧)
            </span>
            <div className="max-h-20 overflow-y-auto text-[8px] font-mono border border-slate-900 rounded-lg bg-[#0D110C] p-1 shadow-inner">
              <div className="grid grid-cols-5 text-slate-500 pb-0.5 border-b border-slate-900 font-bold text-center">
                <span>محلول الغمر</span>
                <span>الكتلة $V_1$</span>
                <span>الكتلة $V_2$</span>
                <span>التغير النسيجي</span>
                <span>حالة القوام ص٨</span>
              </div>
              {osmosisLog.length === 0 ? (
                <div className="text-center py-2 text-slate-600 font-sans font-medium text-[9px]">لم يتم تدوين قراءات بعد. أتمم التجارب واضغط رصد لحفظ التوازن البيولوجي.</div>
              ) : (
                osmosisLog.map((log, idx) => (
                  <div key={idx} className="grid grid-cols-5 text-center text-slate-300 py-1 border-b border-slate-900/30 items-center font-sans font-semibold">
                    <span className="text-sky-400 text-[8px] font-bold">{log.conc}</span>
                    <span className="text-slate-400 font-mono text-[9px]">{log.initial}</span>
                    <span className="text-emerald-400 font-mono text-[9px] font-bold">{log.final}</span>
                    <span className={`text-[9px] font-mono font-bold ${log.change.includes('+') ? 'text-green-400' : log.change.includes('0') ? 'text-slate-400' : 'text-rose-400'}`}>{log.change}</span>
                    <span className="text-amber-400 text-right truncate px-0.5 text-[8px]" title={log.text}>{log.text}</span>
                  </div>
                ))
              )}
            </div>
            {/* زر تدوين النتيجة التابع لكراسة الأنشطة */}
            {status === 'complete' && (
              <button 
                type="button" onClick={handleRecordData}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-1.5 rounded-lg text-[10px] transition flex items-center justify-center gap-1 shadow mt-1.5 animate-fadeIn"
              >
                <ClipboardCheck className="w-3.5 h-3.5" />
                <span>أكّد ورصد قراءة المحلول الحالي في جدول كراسة الأنشطة ص ١٠٧ 📊</span>
              </button>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};