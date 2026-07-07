import React, { useState, useEffect } from 'react';
import { Lightbulb, Database, ClipboardCheck, ArrowUp, Droplets } from 'lucide-react';

interface SimplifiedLabProps {
  lessonIndex: number;
  onComplete: () => void;
}

export const SimplifiedUnit5Lab: React.FC<SimplifiedLabProps> = ({ lessonIndex, onComplete }) => {
  const [toggleState, setToggleState] = useState<boolean>(lessonIndex < 3); // true = الإيلوديا، false = تيار النتح
  const [inputVal1, setInputVal1] = useState<number>(5);     // مسافة المصباح (سم)
  const [inputVal2, setInputVal2] = useState<number>(0.04);  // تركيز CO2
  const [heartbeatActive, setHeartbeatActive] = useState<boolean>(false); // دهن الفازلين (سد الثغور) ص ١٠٥
  const [numericResult, setNumericResult] = useState<number>(0);
  
  // كراسة الأنشطة ص ١٠٧
  const [plantLog, setPlantLog] = useState<Array<{ mode: string; factor1: string; factor2: string; result: string }>>([]);

  useEffect(() => {
    setToggleState(lessonIndex < 3);
    setInputVal1(5);
    setInputVal2(0.04);
  }, [lessonIndex]);

  useEffect(() => {
    if (toggleState) {
      if (inputVal2 > 0.15) { 
        setNumericResult(5); 
        return; 
      } 
      let baseBubbles = 0;
      if (inputVal1 <= 2.5) baseBubbles = 68;
      else if (inputVal1 <= 5) baseBubbles = 68 - ((inputVal1 - 2.5) / 2.5) * 8;
      else if (inputVal1 <= 15) baseBubbles = 60 - ((inputVal1 - 5) / 10) * 39;
      else baseBubbles = Math.max(0, 21 - (inputVal1 - 15) * 0.8);

      const co2Factor = inputVal2 / 0.04;
      setNumericResult(Math.min(80, Math.round(baseBubbles * Math.sqrt(co2Factor))));
    } else {
      setNumericResult(heartbeatActive ? 12 : 115);
    }
  }, [inputVal1, inputVal2, toggleState, heartbeatActive]);

  const handleRecordPlantData = () => {
    const currentMode = toggleState ? "التمثيل الضوئي (الإيلوديا)" : "صعود المادة (النتح)";
    const fac1 = toggleState ? `مسافة الضوء: ${inputVal1} سم` : `حالة الثغور: ${heartbeatActive ? 'مسدودة بالفازلين' : 'مفتوحة تماماً'}`;
    const fac2 = toggleState ? `تركيز الكربون: ${(inputVal2 * 100).toFixed(1)}%` : "قوى شد الخشب";
    const res = toggleState ? `${numericResult} فقاعة O₂/د` : `${numericResult} مل/ساعة (سحب)`;

    if (!plantLog.some(item => item.mode === currentMode && item.factor1 === fac1 && item.factor2 === fac2)) {
      const updatedLog = [...plantLog, { mode: currentMode, factor1: fac1, factor2: fac2, result: res }];
      setPlantLog(updatedLog);
      if (updatedLog.length >= 2) {
        onComplete();
      }
    }
  };

  return (
    <div className="space-y-4 w-full text-right bg-[#141813] p-5 rounded-2xl border border-[#4A6741]/30 shadow-2xl" id="simplified-lab-5">
      
      {/* الترويسة الرئيسية للمحاكاة الوثائقية */}
      <div className="flex items-center gap-3 border-b border-[#4A6741]/30 pb-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#4A6741]/40 to-emerald-900/20 flex items-center justify-center border border-[#4A6741]/40">
          <span className="text-2xl text-emerald-400">🌿</span>
        </div>
        <div>
          <h4 className="text-sm font-black text-emerald-400 tracking-wide">الإنفوجرافيك التعليمي المتكامل: البناء الضوئي وحركة النتح (ص ٩٨ - ص ١٠٥)</h4>
          <p className="text-[11px] text-slate-400">مخطط تفاعلي كامل يفصل حركة الشجرة في الشمال والمقاطع المجهرية التوضيحية في اليمين ص ١٠٥.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        
        {/* اللوحة اليمنى: أزرار التحكم والمنزلقات والمدخلات مرتاحة بدون ضغط */}
        <div className="lg:col-span-4 bg-[#1A2219] p-4 rounded-xl border border-[#4A6741]/20 flex flex-col justify-between gap-4 shadow-lg">
          <div className="space-y-4">
            <div>
              <span className="text-[11px] text-[#A3B899] font-bold block mb-2">🔬 اختر التجربة المخبرية المراد عرضها:</span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setToggleState(true)}
                  className={`py-2 px-1.5 rounded-xl text-[11px] font-black transition-all border duration-300 ${
                    toggleState ? 'bg-gradient-to-r from-emerald-700 to-emerald-600 text-white border-emerald-400 shadow-md shadow-emerald-950/50' : 'bg-[#0F140E] text-slate-400 border-slate-900'
                  }`}
                >
                  🌿 نبات الإيلوديا (ص ٩٨)
                </button>
                <button
                  type="button"
                  onClick={() => setToggleState(false)}
                  className={`py-2 px-1.5 rounded-xl text-[11px] font-black transition-all border duration-300 ${
                    !toggleState ? 'bg-gradient-to-r from-emerald-700 to-emerald-600 text-white border-emerald-400 shadow-md shadow-emerald-950/50' : 'bg-[#0F140E] text-slate-400 border-slate-900'
                  }`}
                >
                  💨 تيار النتح (ص ١٠٥)
                </button>
              </div>
            </div>

            {toggleState ? (
              <div className="space-y-4 bg-[#0F140E] p-3 rounded-xl border border-[#4A6741]/10">
                <div>
                  <div className="flex justify-between items-center text-xs mb-1.5">
                    <span className="text-slate-300">مسافة شدة الإضاءة:</span>
                    <span className="text-sky-400 font-mono font-black bg-sky-950/40 px-2 py-0.5 rounded">{inputVal1} سم</span>
                  </div>
                  <input type="range" min="2" max="20" step="0.5" value={inputVal1} onChange={(e) => setInputVal1(parseFloat(e.target.value))} className="w-full accent-emerald-500 h-1 bg-[#0D110C] rounded" />
                </div>
                <div>
                  <div className="flex justify-between items-center text-xs mb-1.5">
                    <span className="text-slate-300">تركيز غاز الكربون:</span>
                    <span className="text-amber-400 font-mono font-black bg-amber-950/40 px-2 py-0.5 rounded">{(inputVal2 * 100).toFixed(1)}%</span>
                  </div>
                  <input type="range" min="0.01" max="0.20" step="0.01" value={inputVal2} onChange={(e) => setInputVal2(parseFloat(e.target.value))} className="w-full accent-emerald-500 h-1 bg-[#0D110C] rounded" />
                </div>
              </div>
            ) : (
              <div className="space-y-2 bg-[#0F140E] p-3 rounded-xl border border-[#4A6741]/10">
                <span className="text-[11px] text-slate-400 block font-bold mb-1">🔒 طلاء سطح الورقة العازل (ص ١٠٥):</span>
                <button 
                  type="button"
                  onClick={() => setHeartbeatActive(!heartbeatActive)}
                  className={`w-full py-2.5 px-3 rounded-xl text-xs font-black transition-all border flex items-center justify-center gap-2 ${
                    heartbeatActive ? 'bg-gradient-to-r from-amber-700 to-amber-600 border-amber-500 text-white shadow-inner' : 'bg-[#141813] border-[#4A6741]/30 text-slate-400 hover:bg-slate-800'
                  }`}
                >
                  {heartbeatActive ? "🔓 إزالة الفازلين وفتح المسام" : "🔒 دهن سطح الورقة بالفازلين الشمعي"}
                </button>
              </div>
            )}

            <div className="pt-1">
              <button type="button" onClick={handleRecordPlantData} className="w-full bg-gradient-to-b from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-slate-950 text-xs font-black py-2.5 rounded-xl transition-all shadow-md active:scale-[0.99]">
                <ClipboardCheck className="h-4 w-4" />
                <span>رصد النتائج في كراسة الأنشطة ص ١٠٧ 📋</span>
              </button>
            </div>
          </div>

          <div className="bg-[#0F140E] p-3 rounded-xl border border-[#4A6741]/10 text-center text-[10px] text-slate-400 font-mono">
            تيار سحب قنوات الخشب: <span className="text-sky-400 font-bold text-xs">{numericResult} مل/ساعة</span>
          </div>
        </div>

        {/* اللوحة اليسرى الكبرى: المسرح الإنفوجرافيكي المتكامل والمقسم تماماً مثل صورتك المرجعية */}
        <div className="lg:col-span-8 bg-[#0D110C] p-4 rounded-xl border border-[#4A6741]/20 flex flex-col justify-between gap-4 shadow-inner min-h-[440px]">
          
          <div className="w-full flex-grow bg-gradient-to-b from-[#0b1424] via-[#091107] to-[#121610] rounded-xl border border-[#212B1E] p-4 flex flex-col md:flex-row gap-5 items-stretch justify-between relative overflow-hidden">
            
            {toggleState ? (
              /* ================= مشهد غاز نبات الإيلوديا ص ٩٨ ================= */
              <div className="w-full h-full relative flex items-center justify-center min-h-[340px]">
                <div className="absolute top-2 transition-all duration-500 flex flex-col items-center z-20" style={{ right: `${15 + (inputVal1 - 2) * 4.0}%` }}>
                  <div className="p-1.5 bg-[#1A2219] rounded-full border border-[#4A6741]/30 shadow-xl">
                    <Lightbulb className="h-6 w-6 text-yellow-400 filter drop-shadow-[0_0_10px_rgba(250,204,21,0.8)] animate-pulse" />
                  </div>
                  <div className="absolute top-6 w-40 h-44 bg-gradient-to-b from-yellow-400/20 via-yellow-500/5 to-transparent origin-top pointer-events-none" style={{ clipPath: 'polygon(30% 0, 70% 0, 100% 100%, 0 100%)', opacity: `${Math.max(0.1, 1 - (inputVal1 / 20))}` }} />
                </div>

                <div className="absolute bottom-4 w-32 h-48 bg-gradient-to-b from-sky-500/10 to-sky-600/20 border-2 border-sky-400/30 flex items-center justify-center p-2 z-10 shadow-[inset_0_10px_20px_rgba(56,189,248,0.15)] rounded-b-xl">
                  <div className="relative h-36 w-8 bg-gradient-to-b from-emerald-600 to-emerald-800 rounded-full border border-emerald-500/30 flex flex-col items-center justify-around shadow-inner">
                    <span className="text-xs">🌿</span><span className="text-xs">🌿</span><span className="text-xs">🌿</span>
                    {numericResult > 5 && (
                      <div className="absolute -top-10 w-4 h-24 flex flex-col justify-around items-center opacity-80">
                        <span className="text-white text-xs animate-bounce">🫧</span>
                        {numericResult > 35 && <span className="text-sky-200 text-[10px] animate-bounce [animation-delay:0.2s]">🫧</span>}
                      </div>
                    )}
                  </div>
                  <div className="absolute bottom-1 inset-x-2 h-26 border-t border-x border-sky-400/20 rounded-t-full bg-sky-400/5" />
                </div>
              </div>
            ) : (
              /* ================= مشهد تيار النتح المتكامل والمطابق تماماً للصورة المرفقة ================= */
              <>
                {/* الجهة اليسرى: رسمة الشجرة الكاملة والمستويات (3, 2, 1) تماثلاً مع الصورة */}
                <div className="w-full md:w-7/12 flex flex-col justify-between relative bg-gradient-to-b from-[#c0e4ff]/10 to-[#3a2212]/30 border border-emerald-950/60 rounded-xl p-3 min-h-[340px]">
                  
                  {/* عنوان الأداء الهيدرولوجي الأعلى */}
                  <div className="absolute top-2 left-3 text-[15px] font-black tracking-widest text-[#5c88ab] font-mono">TRANSPIRATION</div>

                  {/* المستوى ٣: الأوراق الخضراء العلوية وتبخر البخار */}
                  <div className="flex justify-between items-start w-full">
                    <div className="bg-[#0D110C]/95 p-2 rounded-xl border border-emerald-900/50 max-w-[160px] shadow-xl z-10">
                      <div className="w-4 h-4 rounded-full bg-sky-500 text-white text-[9px] font-bold flex items-center justify-center mb-1 font-mono">3</div>
                      <span className="text-[10px] font-black text-emerald-400 block">تبخر الماء من الأوراق</span>
                      <span className="text-[8px] text-slate-400 block leading-tight mt-0.5 font-mono">Water evaporates from the leaves.</span>
                    </div>

                    {/* مجسم الفروع وتطاير النسمات */}
                    <div className="relative left-2 top-3 flex flex-col items-center">
                      <div className="text-4xl filter drop-shadow-[0_4px_8px_rgba(0,0,0,0.6)]">🌿</div>
                      {!heartbeatActive ? (
                        <div className="absolute -top-6 flex gap-1 z-20 font-bold text-sky-400 text-xs animate-pulse">
                          <span className="animate-bounce [animation-duration:1s]">↑</span>
                          <span className="animate-bounce [animation-duration:1.3s] [animation-delay:0.2s]">↑</span>
                        </div>
                      ) : (
                        <div className="absolute -top-1 bg-amber-600 text-white text-[7px] font-black px-1.5 rounded shadow animate-pulse">🔒 مسدود بالفازلين</div>
                      )}
                    </div>
                  </div>

                  {/* المستوى ٢: الساق وجذع الشجرة الناقل للأعلى */}
                  <div className="flex justify-between items-center w-full my-auto">
                    <div className="bg-[#0D110C]/95 p-2 rounded-xl border border-emerald-900/50 max-w-[160px] shadow-xl z-10">
                      <div className="w-4 h-4 rounded-full bg-sky-500 text-white text-[9px] font-bold flex items-center justify-center mb-1 font-mono">2</div>
                      <span className="text-[10px] font-black text-sky-400 block">صعود المية عبر الساق</span>
                      <span className="text-[8px] text-slate-400 block leading-tight mt-0.5 font-mono">Water is drawn up the stem to leaves.</span>
                    </div>

                    {/* نبض الصعود الميكانيكي الرأسي جوة قنوات الخشب */}
                    <div className="relative left-6 w-3 bg-gradient-to-b from-emerald-800 to-amber-950 h-20 flex flex-col justify-around items-center rounded-full border-x border-emerald-900/60 shadow-inner">
                      {!heartbeatActive && (
                        <div className="flex flex-col text-sky-400 text-[9px] font-bold animate-pulse">
                          <span className="animate-bounce">↑</span><span className="animate-bounce -mt-1.5 [animation-delay:0.3s]">↑</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* المستوى ١: التربة السفلية والجذور الممتصة لعمود الماء */}
                  <div className="flex justify-between items-end w-full border-t border-amber-900/30 pt-2 bg-amber-950/20 rounded-b-xl">
                    <div className="bg-[#0D110C]/95 p-2 rounded-xl border border-emerald-950 flex flex-col text-right max-w-[160px] shadow-xl z-10 mb-1">
                      <div className="w-4 h-4 rounded-full bg-sky-500 text-white text-[9px] font-bold flex items-center justify-center mb-1 font-mono">1</div>
                      <span className="text-[10px] font-black text-amber-400 block">الجذور تمتص المية</span>
                      <span className="text-[8px] text-slate-400 block leading-tight mt-0.5 font-mono">Roots take up water from the soil.</span>
                    </div>

                    {/* شبكة الجذور الذهبية تحت الأرض */}
                    <div className="relative left-4 flex flex-col items-center pb-1">
                      <div className="text-3xl filter drop-shadow text-amber-600 font-bold tracking-widest leading-none">A</div>
                      {!heartbeatActive && (
                        <div className="absolute inset-0 flex justify-center items-center opacity-80 animate-pulse text-sky-400 text-xs font-bold gap-2">
                          <span>↑</span><span>↑</span>
                        </div>
                      )}
                    </div>
                  </div>

                </div>

                {/* الجهة اليمنى: الثلاثة مربعات المجهرية المكبّرة المرتبة رأسياً ومنظمة بدقة وبدون تداخل */}
                <div className="w-full md:w-5/12 flex flex-col justify-between gap-3">
                  
                  {/* المربع التوضيحي المجهري ٣: تكبير خلايا نسيج الورقة والتبخر البخاري */}
                  <div className="bg-[#0A1108] border border-emerald-900/40 rounded-xl p-2.5 flex flex-col justify-between items-stretch text-right shadow-lg h-[108px] overflow-hidden">
                    <span className="text-[9px] text-emerald-400 font-black block border-b border-emerald-950 pb-0.5 mb-1">🟢 تكبير مجهري للورقة والمسام (ص ١٠٥)</span>
                    <div className="flex items-center justify-between gap-2 flex-grow">
                      {/* نسيج الخلايا النباتية المتراصة */}
                      <div className="flex gap-0.5 bg-[#0D110C]/60 p-1 rounded border border-slate-900">
                        <div className="w-2.5 h-6 bg-emerald-600 rounded-sm border border-emerald-400/20"></div>
                        <div className="w-2.5 h-6 bg-emerald-500 rounded-sm border border-emerald-400/20 relative flex items-center justify-center">
                          {!heartbeatActive && <span className="absolute -top-2.5 text-sky-400 text-[8px] font-bold animate-bounce">↑</span>}
                        </div>
                        <div className="w-2.5 h-6 bg-emerald-600 rounded-sm border border-emerald-400/20"></div>
                      </div>
                      <span className="text-[8px] text-slate-400 leading-normal block flex-1 text-right font-medium">تبخر رطوبة الموية وتحولها لغاز بخاري خفيف عبر خلايا الثغور المفتوحة.</span>
                    </div>
                  </div>

                  {/* المربع التوضيحي المجهري ٢: تكبير أوعية الخشب المتوازية */}
                  <div className="bg-[#0A1108] border border-emerald-900/40 rounded-xl p-2.5 flex flex-col justify-between items-stretch text-right shadow-lg h-[108px] overflow-hidden">
                    <span className="text-[9px] text-sky-400 font-black block border-b border-emerald-950 pb-0.5 mb-1">🔵 تكبير أوعية الخشب الدقيقة بالساق</span>
                    <div className="flex items-center justify-between gap-2 flex-grow">
                      {/* قنوات الخشب الرأسية الناقلة */}
                      <div className="flex gap-0.5 bg-[#0D110C] p-1 rounded border border-slate-900">
                        <div className="w-2 h-7 bg-sky-950 border-x border-sky-800/30 flex items-center justify-center text-[7px] text-sky-400 font-bold font-mono">{!heartbeatActive ? "↑" : "•"}</div>
                        <div className="w-2 h-7 bg-sky-950 border-x border-sky-800/30 flex items-center justify-center text-[7px] text-sky-400 font-bold font-mono">{!heartbeatActive ? "↑" : "•"}</div>
                      </div>
                      <span className="text-[8px] text-slate-400 leading-normal block flex-1 text-right font-medium">قوى تماسك وتلاصق جزيئات المادة تضمن صعودها كالسلسلة المتصلة دون انقطاع.</span>
                    </div>
                  </div>

                  {/* المربع التوضيحي المجهري ١: تكبير الشعيرات الجذرية وحبيبات التربة */}
                  <div className="bg-[#0A1108] border border-emerald-900/40 rounded-xl p-2.5 flex flex-col justify-between items-stretch text-right shadow-lg h-[108px] overflow-hidden">
                    <span className="text-[9px] text-amber-500 font-black block border-b border-emerald-950 pb-0.5 mb-1">🟤 تكبير الشعيرة الجذرية في التربة</span>
                    <div className="flex items-center justify-between gap-2 flex-grow">
                      {/* جزيئات وحبيبات التربة */}
                      <div className="flex items-center gap-0.5 p-1 bg-amber-950/20 rounded border border-amber-950/40">
                        <div className="w-3 h-3 rounded-full bg-amber-800"></div>
                        {!heartbeatActive && <span className="text-sky-400 text-[8px] font-bold animate-pulse">➔</span>}
                        <div className="w-2.5 h-6 bg-amber-100 rounded-full border border-amber-200"></div>
                      </div>
                      <span className="text-[8px] text-slate-400 leading-normal block flex-1 text-right font-medium">امتصاص جزيئات الرطوبة والأملاح الذائبة من الفراغات البينية للتربة ص ١٠٥.</span>
                    </div>
                  </div>

                </div>
              </>
            )}

          </div>

          {/* نص التحليل والتعليق العلمي المطابق تماماً لمتن المنهج ص ١٠٥ */}
          <div className="w-full bg-[#111610] p-2.5 rounded-xl border border-[#4A6741]/10 text-center text-xs shadow-md font-semibold text-amber-300">
            {toggleState ? (
              inputVal2 > 0.15 
                ? "⚠️ تنبيه من متن ص ٩٩: الإفراط الزائد في تركيز ثاني أكسيد الكربون يُحدث أثراً حامضياً ساماً في السيتوبلازم، مما يجبر خلايا الإيلوديا على غلق مسامها فيتوقف التمثيل الضوئي كلياً!" 
                : `📊 قراءة مشهد ص ٩٨: عند مسافة ضوء ${inputVal1} سم وثاني أكسيد كربون ${(inputVal2*100).toFixed(1)}% تنبثق ${numericResult} فقاعة أكسجين/دليل حيوية البناء.`
            ) : (
              heartbeatActive 
                ? "💡 برهان ص ١٠٥: دهن الأسطح النباتية بمادة الفازلين (المستوى ٣) يسد المسام الخلوية تماماً؛ فيتوقف تبخر بخار الماء، وينعدم الضغط السالب، مما يقطع تيار سحب الخشب كلياً لغياب النتح."
                : `💡 برهان ص ١٠٥: تبخر رطوبة الموية من الأوراق يولد قوة شد ميكانيكية حية تسحب العصارة بسرعة ${numericResult} مل/ساعة من الجذور صعوداً عبر الساق حلاوة!`
            )}
          </div>

          {/* كراسة الأنشطة ص ١٠٧ لتوثيق القراءات الفردية */}
          <div className="w-full pt-1 border-t border-[#4A6741]/20/80">
            <span className="text-[9px] text-slate-400 font-bold block mb-1 flex items-center gap-1 justify-end">
              <Database className="w-3 h-3 text-emerald-400" /> كراسة الأنشطة المعملية وتوثيق القراءات المنهجية (ص ١٠٧)
            </span>
            <div className="max-h-20 overflow-y-auto text-[8px] font-mono border border-slate-900 rounded-lg bg-[#0D110C] p-1 shadow-inner">
              <div className="grid grid-cols-4 text-slate-500 pb-0.5 border-b border-slate-900 font-bold text-center">
                <span>الالتحاق المعملي</span>
                <span>المحفز المستقل ١</span>
                <span>المحفز المستقل ٢</span>
                <span>النتيجة المقاسة</span>
              </div>
              {plantLog.length === 0 ? (
                <div className="text-center py-2 text-slate-600 font-sans font-medium text-[9px]">لم يتم رصد أي بيانات بعد. جرب تغيير المؤثرات واضغط على زر الرصد ص ١٠١.</div>
              ) : (
                plantLog.map((log, idx) => (
                  <div key={idx} className="grid grid-cols-4 text-center text-slate-300 py-0.5 border-b border-slate-900/30 items-center font-sans font-semibold">
                    <span className="text-amber-400 text-[8px]">{log.mode}</span>
                    <span className="text-slate-300 text-[8px]">{log.factor1}</span>
                    <span className="text-emerald-400 text-[8px] font-bold">{log.factor2}</span>
                    <span className="text-sky-400 font-bold font-mono text-[9px]">{log.result}</span>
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