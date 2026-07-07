import React, { useState, useEffect } from 'react';
import { Database, Activity, ClipboardCheck, Layers, HelpCircle, RefreshCw } from 'lucide-react';

interface CellStainingLabProps {
  onComplete: () => void;
}

interface StainingLogEntry {
  id: string;
  dyeUsed: string;
  targetTissue: string;
  chemicalAffinity: string;
  focusLevel: string;
  tissueColoration: string;
  clearedStatus: string;
  inference: string;
}

export const CellStainingLab: React.FC<CellStainingLabProps> = ({ onComplete }) => {
  const [stain, setStain] = useState<'none' | 'safranin' | 'fastgreen'>('none');
  const [focus, setFocus] = useState<number>(10); // lens focus level
  const [stageCleared, setStageCleared] = useState<boolean>(false);
  const [measurementLog, setMeasurementLog] = useState<Array<StainingLogEntry>>([]);

  const handleFocusChange = (val: number) => {
    setFocus(val);
    const isFocused = val >= 45 && val <= 55;
    if (stain !== 'none' && isFocused) {
      setStageCleared(true);
      onComplete();
    }
  };

  const handleLogData = () => {
    const isFocused = focus >= 45 && focus <= 55;
    let target = "أنسجة مختلطة";
    let affinity = "روابط هيدروجينية عامة";
    let color = "باهت شفاف";
    let inf = "الخلايا بدون صبغة تبدو عديمة اللون وصعبة التمييز ص١٠٦";

    if (stain === 'safranin') {
      target = "أوعية الخشب المتخشبة (Lignified)";
      affinity = "الارتباط بجدران اللجنين الكثيفة ص١٠٦";
      color = "أحمر قرمزي متوهج";
      inf = "السافرانين يصبغ جدران الخشب المتخشبة بلون أحمر قرمزي زاهٍ يسهل فرز القنوات الناقلة";
    } else if (stain === 'fastgreen') {
      target = "جدران الخلايا السليلوزية (لحاء وبشرة)";
      affinity = "التفاعل مع ألياف السليلوز الرقيقة ص١٠٦";
      color = "أخضر مخضر متوهج";
      inf = "أخضر سريع يلتصق بالأنابيب الغربالية السليلوزية الرقيقة للحاء ص١٠٦";
    }

    const newEntry: StainingLogEntry = {
      id: Math.random().toString(36).substr(2, 9),
      dyeUsed: stain === 'none' ? 'بدون (شريحة عادية)' : stain === 'safranin' ? 'سافرانين ص١٠٦' : 'جرين سريع ص١٠٦',
      targetTissue: target,
      chemicalAffinity: affinity,
      focusLevel: `${focus}٪ (${isFocused ? 'بؤرة ممتازة' : 'مشوشة'})`,
      tissueColoration: color,
      clearedStatus: stain !== 'none' && isFocused ? 'مقروءة وموثقة' : 'غير واضحة المعالم',
      inference: inf
    };

    if (!measurementLog.some(item => item.dyeUsed === newEntry.dyeUsed && item.focusLevel === newEntry.focusLevel)) {
      setMeasurementLog([...measurementLog, newEntry]);
    }
  };

  const handleResetLab = () => {
    setStain('none');
    setFocus(10);
    setStageCleared(false);
    setMeasurementLog([]);
  };

  return (
    <div className="space-y-4 w-full text-right bg-[#141813] p-5 rounded-2xl border border-[#4A6741]/30 shadow-2xl" id="lab-cell-staining">
      
      {/* ترويسة التجربة ص ١٠٦ */}
      <div className="flex items-center gap-3 border-b border-[#4A6741]/30 pb-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#4A6741]/40 to-emerald-900/20 flex items-center justify-center border border-[#4A6741]/40 shadow-inner">
          <span className="text-2xl text-emerald-400">🔬</span>
        </div>
        <div>
          <h4 className="text-sm font-black text-emerald-400 tracking-wide">فحص وتحضير شريحة قطاع عرضي لساق نبات ذو فلقتين (ص ١٠٦)</h4>
          <p className="text-[11px] text-slate-400">حضر قطاع ساق الكرفس المجهري ص ١٠٦، واستعمل صبغة السافرانين الحمراء (تصبغ جدر اللجنين المتخشبة) والأخضر السريع للتمييز بين حزم النقل النابضة بالماء والغذاء.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        
        {/* اللوحة اليمنى */}
        <div className="lg:col-span-5 bg-[#1A2219] p-4 rounded-xl border border-[#4A6741]/20 flex flex-col justify-between gap-4 shadow-lg">
          <div className="space-y-4">
            
            <h5 className="text-xs font-bold text-slate-400 border-b border-[#4A6741]/10 pb-1.5 flex items-center gap-1 justify-end">
              ⚙️ لوحة التقطيع الصبغي وتعديل بؤرة العدسة
            </h5>

            {/* Select Dye */}
            <div>
              <span className="text-[11px] text-[#A3B899] font-bold block mb-1.5">🧪 صبغات التمييز النسيجي ص ١٠٦:</span>
              <div className="grid grid-cols-3 gap-1.5">
                <button
                  type="button"
                  onClick={() => { setStain('none'); setStageCleared(false); }}
                  className={`py-2 rounded-xl text-[10px] font-black transition border text-center ${
                    stain === 'none'
                      ? 'bg-gradient-to-r from-red-900 to-red-800 text-white border-red-500 shadow-md'
                      : 'bg-[#0F140E] text-slate-300 border-slate-900 hover:text-slate-100'
                  }`}
                >
                  بدون صبغة
                </button>

                <button
                  type="button"
                  onClick={() => setStain('safranin')}
                  className={`py-2 rounded-xl text-[10px] font-black transition border text-center ${
                    stain === 'safranin'
                      ? 'bg-gradient-to-r from-red-600 to-red-500 text-white border-red-400 shadow-md'
                      : 'bg-[#0F140E] text-slate-300 border-slate-900 hover:text-slate-100'
                  }`}
                >
                  سافرانين أحمر
                </button>

                <button
                  type="button"
                  onClick={() => setStain('fastgreen')}
                  className={`py-2 rounded-xl text-[10px] font-black transition border text-center ${
                    stain === 'fastgreen'
                      ? 'bg-gradient-to-r from-emerald-700 to-emerald-600 text-white border-emerald-400 shadow-md'
                      : 'bg-[#0F140E] text-slate-300 border-slate-900 hover:text-slate-100'
                  }`}
                >
                  أخضر سريع
                </button>
              </div>
            </div>

            {/* Adjust focus level slider */}
            <div>
              <div className="flex justify-between items-center text-xs mb-1">
                <span className="text-slate-300">⚙️ ضبط بؤرة ضبط الميكروسكوب مجهرياً:</span>
                <span className="text-cyan-400 font-mono font-black">{focus}٪</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                step="5"
                value={focus}
                onChange={(e) => handleFocusChange(Number(e.target.value))}
                className="w-full accent-emerald-500 h-1.5 bg-slate-950 rounded cursor-pointer"
              />
            </div>

            {/* أزرار التدوين والقياس */}
            <div className="pt-1 flex gap-2">
              <button
                type="button"
                onClick={handleLogData}
                className="flex-1 bg-gradient-to-b from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-slate-950 text-xs font-black py-3 rounded-xl transition-all shadow-md flex items-center justify-center gap-1"
              >
                رصد وتدوين نتيجة الشريحة ص ١٠٦ 📋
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

          {/* بؤرة التحقيق */}
          <div className="bg-[#0F140E] p-3 rounded-xl border border-[#4A6741]/10 text-xs text-slate-300 space-y-2">
            <span className="text-[10px] text-slate-400 font-bold block mb-1 flex items-center gap-1 justify-end">
              <Layers className="w-3.5 h-3.5 text-amber-500" /> تقييم جودة التحضير والصبغة:
            </span>
            <div className="flex justify-between items-center bg-slate-950 p-2 rounded border border-slate-900 font-sans text-[11px]">
              <span>مستوى بؤرة بؤرة المكثف:</span>
              <span className={(focus >= 45 && focus <= 55) ? 'text-emerald-400 font-bold' : 'text-amber-500'}>
                {(focus >= 45 && focus <= 55) ? '🎯 متزنة نقية ص١٠٦' : 'مشوشة (اضبط حول ٥٠٪)'}
              </span>
            </div>
          </div>

        </div>

        {/* مسرح المجهر ثلاثي الأبعاد بالـ SVG */}
        <div className="lg:col-span-7 bg-[#0D110C] p-4 rounded-xl border border-[#4A6741]/20 flex flex-col justify-between gap-4 shadow-inner relative overflow-hidden min-h-[380px]">
          
          <div className="relative w-full h-72 bg-gradient-to-b from-[#040604] via-[#091107] to-[#111610] rounded-xl border border-[#212B1E] overflow-hidden flex items-center justify-center shadow-2xl">
            
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 300 240" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* طاولة الفحص الهيكلية للمجهر */}
              <ellipse cx="150" cy="120" r="85" fill="url(#lensMetalGrad)" stroke="#475569" strokeWidth="2.5" />
              
              {/* مجال الرؤية المجهري الكشفي بالوسط */}
              <circle cx="150" cy="120" r="75" fill="#020617" />

              {/* قطاع عرضي في حزمة ناقلة نبات ذو فلقتين ص ١٠٦ */}
              <g transform="translate(150, 120)" style={{ filter: `blur(${Math.abs(focus - 50) * 0.2}px)` }} className="transition-all duration-300">
                {/* خلايا النخاع المركزية والأنسجة المحيطية */}
                <circle cx="0" cy="0" r="60" fill="none" stroke="#334155" strokeWidth="1" strokeDasharray="3,3" opacity="0.4" />

                {/* حزمة الخشب الوعائية المصبوغة بالأحمر (بفعل السافرانين) */}
                <g opacity={stain === 'none' ? 0.15 : 0.9}>
                  {/* أوعية الخشب الخلوية الكروية المتخشبة */}
                  <circle 
                    cx="-15" 
                    cy="-10" 
                    r="8" 
                    fill={stain === 'safranin' ? '#ef4444' : '#1e293b'} 
                    stroke={stain === 'safranin' ? '#fca5a5' : '#475569'} 
                    strokeWidth="1.5" 
                    className="transition-colors duration-500"
                  />
                  <circle 
                    cx="-5" 
                    cy="-22" 
                    r="6.5" 
                    fill={stain === 'safranin' ? '#ef4444' : '#1e293b'} 
                    stroke={stain === 'safranin' ? '#fca5a5' : '#475569'} 
                    strokeWidth="1.2" 
                    className="transition-colors duration-500"
                  />
                  <circle 
                    cx="-25" 
                    cy="-18" 
                    r="5.5" 
                    fill={stain === 'safranin' ? '#ef4444' : '#1e293b'} 
                    stroke={stain === 'safranin' ? '#fca5a5' : '#475569'} 
                    strokeWidth="1" 
                    className="transition-colors duration-500"
                  />

                  {/* حزم خلايا اللحاء والأنابيب الغربالية السليلوزية (تصبغ بالأخضر السريع) */}
                  <path 
                    d="M 10,12 Q 25,25 35,5" 
                    stroke={stain === 'fastgreen' ? '#10b981' : '#334155'} 
                    strokeWidth="6" 
                    fill="none" 
                    strokeLinecap="round" 
                    className="transition-colors duration-500"
                  />
                  <path 
                    d="M 12,25 Q 32,35 42,15" 
                    stroke={stain === 'fastgreen' ? '#10b981' : '#334155'} 
                    strokeWidth="4" 
                    fill="none" 
                    strokeLinecap="round" 
                    className="transition-colors duration-500"
                  />

                  {/* نسيج الكامبيوم الجنيني الوسيط */}
                  <path d="M -5,5 L 12,12" stroke="#eab308" strokeWidth="1.5" strokeDasharray="2,2" />
                </g>

                {/* نص المعايرة */}
                {stain !== 'none' && (
                  <g>
                    <text x="-40" y="2" fill="#ef4444" fontSize="6.5" fontWeight="black" fontFamily="sans-serif">قنوات خشب</text>
                    <text x="25" y="32" fill="#10b981" fontSize="6.5" fontWeight="black" fontFamily="sans-serif">أنابيب لحاء</text>
                  </g>
                )}
              </g>

              {/* الشريحة بدون صبغة */}
              {stain === 'none' && (
                <text x="150" y="123" fill="#64748b" fontSize="7.5" fontWeight="bold" textAnchor="middle">أنسجة خلايا كرفس باهتة عديمة اللون ص١٠٦</text>
              )}

              {/* عتلة المكثف الدوار والعدسة المجهرية الفولاذية بالأعلى */}
              <rect x="142" y="5" width="16" height="35" fill="url(#metalGrad)" stroke="#475569" strokeWidth="1.5" />
              <rect x="135" y="40" width="30" height="8" fill="#1e293b" />

              <defs>
                <linearGradient id="lensMetalGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#334155" />
                  <stop offset="50%" stopColor="#64748b" />
                  <stop offset="100%" stopColor="#0f172a" />
                </linearGradient>
                <linearGradient id="metalGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#cbd5e1" />
                  <stop offset="50%" stopColor="#64748b" />
                  <stop offset="100%" stopColor="#334155" />
                </linearGradient>
              </defs>
            </svg>

            {/* تفاصيل مجهرية */}
            <div className="absolute top-3 right-3 bg-slate-950/80 px-2 py-1 rounded-xl border border-slate-800 flex items-center gap-1">
              <span className="text-[9px] text-emerald-400 font-bold">الحزم الوعائية ص ١٠٦: حزم كولومية منسقة دائرية تتوسط الخشب واللحاء بنباتات الفلقتين</span>
            </div>

          </div>

          {/* التفسير العلمي الكلي ص ١٠٦ */}
          <div className="w-full bg-[#111610] p-3 rounded-xl border border-[#4A6741]/10 text-center text-xs shadow-md font-semibold text-amber-300 leading-normal">
            {measurementLog.length === 0 ? (
              "💡 توجيه الملاحظة ص ١٠٦: اختر الصبغة التشريحية، ثم حرك شريط التركيز للحصول على رؤية مجهرية واضحة لحزم الساق ص١٠٦."
            ) : (
              <p className="text-[11px] leading-relaxed">
                📊 برهان التحضير ص ١٠٦: بتتبع عينة 
                <span className="text-white font-mono font-bold mx-1">{stain === 'safranin' ? 'الخشب المصبوغ بالسافرانين' : stain === 'fastgreen' ? 'اللحاء المصبوغ بالأخضر السريع' : 'الشريحة الباهتة'}</span>، 
                وجدنا أنه عند بؤرة متزنة تعادل <span className="text-cyan-400 font-mono font-black mx-1">{focus}٪</span> 
                يتضح التباين النسيجي التام؛ حيث {stain === 'safranin' 
                  ? "يتحد السافرانين بروابط كيميائية ثابتة مع جدر اللجنين المتخشبة في أوعية الخشب لتعطي تراكيب حمراء زاهية." 
                  : stain === 'fastgreen' 
                  ? "تكتسب أنابيب اللحاء جدراناً سليلوزية ملونة بالأخضر السريع تميزها عن الخلايا المجاورة." 
                  : "يستحيل تبيان جدر الخلايا الرقيقة دون صباغة نسيجية ملائمة ص١٠٦."}
              </p>
            )}
          </div>

          {/* جدول كراسة رصد الأنشطة ص ١٠٦ */}
          <div className="w-full pt-1 border-t border-slate-800/80">
            <span className="text-[10px] text-slate-400 font-bold block mb-1 flex items-center gap-1 justify-end">
              <Database className="w-3 h-3 text-emerald-400" /> جدول رصد مخرجات كراسة فحص القطاع الوعائي ص ١٠٦
            </span>
            <div className="max-h-24 overflow-y-auto text-[8px] font-mono border border-slate-900 rounded-lg bg-slate-950 p-1 shadow-inner">
              <div className="grid grid-cols-8 text-slate-500 pb-0.5 border-b border-slate-900 font-bold text-center">
                <span>اسم الصبغة</span>
                <span>النسيج المستهدف</span>
                <span>الارتباط الكيميائي</span>
                <span>مستوى البؤرة</span>
                <span>اللون المرصود</span>
                <span>وضوح المعالم</span>
                <span>صلاحية الشريحة ص١٠٦</span>
                <span>الاستدلال التشريحي ص١٠٦</span>
              </div>
              {measurementLog.length === 0 ? (
                <div className="text-center py-2 text-slate-600 font-sans font-medium text-[9px]">لم يتم تسجيل قياسات بعد. اضبط المكثف وعاير الشريحة بالصبغة المناسبة لحفظ القراءة بالكراسة.</div>
              ) : (
                measurementLog.map((log) => (
                  <div key={log.id} className="grid grid-cols-8 text-center text-slate-300 py-1 border-b border-slate-900/30 items-center font-sans font-semibold">
                    <span className="text-amber-400 font-bold text-[8.5px]">{log.dyeUsed}</span>
                    <span className="text-cyan-400 text-[8px]">{log.targetTissue}</span>
                    <span className="text-slate-400 font-mono text-[8px]">{log.chemicalAffinity}</span>
                    <span className="text-slate-400 font-mono text-[8px]">{log.focusLevel}</span>
                    <span className="text-rose-400 font-mono text-[8px] font-bold">{log.tissueColoration}</span>
                    <span className="text-emerald-400 font-mono text-[8.5px] font-black">{log.clearedStatus}</span>
                    <span className="text-amber-400 text-[8px]">{log.clearedStatus.includes('مقروءة') ? 'شريحة ناجحة' : 'غير صالحة'}</span>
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
