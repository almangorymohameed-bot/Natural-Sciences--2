import React, { useState, useEffect } from 'react';
import { Database, Activity, ClipboardCheck, Volume2, MoveHorizontal } from 'lucide-react';

interface SecretBoxLabProps {
  onComplete: () => void;
}

export const SecretBoxLab: React.FC<SecretBoxLabProps> = ({ onComplete }) => {
  // حالات التحكم بالتجربة بناءً على كتاب المنهج ص 4 و ص 7
  const [boxType, setBoxType] = useState<'box1' | 'box2'>('box1'); // الصندوق الأول المجهول أو صندوق التجربة الثاني
  const [shakeIntensity, setShakeIntensity] = useState<number>(0); // قوة هز الصندوق (0 أو 1)
  const [weight, setWeight] = useState<number>(300); // الوزن بالميزان (جم)
  const [soundOutput, setSoundOutput] = useState<string>('حرك منزلق الهز للاستماع للملاحظة السمعية');
  
  // سجل مخطط الملاحظات والاستدلال كراسة العلوم ص ٨
  const [observationLog, setObservationLog] = useState<Array<{ type: string; weight: string; sound: string; inference: string }>>([]);

  // تحديث الخصائص الفيزيائية بناءً على نوع الصندوق المختار في كتاب نقلة للمناهج الالكترونية ص 7
  useEffect(() => {
    if (boxType === 'box1') {
      setWeight(300); // كتلة الصندوق الأول 300 جم (ص 7)
      if (shakeIntensity > 0) {
        setSoundOutput("🔊 صوت طقطقة: هناك جسم واحد يتحرك بالداخل ويصطدم بالجوانب (ص ٤)");
      } else {
        setSoundOutput("🔇 ساكن: حرك شريط الهز للاستقصاء السمعي");
      }
    } else {
      setWeight(350); // كتلة الصندوق الثاني 350 جم (ص 7)
      if (shakeIntensity > 0) {
        setSoundOutput("🔇 صمت مطبق: لا يصدر أي صوت عند الهز، كأن المادة ملتصقة بالبنية (ص ٧)");
      } else {
        setSoundOutput("🔇 ساكن ومغلق بإحكام في حقيبة القياس");
      }
    }
  }, [boxType, shakeIntensity]);

  // تدوين الملاحظة والاستدلال في الجدول ص ٨
  const handleRecordObservation = () => {
    const boxName = boxType === 'box1' ? 'الصندوق الأول المجهول' : 'الصندوق الثاني المرجعي';
    const currentWeightText = `${weight} جم`;
    const currentSoundText = boxType === 'box1' ? "طقطقة وجسم متدحرج" : "صمت وسكون كامل";
    const currentInference = boxType === 'box1' 
      ? "استدلال ص ٨: الفرضية تدعم وجود جسم حر الحركة وخفيف الوزن بالداخل." 
      : "استدلال ص ٨: الكتلة أثقل والجسم ملتصق تماماً، الفرضية الأصلية بحاجة لتعديل!";

    if (!observationLog.some(item => item.type === boxName && item.sound === currentSoundText)) {
      const updatedLog = [...observationLog, { type: boxName, weight: currentWeightText, sound: currentSoundText, inference: currentInference }];
      setObservationLog(updatedLog);

      // ص ٧: إذا قام التلميذ بمقارنة الصندوقين وتدوين الملاحظات كاملة، ينجح المختبر الأكاديمي
      if (updatedLog.length >= 2) {
        onComplete();
      }
    }
  };

  return (
    <div className="space-y-4 w-full text-right bg-[#141813] p-5 rounded-2xl border border-[#4A6741]/30 shadow-2xl" id="lab-secret-box">
      
      {/* ترويسة المعمل الأكاديمي */}
      <div className="flex items-center gap-3 border-b border-[#4A6741]/30 pb-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#4A6741]/40 to-emerald-900/20 flex items-center justify-center border border-[#4A6741]/40 shadow-inner">
          <span className="text-2xl text-emerald-400">📦</span>
        </div>
        <div>
          <h4 className="text-sm font-black text-emerald-400 tracking-wide">مختبر مهارة الملاحظة والاستدلال العلمي - تجربة الصندوق المغلق (ص ٤ - ص ٨)</h4>
          <p className="text-[11px] text-slate-400">تدريب التلميذ على ممارسة عمليات العلم وتدوين المشاهدات للتوصل لاستنتاجات منطقية دون فتح العينة.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        
        {/* اللوحة اليمنى: أدوات الفحص ومنظم الاهتزاز */}
        <div className="lg:col-span-5 bg-[#1A2219] p-4 rounded-xl border border-[#4A6741]/20 flex flex-col justify-between gap-4 shadow-lg">
          <div className="space-y-4">
            
            <div>
              <span className="text-[11px] text-[#A3B899] font-bold block mb-2">🔬 خطوة ١: حدد الصندوق المراد فحصه (ص ٧):</span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => { setBoxType('box1'); setShakeIntensity(0); }}
                  className={`py-2.5 px-2 rounded-xl text-[11px] font-black transition-all border duration-300 flex flex-col items-center gap-0.5 ${
                    boxType === 'box1' 
                      ? 'bg-gradient-to-r from-emerald-700 to-emerald-600 text-white border-emerald-400 shadow-md' 
                      : 'bg-[#0F140E] text-slate-400 border-slate-900 hover:text-slate-200'
                  }`}
                >
                  <span>🎁 الصندوق المجهول</span>
                  <span className="text-[9px] opacity-70 font-mono">كتلة: ٣٠٠ جم</span>
                </button>
                <button
                  type="button"
                  onClick={() => { setBoxType('box2'); setShakeIntensity(0); }}
                  className={`py-2.5 px-2 rounded-xl text-[11px] font-black transition-all border duration-300 flex flex-col items-center gap-0.5 ${
                    boxType === 'box2' 
                      ? 'bg-gradient-to-r from-emerald-700 to-emerald-600 text-white border-emerald-400 shadow-md' 
                      : 'bg-[#0F140E] text-slate-400 border-slate-900 hover:text-slate-200'
                  }`}
                >
                  <span>📦 صندوق التجربة الثاني</span>
                  <span className="text-[9px] opacity-70 font-mono">كتلة: ٣٥٠ جم</span>
                </button>
              </div>
            </div>

            {/* مجسم شريط الهز الاستقصائي */}
            <div className="space-y-2 bg-[#0F140E] p-3 rounded-xl border border-[#4A6741]/10">
              <div className="flex justify-between items-center text-xs mb-1">
                <span className="text-slate-300 flex items-center gap-1">
                  <MoveHorizontal className="h-3.5 w-3.5 text-emerald-400" /> اختبار اهتزاز الصندوق للحواس:
                </span>
                <span className={`text-xs font-black font-mono px-2 py-0.5 rounded ${shakeIntensity > 0 ? 'bg-amber-950 text-amber-400 border border-amber-900/40' : 'bg-[#1A2219] text-slate-500'}`}>
                  {shakeIntensity > 0 ? "🫨 جاري الهز..." : "ساكن"}
                </span>
              </div>
              <input
                type="range" min="0" max="1" step="1" value={shakeIntensity}
                onChange={(e) => setShakeIntensity(parseInt(e.target.value))}
                className="w-full accent-emerald-500 h-1.5 bg-[#0D110C] rounded cursor-pointer"
              />
            </div>

            {/* مخرج الاستماع المجهري المقروء ص ٤ */}
            <div className="bg-[#0F140E] p-3 rounded-xl border border-[#4A6741]/20 text-right text-[11px] min-h-[54px] flex items-center text-amber-300 font-mono leading-relaxed shadow-inner">
              {soundOutput}
            </div>

            <div className="pt-1">
              <button 
                type="button"
                onClick={handleRecordObservation}
                className="w-full bg-gradient-to-b from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-slate-950 text-xs font-black py-2.5 rounded-xl transition-all shadow-md active:scale-[0.99]"
              >
                <ClipboardCheck className="h-4 w-4" />
                <span>دون الملاحظة الحالية بجدول الاستدلال ص ٨ 📋</span>
              </button>
            </div>
          </div>

          <div className="bg-[#0F140E] p-3 rounded-xl border border-[#4A6741]/10 text-center text-[10px] text-slate-400 leading-relaxed">
            📢 <strong>تأصيل ص ٤:</strong> تبدأ التحقيقات المعملية دائماً بملاحظة ظاهرة مجهولة، ثم استخدام الحواس وأدوات القياس لجمع البيانات وتنظيمها قبل وضع الاستنتاج.
          </div>
        </div>

        {/* اللوحة اليسرى: مسرح المخطط الوثائقي الكامل المبني بالـ SVG المتكامل والثابت الأبعاد 100% */}
        <div className="lg:col-span-7 bg-[#0D110C] p-4 rounded-xl border border-[#4A6741]/20 flex flex-col justify-between gap-4 shadow-inner relative overflow-hidden min-h-[340px]">
          
          {/* حاوية الـ SVG للميزان الرقمي والصندوق المجسم ثلاثي الأبعاد */}
          <div className="relative w-full h-64 bg-gradient-to-b from-[#050704] via-[#091107] to-[#121911] rounded-xl border border-[#212B1E] overflow-hidden flex items-center justify-center shadow-2xl">
            
            <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 240 240" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* قاعدة الطاولة المعملية المستقرة في الأسفل */}
              <rect x="10" y="200" width="220" height="30" fill="#2E1B0E" opacity="0.5" rx="4" />
              <line x1="10" y1="200" x2="230" y2="200" stroke="#5C4033" strokeWidth="2" />
              
              {/* عمق قاعدة الميزان الرقمي ص ٧ */}
              <path d="M60,180 L180,180 L190,200 L50,200 Z" fill="#334155" stroke="#475569" strokeWidth="1.5" />
              {/* كفة الميزان العلوية الميكانيكية التي يتأثر هبوطها بالكتلة */}
              <rect x="70" y={boxType === 'box2' ? "152" : "150"} width="100" height="8" fill="#64748B" rx="2" />
              <line x1="120" y1="158" x2="120" y2="180" stroke="#475569" strokeWidth="6" />

              {/* تحريك جزيئات وأمواج الصوت الدائرية ص ٤ عند الهز الفعلي للصندوق الأول */}
              {shakeIntensity > 0 && boxType === 'box1' && (
                <g stroke="#10B981" strokeWidth="1" opacity="0.6" className="animate-pulse">
                  <circle cx="85" cy="110" r="14" strokeDasharray="3,3" />
                  <circle cx="155" cy="110" r="14" strokeDasharray="3,3" />
                </g>
              )}
            </svg>

            {/* مجسم الصندوق الخشبي المغلق ثلاثي الأبعاد العائم فوق الميزان */}
            <div 
              className={`absolute transition-all duration-300 flex flex-col items-center justify-center rounded-xl border-2 p-3 ${
                boxType === 'box1' 
                  ? 'border-amber-700 bg-gradient-to-br from-amber-900/60 to-amber-950/80 text-amber-300' 
                  : 'border-emerald-700 bg-gradient-to-br from-emerald-900/60 to-emerald-950/80 text-emerald-300'
              } ${shakeIntensity > 0 ? 'animate-bounce [animation-duration:0.3s]' : 'hover:scale-105'}`}
              style={{
                width: '100px',
                height: '70px',
                bottom: boxType === 'box2' ? '88px' : '90px',
                left: '70px',
                boxShadow: '0 10px 20px rgba(0,0,0,0.5), inset 0 2px 8px rgba(255,255,255,0.1)'
              }}
            >
              <span className="text-3xl filter drop-shadow-md select-none">📦</span>
              <span className="text-[8px] font-black tracking-wide mt-1 bg-black/40 px-1.5 py-0.5 rounded border border-white/10">
                {boxType === 'box1' ? "مجهول ص ٤" : "التجربة ص ٧"}
              </span>
            </div>

            {/* العداد الرقمي المطور للميزان مدمج بذكاء في شاشة الـ SVG */}
            <div 
              className="absolute bg-[#090D08] border border-[#4A6741]/20 rounded-xl p-2 font-mono flex flex-col items-center justify-center shadow-2xl"
              style={{
                bottom: '44px',
                right: '65px',
                width: '74px',
                height: '46px',
                boxShadow: 'inset 0 4px 10px rgba(0,0,0,0.9)'
              }}
            >
              <span className="text-[7px] text-slate-500 font-sans font-bold uppercase tracking-wider">Mass (جم)</span>
              <span className="text-sm font-black text-emerald-400 tracking-tight filter drop-shadow-[0_0_4px_rgba(52,211,153,0.5)]">
                {weight} <span className="text-[9px] font-sans text-slate-500 font-bold">g</span>
              </span>
            </div>

            {/* أيقونة ومؤشر الموجات السمعية العائمة */}
            {shakeIntensity > 0 && (
              <div className="absolute top-4 left-4 bg-[#0D110C]/80 px-2 py-1 rounded-xl border border-[#4A6741]/20/80 flex items-center gap-1.5 animate-pulse">
                <Volume2 className="h-3.5 w-3.5 text-amber-400" />
                <span className="text-[9px] text-amber-300 font-bold font-mono">طيف الحواس ص ٤</span>
              </div>
            )}
          </div>

          {/* نص التأصيل والتعليق العلمي الصوتي المأخوذ من متن كتاب نقلة للمناهج الالكترونية */}
          <div className="w-full bg-[#111610] p-3 rounded-xl border border-[#4A6741]/10 text-center text-xs shadow-md font-semibold text-amber-300 leading-normal">
            {boxType === 'box1' ? (
              "💡 ملاحظة ص ٤: عند هز الصندوق المجهول، قادتنا حاسة السمع لاستنتاج أن المادة بالداخل خفيفة وليست مثبتة، وتتحرك ككتلة صلبة واحدة تصطدم بالجوانب."
            ) : (
              "💡 ملاحظة ص ٧: صندوق حقيبة القياس المرجعي يزن ٣٥٠ جم وصامت تماماً؛ الملاحظات الفيزيائية تثبت اختلاف المادة الداخلية كلياً وتدعو لتعديل فرضيتنا الأولى!"
            )}
          </div>

          {/* جدول مخطط رصد وتوثيق عمليات العلم ص ٨ */}
          <div className="w-full pt-1 border-t border-[#4A6741]/20/80">
            <span className="text-[10px] text-slate-400 font-bold block mb-1.5 flex items-center gap-1 justify-end">
              <Database className="w-3 h-3 text-emerald-400" /> جدول ومخطط رصد كراسة العلوم (ص ٨)
            </span>
            <div className="max-h-24 overflow-y-auto text-[8px] font-mono border border-slate-900 rounded-lg bg-[#0D110C] p-1.5 shadow-inner">
              <div className="grid grid-cols-4 text-slate-500 pb-1 border-b border-slate-900 font-bold text-center">
                <span>الصندوق المستقسى</span>
                <span>الكتلة المقاسة</span>
                <span>الملاحظة السمعية</span>
                <span>الاستدلال العلمي ص ٨</span>
              </div>
              {observationLog.length === 0 ? (
                <div className="text-center py-3 text-slate-600 font-sans font-medium text-[9px]">قم بفحص ورصد بيانات نوعي الصناديق لتنظيم كراستك وإكمال المختبر (ص ٧).</div>
              ) : (
                observationLog.map((log, idx) => (
                  <div key={idx} className="grid grid-cols-4 text-center text-slate-300 py-1.5 border-b border-slate-900/30 items-center font-sans font-semibold">
                    <span className="text-amber-400 text-[9px]">{log.type}</span>
                    <span className="text-emerald-400 font-mono text-[9px] font-bold">{log.weight}</span>
                    <span className="text-slate-300 text-[9px] font-medium">{log.sound}</span>
                    <span className="text-slate-400 text-[8px] text-right truncate px-1" title={log.inference}>{log.inference}</span>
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