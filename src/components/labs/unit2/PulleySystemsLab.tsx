import React, { useState, useEffect } from 'react';
import { Database, Activity, ClipboardCheck, Layers, HelpCircle, RefreshCw } from 'lucide-react';

interface PulleySystemsLabProps {
  onComplete: () => void;
}

interface PulleyLogEntry {
  id: string;
  systemName: string;
  loadForce: string;
  pullingForce: string;
  pullDistance: string;
  liftDistance: string;
  mechanicalAdvantage: string;
  inference: string;
}

export const PulleySystemsLab: React.FC<PulleySystemsLabProps> = ({ onComplete }) => {
  const [system, setSystem] = useState<'fixed' | 'movable' | 'block_and_tackle'>('fixed');
  const [resistance, setResistance] = useState<number>(12); // N (weight)
  const [effort, setEffort] = useState<number>(12); // effort force
  const [ropeLength, setRopeLength] = useState<number>(1); // distance rope pulled
  const [isLifting, setIsLifting] = useState<boolean>(false);
  const [liftProgress, setLiftProgress] = useState<number>(0);
  const [measurementLog, setMeasurementLog] = useState<Array<PulleyLogEntry>>([]);

  useEffect(() => {
    if (system === 'fixed') {
      setEffort(resistance);
      setRopeLength(1);
    } else if (system === 'movable') {
      setEffort(Number((resistance / 2).toFixed(1)));
      setRopeLength(2);
    } else {
      setEffort(Number((resistance / 4).toFixed(1)));
      setRopeLength(4);
    }
    setIsLifting(false);
    setLiftProgress(0);
  }, [system, resistance]);

  useEffect(() => {
    if (measurementLog.length >= 2) {
      onComplete();
    }
  }, [measurementLog.length, onComplete]);

  const handleLift = () => {
    setIsLifting(true);
    setLiftProgress(0);
    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += 5;
      if (currentProgress >= 100) {
        clearInterval(interval);
        setLiftProgress(100);
        setIsLifting(false);

        // تدوين فوري للبيانات في كراسة الأنشطة ص ٤٨
        const newEntry: PulleyLogEntry = {
          id: Math.random().toString(36).substr(2, 9),
          systemName: system === 'fixed' ? 'بكرة ثابتة مفردة' : system === 'movable' ? 'بكرة متحركة مفردة' : 'نظام بكرات مركب',
          loadForce: `${resistance} نيوتن`,
          pullingForce: `${effort} نيوتن`,
          pullDistance: `${ropeLength} متر`,
          liftDistance: '0.5 متر',
          mechanicalAdvantage: (resistance / effort).toFixed(1),
          inference: system === 'fixed' 
            ? 'تغير اتجاه القوة فقط، ولا توفر الجهد' 
            : system === 'movable' 
            ? 'توزع الحمل بالتساوي على طرفي الحبل (2x)' 
            : 'تقسم الحمل على 4 حبال لتوفير جهد جبار (4x)'
        };

        setMeasurementLog((prev) => {
          if (!prev.some(item => item.systemName === newEntry.systemName && item.loadForce === newEntry.loadForce)) {
            return [...prev, newEntry];
          }
          return prev;
        });
      } else {
        setLiftProgress(currentProgress);
      }
    }, 40);
  };

  const handleResetLab = () => {
    setSystem('fixed');
    setResistance(12);
    setMeasurementLog([]);
    setIsLifting(false);
    setLiftProgress(0);
  };

  return (
    <div className="space-y-4 w-full text-right bg-[#141813] p-5 rounded-2xl border border-[#4A6741]/30 shadow-2xl" id="lab-pulley-systems">
      
      {/* ترويسة البكرات ص ٤٨ */}
      <div className="flex items-center gap-3 border-b border-[#4A6741]/30 pb-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#4A6741]/40 to-emerald-900/20 flex items-center justify-center border border-[#4A6741]/40 shadow-inner">
          <span className="text-2xl text-emerald-400">🏗️</span>
        </div>
        <div>
          <h4 className="text-sm font-black text-emerald-400 tracking-wide">دراسة الفائدة الآلية وميكانيكية القوى في نظم البكرات (ص ٤٨)</h4>
          <p className="text-[11px] text-slate-400">قارن ميكانيكياً بين البكرات الثابتة والمتحركة والمركبة وتعرّف على مبدأ حفظ الطاقة: ما تكسبه من قوة تفقد مقابله مسافة سحب.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        
        {/* اللوحة اليمنى: أزرار تحكم البكرات */}
        <div className="lg:col-span-5 bg-[#1A2219] p-4 rounded-xl border border-[#4A6741]/20 flex flex-col justify-between gap-4 shadow-lg">
          <div className="space-y-4">
            
            <div>
              <span className="text-[11px] text-[#A3B899] font-bold block mb-2">⚙️ تكوين وهندسة نظام البكرات:</span>
              <div className="flex flex-col gap-2">
                
                <button
                  type="button"
                  onClick={() => setSystem('fixed')}
                  disabled={isLifting}
                  className={`py-3 px-3 rounded-xl text-xs font-black transition-all border flex items-center justify-between text-right ${
                    system === 'fixed'
                      ? 'bg-gradient-to-r from-emerald-700 to-emerald-600 text-white border-emerald-400 shadow-md'
                      : 'bg-[#0F140E] text-slate-300 border-slate-900 hover:text-slate-100'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span className="text-base">⚙️</span>
                    <span>١. بكرة ثابتة مفردة (تغيير اتجاه)</span>
                  </span>
                  <span className="text-[9px] text-emerald-400">MA = 1.0</span>
                </button>

                <button
                  type="button"
                  onClick={() => setSystem('movable')}
                  disabled={isLifting}
                  className={`py-3 px-3 rounded-xl text-xs font-black transition-all border flex items-center justify-between text-right ${
                    system === 'movable'
                      ? 'bg-gradient-to-r from-amber-600 to-amber-500 text-slate-950 border-amber-400 shadow-md'
                      : 'bg-[#0F140E] text-slate-300 border-slate-900 hover:text-slate-100'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span className="text-base">🔄</span>
                    <span>٢. بكرة متحركة مفردة (نصف الجهد)</span>
                  </span>
                  <span className="text-[9px] text-amber-500">MA = 2.0</span>
                </button>

                <button
                  type="button"
                  onClick={() => setSystem('block_and_tackle')}
                  disabled={isLifting}
                  className={`py-3 px-3 rounded-xl text-xs font-black transition-all border flex items-center justify-between text-right ${
                    system === 'block_and_tackle'
                      ? 'bg-gradient-to-r from-cyan-700 to-cyan-600 text-white border-cyan-400 shadow-md'
                      : 'bg-[#0F140E] text-slate-300 border-slate-900 hover:text-slate-100'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span className="text-base">🧱</span>
                    <span>٣. نظام بكرات مركب (ربع الجهد)</span>
                  </span>
                  <span className="text-[9px] text-cyan-400">MA = 4.0</span>
                </button>

              </div>
            </div>

            {/* وزن المقاومة */}
            <div>
              <div className="flex justify-between items-center text-xs mb-1.5">
                <span className="text-slate-300 font-bold">📦 وزن الثقل المرفوع (المقاومة $R$):</span>
                <span className="text-cyan-400 font-mono font-black bg-slate-950 px-2 py-0.5 rounded border border-cyan-950/40">{resistance} نيوتن</span>
              </div>
              <input
                type="range"
                min="8"
                max="24"
                step="4"
                value={resistance}
                disabled={isLifting}
                onChange={(e) => setResistance(Number(e.target.value))}
                className="w-full accent-cyan-500 h-1.5 bg-slate-950 rounded cursor-pointer disabled:opacity-40"
              />
            </div>

            {/* زر شد الحبل */}
            <div className="pt-1 flex gap-2">
              <button
                type="button"
                onClick={handleLift}
                disabled={isLifting}
                className="flex-1 bg-gradient-to-b from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-slate-950 text-xs font-black py-3 rounded-xl transition-all shadow-md flex items-center justify-center gap-1"
              >
                {isLifting ? 'جاري الرفع والسحب الميكانيكي... 🏗️' : 'شد حبل البكرة لرفع الثقل بقوة متزنة ⚡'}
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

          {/* لوحة القراءات المباشرة */}
          <div className="bg-[#0F140E] p-3 rounded-xl border border-[#4A6741]/10 text-xs text-slate-300 space-y-1.5">
            <span className="text-[10px] text-slate-400 font-bold block mb-1 flex items-center gap-1 justify-end">
              <Layers className="w-3.5 h-3.5 text-amber-500" /> لوحة قياس الميكانيكا الحيوية:
            </span>
            <div className="grid grid-cols-2 gap-y-1.5 text-left font-mono text-[11px] border-t border-slate-900/50 pt-1.5">
              <span className="text-slate-500 text-right font-sans">ثقل الحمل المرفوع (R):</span>
              <span className="text-rose-400 font-bold">{resistance} نيوتن</span>
              
              <span className="text-slate-500 text-right font-sans">قوة السحب الفعلية (F):</span>
              <span className="text-emerald-400 font-bold">{effort} نيوتن</span>
              
              <span className="text-slate-500 text-right font-sans">طول حبل السحب المطلوبة:</span>
              <span className="text-cyan-400 font-bold">{ropeLength} متر</span>

              <span className="text-slate-500 text-right font-sans">الفائدة الميكانيكية (MA):</span>
              <span className="text-amber-400 font-black">{(resistance / effort).toFixed(1)}</span>
            </div>
          </div>

        </div>

        {/* اللوحة اليسرى: مسرح الأشكال المجسمة 3D للبكرات */}
        <div className="lg:col-span-7 bg-[#0D110C] p-4 rounded-xl border border-[#4A6741]/20 flex flex-col justify-between gap-4 shadow-inner relative overflow-hidden min-h-[380px]">
          
          <div className="relative w-full h-72 bg-gradient-to-b from-[#040604] via-[#091107] to-[#111610] rounded-xl border border-[#212B1E] overflow-hidden flex items-center justify-center shadow-2xl">
            
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 300 240" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* حامل السقف العلوي الفولاذي */}
              <rect x="50" y="20" width="200" height="10" fill="#334155" stroke="#475569" strokeWidth="1" />
              <line x1="150" y1="20" x2="150" y2="40" stroke="#64748b" strokeWidth="2" />

              {/* ============ رسم البكرة الثابتة المفردة ============ */}
              {system === 'fixed' && (
                <g>
                  {/* عجلة البكرة الثابتة بقطر ثلاثي الأبعاد مجسم */}
                  <circle cx="150" cy="55" r="18" fill="url(#pulleyWheelGrad)" stroke="#475569" strokeWidth="1.5" />
                  <circle cx="150" cy="55" r="14" fill="#0f172a" stroke="#334155" strokeWidth="1" />
                  <circle cx="150" cy="55" r="4" fill="#94a3b8" />

                  {/* الحبل الذي يلتف حول العجلة */}
                  {/* الطرف الأيسر يحمل المقاومة، الطرف الأيمن يُسحب لأسفل */}
                  {/* الحبل الموصول بالحمل */}
                  <line 
                    x1="132" 
                    y1="55" 
                    x2="132" 
                    y2={150 - (liftProgress / 100) * 30} 
                    stroke="#fbbf24" 
                    strokeWidth="1.5" 
                    className="transition-all duration-75"
                  />
                  {/* الحبل المجرور بقوة السحب */}
                  <line 
                    x1="168" 
                    y1="55" 
                    x2="168" 
                    y2={150 + (liftProgress / 100) * 30} 
                    stroke="#fbbf24" 
                    strokeWidth="1.5" 
                    className="transition-all duration-75"
                  />

                  {/* كتلة المقاومة R (الحمل مع خطاف) */}
                  <g 
                    transform={`translate(132, ${150 - (liftProgress / 100) * 30})`} 
                    className="transition-all duration-75"
                  >
                    <path d="M0,0 L0,-10 C0,-14 4,-14 4,-10" stroke="#e2e8f0" strokeWidth="1.5" fill="none" />
                    <rect x="-10" y="0" width="20" height="20" fill="#3b82f6" rx="2" stroke="#1d4ed8" strokeWidth="1" />
                    <text x="0" y="12" fill="#ffffff" fontSize="7" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">{resistance}N</text>
                  </g>

                  {/* اليد الساحبة أو الثقل المعاكس الممثل لقوة الجهد */}
                  <g 
                    transform={`translate(168, ${150 + (liftProgress / 100) * 30})`} 
                    className="transition-all duration-75"
                  >
                    <path d="M0,0 L0,-10" stroke="#fbbf24" strokeWidth="1.5" />
                    <circle cx="0" cy="5" r="6" fill="#10b981" />
                    <text x="0" y="15" fill="#34d399" fontSize="7" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">قوة</text>
                  </g>
                </g>
              )}

              {/* ============ رسم البكرة المتحركة المفردة ============ */}
              {system === 'movable' && (
                <g>
                  {/* الحبل الموصول من السقف ويدور حول بكرة متحركة بالأسفل ليرجع للأعلى */}
                  <line x1="130" y1="30" x2="130" y2={120 + (liftProgress / 100) * 15} stroke="#fbbf24" strokeWidth="1.5" />
                  <line x1="166" y1="30" x2="166" y2={120 - (liftProgress / 100) * 30} stroke="#fbbf24" strokeWidth="1.5" />

                  {/* البكرة المتحركة نفسها ترتفع للأعلى مع الحمل */}
                  <g transform={`translate(148, ${120 - (liftProgress / 100) * 15})`} className="transition-all duration-75">
                    <circle cx="0" cy="0" r="18" fill="url(#pulleyWheelGrad)" stroke="#475569" strokeWidth="1.5" />
                    <circle cx="0" cy="0" r="14" fill="#0f172a" stroke="#334155" strokeWidth="1" />
                    <circle cx="0" cy="0" r="4" fill="#94a3b8" />

                    {/* تعليق المقاومة بالأسفل مباشرة بالبكرة المتحركة */}
                    <path d="M0,18 L0,26" stroke="#94a3b8" strokeWidth="2" />
                    <g transform="translate(0, 26)">
                      <rect x="-10" y="0" width="20" height="20" fill="#3b82f6" rx="2" stroke="#1d4ed8" strokeWidth="1" />
                      <text x="0" y="12" fill="#ffffff" fontSize="7" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">{resistance}N</text>
                    </g>
                  </g>

                  {/* اليد الساحبة بالأعلى لشد طرف الحبل */}
                  <g transform={`translate(166, ${30 - (liftProgress / 100) * 10})`} className="transition-all duration-75">
                    <circle cx="0" cy="0" r="5" fill="#10b981" />
                    <text x="0" y="-8" fill="#34d399" fontSize="7" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">قوة</text>
                  </g>
                </g>
              )}

              {/* ============ رسم البكرات المركبة (Block & Tackle) ============ */}
              {system === 'block_and_tackle' && (
                <g>
                  {/* البكرة الثابتة بالأعلى */}
                  <g transform="translate(150, 50)">
                    <circle cx="-10" cy="0" r="14" fill="url(#pulleyWheelGrad)" stroke="#475569" strokeWidth="1" />
                    <circle cx="10" cy="0" r="14" fill="url(#pulleyWheelGrad)" stroke="#475569" strokeWidth="1" />
                    <circle cx="0" cy="0" r="2" fill="#ffffff" />
                  </g>

                  {/* البكرة المتحركة بالأسفل ترتفع مع الكتلة */}
                  {(() => {
                    const currentY = 140 - (liftProgress / 100) * 30;
                    return (
                      <g>
                        {/* حبال متعددة لتوزيع الوزن بالتساوي */}
                        <line x1="140" y1="50" x2="140" y2={currentY} stroke="#fbbf24" strokeWidth="1.2" />
                        <line x1="160" y1="50" x2="160" y2={currentY} stroke="#fbbf24" strokeWidth="1.2" />
                        <line x1="150" y1="50" x2="150" y2={currentY} stroke="#fbbf24" strokeWidth="1.2" />
                        <line x1="170" y1="50" x2="170" y2={currentY + 20} stroke="#fbbf24" strokeWidth="1.2" />

                        <g transform={`translate(150, ${currentY})`}>
                          <circle cx="-10" cy="0" r="12" fill="url(#pulleyWheelGrad)" stroke="#475569" strokeWidth="1" />
                          <circle cx="10" cy="0" r="12" fill="url(#pulleyWheelGrad)" stroke="#475569" strokeWidth="1" />
                          <circle cx="0" cy="0" r="2" fill="#ffffff" />

                          {/* تعليق ثقل المقاومة */}
                          <path d="M0,12 L0,22" stroke="#94a3b8" strokeWidth="1.5" />
                          <g transform="translate(0, 22)">
                            <rect x="-10" y="0" width="20" height="20" fill="#3b82f6" rx="2" stroke="#1d4ed8" strokeWidth="1" />
                            <text x="0" y="12" fill="#ffffff" fontSize="7" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">{resistance}N</text>
                          </g>
                        </g>
                      </g>
                    );
                  })()}
                </g>
              )}

              <defs>
                <linearGradient id="pulleyWheelGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#94a3b8" />
                  <stop offset="50%" stopColor="#475569" />
                  <stop offset="100%" stopColor="#1e293b" />
                </linearGradient>
              </defs>
            </svg>

            {/* مؤشر الفائدة الآلية الحية */}
            <div className="absolute bottom-4 right-4 bg-slate-950/80 px-2.5 py-1.5 rounded-xl border border-slate-800 flex items-center gap-1.5">
              <span className="text-[10px] text-amber-400 font-bold">المكسب الآلي: {(resistance / effort).toFixed(1)}x من القوة الموفرة</span>
            </div>

          </div>

          {/* التفسير العلمي الكلي ص ٤٨ */}
          <div className="w-full bg-[#111610] p-3 rounded-xl border border-[#4A6741]/10 text-center text-xs shadow-md font-semibold text-amber-300 leading-normal">
            {!isLifting && liftProgress === 0 ? (
              "💡 توجيه الملاحظة ص ٤٨: اختر نظام البكرات المطلوب، ثم انقر على زر شد الحبل لمراقبة انتقال القوى وتوزيعها الميكانيكي."
            ) : (
              <p className="text-[11px] leading-relaxed">
                📊 برهان الاتزان ص ٤٨: عند تفعيل الرفع بـ 
                <span className="text-white font-mono font-bold mx-1">{system === 'fixed' ? 'البكرة الثابتة' : system === 'movable' ? 'البكرة المتحركة' : 'نظام البكرات المركب'}</span>، 
                نبذل قوة مقدارها <span className="text-emerald-400 font-mono font-black mx-1">{effort} نيوتن</span> لرفع الحمل {resistance} نيوتن. 
                {system === 'fixed' 
                  ? " هنا لا يوجد توفير للجهد مطلقاً (MA=1)، والغاية الميكانيكية هي تغيير اتجاه قوة السحب مريحاً للعمود الفقري." 
                  : system === 'movable' 
                  ? " ونظراً لأن الحبل ينقسم لفرعين يحملان الكتلة، فإن القوة اللازمة تنقسم للنصف بالضبط على حساب سحب حبل أطول."
                  : " تتقاسم الحبال الأربعة وزن الثقل، مما يتيح رفع كتل حديدية هائلة بـ ربع القوة البدنية فقط."}
              </p>
            )}
          </div>

          {/* جدول كراسة رصد الأنشطة ص ٤٨ */}
          <div className="w-full pt-1 border-t border-slate-800/80">
            <span className="text-[10px] text-slate-400 font-bold block mb-1 flex items-center gap-1 justify-end">
              <Database className="w-3 h-3 text-emerald-400" /> جدول رصد كراسة البكرات والفائدة الميكانيكية ص ٤٨
            </span>
            <div className="max-h-24 overflow-y-auto text-[8px] font-mono border border-slate-900 rounded-lg bg-slate-950 p-1 shadow-inner">
              <div className="grid grid-cols-8 text-slate-500 pb-0.5 border-b border-slate-900 font-bold text-center">
                <span>اسم النظام</span>
                <span>المقاومة R</span>
                <span>القوة المبذولة F</span>
                <span>الفائدة الآلية</span>
                <span>المسافة المجرورة</span>
                <span>ارتفاع الحمل</span>
                <span>الشغل المدخل</span>
                <span>الاستدلال المنهجي ص٤٨</span>
              </div>
              {measurementLog.length === 0 ? (
                <div className="text-center py-2 text-slate-600 font-sans font-medium text-[9px]">لم يتم رصد قراءات بعد. اختبر نظامي بكرات مختلفين لتسجيل النتائج بكراسة العلوم.</div>
              ) : (
                measurementLog.map((log) => (
                  <div key={log.id} className="grid grid-cols-8 text-center text-slate-300 py-1 border-b border-slate-900/30 items-center font-sans font-semibold">
                    <span className="text-amber-400 font-bold text-[8px]">{log.systemName}</span>
                    <span className="text-rose-400 font-mono text-[8px]">{log.loadForce}</span>
                    <span className="text-emerald-400 font-mono text-[8px]">{log.pullingForce}</span>
                    <span className="text-cyan-400 font-mono text-[8px] font-black">{log.mechanicalAdvantage}</span>
                    <span className="text-slate-400 font-mono text-[8px]">{log.pullDistance}</span>
                    <span className="text-slate-400 font-mono text-[8px]">{log.liftDistance}</span>
                    <span className="text-amber-400 font-mono text-[8px] font-bold">{(parseFloat(log.pullingForce) * parseFloat(log.pullDistance)).toFixed(1)} J</span>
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
