import React, { useState, useEffect } from 'react';
import { Database, Activity, ClipboardCheck, Layers, HelpCircle, RefreshCw } from 'lucide-react';

interface AtomicBuilderLabProps {
  onComplete: () => void;
}

interface AtomicLogEntry {
  id: string;
  elementName: string;
  atomicNoZ: string;
  neutronNo: string;
  massNoA: string;
  electronNo: string;
  netCharge: string;
  stability: string;
}

export const AtomicBuilderLab: React.FC<AtomicBuilderLabProps> = ({ onComplete }) => {
  const [protons, setProtons] = useState<number>(1);
  const [neutrons, setNeutrons] = useState<number>(0);
  const [electrons, setElectrons] = useState<number>(1);
  const [elementName, setElementName] = useState<string>('هيدروجين (H)');
  const [netCharge, setNetCharge] = useState<number>(0);
  const [isStable, setIsStable] = useState<boolean>(true);
  const [measurementLog, setMeasurementLog] = useState<Array<AtomicLogEntry>>([]);
  const [reactionTimer, setReactionTimer] = useState<boolean>(false);
  const [pulseScale, setPulseScale] = useState<number>(1);

  useEffect(() => {
    let name = 'عنصر مجهول';
    let stable = true;

    if (protons === 1) {
      name = 'هيدروجين (H)';
      stable = neutrons === 0 || neutrons === 1 || neutrons === 2;
    } else if (protons === 2) {
      name = 'هيليوم (He)';
      stable = neutrons === 2 || neutrons === 1;
    } else if (protons === 3) {
      name = 'ليثيوم (Li)';
      stable = neutrons === 3 || neutrons === 4;
    } else if (protons === 4) {
      name = 'بيريليوم (Be)';
      stable = neutrons === 5;
    } else if (protons === 5) {
      name = 'بورون (B)';
      stable = neutrons === 5 || neutrons === 6;
    } else if (protons === 6) {
      name = 'كربون (C)';
      stable = neutrons === 6 || neutrons === 7;
    }

    setElementName(name);
    setIsStable(stable);
    setNetCharge(protons - electrons);
    
    // تذبذب النواة لبيان عدم الاستقرار النووي
    setPulseScale(stable ? 1 : 1.15);
  }, [protons, neutrons, electrons]);

  const handleSynthesize = () => {
    setReactionTimer(true);
    setTimeout(() => {
      setReactionTimer(false);

      // تدوين فوري لنتائج الفحص الذري في كراسة ص ٧٠
      const newEntry: AtomicLogEntry = {
        id: Math.random().toString(36).substr(2, 9),
        elementName,
        atomicNoZ: `${protons} (بروتون)`,
        neutronNo: `${neutrons} (نيوترون)`,
        massNoA: `${protons + neutrons}`,
        electronNo: `${electrons} (إلكترون)`,
        netCharge: netCharge > 0 ? `+${netCharge} موجبة` : netCharge < 0 ? `${netCharge} سالبة` : 'متعادلة (0)',
        stability: isStable ? 'مستقرة ✅' : 'مشعة غير مستقرة ⚠️'
      };

      if (!measurementLog.some(item => item.elementName === newEntry.elementName && item.massNoA === newEntry.massNoA && item.netCharge === newEntry.netCharge)) {
        const updated = [...measurementLog, newEntry];
        setMeasurementLog(updated);
        // لإنهاء اللاب بنجاح يجب تحضير عنصر الليثيوم (Li) ذرياً
        if (protons >= 3 && neutrons >= 3) {
          onComplete();
        }
      }
    }, 1200);
  };

  const handleResetLab = () => {
    setProtons(1);
    setNeutrons(0);
    setElectrons(1);
    setMeasurementLog([]);
    setReactionTimer(false);
  };

  return (
    <div className="space-y-4 w-full text-right bg-[#141813] p-5 rounded-2xl border border-[#4A6741]/30 shadow-2xl" id="lab-atomic-builder">
      
      {/* ترويسة التجربة */}
      <div className="flex items-center gap-3 border-b border-[#4A6741]/30 pb-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#4A6741]/40 to-emerald-900/20 flex items-center justify-center border border-[#4A6741]/40 shadow-inner">
          <span className="text-2xl text-emerald-400">⚛️</span>
        </div>
        <div>
          <h4 className="text-sm font-black text-emerald-400 tracking-wide">منشئ ومصنع المكونات الذرية ونظائر العناصر الكيميائية (ص ٧٠)</h4>
          <p className="text-[11px] text-slate-400">تحقق مجهرياً من البنية الذرية للمادة بتركيب الجسيمات دون الذرية، وادرس كيف يحدد البروتون هوية العنصر، بينما يحكم النيوترون استقرار النواة، وينتج الإلكترون الأيونات والشحنات الكهربائية.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        
        {/* اللوحة اليمنى: أزرار التحكم بالبناء */}
        <div className="lg:col-span-5 bg-[#1A2219] p-4 rounded-xl border border-[#4A6741]/20 flex flex-col justify-between gap-4 shadow-lg">
          <div className="space-y-4">
            
            <h5 className="text-xs font-bold text-slate-400 border-b border-[#4A6741]/10 pb-1.5 flex items-center gap-1 justify-end">
              ⚙️ لوحة تدوير وضبط أعداد الجسيمات دون الذرية
            </h5>

            {/* Protons Slider */}
            <div>
              <div className="flex justify-between items-center text-xs mb-1.5">
                <span className="text-slate-300 font-bold">🔴 عدد البروتونات الموجبة داخل النواة ($Z$):</span>
                <span className="text-rose-400 font-mono font-black bg-slate-950 px-2 py-0.5 rounded border border-rose-950/40">{protons}</span>
              </div>
              <input
                type="range"
                min="1"
                max="6"
                step="1"
                value={protons}
                disabled={reactionTimer}
                onChange={(e) => setProtons(Number(e.target.value))}
                className="w-full accent-rose-500 h-1.5 bg-slate-950 rounded cursor-pointer disabled:opacity-40"
              />
            </div>

            {/* Neutrons Slider */}
            <div>
              <div className="flex justify-between items-center text-xs mb-1.5">
                <span className="text-slate-300 font-bold">⚪ عدد النيوترونات المتعادلة (غراء النواة):</span>
                <span className="text-slate-400 font-mono font-black bg-slate-950 px-2 py-0.5 rounded border border-slate-800">{neutrons}</span>
              </div>
              <input
                type="range"
                min="0"
                max="7"
                step="1"
                value={neutrons}
                disabled={reactionTimer}
                onChange={(e) => setNeutrons(Number(e.target.value))}
                className="w-full accent-slate-400 h-1.5 bg-slate-950 rounded cursor-pointer disabled:opacity-40"
              />
            </div>

            {/* Electrons Slider */}
            <div>
              <div className="flex justify-between items-center text-xs mb-1.5">
                <span className="text-slate-300 font-bold">🔵 عدد الإلكترونات السالبة في الأغلفة الخارجية:</span>
                <span className="text-sky-400 font-mono font-black bg-slate-950 px-2 py-0.5 rounded border border-sky-950/40">{electrons}</span>
              </div>
              <input
                type="range"
                min="1"
                max="6"
                step="1"
                value={electrons}
                disabled={reactionTimer}
                onChange={(e) => setElectrons(Number(e.target.value))}
                className="w-full accent-sky-500 h-1.5 bg-slate-950 rounded cursor-pointer disabled:opacity-40"
              />
            </div>

            {/* أزرار التشغيل والنوظبة */}
            <div className="pt-1 flex gap-2">
              <button
                type="button"
                onClick={handleSynthesize}
                disabled={reactionTimer}
                className="flex-1 bg-gradient-to-b from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-slate-950 text-xs font-black py-3 rounded-xl transition-all shadow-md flex items-center justify-center gap-1"
              >
                {reactionTimer ? 'جاري محاذاة المجالات الكهرومغناطيسية... 🔄' : 'تخليق كيميائي للذرة وقياس الخواص ⚛️'}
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

          {/* لوحة القراءات الذرية الحية */}
          <div className="bg-[#0F140E] p-3 rounded-xl border border-[#4A6741]/10 text-xs text-slate-300 space-y-1.5">
            <span className="text-[10px] text-slate-400 font-bold block mb-1 flex items-center gap-1 justify-end">
              <Layers className="w-3.5 h-3.5 text-[#fbbf24]" /> لوحة تحليل الهوية والبصمة الذرية الكلية:
            </span>
            <div className="grid grid-cols-2 gap-y-1.5 text-left font-mono text-[11px] border-t border-slate-900/50 pt-1.5">
              <span className="text-slate-500 text-right font-sans">هوية العنصر المستنتجة:</span>
              <span className="text-emerald-400 font-black">{elementName}</span>
              
              <span className="text-slate-500 text-right font-sans">العدد الذري (البروتونات Z):</span>
              <span className="text-rose-400 font-bold">{protons}</span>
              
              <span className="text-slate-500 text-right font-sans">العدد الكتلي (A = Z + N):</span>
              <span className="text-amber-500 font-bold">{protons + neutrons}</span>

              <span className="text-slate-500 text-right font-sans">نوع الشحنة والاستقرار الكلي:</span>
              <span className={isStable ? 'text-emerald-400 font-bold text-[10px]' : 'text-rose-400 font-black text-[10px]'}>
                {isStable ? 'مستقرة وموزونة' : 'مشعة تالفة النيوترونات'}
              </span>
            </div>
          </div>

        </div>

        {/* مسرح المحاكاة بالـ SVG المجسم الحركي */}
        <div className="lg:col-span-7 bg-[#0D110C] p-4 rounded-xl border border-[#4A6741]/20 flex flex-col justify-between gap-4 shadow-inner relative overflow-hidden min-h-[380px]">
          
          <div className="relative w-full h-72 bg-gradient-to-b from-[#040604] via-[#091107] to-[#111610] rounded-xl border border-[#212B1E] overflow-hidden flex items-center justify-center shadow-2xl">
            
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 300 240" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* الغرفة المغناطيسية الفولاذية المجهرية */}
              <circle cx="150" cy="115" r="95" fill="none" stroke="#22c55e" strokeWidth="1.5" strokeDasharray="3,3" opacity="0.1" />
              <circle cx="150" cy="115" r="75" fill="none" stroke="#3b82f6" strokeWidth="1" strokeDasharray="5,2" opacity="0.1" />

              {/* مجالات ومستويات طاقة بور (Bohr Shells) ثلاثية الأبعاد بظلال متداخلة */}
              {/* الغلاف الخارجي الثاني (L Shell) */}
              <ellipse cx="150" cy="115" rx="80" ry="40" fill="none" stroke="url(#energyShellGrad)" strokeWidth="1.2" strokeDasharray="8,2" />

              {/* الغلاف الداخلي الأول (K Shell) */}
              <ellipse cx="150" cy="115" rx="50" ry="25" fill="none" stroke="url(#energyShellGrad)" strokeWidth="1" strokeDasharray="4,2" />

              {/* النواة المركزية المجمعة من البروتونات والنيوترونات تدور وتذبذب بتباين الاستقرار */}
              <g transform={`translate(150, 115) scale(${pulseScale})`} className={isStable ? 'animate-none' : 'animate-pulse'}>
                {/* وهج جاذبية النواة الخلفي */}
                <circle cx="0" cy="0" r="22" fill={isStable ? '#052e16' : '#450a0a'} filter="blur(8px)" opacity="0.8" />
                <circle cx="0" cy="0" r="14" fill="none" stroke="#fbbf24" strokeWidth="1" strokeDasharray="2,2" opacity="0.4" />

                {/* البروتونات الحمراء والنيوترونات الرمادية مرصوصة كروياً في الوسط */}
                {/* بروتونات */}
                {Array.from({ length: protons }).map((_, idx) => {
                  const angleRad = (idx * 2 * Math.PI) / protons;
                  const radius = protons === 1 ? 0 : 8;
                  const x = radius * Math.cos(angleRad);
                  const y = radius * Math.sin(angleRad);
                  return (
                    <circle key={`p-${idx}`} cx={x} cy={y} r="5" fill="url(#protonGrad)" stroke="#f43f5e" strokeWidth="0.5" />
                  );
                })}

                {/* نيوترونات */}
                {Array.from({ length: neutrons }).map((_, idx) => {
                  const angleRad = (idx * 2 * Math.PI) / (neutrons || 1) + 1;
                  const radius = neutrons === 1 ? 0 : 12;
                  const x = radius * Math.cos(angleRad);
                  const y = radius * Math.sin(angleRad);
                  return (
                    <circle key={`n-${idx}`} cx={x} cy={y} r="5.5" fill="url(#neutronGrad)" stroke="#64748b" strokeWidth="0.5" opacity="0.8" />
                  );
                })}
              </g>

              {/* الإلكترونات الزرقاء التي تدور في مجالات بور */}
              {Array.from({ length: electrons }).map((_, idx) => {
                // نوزع الإلكترونات على الأغلفة: أول 2 إلكترون في الغلاف الأول، الباقي في الثاني
                const isFirstShell = idx < 2;
                const shellRadiusX = isFirstShell ? 50 : 80;
                const shellRadiusY = isFirstShell ? 25 : 40;
                
                // نوزع الزاوية بانتظام
                const totalInShell = isFirstShell ? Math.min(electrons, 2) : Math.max(electrons - 2, 1);
                const angleInShell = isFirstShell ? idx : idx - 2;
                const angleRad = (angleInShell * 2 * Math.PI) / totalInShell + (reactionTimer ? 1.5 : 0.5);

                const x = 150 + shellRadiusX * Math.cos(angleRad);
                const y = 115 + shellRadiusY * Math.sin(angleRad);

                return (
                  <g key={`e-${idx}`}>
                    {/* وهج خلفي للإلكترون الحركي السريع */}
                    <circle cx={x} cy={y} r="6" fill="#38bdf8" filter="blur(4px)" opacity="0.6" />
                    <circle cx={x} cy={y} r="3" fill="url(#electronGrad)" stroke="#0ea5e9" strokeWidth="0.5" />
                  </g>
                );
              })}

              <defs>
                <linearGradient id="energyShellGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#4A6741" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#1e293b" stopOpacity="0.2" />
                </linearGradient>
                <radialGradient id="protonGrad" cx="30%" cy="30%" r="70%">
                  <stop offset="0%" stopColor="#fca5a5" />
                  <stop offset="50%" stopColor="#ef4444" />
                  <stop offset="100%" stopColor="#991b1b" />
                </radialGradient>
                <radialGradient id="neutronGrad" cx="30%" cy="30%" r="70%">
                  <stop offset="0%" stopColor="#f8fafc" />
                  <stop offset="50%" stopColor="#94a3b8" />
                  <stop offset="100%" stopColor="#334155" />
                </radialGradient>
                <radialGradient id="electronGrad" cx="30%" cy="30%" r="70%">
                  <stop offset="0%" stopColor="#e0f2fe" />
                  <stop offset="50%" stopColor="#38bdf8" />
                  <stop offset="100%" stopColor="#0369a1" />
                </radialGradient>
              </defs>
            </svg>

            {/* وهج مؤشرات الشحنة */}
            <div className="absolute bottom-4 right-4 bg-slate-950/80 px-2.5 py-1.5 rounded-xl border border-slate-800 flex items-center gap-1.5">
              <span className="text-[10px] text-amber-400 font-bold">الشحنة الكلية: {netCharge > 0 ? `+${netCharge} (أيون موجب)` : netCharge < 0 ? `${netCharge} (أيون سالب)` : 'تعادل كامل (0)'}</span>
            </div>

          </div>

          {/* التفسير العلمي والبرهان ص ٧٠ */}
          <div className="w-full bg-[#111610] p-3 rounded-xl border border-[#4A6741]/10 text-center text-xs shadow-md font-semibold text-amber-300 leading-normal">
            {measurementLog.length === 0 ? (
              "💡 توجيه الملاحظة ص ٧٠: أضف بروتونات لإنتاج الهوية الذرية، ووافقها مع الإلكترونات لضمان التعادل الكهربائي قبل تشغيل المفاعل."
            ) : (
              <p className="text-[11px] leading-relaxed">
                📊 برهان الاتزان ص ٧٠: تم تخليق عنصر 
                <span className="text-white font-mono font-bold mx-1">{elementName}</span>. 
                العدد الذري الممثِل لبصمة العنصر هو {protons}. 
                {isStable 
                  ? " والنسبة الحالية للبروتونات مع نيوترونات الغراء كافية لتأمين قوى التماسك النووية وحجب التنافر الكهربي." 
                  : " ونظراً لعدم ملاءمة نيوترونات الغراء النووي لعدد البروتونات، فإن الذرة تكون مشعة وتتجه للتحلل التلقائي لاسترداد اتزانها."}
              </p>
            )}
          </div>

          {/* جدول كراسة رصد الأنشطة ص ٧٠ */}
          <div className="w-full pt-1 border-t border-slate-800/80">
            <span className="text-[10px] text-slate-400 font-bold block mb-1 flex items-center gap-1 justify-end">
              <Database className="w-3 h-3 text-emerald-400" /> جدول رصد كراسة البناء والتحليل الذري ص ٧٠
            </span>
            <div className="max-h-24 overflow-y-auto text-[8px] font-mono border border-slate-900 rounded-lg bg-slate-950 p-1 shadow-inner">
              <div className="grid grid-cols-8 text-slate-500 pb-0.5 border-b border-slate-900 font-bold text-center">
                <span>اسم العنصر</span>
                <span>البروتونات Z</span>
                <span>النيوترونات N</span>
                <span>العدد الكتلي A</span>
                <span>الإلكترونات E</span>
                <span>الشحنة الكلية</span>
                <span>حالة النواة</span>
                <span>الاستدلال الفيزيائي ص٧٠</span>
              </div>
              {measurementLog.length === 0 ? (
                <div className="text-center py-2 text-slate-600 font-sans font-medium text-[9px]">لم يتم تخليق عناصر بعد. قم ببناء ذرة الليثيوم (3 بروتونات، 3 نيوترونات، و3 إلكترونات) لإنهاء اللاب بنجاح.</div>
              ) : (
                measurementLog.map((log) => (
                  <div key={log.id} className="grid grid-cols-8 text-center text-slate-300 py-1 border-b border-slate-900/30 items-center font-sans font-semibold">
                    <span className="text-emerald-400 font-black text-[8.5px]">{log.elementName}</span>
                    <span className="text-rose-400 font-mono text-[8px]">{log.atomicNoZ}</span>
                    <span className="text-slate-400 font-mono text-[8px]">{log.neutronNo}</span>
                    <span className="text-amber-500 font-mono text-[8px] font-bold">{log.massNoA}</span>
                    <span className="text-sky-400 font-mono text-[8px]">{log.electronNo}</span>
                    <span className="text-rose-400 font-mono text-[8px] font-bold">{log.netCharge}</span>
                    <span className="text-amber-400 font-mono text-[8px]">{log.stability}</span>
                    <span className="text-slate-400 text-[7.5px] text-right truncate px-0.5" title={log.stability}>{log.stability}</span>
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
