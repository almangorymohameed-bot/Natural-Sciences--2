import React, { useState, useEffect } from 'react';
import { Database, Activity, ClipboardCheck, Layers, HelpCircle, RefreshCw } from 'lucide-react';

interface NutrientCyclesLabProps {
  onComplete: () => void;
}

interface BiogeochemicalLogEntry {
  id: string;
  cycleStageName: string;
  molecularForm: string;
  carbonState: string;
  ecologicalMechanism: string;
  residenceTime: string;
  anthropogenicImpact: string;
  inference: string;
}

export const NutrientCyclesLab: React.FC<NutrientCyclesLabProps> = ({ onComplete }) => {
  const [activeStage, setActiveStage] = useState<'atmosphere' | 'photosynthesis' | 'respiration' | 'decomposition' | 'combustion'>('atmosphere');
  const [visitedStages, setVisitedStages] = useState<string[]>(['atmosphere']);
  const [measurementLog, setMeasurementLog] = useState<Array<BiogeochemicalLogEntry>>([]);

  const handleStageSelection = (stage: 'atmosphere' | 'photosynthesis' | 'respiration' | 'decomposition' | 'combustion') => {
    setActiveStage(stage);
    if (!visitedStages.includes(stage)) {
      const nextStages = [...visitedStages, stage];
      setVisitedStages(nextStages);
    }
  };

  const handleLogData = () => {
    let stageArabic = "الغلاف الجوي (CO₂)";
    let form = "غاز ثاني أكسيد الكربون الحر";
    let state = "غير عضوي غازي (مستودع الكوكب الرئيسي)";
    let mechanism = "مستودع تجمع الانبعاثات والتحلل والتنفس ص١٢٤";
    let residence = "١٠٠ سنة تقريباً";
    let anthro = "يزداد باطراد بسبب حرق النفط";
    let inf = "يمثل المستودع الرئيسي الذي تتغذى منه جميع الكائنات المنتجة على وجه الكوكب ص١٢٤";

    if (activeStage === 'photosynthesis') {
      stageArabic = "التثبيت والبناء الضوئي 🌿";
      form = "سكر الجلوكوز العضوي C6H12O6";
      state = "عضوي صلب (مختزل طاقياً)";
      mechanism = "امتصاص الثغور وتثبيت غاز الكربون بالبلاستيدات ص١٢٤";
      residence = "أيام إلى مئات السنين (الأشجار)";
      anthro = "القطع الجائر يقلل كفاءة امتصاص الغاز";
      inf = "البوابة الحيوية الوحيدة لتحويل كربون الجو الميت إلى بوليمرات غذائية حية ص١٢٤";
    } else if (activeStage === 'respiration') {
      stageArabic = "التنفس الخلوي الحيواني 🦌";
      form = "غاز ثاني أكسيد الكربون CO₂";
      state = "غازي منبعث (مكسور الروابط)";
      mechanism = "أكسدة الجلوكوز لإنتاج طاقة ATP ومخلفات التنفس ص١٢٤";
      residence = "فوري ومتواصل";
      anthro = "مستقر بحدود التوازن الطبيعي";
      inf = "يهدم المركبات الغذائية لإطلاق الطاقة مخلفاً CO₂ ليعود للجو متكاملاً ص١٢٤";
    } else if (activeStage === 'decomposition') {
      stageArabic = "تحلل المواد العضوية بالتربة 🪱";
      form = "كربون ذائب + غاز CO₂";
      state = "معدني بسيط + عضوي مكسور";
      mechanism = "قيام بكتيريا وفطريات التربة بهضم جثث الكائنات ص١٢٤";
      residence = "أسابيع إلى آلاف السنين";
      anthro = "السماد الكيميائي يقتل ميكروبات التحلل";
      inf = "يعيد المغذيات المعدنية والكربون المحتبس بالأجساد الميتة للغلاف الجوي والتربة ص١٢٤";
    } else if (activeStage === 'combustion') {
      stageArabic = "الاحتراق والوقود الأحفوري 🏭";
      form = "غاز CO₂ + رماد كربوني";
      state = "انبعاثات غازية فائقة السرعة";
      mechanism = "أكسدة سريعة للهيدروكربونات المدفونة بالمصانع ص١٢٤";
      residence = "فوري عند الاحتراق";
      anthro = "يتسبب بالاحتباس الحراري وتغير المناخ";
      inf = "يحرر كربونات مطمورة منذ ملايين السنين خلال ثوانٍ، مسبباً خللاً في توازن الدورة ص١٢٤";
    }

    const newEntry: BiogeochemicalLogEntry = {
      id: Math.random().toString(36).substr(2, 9),
      cycleStageName: stageArabic,
      molecularForm: form,
      carbonState: state,
      ecologicalMechanism: mechanism,
      residenceTime: residence,
      anthropogenicImpact: anthro,
      inference: inf
    };

    setMeasurementLog(current => {
      if (!current.some(item => item.cycleStageName === newEntry.cycleStageName)) {
        const nextLog = [...current, newEntry];
        if (nextLog.length === 5) {
          onComplete();
        }
        return nextLog;
      }
      return current;
    });
  };

  const handleResetLab = () => {
    setActiveStage('atmosphere');
    setVisitedStages(['atmosphere']);
    setMeasurementLog([]);
  };

  return (
    <div className="space-y-4 w-full text-right bg-[#141813] p-5 rounded-2xl border border-[#4A6741]/30 shadow-2xl" id="lab-nutrient-cycles">
      
      {/* ترويسة التجربة ص ١٢٤ */}
      <div className="flex items-center gap-3 border-b border-[#4A6741]/30 pb-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#4A6741]/40 to-emerald-900/20 flex items-center justify-center border border-[#4A6741]/40 shadow-inner">
          <span className="text-2xl text-emerald-400">🔄</span>
        </div>
        <div>
          <h4 className="text-sm font-black text-emerald-400 tracking-wide">الرصد الجغرافي الحيوي لدورة الكربون الكوكبية (ص ١٢٤)</h4>
          <p className="text-[11px] text-slate-400">تتبع ذرة الكربون الجيولوجية والحيوية (C) عبر خمس محطات متكاملة ص ١٢٤، وافهم دورة العناصر بين الوسط اللاحيوي (الجو والتربة) والوسط الحيوي (الكائنات).</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        
        {/* اللوحة اليمنى */}
        <div className="lg:col-span-5 bg-[#1A2219] p-4 rounded-xl border border-[#4A6741]/20 flex flex-col justify-between gap-4 shadow-lg">
          <div className="space-y-4">
            
            <h5 className="text-xs font-bold text-slate-400 border-b border-[#4A6741]/10 pb-1.5 flex items-center gap-1 justify-end">
              ⚙️ محطات الاستشعار الإشعاعي للذرة الكربونية
            </h5>

            <div className="flex flex-col gap-1.5">
              {[
                { id: 'atmosphere', name: '☁️ غلاف جوي حر (CO₂)' },
                { id: 'photosynthesis', name: '🌿 نسيج نباتي (بناء وتثبيت ص١٢٤)' },
                { id: 'respiration', name: '🦌 نسيج حيواني (تنفس خلوي ص١٢٤)' },
                { id: 'decomposition', name: '🪱 ميكروبات تربة (تحلل الأجساد ص١٢٤)' },
                { id: 'combustion', name: '🏭 احتراق النفط وانبعاث المصانع' }
              ].map((stg) => (
                <button
                  key={stg.id}
                  type="button"
                  onClick={() => handleStageSelection(stg.id as any)}
                  className={`py-2.5 px-3 rounded-xl text-xs font-black text-right transition-all flex justify-between items-center border ${
                    activeStage === stg.id
                      ? 'bg-gradient-to-r from-amber-600 to-amber-500 text-slate-950 border-amber-400 shadow-md scale-[1.02]'
                      : 'bg-[#0F140E] text-slate-300 border-slate-900 hover:text-slate-100'
                  }`}
                >
                  <span>{stg.name}</span>
                  {visitedStages.includes(stg.id) ? (
                    <span className="text-emerald-400 font-bold text-[9px]">رصد ميكانيكي ✓</span>
                  ) : (
                    <span className="text-slate-600 text-[9px]">خامل</span>
                  )}
                </button>
              ))}
            </div>

            {/* زر الحفظ بالكراسة */}
            <div className="pt-1 flex gap-2">
              <button
                type="button"
                onClick={handleLogData}
                className="flex-1 bg-[#1e293b] hover:bg-[#334155] text-slate-100 text-xs font-black py-3 rounded-xl transition border border-slate-800 shadow-md flex items-center justify-center gap-1"
              >
                رصد كربون الدورة ص ١٢٤ بالكراسة 📊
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

          {/* التقدم والتقييم */}
          <div className="bg-[#0F140E] p-3 rounded-xl border border-[#4A6741]/10 text-xs text-slate-300 space-y-2">
            <span className="text-[10px] text-slate-400 font-bold block mb-1 flex items-center gap-1 justify-end">
              <ClipboardCheck className="w-3.5 h-3.5 text-emerald-400" /> كراسة أبحاث الكيمياء الجغرافية ص ١٢٤:
            </span>
            <div className="flex justify-between items-center bg-slate-950 p-2 rounded border border-slate-900 font-sans text-[11px]">
              <span>المدونات الكربونية:</span>
              <span className="text-emerald-400 font-bold">{measurementLog.length} / ٥ محطات دورية</span>
              {measurementLog.length === 5 ? (
                <span className="text-emerald-400 font-bold">✔️ مكتمل ومعتمد ص١٢٤</span>
              ) : (
                <span className="text-amber-400">قس جميع المحطات لحفظ الاتزان</span>
              )}
            </div>
          </div>

        </div>

        {/* مسرح تدوير العناصر البيئية بالـ SVG ثلاثي الأبعاد */}
        <div className="lg:col-span-7 bg-[#0D110C] p-4 rounded-xl border border-[#4A6741]/20 flex flex-col justify-between gap-4 shadow-inner relative overflow-hidden min-h-[380px]">
          
          <div className="relative w-full h-72 bg-gradient-to-b from-[#040604] via-[#091107] to-[#111610] rounded-xl border border-[#212B1E] overflow-hidden flex items-center justify-center shadow-2xl">
            
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 300 240" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* الغلاف الجوي والغيوم (Atmosphere) */}
              <g className={`transition-all duration-300 ${activeStage === 'atmosphere' ? 'opacity-100 scale-105' : 'opacity-60'}`}>
                <ellipse cx="60" cy="40" rx="30" ry="12" fill="#334155" opacity="0.4" />
                <ellipse cx="85" cy="45" rx="20" ry="10" fill="#475569" opacity="0.3" />
                <text x="65" y="42" fill="#38bdf8" fontSize="6" fontWeight="bold" textAnchor="middle">☁️ الجو الحر (CO₂)</text>
              </g>

              {/* بناء ضوئي (Photosynthesis) */}
              <g className={`transition-all duration-300 ${activeStage === 'photosynthesis' ? 'opacity-100' : 'opacity-60'}`}>
                <path d="M 120,90 Q 140,55 120,30 Q 100,55 120,90 Z" fill="#047857" opacity="0.8" />
                <text x="120" y="55" fill="#10b981" fontSize="5.5" fontWeight="bold" textAnchor="middle">🌿 بناء ضوئي</text>
              </g>

              {/* نسيج حيواني وتنفس (Respiration) */}
              <g className={`transition-all duration-300 ${activeStage === 'respiration' ? 'opacity-100' : 'opacity-60'}`}>
                {/* تمثيل مبسط لغزال أو أرنب */}
                <ellipse cx="180" cy="110" rx="14" ry="8" fill="#b45309" />
                <ellipse cx="190" cy="100" rx="6" ry="6" fill="#78350f" />
                <text x="180" y="125" fill="#f59e0b" fontSize="5.5" fontWeight="bold" textAnchor="middle">🦌 تنفس خلوي</text>
              </g>

              {/* تربة وميكروبات التحلل (Decomposition) */}
              <g className={`transition-all duration-300 ${activeStage === 'decomposition' ? 'opacity-100' : 'opacity-60'}`}>
                <rect x="20" y="170" width="160" height="40" fill="#451a03" opacity="0.8" rx="4" />
                <text x="100" y="195" fill="#a16207" fontSize="6" fontWeight="bold" textAnchor="middle">🪱 بكتيريا التحلل والتربة</text>
              </g>

              {/* احتراق وقود أحفوري ومصنع (Combustion) */}
              <g className={`transition-all duration-300 ${activeStage === 'combustion' ? 'opacity-100' : 'opacity-60'}`}>
                {/* مصنع ومدخنة ثلاثية الأبعاد */}
                <rect x="210" y="140" width="60" height="60" fill="#374151" rx="2" />
                <rect x="250" y="100" width="12" height="45" fill="#1f2937" />
                {/* دخان المصنع المنبعث */}
                <path d="M 256,95 Q 240,75 250,55" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" opacity="0.6" className="animate-pulse" />
                <text x="240" y="175" fill="#f43f5e" fontSize="5.5" fontWeight="bold" textAnchor="middle">🏭 احتراق وقود ص١٢٤</text>
              </g>

              {/* أسهم سريان ذرات الكربون المضيئة بين المحطات ص ١٢٤ */}
              {activeStage === 'atmosphere' && (
                <path d="M 60,52 Q 120,60 120,80" stroke="#fbbf24" strokeWidth="2" strokeDasharray="4,2" className="animate-pulse" />
              )}
              {activeStage === 'photosynthesis' && (
                <path d="M 120,90 Q 150,105 166,110" stroke="#10b981" strokeWidth="2" strokeDasharray="4,2" className="animate-pulse" />
              )}
              {activeStage === 'respiration' && (
                <path d="M 180,95 Q 110,65 75,52" stroke="#f59e0b" strokeWidth="2" strokeDasharray="4,2" className="animate-pulse" />
              )}
              {activeStage === 'decomposition' && (
                <path d="M 100,170 Q 50,110 55,55" stroke="#a16207" strokeWidth="2" strokeDasharray="4,2" className="animate-pulse" />
              )}
              {activeStage === 'combustion' && (
                <path d="M 250,50 Q 150,30 80,40" stroke="#f43f5e" strokeWidth="2" strokeDasharray="4,2" className="animate-pulse" />
              )}

              {/* ذرة كربون متوهجة ناعمة تسبح بالمسار */}
              <circle cx="150" cy="120" r="8" fill="#10b981" opacity="0.3" className="animate-ping" />
              <circle cx="150" cy="120" r="4" fill="#34d399" />
              <text x="150" y="122" fill="#047857" fontSize="5" fontWeight="black" textAnchor="middle">C</text>

            </svg>

            {/* تفاصيل توازن الكربون */}
            <div className="absolute top-3 right-3 bg-slate-950/80 px-2 py-1 rounded-xl border border-slate-800 flex items-center gap-1">
              <span className="text-[9px] text-emerald-400 font-bold">حلقة التدوير ص ١٢٤: المادة لا تفنى ولا تستحدث بل تصاغ في كينونات حيوية دائرية</span>
            </div>

          </div>

          {/* التفسير العلمي الكلي ص ١٢٤ */}
          <div className="w-full bg-[#111610] p-3 rounded-xl border border-[#4A6741]/10 text-center text-xs shadow-md font-semibold text-amber-300 leading-normal">
            {measurementLog.length === 0 ? (
              "💡 توجيه الملاحظة ص ١٢٤: انقر على محطات تتبع الكربون المتكاملة، ثم اضغط على زر الرصد لتوثيق التحول الكيميائي الجغرافي ص١٢٤."
            ) : (
              <p className="text-[11px] leading-relaxed">
                📊 برهان تدوير المادة ص ١٢٤: بالمحطة النشطة 
                <span className="text-white font-mono font-bold mx-1">{activeStage === 'atmosphere' ? 'الغلاف الجوي' : activeStage === 'photosynthesis' ? 'التثبيت النباتي' : activeStage === 'respiration' ? 'التنفس الحيواني' : activeStage === 'decomposition' ? 'ميكروبات التحلل' : 'الاحتراق الوقودي'}</span>، 
                يتواجد الكربون بهيئة <span className="text-cyan-400 font-bold mx-1">
                  {activeStage === 'atmosphere' ? 'غاز CO₂ الحر' : activeStage === 'photosynthesis' ? 'سكر جلوكوز صلب' : activeStage === 'respiration' ? 'CO₂ مكسور الروابط' : activeStage === 'decomposition' ? 'كربون معدني بسيط' : 'انبعاثات فائقة السرعة'}
                </span>. 
                وتثبت المحاكاة تكامل هذه البيئات لضمان ثبات كميات الكربون الكلية بالكوكب ص١٢٤.
              </p>
            )}
          </div>

          {/* جدول كراسة رصد الأنشطة ص ١٢٤ */}
          <div className="w-full pt-1 border-t border-slate-800/80">
            <span className="text-[10px] text-slate-400 font-bold block mb-1 flex items-center gap-1 justify-end">
              <Database className="w-3 h-3 text-emerald-400" /> جدول رصد كراسة انتقال وتدوير الكربون الكوكبي ص ١٢٤
            </span>
            <div className="max-h-24 overflow-y-auto text-[8px] font-mono border border-slate-900 rounded-lg bg-slate-950 p-1 shadow-inner">
              <div className="grid grid-cols-8 text-slate-500 pb-0.5 border-b border-slate-900 font-bold text-center">
                <span>محطة الدورة ص١٢٤</span>
                <span>الصيغة الجزيئية</span>
                <span>الحالة الكيميائية</span>
                <span>الميكانيكية الحيوية</span>
                <span>زمن البقاء بالوسط</span>
                <span>الأثر البشري المباشر</span>
                <span>طبيعة المحطة</span>
                <span>الاستدلال الميكانيكي ص١٢٤</span>
              </div>
              {measurementLog.length === 0 ? (
                <div className="text-center py-2 text-slate-600 font-sans font-medium text-[9px]">لم يتم تسجيل محطات بعد. اختر محطة ثم اضغط رصد الدورة لحفظها بالكراسة.</div>
              ) : (
                measurementLog.map((log) => (
                  <div key={log.id} className="grid grid-cols-8 text-center text-slate-300 py-1 border-b border-slate-900/30 items-center font-sans font-semibold">
                    <span className="text-amber-400 font-bold text-[8.5px]">{log.cycleStageName}</span>
                    <span className="text-cyan-400 text-[8px]">{log.molecularForm}</span>
                    <span className="text-slate-400 font-mono text-[8px]">{log.carbonState}</span>
                    <span className="text-rose-400 font-mono text-[8px]">{log.ecologicalMechanism}</span>
                    <span className="text-emerald-400 font-mono text-[7.5px] truncate px-0.5" title={log.residenceTime}>{log.residenceTime}</span>
                    <span className="text-amber-400 text-[7.5px] truncate px-0.5" title={log.anthropogenicImpact}>{log.anthropogenicImpact}</span>
                    <span className="text-slate-400 text-[8px]">تكامل كربوني تام</span>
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
