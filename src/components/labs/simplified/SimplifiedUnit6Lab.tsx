import React, { useState, useEffect } from 'react';
import { Sun, CloudRain, Database, ClipboardCheck } from 'lucide-react';

interface SimplifiedLabProps {
  lessonIndex: number;
  onComplete: () => void;
}

export const SimplifiedUnit6Lab: React.FC<SimplifiedLabProps> = ({ lessonIndex, onComplete }) => {
  const [inputVal1, setInputVal1] = useState<number>(35); // درجة حرارة البيئة (°م)
  
  // سجل رصد ومخطط العمليات الفيزيائية لدورة المادة ص ١١٧
  const [cycleLog, setCycleLog] = useState<Array<{ temp: string; state: string; process: string; result: string }>>([]);

  const handleRecordCycleData = () => {
    const currentTempText = `${inputVal1}°م`;
    const currentState = inputVal1 >= 60 ? "🌧️ أمطار غزيرة" : inputVal1 >= 25 ? "🌤️ تبخر معتدل" : "❄️ صقيع وتجمد";
    const currentProcess = inputVal1 >= 60 ? "تكثف وهطول متكامل" : inputVal1 >= 25 ? "تبخر وتصاعد الغاز" : "انعدام التبخر (سكون)";
    const currentResult = inputVal1 >= 60 ? "هطول المطر ليروي الأودية ص ١١٢" : inputVal1 >= 25 ? "تغذية السحب بالرطوبة ص ١١١" : "تجمد سطحي للمياه الجارية";

    if (!cycleLog.some(item => item.state === currentState)) {
      const updatedLog = [...cycleLog, { temp: currentTempText, state: currentState, process: currentProcess, result: currentResult }];
      setCycleLog(updatedLog);

      // يكتمل المعمل الإنساني الأخير بنجاح عند رصد حالتين مختلفتين في جدول كراسة التقويم
      if (updatedLog.length >= 2) {
        onComplete();
      }
    }
  };

  return (
    <div className="space-y-4 w-full text-right bg-[#141813] p-5 rounded-2xl border border-[#4A6741]/30 shadow-2xl" id="simplified-lab-6">
      
      {/* ترويسة الفيلم الوثائقي الهيدرولوجي */}
      <div className="flex items-center gap-3 border-b border-[#4A6741]/30 pb-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#4A6741]/40 to-emerald-900/20 flex items-center justify-center border border-[#4A6741]/40 shadow-inner">
          <span className="text-2xl text-sky-400">🌧️</span>
        </div>
        <div>
          <h4 className="text-sm font-black text-emerald-400 tracking-wide">المشهد الوثائقي المتكامل: دورة المياه والأمطار الطبيعية (ص ١١١ - ص ١١٢)</h4>
          <p className="text-[11px] text-slate-400">شاهد معجزة الطبيعة في تحول المادة؛ اضبط حرارة الشمس لمراقبة التبخر، والتكثف، والهطول الفعلي.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        
        {/* اللوحة اليمنى: لوحة التحكم ومنزلق الطاقة الحرارية للشمس */}
        <div className="lg:col-span-5 bg-[#1A2219] p-4 rounded-xl border border-[#4A6741]/20 flex flex-col justify-between gap-4 shadow-lg">
          <div className="space-y-4">
            
            <div>
              <div className="flex justify-between items-center text-xs mb-2">
                <span className="text-slate-300 font-bold">🌡️ طاقة أشعة الشمس والحرارة المحفزة:</span>
                <span className="text-emerald-400 font-mono font-black bg-[#0D110C] px-2 py-0.5 rounded border border-emerald-900/30 text-sm">{inputVal1}°م</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                step="5"
                value={inputVal1}
                onChange={(e) => setInputVal1(parseInt(e.target.value))}
                className="w-full accent-emerald-500 h-1.5 bg-[#0D110C] rounded cursor-pointer"
              />
              <div className="flex justify-between text-[9px] text-slate-500 font-bold mt-1">
                <span>١٠٠°م (غليان وتبخر تام)</span>
                <span>٠°م (صقيع ثلجي)</span>
              </div>
            </div>

            {/* التعريف العلمي والفيزيائي للعمليات الثلاثة ص ١١١ */}
            <div className="bg-[#0F140E] p-3 rounded-xl border border-[#4A6741]/10 text-[11px] text-slate-400 leading-relaxed space-y-2">
              <div className="font-black text-emerald-400 border-b border-emerald-950 pb-1 flex items-center gap-1">📌 العمليات الهيدرولوجية المقررة (نقلة للمناهج الالكترونية):</div>
              <div>١. <strong className="text-amber-400">التبخر الفعلي (ص ١١١):</strong> طاقة الشمس تحول المياه الجارية بالمحيط والبحيرات لغاز بخار ماء خفيف يصعد رأسياً في الفضاء.</div>
              <div>٢. <strong className="text-sky-400">التكثف السحابي (ص ١١١):</strong> يبرد البخار في طبقات الجو العليا ويتحول لقطرات سائلة دقيقة تتجمع لتصنع الغيوم الكثيفة.</div>
              <div>٣. <strong className="text-indigo-400">الهطول أو المطر (ص ١١٢):</strong> عندما تثقل الغيوم، تنزل الأمطار بفعل الجاذبية لتعود المية للبحار وتكتمل الدورة الطبيعية.</div>
            </div>

            <div className="pt-1">
              <button 
                type="button"
                onClick={handleRecordCycleData}
                className="w-full bg-gradient-to-b from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-slate-950 text-xs font-black py-2.5 rounded-xl transition-all shadow-md active:scale-[0.99]"
              >
                <ClipboardCheck className="h-4 w-4" />
                <span>رصد الحالة في كراسة إحصاء البيئة ص ١١٧ 📋</span>
              </button>
            </div>
          </div>

          <div className="p-2.5 bg-[#0F140E] rounded-xl text-center border border-[#4A6741]/10 text-xs text-amber-300 font-bold">
            📊 حالة الطقس الحالية: <span className="text-white font-mono">{inputVal1 >= 60 ? "🌧️ هطول أمطار غزيرة وتكثف" : inputVal1 >= 25 ? "🌤️ تبخر وصعود بخاري طبيعي" : "❄️ غيوم وصقيع متجمد"}</span>
          </div>
        </div>

        {/* اللوحة اليسرى: مسرح المخطط الوثائقي الكامل المبني بالـ SVG المتكامل المفتوح (شمس، جبال، بحار، غيوم ومطر) */}
        <div className="lg:col-span-7 bg-[#0D110C] p-4 rounded-xl border border-[#4A6741]/20 flex flex-col justify-between gap-4 shadow-inner relative min-h-[340px]">
          
          <div className="relative w-full h-64 bg-gradient-to-b from-[#050704] via-[#09111a] to-[#111a24] rounded-xl border border-[#212B1E] overflow-hidden p-1 shadow-2xl">
            
            {/* رسم الدورة المتكاملة والمغسولة بالـ SVG الجمالي والثابت الأبعاد */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 240 240" fill="none" xmlns="http://www.w3.org/2000/svg">
              
              {/* رسم الجبال والوديان الجانبية لتجميع المية ص ١١٢ */}
              <path d="M0,180 L40,130 L80,165 L110,140 L140,170 L240,170" stroke="#3d4f38" strokeWidth="2" strokeLinecap="round" />
              <path d="M0,180 L40,130 L80,165 L110,140 L140,170 L240,170 L240,240 L0,240 Z" fill="#182215" opacity="0.6" />
              
              {/* تجميع مياه المحيط أو البحيرة الجارية ص ١١١ */}
              <rect x="110" y="170" width="130" height="70" fill="url(#oceanGrad)" opacity="0.8" rx="4" />
              <line x1="110" y1="170" x2="240" y2="170" stroke="#38BDF8" strokeWidth="1.5" opacity="0.6" />

              {/* تحريك وتصاعد جزيئات بخار الماء غازياً حسب الحرارة طردياً ص ١١١ */}
              {inputVal1 >= 25 && (
                <g fill="#7DD3FC" opacity={`${Math.min(1, inputVal1 / 70)}`}>
                  {/* البخار طالع من البحيرة باتجاه الغيوم */}
                  <circle cx="140" cy="140" r="1.5" className="animate-ping" />
                  <circle cx="170" cy="120" r="2" className="animate-ping" style={{ animationDelay: '0.3s' }} />
                  <circle cx="200" cy="135" r="1.5" className="animate-ping" style={{ animationDelay: '0.6s' }} />
                  
                  {/* خطوط حركية صاعدة */}
                  <path d="M150,155 L150,135 M185,150 L188,130 M210,155 L210,140" stroke="#38BDF8" strokeWidth="1" strokeDasharray="3,3" />
                  <text x="160" y="150" fill="#38BDF8" fontSize="7" fontWeight="bold">تبخر ص ١١١</text>
                </g>
              )}

              {/* هطول المطر السائل أو الثلوج الطبيعية ص ١١٢ */}
              {inputVal1 >= 60 ? (
                /* أمطار غزيرة متساقطة لتروي الجبال والمحيط */
                <g stroke="#38BDF8" strokeWidth="1.5" strokeLinecap="round" className="animate-pulse">
                  <line x1="40" y1="65" x2="35" y2="110" />
                  <line x1="65" y1="65" x2="60" y2="110" />
                  <line x1="90" y1="65" x2="85" y2="110" />
                  <line x1="120" y1="65" x2="115" y2="110" />
                  <text x="50" y="95" fill="#38BDF8" fontSize="8" fontWeight="bold" stroke="none">هطول ص ١١٢</text>
                </g>
              ) : inputVal1 < 15 ? (
                /* تساقط صقيع وثلوج خفيفة عند البرد الشديد ص ١١٢ */
                <g fill="#E2E8F0" fontSize="10" className="animate-bounce">
                  <text x="45" y="70">❄️</text>
                  <text x="85" y="75">❄️</text>
                  <text x="115" y="65">❄️</text>
                </g>
              ) : null}

              {/* التدرجات اللونية لتصميم عمق المحيط والبحيرة */}
              <defs>
                <linearGradient id="oceanGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#0284c7" />
                  <stop offset="100%" stopColor="#0f172a" />
                </linearGradient>
              </defs>
            </svg>

            {/* الأيقونات التفاعلية المعلقة ديناميكياً جوة المسرح الهيدرولوجي */}
            {/* ١. غيوم التكثف متغيرة الكثافة واللون ص ١١١ */}
            
            <div 
              className="absolute top-4 left-6 transition-all duration-500 flex items-center gap-1 z-10"
              style={{ opacity: `${Math.min(1, 0.2 + inputVal1 / 50)}` }}
            >
              <div className={`p-2 rounded-xl bg-[#1A2219] border border-[#4A6741]/20 backdrop-blur-[1px] flex flex-col items-center shadow-lg`}>
                <CloudRain className={`h-8 w-8 ${inputVal1 >= 60 ? 'text-slate-500 animate-bounce' : 'text-slate-300'}`} />
                <span className="text-[7px] text-sky-300 font-bold font-mono mt-0.5">تكثف السحب ص ١١١</span>
              </div>
            </div>

            {/* ٢. الشمس التفاعلية المتوهجة طردياً مع منزلق الحرارة */}
            <div 
              className="absolute top-4 right-6 transition-all duration-300 z-10"
              style={{ transform: `scale(${1 + inputVal1 / 180})` }}
            >
              <div className="p-2 bg-[#0D110C]/60 rounded-xl border border-[#4A6741]/20 shadow-xl flex flex-col items-center">
                <Sun className={`h-6 w-6 text-yellow-400 ${inputVal1 >= 55 ? 'animate-spin [animation-duration:15s]' : ''} filter drop-shadow-[0_0_8px_rgba(250,204,21,0.6)]`} />
                <span className="text-[7px] text-amber-400 font-bold font-mono mt-0.5">طاقة الشمس</span>
              </div>
            </div>

            {/* ملصق مائي عائم عالي الوضوح للبحيرة */}
            <span className="absolute bottom-2 right-4 text-[9px] font-black text-sky-300 font-mono bg-[#0D110C]/80 px-2 py-0.5 rounded border border-sky-900/40 shadow">
              🌊 مياه جارية (ص ١١١)
            </span>
          </div>

          {/* نص التحليل والتعليق الصوتي المنهجي الدقيق المأخوذ من الكتاب المدرسي */}
          <div className="w-full bg-[#111610] p-2.5 rounded-xl border border-[#4A6741]/10 text-center text-xs shadow-md font-semibold">
            <p className="text-amber-300 leading-normal">
              {inputVal1 >= 60 
                ? "🌧️ استنتاج ص ١١٢: نلاحظ عند بلوغ التبخر ذروته، يتكاثف البخار بشدة في طبقات الجو الباردة، مما يؤدي لهطول الأمطار لتغذية المجاري والمياه المفتوحة طوعاً." 
                : inputVal1 >= 25 
                ? `📊 استنتاج ص ١١١: عند حرارة ${inputVal1}°م المعتدلة، تعمل طاقة الشمس على تبخير المية وتصعيدها غازياً في الجو لتكوين السحب بانتظام.` 
                : "❄️ استنتاج ص ١١٢: البرودة الشديدة وانخفاض الحرارة دون ١٥°م يؤديان لتكون صقيع أو ثلوج خفيفة مع انعدام كامل لتيار التبخر الجاري."}
            </p>
          </div>

          {/* لوحة ومخطط كراسة الأنشطة ص ١١٧ المصلح والمطور والواقعي */}
          <div className="w-full pt-1 border-t border-[#4A6741]/20/80">
            <span className="text-[10px] text-slate-400 font-bold block mb-1.5 flex items-center gap-1 justify-end">
              <Database className="w-3 h-3 text-emerald-400" /> كراسة الأنشطة المعملية وتوثيق دورة المادة (ص ١١٧)
            </span>
            <div className="max-h-20 overflow-y-auto text-[8px] font-mono border border-slate-900 rounded-lg bg-[#0D110C] p-1 shadow-inner">
              <div className="grid grid-cols-4 text-slate-500 pb-0.5 border-b border-slate-900 font-bold text-center">
                <span>درجة الحرارة</span>
                <span>حالة الطقس</span>
                <span>العملية الفيزيائية</span>
                <span>النتيجة البيئية ص ١١١</span>
              </div>
              {cycleLog.length === 0 ? (
                <div className="text-center py-2 text-slate-600 font-sans font-medium text-[9px]">لم يتم رصد أي بيانات بعد. حرّك منزلق الحرارة لتوثيق التحولات الفيزيائية بالدورة (ص ١١٧).</div>
              ) : (
                cycleLog.map((log, idx) => (
                  <div key={idx} className="grid grid-cols-4 text-center text-slate-300 py-0.5 border-b border-slate-900/30 items-center font-sans font-semibold animate-fadeIn">
                    <span className="text-sky-400 font-mono font-bold">{log.temp}</span>
                    <span className="text-amber-400 font-bold">{log.state}</span>
                    <span className="text-emerald-400 font-bold">{log.process}</span>
                    <span className="text-slate-300 text-right truncate px-1 text-[7px]">{log.result}</span>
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