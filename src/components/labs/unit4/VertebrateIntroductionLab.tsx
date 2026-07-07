import React, { useState, useEffect } from 'react';
import { Database, Activity, ClipboardCheck, Layers, HelpCircle, RefreshCw, Award, Info } from 'lucide-react';

interface VertebrateIntroductionLabProps {
  onComplete: () => void;
}

interface ChordateLogEntry {
  id: string;
  featureName: string;
  embryonicState: string;
  adultTransformation: string;
  functionalAdaptation: string;
  evolutionarySignificance: string;
}

export const VertebrateIntroductionLab: React.FC<VertebrateIntroductionLabProps> = ({ onComplete }) => {
  const [clickedFeatures, setClickedFeatures] = useState<string[]>([]);
  const [activeInfo, setActiveInfo] = useState<string | null>(null);
  const [measurementLog, setMeasurementLog] = useState<Array<ChordateLogEntry>>([]);
  const [activeViewTab, setActiveViewTab] = useState<'embryo' | 'skeleton_compare'>('embryo');

  const features = [
    {
      id: 'notochord',
      name: 'الحبل الظهري (Notochord)',
      description: 'مرن ويمتد على طول الجسم. في الفقاريات البالغة، يتبدل تدريجياً بالعمود الفقري العظمي أو الغضروفي الصلب لحماية الحبل الشوكي ص ٦٤.',
      detail: 'ميزة أساسية تدعم هيكل الجسم حركياً وتطورت في الأسماك والبرمائيات وباقي الفقاريات لتصبح سلسلة فقرات عظمية صلبة.',
      emoji: '🦴',
      adultState: 'العمود الفقري الصلب دائم الحمولة',
      significance: 'العمود الفقري العظمي يحمي النخاع ويدعم الانتصاب'
    },
    {
      id: 'nervecord',
      name: 'الحبل العصبي الأنبوبي (Nerve Cord)',
      description: 'حبل مجوف يقع فوق الحبل الظهري. يتطور طرفه الأمامي في الفقاريات البالغة ليكون الدماغ والطرف الخلفي النخاع الشوكي ص ٦٤.',
      detail: 'يمثل المركز الرئيسي العصبي لنقل السيالات والاستشعار الحسي المتطور بالدماغ لدى أرقى طوائف الفقاريات كالثدييات.',
      emoji: '🧠',
      adultState: 'الدماغ (الأمامي) والنخاع الشوكي (الخلفي)',
      significance: 'المركز العصبي الرئيسي للتفكير والمنعكسات'
    },
    {
      id: 'pouches',
      name: 'الجيوب البلعومية (Pharyngeal Pouches)',
      description: 'فتحات جانبية بلعومية. تتطور في الأسماك لتدعم الغلاصم (الخياشيم)، وفي الحيوانات البرية تتحول لممرات هوائية ورئات ص ٦٤.',
      detail: 'دليل تطوري مذهل يربط الأجنة الفقارية؛ فتتحول الفتحات الجنينية في الإنسان مثلاً لتراكيب في الأذن والبلعوم والغدة الزعترية.',
      emoji: '⚙️',
      adultState: 'الخياشيم (مائياً) أو ممرات الأذن والبلعوم (برياً)',
      significance: 'التحول من الخياشيم المائية إلى الرئتين التنفسيتين'
    },
    {
      id: 'tail',
      name: 'الذيل خلف الشرجي (Post-anal Tail)',
      description: 'امتداد عضلي خلف مخرج الجهاز الهضمي. يضم عضلات مرنة تساعد في السباحة السريعة للأسماك وتوازن الحركة للفقاريات البرية.',
      detail: 'في الطيور يدعم ريش الطيران والتوجيه، وفي الإنسان يضمر في المراحل الجنينية الأولى ليبقى منه فقط عظم العصعص الصغير.',
      emoji: '🐊',
      adultState: 'ذيل توازن الحركة أو عظم العصعص الضامر كلياً',
      significance: 'توفير التوازن الحركي والتجديف المائي السريع'
    }
  ];

  useEffect(() => {
    if (measurementLog.length === 4) {
      onComplete();
    }
  }, [measurementLog.length, onComplete]);

  const handleFeatureClick = (id: string) => {
    setActiveInfo(id);
    if (!clickedFeatures.includes(id)) {
      const updated = [...clickedFeatures, id];
      setClickedFeatures(updated);

      // تدوين فوري لخصائص الحبليات الأجنة ص ٦٤
      const targetFeature = features.find(f => f.id === id);
      if (targetFeature) {
        const newEntry: ChordateLogEntry = {
          id: Math.random().toString(36).substr(2, 9),
          featureName: targetFeature.name.split(' (')[0],
          embryonicState: targetFeature.description.split('. ')[0],
          adultTransformation: targetFeature.adultState,
          functionalAdaptation: targetFeature.detail.split('؛ ')[0],
          evolutionarySignificance: targetFeature.significance
        };
        setMeasurementLog(prev => {
          if (!prev.some(item => item.featureName === newEntry.featureName)) {
            return [...prev, newEntry];
          }
          return prev;
        });
      }
    }
  };

  const handleResetLab = () => {
    setClickedFeatures([]);
    setActiveInfo(null);
    setMeasurementLog([]);
  };

  const selectedFeature = features.find(f => f.id === activeInfo);

  return (
    <div className="space-y-4 w-full text-right bg-[#141813] p-5 rounded-2xl border border-[#4A6741]/30 shadow-2xl" id="lab-vertebrate-intro">
      
      {/* ترويسة التجربة ص ٦٤ */}
      <div className="flex items-center gap-3 border-b border-[#4A6741]/30 pb-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#4A6741]/40 to-emerald-900/20 flex items-center justify-center border border-[#4A6741]/40 shadow-inner">
          <span className="text-2xl text-emerald-400">🧬</span>
        </div>
        <div>
          <h4 className="text-sm font-black text-emerald-400 tracking-wide">استقصاء تشريح الحبليات والسمات الأربع لأجنة الفقاريات (ص ٦٤)</h4>
          <p className="text-[11px] text-slate-400">افحص مجهرياً التراكيب التشريحية الأربعة المتفردة لطور أجنة شعبة الحبليات (Chordata ص ٦٤)، وتتبع كيف تتبدل فسيولوجياً في الأطوار البالغة للفقاريات.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        
        {/* اللوحة اليمنى */}
        <div className="lg:col-span-5 bg-[#1A2219] p-4 rounded-xl border border-[#4A6741]/20 flex flex-col justify-between gap-4 shadow-lg">
          <div className="space-y-4">
            
            <h5 className="text-xs font-bold text-slate-400 border-b border-[#4A6741]/10 pb-1.5 flex items-center gap-1 justify-end">
              ⚙️ لوحة تحديد التراكيب ومؤشرات التشريح مجهرياً
            </h5>

            <div className="flex flex-col gap-2">
              <span className="text-[11px] text-[#A3B899] font-bold block">🔬 انقر لفحص التركيب الجنيني ص ٦٤:</span>
              
              <div className="grid grid-cols-2 gap-2">
                {features.map((f, idx) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => handleFeatureClick(f.id)}
                    className={`py-2 px-2 rounded-xl text-xs font-black transition border text-right flex items-center justify-between ${
                      activeInfo === f.id
                        ? 'bg-gradient-to-r from-emerald-700 to-emerald-600 text-white border-emerald-400 shadow-md'
                        : 'bg-[#0F140E] text-slate-300 border-slate-900 hover:text-slate-100'
                    }`}
                  >
                    <span>{idx + 1}. {f.name.split(' (')[0]}</span>
                    <span>{clickedFeatures.includes(f.id) ? '✔️' : '⭕'}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* بطاقة التفسير المصغرة للتركيب */}
            <div className="bg-[#0F140E] p-3 rounded-xl border border-[#4A6741]/10 min-h-[120px] flex flex-col justify-center">
              {selectedFeature ? (
                <div className="space-y-1">
                  <span className="text-[11px] font-bold text-amber-300 flex items-center gap-1">
                    <span>{selectedFeature.emoji}</span>
                    <span>{selectedFeature.name}</span>
                  </span>
                  <p className="text-[11px] text-slate-300 leading-normal">{selectedFeature.description}</p>
                  <p className="text-[9.5px] text-slate-500 border-t border-slate-900/60 pt-1 mt-1 font-mono">{selectedFeature.detail}</p>
                </div>
              ) : (
                <span className="text-[10px] text-slate-500 text-center leading-relaxed block py-4">💡 اختر ميزة جنينية من اللوحة أو انقر على النقاط الوهّاجة في الحاضنة المجهرية لتشريحها بالتفصيل وتوثيقها بالكراسة.</span>
              )}
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={handleResetLab}
                className="w-full py-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-xl text-slate-400 hover:text-slate-200 transition text-xs font-bold"
              >
                إعادة ضبط التشريح والمشاهدة
              </button>
            </div>

          </div>

          {/* التقدم والتقييم */}
          <div className="bg-[#0F140E] p-3 rounded-xl border border-[#4A6741]/10 text-xs text-slate-300 space-y-2">
            <span className="text-[10px] text-slate-400 font-bold block mb-1 flex items-center gap-1 justify-end">
              <ClipboardCheck className="w-3.5 h-3.5 text-emerald-400" /> كراسة تشريح الأجنة ص ٦٤:
            </span>
            <div className="flex justify-between items-center bg-slate-950 p-2 rounded border border-slate-900 font-sans text-[11px]">
              <span>السمات المشرحة: {clickedFeatures.length} / ٤ خصائص</span>
              {clickedFeatures.length === features.length ? (
                <span className="text-emerald-400 font-bold flex items-center gap-0.5">
                  <Award className="w-3.5 h-3.5 text-yellow-400" /> مكتمل ومصادق ص٦٤
                </span>
              ) : (
                <span className="text-amber-400">افحص الأجنة الأربعة</span>
              )}
            </div>
          </div>

        </div>

        {/* مسرح الحضانة المجهرية والتشريح بالـ SVG */}
        <div className="lg:col-span-7 bg-[#0D110C] p-4 rounded-xl border border-[#4A6741]/20 flex flex-col justify-between gap-4 shadow-inner relative overflow-hidden min-h-[410px]">
          
          {/* تبويبات المنظور التوضيحي للدرس */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#4A6741]/20 pb-2.5">
            <span className="text-[11px] text-amber-400 font-bold flex items-center gap-1">
              🔬 منظور الفحص ص ٦٤:
            </span>
            <div className="flex gap-1">
              <button
                type="button"
                onClick={() => setActiveViewTab('embryo')}
                className={`px-3 py-1 rounded-lg text-[10px] font-black transition-all ${
                  activeViewTab === 'embryo'
                    ? 'bg-amber-400 text-slate-950 shadow-md font-bold'
                    : 'bg-[#141813] text-slate-400 hover:text-slate-200 border border-slate-800'
                }`}
              >
                🔬 المظهر المجهري للجنين ص ٦٤
              </button>
              <button
                type="button"
                onClick={() => setActiveViewTab('skeleton_compare')}
                className={`px-3 py-1 rounded-lg text-[10px] font-black transition-all ${
                  activeViewTab === 'skeleton_compare'
                    ? 'bg-emerald-600 text-white shadow-md font-bold'
                    : 'bg-[#141813] text-slate-400 hover:text-slate-200 border border-slate-800'
                }`}
              >
                ⚖️ مقارنة الفقاريات واللافقاريات
              </button>
            </div>
          </div>

          <div className="relative w-full h-72 bg-gradient-to-b from-[#040604] via-[#091107] to-[#111610] rounded-xl border border-[#212B1E] overflow-hidden flex items-center justify-center shadow-2xl">
            
            {activeViewTab === 'embryo' ? (
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 300 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* قشرة بتري زجاجية دائرية مجسمة */}
                <circle cx="150" cy="120" r="100" fill="url(#petriBg)" stroke="#475569" strokeWidth="1.5" opacity="0.8" />
                <circle cx="150" cy="120" r="95" fill="none" stroke="#64748b" strokeWidth="0.5" strokeDasharray="3,3" opacity="0.3" />

                {/* الأجنة الجنينية للحبليات بالوسط */}
                <g transform="translate(150, 120)">
                  {/* جسم الجنين الشفاف ذو الانحناءة المنهجية */}
                  <path d="M -60,0 C -30,-45 40,-45 60,0 C 40,30 -30,30 -60,0 Z" fill="url(#embryoBody)" stroke="#10b981" strokeWidth="1" opacity="0.8" />

                  {/* الحبل العصبي الأنبوبي المجوف (أزرق بالخلف للأعلى) */}
                  <path 
                    d="M -50,-15 C -25,-32 25,-32 50,-15" 
                    stroke={activeInfo === 'nervecord' ? '#38bdf8' : '#0369a1'} 
                    strokeWidth={activeInfo === 'nervecord' ? '5' : '3'} 
                    fill="none" 
                    className="cursor-pointer transition-all duration-300 hover:stroke-cyan-300"
                    onClick={() => handleFeatureClick('nervecord')}
                  />
                  {activeInfo === 'nervecord' && (
                    <g transform="translate(0, -32)">
                      <rect x="-55" y="-14" width="110" height="12" rx="3" fill="#0c4a6e" stroke="#0284c7" strokeWidth="0.5" />
                      <text x="0" y="-5" fill="#38bdf8" fontSize="6.5" fontWeight="bold" textAnchor="middle">الحبل العصبي (🧠 يتطور لدماغ ونخاع)</text>
                    </g>
                  )}
                  
                  {/* الحبل الظهري المرن الداعم (ذهبي بالوسط) */}
                  <path 
                    d="M -52,-8 C -26,-22 26,-22 52,-8" 
                    stroke={activeInfo === 'notochord' ? '#fbbf24' : '#b45309'} 
                    strokeWidth={activeInfo === 'notochord' ? '5' : '3'} 
                    fill="none"
                    className="cursor-pointer transition-all duration-300 hover:stroke-yellow-300"
                    onClick={() => handleFeatureClick('notochord')}
                  />
                  {activeInfo === 'notochord' && (
                    <g transform="translate(0, 10)">
                      <rect x="-60" y="2" width="120" height="12" rx="3" fill="#451a03" stroke="#d97706" strokeWidth="0.5" />
                      <text x="0" y="10" fill="#facc15" fontSize="6.5" fontWeight="bold" textAnchor="middle">الحبل الظهري (🦴 يتطور لعمود فقري عظمي)</text>
                    </g>
                  )}

                  {/* الجيوب البلعومية (فتحات البلعوم باليسار/الأمام) */}
                  <g 
                    className="cursor-pointer hover:opacity-80" 
                    onClick={() => handleFeatureClick('pouches')}
                  >
                    <circle cx="35" cy="-2" r="3.5" fill={activeInfo === 'pouches' ? '#f43f5e' : '#991b1b'} className="animate-pulse" />
                    <circle cx="27" cy="1" r="3.5" fill={activeInfo === 'pouches' ? '#f43f5e' : '#991b1b'} />
                    <circle cx="19" cy="3" r="3.5" fill={activeInfo === 'pouches' ? '#f43f5e' : '#991b1b'} />
                  </g>
                  {activeInfo === 'pouches' && (
                    <g transform="translate(30, -25)">
                      <rect x="-40" y="-12" width="80" height="11" rx="3" fill="#50072b" stroke="#db2777" strokeWidth="0.5" />
                      <text x="0" y="-4" fill="#f472b6" fontSize="6" fontWeight="bold" textAnchor="middle">جيوب بلعومية (🫁 خياشيم أو أذن)</text>
                    </g>
                  )}

                  {/* الذيل خلف الشرجي العضلي (برتقالي باليمين) */}
                  <path 
                    d="M -52,-8 Q -80,10 -85,25" 
                    stroke={activeInfo === 'tail' ? '#f97316' : '#ea580c'} 
                    strokeWidth={activeInfo === 'tail' ? '4.5' : '2.5'} 
                    fill="none"
                    className="cursor-pointer transition-all duration-300 hover:stroke-orange-400"
                    onClick={() => handleFeatureClick('tail')}
                  />
                  {activeInfo === 'tail' && (
                    <g transform="translate(-105, 30)">
                      <rect x="-35" y="-12" width="70" height="11" rx="3" fill="#2c1404" stroke="#f97316" strokeWidth="0.5" />
                      <text x="0" y="-4" fill="#ffedd5" fontSize="6" fontWeight="bold" textAnchor="middle">ذيل خلف شرجي (🐊 للتوازن)</text>
                    </g>
                  )}

                  {/* انتفاخ وتشكل الدماغ باليسار */}
                  <circle cx="48" cy="-14" r="5.5" fill="#0ea5e9" opacity="0.6" />
                  <circle cx="48" cy="-14" r="2.5" fill="#ffffff" />
                </g>
              </svg>
            ) : (
              // مقارنة الفقاريات واللافقاريات ص ٦٤
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 320 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* خلفية تقسيم الحقلين المتقابلين */}
                <line x1="160" y1="10" x2="160" y2="230" stroke="#4A6741" strokeWidth="1" strokeDasharray="4,4" opacity="0.4" />
                
                {/* الجانب الأيمن: فقاريات (سمكة بهيكل عظمي عظمي صلب) */}
                <g transform="translate(60, 40)">
                  <text x="20" y="10" fill="#22c55e" fontSize="10" fontWeight="black" textAnchor="middle">١. فقاريات (Vertebrates)</text>
                  <text x="20" y="22" fill="#slate-400" fontSize="7" textAnchor="middle">هيكل عظمي داخلي (Endoskeleton)</text>

                  {/* رسم سمكة عظمية مجهرية */}
                  <g transform="translate(20, 80)">
                    {/* العمود الفقري العظمي ص ٦٤ بلون أحمر متوهج */}
                    <line x1="-35" y1="0" x2="35" y2="0" stroke="#ef4444" strokeWidth="2.5" />
                    {/* أشواك العمود الفقري والفقرات العظمية */}
                    {[-25, -15, -5, 5, 15, 25].map((x, i) => (
                      <g key={i}>
                        <line x1={x} y1="-12" x2={x + 3} y2="12" stroke="#ef4444" strokeWidth="1" />
                        <circle cx={x} cy="0" r="2" fill="#ffffff" stroke="#ef4444" strokeWidth="0.5" />
                      </g>
                    ))}
                    {/* جمجمة عظمية تحمي الدماغ ص ٦٤ */}
                    <path d="M 32,-10 C 44,-8 44,8 32,10 Z" fill="#475569" stroke="#ef4444" strokeWidth="1" />
                    <circle cx="36" cy="-3" r="1.5" fill="#ffffff" />
                    {/* العمود الفقري تسمية */}
                    <text x="-5" y="-18" fill="#fca5a5" fontSize="7.5" fontWeight="bold">عمود فقري عظمي ص ٦٤</text>
                    <text x="38" y="24" fill="#94a3b8" fontSize="7" textAnchor="middle">جمجمة حماية الدماغ</text>
                  </g>
                </g>

                {/* الجانب الأيسر: لافقاريات (حشرة بهيكل خارجي صلب وبلا عظام) */}
                <g transform="translate(200, 40)">
                  <text x="40" y="10" fill="#fb923c" fontSize="10" fontWeight="black" textAnchor="middle">٢. لافقاريات (Invertebrates)</text>
                  <text x="40" y="22" fill="#slate-400" fontSize="7" textAnchor="middle">هيكل خارجي كيتيني صلب (Exoskeleton)</text>

                  {/* رسم خنفساء أو نملة رمزي */}
                  <g transform="translate(40, 80)">
                    {/* هيكل خارجي مفرغ بلون برتقالي */}
                    <rect x="-15" y="-15" width="30" height="30" rx="10" fill="#292524" stroke="#fb923c" strokeWidth="2" />
                    <circle cx="0" cy="-22" r="8" fill="#292524" stroke="#fb923c" strokeWidth="1.5" />
                    <line x1="-8" y1="-28" x2="-14" y2="-34" stroke="#fb923c" strokeWidth="1" />
                    <line x1="8" y1="-28" x2="14" y2="-34" stroke="#fb923c" strokeWidth="1" />
                    {/* أرجل مفصلية خارجية */}
                    {[-10, 0, 10].map((y, i) => (
                      <g key={i}>
                        <path d={`M -15,${y} Q -28,${y-5} -32,${y+10}`} stroke="#fb923c" strokeWidth="1.5" fill="none" />
                        <path d={`M 15,${y} Q 28,${y-5} 32,${y+10}`} stroke="#fb923c" strokeWidth="1.5" fill="none" />
                      </g>
                    ))}
                    <text x="0" y="26" fill="#fed7aa" fontSize="7" textAnchor="middle" fontWeight="bold">لا تمتلك عموداً فقرياً أو جمجمة</text>
                  </g>
                </g>
              </svg>
            )}

            <div className="absolute top-3 right-3 bg-slate-950/80 px-2 py-1 rounded-xl border border-slate-800 flex items-center gap-1">
              <span className="text-[9px] text-emerald-400 font-bold">الحبليات ص ٦٤: جميع الحبليات تظهر هذه الميزات الأربع في مرحلة ما من دورة حياتها</span>
            </div>

          </div>

          {/* التفسير العلمي الكلي ص ٦٤ */}
          <div className="w-full bg-[#111610] p-3 rounded-xl border border-[#4A6741]/10 text-center text-xs shadow-md font-semibold text-amber-300 leading-normal">
            {measurementLog.length === 0 ? (
              "💡 توجيه الملاحظة ص ٦٤: تفحص مناطق الجنين بالنقر على أجزائها الملونة بالحاضنة، واكشف آلية تبدلها في بالغات الحبليات."
            ) : (
              <p className="text-[11px] leading-relaxed">
                📊 برهان التشريح ص ٦٤: تم رصد أجزاء وتراكيب الحبليات الأجنة. 
                {selectedFeature 
                  ? ` ويؤكد تشريح [${selectedFeature.name}] تحوله البالغ الميكانيكي إلى [${selectedFeature.adultState}]، وهو تلاؤم تكيفي بالغ الموثوقية لحفظ بقاء الفقاريات برياً وبحرياً.` 
                  : " وتبين الفحوص التشريحية الأربعة تماثلاً جينياً مذهلاً يربط أجنة الأسماك، والبرمائيات، والإنسان في المراحل التطورية الأولى قبل التحول ص٦٤."}
              </p>
            )}
          </div>

          {/* جدول كراسة رصد الأنشطة ص ٦٤ */}
          <div className="w-full pt-1 border-t border-slate-800/80">
            <span className="text-[10px] text-slate-400 font-bold block mb-1 flex items-center gap-1 justify-end">
              <Database className="w-3 h-3 text-emerald-400" /> جدول رصد كراسة السمات التشريحية لأجنة الحبليات والفقاريات ص ٦٤
            </span>
            <div className="max-h-24 overflow-y-auto text-[8px] font-mono border border-slate-900 rounded-lg bg-slate-950 p-1 shadow-inner">
              <div className="grid grid-cols-6 text-slate-500 pb-0.5 border-b border-slate-900 font-bold text-center">
                <span>التركيب الجنيني المدروس</span>
                <span>الصفة والتركيب ص٦٤</span>
                <span>المصير عند البلوغ</span>
                <span>التحور الوظيفي البالغ</span>
                <span>الأهمية الميكانيكية</span>
                <span>الاستدلال البيولوجي الكلي</span>
              </div>
              {measurementLog.length === 0 ? (
                <div className="text-center py-2 text-slate-600 font-sans font-medium text-[9px]">لم يتم تسجيل سمات تشريحية بعد. انقر على أزرار التراكيب بالأعلى لتوثيقها بكراسة التجارب ص ٦٤.</div>
              ) : (
                measurementLog.map((log) => (
                  <div key={log.id} className="grid grid-cols-6 text-center text-slate-300 py-1 border-b border-slate-900/30 items-center font-sans font-semibold">
                    <span className="text-amber-400 font-bold text-[8.5px]">{log.featureName}</span>
                    <span className="text-cyan-400 text-[8px] text-right truncate px-0.5" title={log.embryonicState}>{log.embryonicState}</span>
                    <span className="text-slate-400 font-mono text-[8px]">{log.adultTransformation}</span>
                    <span className="text-slate-400 text-[8px]">{log.functionalAdaptation}</span>
                    <span className="text-emerald-400 text-[8px] font-black">{log.evolutionarySignificance}</span>
                    <span className="text-slate-500 text-[7.5px]">تلاؤم تشريحي حبلي</span>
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
