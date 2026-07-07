import React, { useState, useEffect } from 'react';
import { Volume2, Settings, ClipboardCheck, Archive } from 'lucide-react';

interface SimplifiedLabProps {
  lessonIndex: number;
  onComplete: () => void;
}

export const SimplifiedUnit2Lab: React.FC<SimplifiedLabProps> = ({ lessonIndex, onComplete }) => {
  const [toggleState, setToggleState] = useState<boolean>(false); // false = بكرة مفردة، true = بكرة مزدوجة
  const [inputVal1, setInputVal1] = useState<number>(100); // الثقل المعلق (نيوتن) - ق الناتجة
  const [inputVal2, setInputVal2] = useState<number>(2);   // المسافة الرأسية للرفع (متر) - ف

  // قيم الجهد المبذول والشغل الفعلي المحسوب ميكانيكياً (ص ٢٢ وص ٢٦)
  const [effortForce, setEffortForce] = useState<number>(100); // جهد السحب الفعلي
  const [totalWork, setTotalWork] = useState<number>(200);     // الشغل الكلي بالجول
  const [workLog, setWorkLog] = useState<Array<{ name: string; force: number; effort: number; dist: number; work: number; advantage: string }>>([]);

  // محاكاة حسابية ميكانيكية واقعية ومطابقة تماماً لصفحة المنهج ٢٥ و ٢٦
  useEffect(() => {
    // الشغل الأساسي المنجز لرفع الثقل: ش = ق × ف
    const baseWork = inputVal1 * inputVal2;
    setTotalWork(baseWork);

    if (toggleState) {
      // ص ٢٦ (البكرة المزدوجة): كل حبل يحمل نصف الوزن المعلق، فالجهد المبذول يقل للنصف (الميزة الآلية = ٢)
      setEffortForce(inputVal1 / 2);
    } else {
      // ص ٢٦ (البكرة المفردة): تغير اتجاه القوة فقط وليس مقدارها، فالجهد المبذول يساوي الوزن تماماً
      setEffortForce(inputVal1);
    }
  }, [inputVal1, inputVal2, toggleState]);

  // تدوين النتائج وتنظيمها في جدول العلوم تماشياً مع الأنشطة التطبيقية ص ٣٣
  const handleRecordData = () => {
    const currentMachine = toggleState ? "مجموعة بكرات مزدوجة" : "بكرة ثابتة مفردة";
    const currentAdvantage = toggleState ? "٢ (تضاعف القوة للنصف)" : "١ (تغير الاتجاه فقط)";

    if (!workLog.some(item => item.name === currentMachine && item.force === inputVal1 && item.dist === inputVal2)) {
      const updatedLog = [
        ...workLog,
        { name: currentMachine, force: inputVal1, effort: effortForce, dist: inputVal2, work: totalWork, advantage: currentAdvantage }
      ];
      setWorkLog(updatedLog);

      // إذا قام التلميذ بمقارنة ميزة البكرتين ورصد الشغل، تكتمل التجربة بنجاح
      if (updatedLog.length >= 2) {
        onComplete();
      }
    }
  };

  return (
    <div className="space-y-4 w-full text-right" id="simplified-lab-2">
      <div className="flex items-center gap-2 border-b border-[#4A6741]/40 pb-2">
        <span className="text-xl">🏋️</span>
        <div>
          <h4 className="text-sm font-bold text-emerald-400">محاكي ميكانيكا الآلات والشغل (ص ٢٢ - ص ٢٦)</h4>
          <p className="text-[10px] text-slate-400">الشغل الفيزيائي يبذل فقط عند تحريك الجسم قوة × مسافة. قارن الفائدة الآلية للبكرات ص ٢٦.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* مدخلات التحكم والمسافات */}
        <div className="lg:col-span-5 bg-[#1A1F19] p-4 rounded-xl border border-[#4A6741]/30 flex flex-col justify-between gap-3">
          <div className="space-y-3">
            
            {/* اختيار نوع البكرة ص ٢٦ */}
            <div>
              <span className="text-[10px] text-slate-400 block mb-1.5">🛞 اختر نظام البكرات الاستقصائي (ص ٢٦):</span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => setToggleState(false)}
                  className={`py-1.5 px-2 rounded-lg text-xs font-bold transition border ${
                    !toggleState ? 'bg-emerald-700 border-emerald-500 text-white' : 'bg-[#1A2219]/80 text-slate-400 border-[#4A6741]/20'
                  }`}
                >
                  بكرة مفردة (الميزة = ١)
                </button>
                <button
                  onClick={() => setToggleState(true)}
                  className={`py-1.5 px-2 rounded-lg text-xs font-bold transition border ${
                    toggleState ? 'bg-emerald-700 text-white border-emerald-500' : 'bg-[#1A2219]/80 text-slate-400 border-[#4A6741]/20'
                  }`}
                >
                  بكرة مزدوجة (الميزة = ٢)
                </button>
              </div>
            </div>

            {/* شريط القوة (وزن الحمل) */}
            <div>
              <div className="flex justify-between items-center text-xs mb-1">
                <span className="text-slate-300">وزن الحمل المراد رفعه (ق):</span>
                <span className="text-emerald-400 font-mono font-bold">{inputVal1} نيوتن</span>
              </div>
              <input
                type="range"
                min="20"
                max="300"
                step="20"
                value={inputVal1}
                onChange={(e) => setInputVal1(parseInt(e.target.value))}
                className="w-full accent-emerald-500 bg-[#0D110C]"
              />
              <div className="flex justify-between text-[8px] text-slate-500 font-mono mt-0.5">
                <span>٣٠٠ نيوتن</span>
                <span>٢٠ نيوتن</span>
              </div>
            </div>

            {/* شريط المسافة الرأسية */}
            <div>
              <div className="flex justify-between items-center text-xs mb-1">
                <span className="text-slate-300">المسافة الرأسية للرفع (ف):</span>
                <span className="text-emerald-400 font-mono font-bold">{inputVal2} متر</span>
              </div>
              <input
                type="range"
                min="0.5"
                max="5"
                step="0.5"
                value={inputVal2}
                onChange={(e) => setInputVal2(parseFloat(e.target.value))}
                className="w-full accent-emerald-500 bg-[#0D110C]"
              />
              <div className="flex justify-between text-[8px] text-slate-500 font-mono mt-0.5">
                <span>٥ أمتار</span>
                <span>٠.٥ متر</span>
              </div>
            </div>

            {/* زر تدوين البيانات ورصدها ص ٣٣ */}
            <div className="pt-1">
              <button 
                onClick={handleRecordData}
                className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 text-[11px] font-black py-2 rounded-xl transition flex items-center justify-center gap-1.5 shadow"
              >
                <ClipboardCheck className="h-4 w-4" />
                <span>رصد البيانات وتأكيد الفائدة الآلية ص ٣٣ 📊</span>
              </button>
            </div>

          </div>

          {/* معادلة الشغل الرسمية نقلة للمناهج الالكترونية ص ٢٢ */}
          <div className="bg-[#121612] p-3 rounded-lg border border-[#4A6741]/20 text-center">
            <span className="text-[10px] text-emerald-300 font-mono block">الصيغة الرياضية المعتمدة ص ٢٢:</span>
            <span className="text-xs font-bold text-amber-300 font-mono">الشغل (ش) = القوة (ق) × المسافة (ف)</span>
          </div>
        </div>

        {/* تمثيل ميكانيكي بصري للبكرة والحمل وهو يرتفع */}
        <div className="lg:col-span-7 bg-[#131713] p-4 rounded-xl border border-[#4A6741]/30 flex flex-col justify-between gap-4 min-h-[260px]">
          
          {/* مسرح محاكاة البكرة الرسومية */}
          <div className="relative w-full h-36 bg-[#0D110C] rounded-lg border border-slate-900 overflow-hidden flex justify-center items-center p-3 select-none">
            
            {/* سقف التعليق المعدني */}
            <div className="absolute top-0 left-12 right-12 h-1.5 bg-slate-700"></div>

            {/* البكرة والبكرات الدوارة ميكانيكياً */}
            <div className="absolute top-1 flex gap-4">
              <div className="relative w-10 h-10 border-2 border-slate-400 rounded-full bg-slate-800 flex items-center justify-center animate-spin" style={{ animationDuration: `${20 - inputVal1/15}s` }}>
                <div className="w-8 h-8 rounded-full border border-dashed border-slate-600"></div>
                <div className="absolute w-2 h-2 bg-slate-300 rounded-full"></div>
              </div>
              {toggleState && (
                <div className="relative w-10 h-10 border-2 border-slate-400 rounded-full bg-slate-800 flex items-center justify-center animate-spin" style={{ animationDuration: `${20 - inputVal1/15}s` }}>
                  <div className="w-8 h-8 rounded-full border border-dashed border-slate-600"></div>
                  <div className="absolute w-2 h-2 bg-slate-300 rounded-full"></div>
                </div>
              )}
            </div>

            {/* حبل الرفع الميكانيكي */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg">
              <line x1="45%" y1="20" x2="45%" y2={85 - inputVal2 * 8} stroke="#E9EDC9" strokeWidth="2" strokeDasharray="3,3" />
              <line x1="55%" y1="20" x2="55%" y2="120" stroke="#E9EDC9" strokeWidth="2" />
            </svg>

            {/* كتلة الحمل المعلقة وترتفع ديناميكياً مع شريط المسافة ص ٢٢ */}
            <div 
              className="absolute transition-all duration-300 flex flex-col items-center"
              style={{ 
                left: '45%', 
                transform: 'translateX(-50%)',
                bottom: `${10 + inputVal2 * 14}px` 
              }}
            >
              <Archive className="h-6 w-6 text-amber-600 filter drop-shadow" />
              <span className="bg-emerald-950 text-emerald-400 text-[8px] font-mono px-1.5 rounded border border-emerald-500/30 font-bold">
                الحمل: {inputVal1} نيوتن
              </span>
            </div>

            {/* اليد الساحبة للحبل من الجهة الأخرى ص ٢٦ */}
            <div className="absolute right-12 bottom-2 animate-pulse flex flex-col items-center">
              <span className="text-xl">💪👨‍اف</span>
              <span className="text-[9px] bg-[#1A2219] px-1 rounded text-amber-400 font-mono font-bold mt-1">جهد السحب: {effortForce} ن</span>
            </div>

            <div className="absolute top-2 left-2 bg-[#1A2219]/80 px-2 py-0.5 rounded text-[9px] text-amber-300 border border-[#4A6741]/20">
              الميزة الميكانيكية للآلة: {toggleState ? "٢.٠٠ (مضاعفة القوة)" : "١.٠٠ (تغيير الاتجاه)"}
            </div>

          </div>

          

          {/* التفسير العلمي الواقعي المطابق لنص ص ٢٦ في الكتاب */}
          <div className="w-full bg-[#0D110C]/70 p-2 rounded-lg border border-[#4A6741]/20/80 text-center">
            <p className="text-xs text-amber-300 leading-normal">
              {toggleState 
                ? `💡 ص ٢٦ (نظام البكرتين): القوة المبذولة (جهد السحب) تساوي نصف وزن الثقل المرفوع فعلياً (${effortForce} نيوتن)، مما يقلل الجهد المبذول للنصف لرفع نفس مواد البناء.` 
                : `💡 ص ٢٦ (البكرة المفردة): تغير اتجاه القوة فقط وليس مقدارها؛ لذا فإن القوة المبذولة تساوي تماماً وزن الثقل المرفوع (${effortForce} نيوتن).`}
            </p>
          </div>

          {/* حساب وعرض الشغل الكلي بالجول ص ٢٢ */}
          <div className="bg-[#0D110C] p-2 rounded-lg border border-[#4A6741]/20/80 flex justify-between items-center w-full">
            <span className="text-xs text-slate-400 font-bold">الشغل الميكانيكي المنجز الكلي (ش):</span>
            <span className="text-base font-black font-mono text-emerald-400">
              {totalWork} جول
            </span>
          </div>

          {/* جدول مخطط رصد وتتبع الآلات الميكانيكية ص ٣٣ المطور */}
          <div className="w-full pt-1 border-t border-[#4A6741]/20/60">
            <span className="text-[9px] text-slate-400 font-bold block mb-1 flex items-center gap-1 justify-end">
              <Settings className="w-3 h-3 text-emerald-400" /> جدول رصد الفائدة الميكانيكية والشغل (ص ٣٣)
            </span>
            <div className="max-h-20 overflow-y-auto text-[8px] font-mono border border-slate-900 rounded bg-[#0D110C] p-1">
              <div className="grid grid-cols-5 text-slate-500 pb-0.5 border-b border-slate-900 font-bold text-center">
                <span>نوع الآلة</span>
                <span>الثقل (ق ناتجة)</span>
                <span>الجهد (ق مبذولة)</span>
                <span>المسافة (ف)</span>
                <span>الشغل (ش)</span>
              </div>
              {workLog.length === 0 ? (
                <div className="text-center py-2 text-slate-600 text-[8px]">قم برصد بيانات نوعي البكرات لتأكيد الفائدة الميكانيكية وإكمال المختبر (ص ٢٥).</div>
              ) : (
                workLog.map((log, idx) => (
                  <div key={idx} className="grid grid-cols-5 text-center text-slate-300 py-0.5 border-b border-slate-900/40 items-center">
                    <span className="text-amber-400 font-bold">{log.name}</span>
                    <span className="text-slate-300 font-mono">{log.force} ن</span>
                    <span className="text-emerald-300 font-mono font-bold">{log.effort} ن</span>
                    <span className="text-slate-300 font-mono">{log.dist} م</span>
                    <span className="text-emerald-400 font-mono font-bold">{log.work} جول</span>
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