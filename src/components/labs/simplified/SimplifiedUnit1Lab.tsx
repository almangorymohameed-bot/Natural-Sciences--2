import React, { useState, useCallback } from 'react';
import { Volume2, Magnet, Database, ClipboardCheck } from 'lucide-react';

interface SimplifiedLabProps {
  lessonIndex: number;
  onComplete: () => void;
}

export const SimplifiedUnit1Lab: React.FC<SimplifiedLabProps> = ({ lessonIndex, onComplete }) => {
  const [toggleState, setToggleState] = useState<boolean>(false); // false = مجهول, true = مرجعي
  const [magnetApplied, setMagnetApplied] = useState<boolean>(false);
  const [isShaking, setIsShaking] = useState<boolean>(false);
  
  // سجل مخطط الملاحظات بناءً على الجدول الموثق في صفحة المنهج ٨
  const [observationLog, setObservationLog] = useState<Array<{ name: string; weight: string; sound: string; magnet: string; inference: string }>>([]);

  const triggerBoxShake = () => {
    setIsShaking(true);
    setTimeout(() => setIsShaking(false), 800);
  };

  // تدوين وحفظ النتيجة في المخطط التدريسي تماشيًا مع ص ٨
  const handleRecordObservation = () => {
    const currentBoxName = toggleState ? "صندوق التجربة المرجعي" : "الصندوق الأول المجهول";
    const currentWeight = toggleState ? "٣٥٠ جم" : "٣٠٠ جم";
    const currentSound = toggleState ? "صامت تماماً" : "طقطقة وصوت خافت عند الهز";
    const currentMagnet = toggleState ? "تجاذب قوي (يحتوي حديد)" : "لا يوجد أي تجاذب مغناطيسي";
    const currentInference = toggleState 
      ? "استدلال ص ٨: يحتوي على جهاز القياس المصنوع من مادة حديدية." 
      : "استدلال ص ٨: يحتوي على جسم خفيف الوزن ولا يتأثر بالمغناطيس (ليست أجهزة قياس حديدية).";

    // منع التكرار في الجدول
    if (!observationLog.some(item => item.name === currentBoxName)) {
      const updatedLog = [...observationLog, { name: currentBoxName, weight: currentWeight, sound: currentSound, magnet: currentMagnet, inference: currentInference }];
      setObservationLog(updatedLog);

      // ص ٧: إذا قام التلميذ بمقارنة الصندوقين وتدوين الملاحظات كاملة، ينجح المختبر الأكاديمي
      if (updatedLog.length >= 2) {
        onComplete();
      }
    }
  };

  return (
    <div className="space-y-4 w-full text-right" id="simplified-lab-1">
      <div className="flex items-center gap-2 border-b border-[#4A6741]/40 pb-2">
        <span className="text-xl">📦</span>
        <div>
          <h4 className="text-sm font-bold text-emerald-400">مختبر مهارات الاستدلال والملاحظة (ص ٧ - الصندوق المغلق)</h4>
          <p className="text-[10px] text-slate-400">قارن بالملاحظات الفيزيائية بين الصندوق الأول المجهول وصندوق التحكم المرجعي للتعرف على ما بداخله دون فتحه (ص ٧)!</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* أزرار التجربة والتبديل والتحكم */}
        <div className="lg:col-span-5 bg-[#1A1F19] p-4 rounded-xl border border-[#4A6741]/30 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <span className="text-[11px] text-emerald-300 font-bold block">🔬 خطوة ١: حدد الصندوق المراد فحصه (ص ٧):</span>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => { setToggleState(false); setMagnetApplied(false); }}
                className={`py-2 px-3 rounded-xl text-xs font-bold transition flex flex-col items-center gap-1 border ${
                  !toggleState
                    ? 'bg-emerald-700 border-emerald-500 text-white'
                    : 'bg-[#1A2219]/80 border-[#4A6741]/20 text-slate-400 hover:text-slate-200'
                }`}
              >
                <span>🎁 الصندوق المجهول</span>
                <span className="text-[9px] text-slate-400 font-mono">وزن ٣٠٠ جم</span>
              </button>
              <button
                onClick={() => { setToggleState(true); setMagnetApplied(false); }}
                className={`py-2 px-3 rounded-xl text-xs font-bold transition flex flex-col items-center gap-1 border ${
                  toggleState
                    ? 'bg-emerald-700 border-emerald-500 text-white'
                    : 'bg-[#1A2219]/80 border-[#4A6741]/20 text-slate-400 hover:text-slate-200'
                }`}
              >
                <span>📦 صندوق التجربة المرجعي</span>
                <span className="text-[9px] text-slate-400 font-mono">وزن ٣٥٠ جم</span>
              </button>
            </div>

            <div className="pt-3 border-t border-[#4A6741]/20 space-y-2">
              <span className="text-[11px] text-emerald-300 font-bold block">⚙️ خطوة ٢: جرب أدوات الاستدلال ص ٧:</span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={triggerBoxShake}
                  className="py-2.5 px-3 bg-indigo-900/80 hover:bg-indigo-800 text-indigo-100 border border-indigo-700 rounded-xl text-[11px] font-black transition flex items-center justify-center gap-1.5"
                >
                  <Volume2 className="h-3.5 w-3.5" />
                  <span>رج الصندوق 🫨</span>
                </button>
                <button
                  onClick={() => setMagnetApplied(!magnetApplied)}
                  className={`py-2.5 px-3 border rounded-xl text-[11px] font-black transition flex items-center justify-center gap-1.5 ${
                    magnetApplied 
                      ? 'bg-red-700 border-red-500 text-white' 
                      : 'bg-amber-900/80 hover:bg-amber-800 border-amber-700 text-amber-100'
                  }`}
                >
                  <Magnet className="h-3.5 w-3.5" />
                  <span>{magnetApplied ? "إزالة المغناطيس ❌" : "اختبار المغناطيس 🧲"}</span>
                </button>
              </div>
            </div>

            {/* زر تدوين الملاحظات التفاعلي ص ٨ */}
            <div className="pt-2">
              <button 
                onClick={handleRecordObservation}
                className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 text-[11px] font-black py-2.5 rounded-xl transition flex items-center justify-center gap-1.5 shadow"
              >
                <ClipboardCheck className="h-4 w-4" />
                <span>تدوين الملاحظة الحالية بالمخطط ص ٨ 📋</span>
              </button>
            </div>
          </div>

          <div className="bg-[#121612] p-2.5 rounded-lg border border-[#4A6741]/20 text-[10px] text-slate-400 leading-relaxed">
            📢 <strong>الاستدلال الاستقصائي (ص ٨):</strong> التوصل إلى استنتاجات بناءً على المشاهدات والمقارنة بين كتلة الصندوقين وصوتهما لتأكيد الفرضيات أو تعديلها.
          </div>
        </div>

        {/* مسرح العرض الرسومي التفاعلي والميزان */}
        <div className="lg:col-span-7 bg-[#131713] p-4 rounded-xl border border-[#4A6741]/30 flex flex-col items-center justify-between gap-4 min-h-[260px]">
          
          <div className="relative w-full flex-grow flex flex-col items-center justify-center py-4">
            {/* المغناطيس المتحرك */}
            {magnetApplied && (
              <div className="absolute top-0 right-1/4 transition-all duration-500 z-10 animate-bounce flex flex-col items-center">
                <span className="text-3xl filter drop-shadow">🧲</span>
                <span className="text-[8px] bg-red-600 px-1 py-0.5 rounded font-mono text-white mt-1">N - S</span>
              </div>
            )}

            {/* الصندوق الموضوع على كفة الميزان */}
            <div 
              onClick={triggerBoxShake}
              className={`cursor-pointer select-none transition-all duration-300 relative ${
                isShaking ? 'animate-shake' : 'hover:scale-105'
              }`}
            >
              <span className="text-6xl block filter drop-shadow-xl select-none">
                {toggleState ? "📦" : "🎁"}
              </span>
              <span className="absolute bottom-1 right-2 bg-[#1A2219]/90 text-amber-300 text-[9px] px-1 rounded border border-[#4A6741]/30">
                {toggleState ? "صندوق التجربة" : "المجهول"}
              </span>

              {isShaking && (
                <div className="absolute -top-4 -left-4 -right-4 -bottom-4 border-2 border-dashed border-emerald-400/40 rounded-full animate-ping pointer-events-none" />
              )}
            </div>

            {/* كفة وقاعدة الميزان الرقمي المقارن ص ٧ */}
            <div className="w-40 h-3 bg-slate-600 rounded-full mt-1 border-t border-slate-400/30 flex items-center justify-center">
              <div className="w-20 h-8 bg-slate-800 rounded-b-xl border-x border-b border-[#4A6741]/30 flex flex-col justify-center items-center font-mono p-1 shadow-lg">
                <span className="text-[11px] text-emerald-400 font-bold font-mono">
                  {toggleState ? "٣٥٠ جم" : "٣٠٠ جم"}
                </span>
                <span className="text-[6px] text-slate-500 uppercase tracking-widest block font-mono">Mass Scale (ص ٧)</span>
              </div>
            </div>
          </div>

          {/* العبارات النصية الحقيقية والمطابقة تماماً لكتاب العلوم ص ٤ وص ٧ */}
          <div className="w-full bg-[#0D110C]/70 p-3 rounded-lg border border-[#4A6741]/20/80 text-center">
            <p className="text-xs text-amber-300 leading-normal">
              {isShaking ? (
                toggleState ? "🔊 صمت مطبق (ص ٧): صندوق التجربة لا يصدر صوتاً مثل الصندوق الأول؛ مما يدل على اختلاف المادة بالداخل." : "🔊 طقطقة وصوت خافت (ص ٤): نلاحظ عند هز الصندوق الأول أن شيئاً يضرب جوانب الصندوق كجسم واحد."
              ) : magnetApplied ? (
                toggleState ? "✨ تجاذب مغناطيسي! الميزان المرجعي يستجيب للمغناطيس لوجود جهاز القياس الحديدي بداخله ص ٧." : "❌ لا يوجد استجابة! الصندوق المجهول لا يتأثر بالمغناطيس؛ مما يعني عدم وجود مادة حديدية بالداخل."
              ) : (
                "💡 ص ٧: قارن بين كتلة الصندوقين (٣٠٠ جم ضد ٣٥٠ جم) وصوتهما لتنظيم الملاحظات ووضع الاستدلال الصحيح."
              )}
            </p>
          </div>

          {/* جدول مخطط الملاحظات المدرسي ص ٨ */}
          <div className="w-full pt-2 border-t border-[#4A6741]/20/60">
            <span className="text-[9px] text-slate-400 font-bold block mb-1.5 flex items-center gap-1 justify-end">
              <Database className="w-3 h-3 text-emerald-400" /> جدول ومخطط الملاحظات المنظم (ص ٨)
            </span>
            <div className="max-h-24 overflow-y-auto text-[9px] font-mono border border-slate-900 rounded bg-[#0D110C] p-1.5">
              <div className="grid grid-cols-4 text-slate-500 pb-1 border-b border-slate-900 font-bold text-center">
                <span>الصندوق</span>
                <span>الكتلة</span>
                <span>الملاحظة السمعية</span>
                <span>الاستدلال الاستقصائي</span>
              </div>
              {observationLog.length === 0 ? (
                <div className="text-center py-3 text-slate-600 text-[8px]">سجل بيانات الصندوقين لتنظيم معلوماتك بكراسة العلوم قبل وضع الاستنتاج (ص ٧).</div>
              ) : (
                observationLog.map((log, idx) => (
                  <div key={idx} className="grid grid-cols-4 text-center text-slate-300 py-1 border-b border-slate-900/40 items-center text-[8px] leading-tight">
                    <span className="text-amber-400 font-bold">{log.name}</span>
                    <span className="text-emerald-400 font-mono font-bold">{log.weight}</span>
                    <span className="text-slate-300">{log.sound}</span>
                    <span className="text-slate-400 text-right px-1 truncate" title={log.inference}>{log.inference}</span>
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