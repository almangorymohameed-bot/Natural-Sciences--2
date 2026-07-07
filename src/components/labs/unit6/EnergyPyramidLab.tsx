import React, { useState, useEffect } from 'react';
import { Database, Activity, ClipboardCheck, Layers, HelpCircle, RefreshCw } from 'lucide-react';

interface EnergyPyramidLabProps {
  onComplete: () => void;
}

interface EcologicalLogEntry {
  id: string;
  trophicLevelName: string;
  solarInput: string;
  transferredEnergy: string;
  energyLossRate: string;
  energyLossMode: string;
  biomassDensity: string;
  inference: string;
}

export const EnergyPyramidLab: React.FC<EnergyPyramidLabProps> = ({ onComplete }) => {
  const [initialEnergy, setInitialEnergy] = useState<number>(10000); // J Sunlight
  const [trophicLevel, setTrophicLevel] = useState<'producers' | 'primary' | 'secondary' | 'apex'>('producers');
  const [availableEnergy, setAvailableEnergy] = useState<number>(1000);
  const [measurementLog, setMeasurementLog] = useState<Array<EcologicalLogEntry>>([]);

  useEffect(() => {
    // قانون الكفاءة العشري لليندمن ص١٣٠
    // Producers = 10% = 1000 J
    // Primary consumers = 1% = 100 J
    // Secondary consumers = 0.1% = 10 J
    // Apex predators = 0.01% = 1 J
    let energy = initialEnergy;
    if (trophicLevel === 'producers') energy = initialEnergy * 0.10;
    else if (trophicLevel === 'primary') energy = initialEnergy * 0.01;
    else if (trophicLevel === 'secondary') energy = initialEnergy * 0.001;
    else energy = initialEnergy * 0.0001;

    setAvailableEnergy(Math.round(energy));
  }, [trophicLevel, initialEnergy]);

  const handleLogData = () => {
    const lossJoule = initialEnergy - availableEnergy;
    const lossPercentage = "٩٠٪ تتبدد حرارياً";
    
    let levelArabic = "المنتجات النباتية 🌿";
    let biomass = "عالية جداً (غطاء غابي كثيف)";
    let inf = "المنتجات تمتص ضوء الشمس مباشرة، لذا تمتلك الحصة الطاقية الأضخم بالهرم ص١٣٠";

    if (trophicLevel === 'primary') {
      levelArabic = "المستهلكات الأولية (العواشب) 🐰";
      biomass = "متوسطة (أسراب وحيوانات برية)";
      inf = "العواشب تحصل على ١٠٪ فقط من طاقة المنتجات، وتضيع بقية الطاقة كحرارة تنفس ص١٣٠";
    } else if (trophicLevel === 'secondary') {
      levelArabic = "المستهلكات الثانوية (اللواحم) 🦊";
      biomass = "قليلة (صيادون منفردون)";
      inf = "اللواحم تعاني شحاً طاقياً متزايداً مما يقلل الكتلة الحيوية للمستوى ص١٣٠";
    } else if (trophicLevel === 'apex') {
      levelArabic = "مفترس القمة (النسور والأسود) 👑";
      biomass = "نادرة وشحيحة للغاية";
      inf = "القمة تنال النسبة الهزيلة الأقل من الطاقة (٠.٠١٪)، وهذا يعلل قلة أعداد كبار المفترسين ص١٣٠";
    }

    const newEntry: EcologicalLogEntry = {
      id: Math.random().toString(36).substr(2, 9),
      trophicLevelName: levelArabic,
      solarInput: `${initialEnergy} جول (J)`,
      transferredEnergy: `${availableEnergy} جول (J)`,
      energyLossRate: lossPercentage,
      energyLossMode: "تبدد حراري + تنفس خلوي + أجزاء غير مأكولة ص١٣٠",
      biomassDensity: biomass,
      inference: inf
    };

    setMeasurementLog(current => {
      if (!current.some(item => item.trophicLevelName === newEntry.trophicLevelName)) {
        const nextLog = [...current, newEntry];
        if (nextLog.length === 4 && trophicLevel === 'apex') {
          onComplete();
        }
        return nextLog;
      }
      return current;
    });
  };

  const handleResetLab = () => {
    setInitialEnergy(10000);
    setTrophicLevel('producers');
    setMeasurementLog([]);
  };

  return (
    <div className="space-y-4 w-full text-right bg-[#141813] p-5 rounded-2xl border border-[#4A6741]/30 shadow-2xl" id="lab-energy-pyramid">
      
      {/* ترويسة التجربة ص ١٣٠ */}
      <div className="flex items-center gap-3 border-b border-[#4A6741]/30 pb-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#4A6741]/40 to-emerald-900/20 flex items-center justify-center border border-[#4A6741]/40 shadow-inner">
          <span className="text-2xl text-amber-400">🔺</span>
        </div>
        <div>
          <h4 className="text-sm font-black text-emerald-400 tracking-wide">التحقيق الكمي في تدرج الطاقة والتبدد الحراري بهرم الغذاء البيئي (ص ١٣٠)</h4>
          <p className="text-[11px] text-slate-400">برهن قانون "التناقص العشري لليندمن ١٠٪ ص ١٣٠" لتدفق الطاقة، واكشف أسباب تلاشي السعرات وتناقص الأعداد والكتلة الحيوية لدى كبار المفترسات بقمم السلاسل الغذائية.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        
        {/* اللوحة اليمنى */}
        <div className="lg:col-span-5 bg-[#1A2219] p-4 rounded-xl border border-[#4A6741]/20 flex flex-col justify-between gap-4 shadow-lg">
          <div className="space-y-4">
            
            <h5 className="text-xs font-bold text-slate-400 border-b border-[#4A6741]/10 pb-1.5 flex items-center gap-1 justify-end">
              ⚙️ لوحة محاكاة مستويات الهرم ومعايرة المدخلات الشمسية
            </h5>

            {/* Sunlight Slider */}
            <div>
              <div className="flex justify-between items-center text-xs mb-1">
                <span className="text-slate-300">☀️ طاقة الإشعاع الشمسي الأولية (Sunlight):</span>
                <span className="text-amber-400 font-mono font-black">{initialEnergy} جول (J)</span>
              </div>
              <input
                type="range"
                min="5000"
                max="20000"
                step="5000"
                value={initialEnergy}
                onChange={(e) => setInitialEnergy(Number(e.target.value))}
                className="w-full accent-amber-500 h-1.5 bg-slate-950 rounded cursor-pointer"
              />
            </div>

            {/* Trophic level buttons */}
            <div className="space-y-1.5">
              <span className="text-[11px] text-[#A3B899] font-bold block">🔺 حدد المستوى الغذائي ص ١٣٠:</span>
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() => setTrophicLevel('producers')}
                  className={`py-2 rounded-xl text-[10px] font-black transition border text-center ${
                    trophicLevel === 'producers'
                      ? 'bg-gradient-to-r from-emerald-700 to-emerald-600 text-white border-emerald-400 shadow-md'
                      : 'bg-[#0F140E] text-slate-300 border-slate-900 hover:text-slate-100'
                  }`}
                >
                  المنتجات 🌿
                </button>

                <button
                  type="button"
                  onClick={() => setTrophicLevel('primary')}
                  className={`py-2 rounded-xl text-[10px] font-black transition border text-center ${
                    trophicLevel === 'primary'
                      ? 'bg-gradient-to-r from-sky-700 to-sky-600 text-white border-sky-400 shadow-md'
                      : 'bg-[#0F140E] text-slate-300 border-slate-900 hover:text-slate-100'
                  }`}
                >
                  مستهلك أولى 🐰
                </button>

                <button
                  type="button"
                  onClick={() => setTrophicLevel('secondary')}
                  className={`py-2 rounded-xl text-[10px] font-black transition border text-center ${
                    trophicLevel === 'secondary'
                      ? 'bg-gradient-to-r from-amber-600 to-amber-500 text-slate-950 border-amber-400 shadow-md'
                      : 'bg-[#0F140E] text-slate-300 border-slate-900 hover:text-slate-100'
                  }`}
                >
                  مستهلك ثانوى 🦊
                </button>

                <button
                  type="button"
                  onClick={() => setTrophicLevel('apex')}
                  className={`py-2 rounded-xl text-[10px] font-black transition border text-center ${
                    trophicLevel === 'apex'
                      ? 'bg-gradient-to-r from-rose-700 to-rose-600 text-white border-rose-400 shadow-md'
                      : 'bg-[#0F140E] text-slate-300 border-slate-900 hover:text-slate-100'
                  }`}
                >
                  مفترس قمة 👑
                </button>
              </div>
            </div>

            {/* قراءة الطاقة الحالية */}
            <div className="bg-[#0F140E] p-2.5 rounded-lg border border-[#4A6741]/10 flex justify-between items-center text-xs">
              <span className="text-slate-400">السعرات المتاحة بالمستوي:</span>
              <span className="text-amber-400 font-mono font-black">{availableEnergy} جول (J)</span>
            </div>

            {/* أزرار التجربة */}
            <div className="pt-1 flex gap-2">
              <button
                type="button"
                onClick={handleLogData}
                className="flex-1 bg-[#1e293b] hover:bg-[#334155] text-slate-100 text-xs font-black py-3 rounded-xl transition border border-slate-800 shadow-md flex items-center justify-center gap-1"
              >
                رصد وتدوين كفاءة السعرات بالكراسة 📊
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
              <ClipboardCheck className="w-3.5 h-3.5 text-emerald-400" /> كراسة أبحاث الديناميكا البيئية ص ١٣٠:
            </span>
            <div className="flex justify-between items-center bg-slate-950 p-2 rounded border border-slate-900 font-sans text-[11px]">
              <span>المدونات العشارية:</span>
              <span className="text-emerald-400 font-bold">{measurementLog.length} / ٤ مستويات بيئية</span>
              {measurementLog.length === 4 ? (
                <span className="text-emerald-400 font-bold">✔️ مكتمل ومبرهن ص١٣٠</span>
              ) : (
                <span className="text-amber-400">قس المستويات الأربعة لتدوين الهرم</span>
              )}
            </div>
          </div>

        </div>

        {/* مسرح هرم الطاقة ثلاثي الأبعاد المضيء بالـ SVG */}
        <div className="lg:col-span-7 bg-[#0D110C] p-4 rounded-xl border border-[#4A6741]/20 flex flex-col justify-between gap-4 shadow-inner relative overflow-hidden min-h-[380px]">
          
          <div className="relative w-full h-72 bg-gradient-to-b from-[#040604] via-[#091107] to-[#111610] rounded-xl border border-[#212B1E] overflow-hidden flex items-center justify-center shadow-2xl">
            
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 300 240" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* شمس كبروية الإشعاع في الخلفية */}
              <circle cx="150" cy="20" r="15" fill="#f59e0b" opacity="0.15" />
              <line x1="150" y1="45" x2="150" y2="70" stroke="#fbbf24" strokeWidth="1" strokeDasharray="3,3" />

              {/* مجسم هرم الطاقة ثلاثي الأبعاد ص ١٣٠ */}
              {/* المستوى ٤: القمة (مفترس القمة) */}
              <g 
                onClick={() => setTrophicLevel('apex')}
                className="cursor-pointer transition-all duration-300 hover:opacity-90"
              >
                <polygon 
                  points="150,55 120,80 180,80" 
                  fill={trophicLevel === 'apex' ? 'url(#apexGlow)' : '#7f1d1d'} 
                  stroke={trophicLevel === 'apex' ? '#f43f5e' : '#f43f5e'} 
                  strokeWidth={trophicLevel === 'apex' ? '2.5' : '1'} 
                />
                <text x="150" y="73" fill="#ffffff" fontSize="6.5" fontWeight="bold" textAnchor="middle">👑 قمة (٠.٠١٪)</text>
              </g>

              {/* المستوى ٣: مستهلك ثانوي */}
              <g 
                onClick={() => setTrophicLevel('secondary')}
                className="cursor-pointer transition-all duration-300 hover:opacity-90"
              >
                <polygon 
                  points="120,82 95,115 205,115 180,82" 
                  fill={trophicLevel === 'secondary' ? 'url(#secGlow)' : '#78350f'} 
                  stroke={trophicLevel === 'secondary' ? '#f59e0b' : '#f59e0b'} 
                  strokeWidth={trophicLevel === 'secondary' ? '2.5' : '1'} 
                />
                <text x="150" y="102" fill="#ffffff" fontSize="6.5" fontWeight="bold" textAnchor="middle">🦊 مستهلك ثانوي (٠.١٪)</text>
              </g>

              {/* المستوى ٢: مستهلك أولي */}
              <g 
                onClick={() => setTrophicLevel('primary')}
                className="cursor-pointer transition-all duration-300 hover:opacity-90"
              >
                <polygon 
                  points="95,117 70,155 230,155 205,117" 
                  fill={trophicLevel === 'primary' ? 'url(#priGlow)' : '#0c4a6e'} 
                  stroke={trophicLevel === 'primary' ? '#38bdf8' : '#38bdf8'} 
                  strokeWidth={trophicLevel === 'primary' ? '2.5' : '1'} 
                />
                <text x="150" y="139" fill="#ffffff" fontSize="6.5" fontWeight="bold" textAnchor="middle">🐰 مستهلك أولى (١٪)</text>
              </g>

              {/* المستوى ١: منتجات حيوية */}
              <g 
                onClick={() => setTrophicLevel('producers')}
                className="cursor-pointer transition-all duration-300 hover:opacity-90"
              >
                <polygon 
                  points="70,157 40,205 260,205 230,157" 
                  fill={trophicLevel === 'producers' ? 'url(#prodGlow)' : '#064e3b'} 
                  stroke={trophicLevel === 'producers' ? '#10b981' : '#10b981'} 
                  strokeWidth={trophicLevel === 'producers' ? '2.5' : '1'} 
                />
                <text x="150" y="186" fill="#ffffff" fontSize="7" fontWeight="bold" textAnchor="middle">🌿 المنتجات النباتية (١٠٪ ص١٣٠)</text>
              </g>

              {/* أمواج وخطوط حرارية متصاعدة تمثل الطاقة المفقودة ٩٠٪ ص ١٣٠ */}
              <g className="animate-pulse">
                <path d="M 30,140 Q 20,110 30,80" stroke="#f43f5e" strokeWidth="1" strokeDasharray="3,3" opacity="0.6" />
                <path d="M 270,140 Q 280,110 270,80" stroke="#f43f5e" strokeWidth="1" strokeDasharray="3,3" opacity="0.6" />
                <text x="15" y="105" fill="#f43f5e" fontSize="5.5" transform="rotate(-90 15 105)">٩٠٪ تبدد حراري ضائع ص١٣٠</text>
                <text x="285" y="105" fill="#f43f5e" fontSize="5.5" transform="rotate(90 285 105)">ضياع طاقة بالتنفس ص١٣٠</text>
              </g>

              <defs>
                <linearGradient id="apexGlow" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#f43f5e" />
                  <stop offset="100%" stopColor="#9f1239" />
                </linearGradient>
                <linearGradient id="secGlow" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#fbbf24" />
                  <stop offset="100%" stopColor="#d97706" />
                </linearGradient>
                <linearGradient id="priGlow" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#38bdf8" />
                  <stop offset="100%" stopColor="#0369a1" />
                </linearGradient>
                <linearGradient id="prodGlow" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#34d399" />
                  <stop offset="100%" stopColor="#047857" />
                </linearGradient>
              </defs>
            </svg>

            {/* تفاصيل الهرم الجوفية */}
            <div className="absolute top-3 right-3 bg-slate-950/80 px-2 py-1 rounded-xl border border-slate-800 flex items-center gap-1">
              <span className="text-[9px] text-emerald-400 font-bold">نموذج ليندمن ص ١٣٠: الطاقة تنخفض بمقدار عشرة أضعاف عند كل قفزة في التغذية</span>
            </div>

          </div>

          {/* التفسير العلمي الكلي ص ١٣٠ */}
          <div className="w-full bg-[#111610] p-3 rounded-xl border border-[#4A6741]/10 text-center text-xs shadow-md font-semibold text-amber-300 leading-normal">
            {measurementLog.length === 0 ? (
              "💡 توجيه الملاحظة ص ١٣٠: انقر على مستويات هرم الطاقة البيئي، واضغط رصد كفاءة السعرات بالكراسة ص١٣٠."
            ) : (
              <p className="text-[11px] leading-relaxed">
                📊 برهان تناقص الطاقة ص ١٣٠: بتدفق سعرات شمسية أولية بلغت 
                <span className="text-white font-mono font-bold mx-1">{initialEnergy} جول</span>، 
                انتقلت طاقة محدودة تبلغ <span className="text-rose-400 font-mono font-black mx-1">{availableEnergy} جول</span> إلى 
                <span className="text-cyan-400 font-sans font-bold mx-1">
                  {trophicLevel === 'producers' ? 'المنتجات النباتية' : trophicLevel === 'primary' ? 'المستهلك الأول العشبي' : trophicLevel === 'secondary' ? 'المستهلك الثاني اللاحم' : 'مفترس القمة'}
                </span>. 
                ويكشف هذا المقياس تلاشي <span className="text-rose-400 font-mono font-black mx-1">٩٠٪</span> من المخزون الطاقي كحرارة مهدرة بالتنفس في كل مستوى ص١٣٠.
              </p>
            )}
          </div>

          {/* جدول كراسة رصد الأنشطة ص ١٣٠ */}
          <div className="w-full pt-1 border-t border-slate-800/80">
            <span className="text-[10px] text-slate-400 font-bold block mb-1 flex items-center gap-1 justify-end">
              <Database className="w-3 h-3 text-emerald-400" /> جدول رصد مخرجات كراسة هرم الكفاءة والتبدد الطاقي ص ١٣٠
            </span>
            <div className="max-h-24 overflow-y-auto text-[8px] font-mono border border-slate-900 rounded-lg bg-slate-950 p-1 shadow-inner">
              <div className="grid grid-cols-8 text-slate-500 pb-0.5 border-b border-slate-900 font-bold text-center">
                <span>المستوى الغذائي</span>
                <span>المدخل الشمسي</span>
                <span>الطاقة الواصلة</span>
                <span>نسبة التبديد ص١٣٠</span>
                <span>أسباب الفقد ص١٣٠</span>
                <span>كثافة الكتلة الحيوية</span>
                <span>تدرج الهرم</span>
                <span>الاستدلال الميكانيكي ص١٣٠</span>
              </div>
              {measurementLog.length === 0 ? (
                <div className="text-center py-2 text-slate-600 font-sans font-medium text-[9px]">لم يتم تسجيل مستويات طاقية بعد. غير تركيز الضوء وتنقل بالهرم لحفظ النتائج.</div>
              ) : (
                measurementLog.map((log) => (
                  <div key={log.id} className="grid grid-cols-8 text-center text-slate-300 py-1 border-b border-slate-900/30 items-center font-sans font-semibold">
                    <span className="text-amber-400 font-bold text-[8.5px]">{log.trophicLevelName}</span>
                    <span className="text-cyan-400 text-[8px]">{log.solarInput}</span>
                    <span className="text-rose-400 font-mono text-[8px] font-bold">{log.transferredEnergy}</span>
                    <span className="text-rose-400 font-mono text-[8px]">{log.energyLossRate}</span>
                    <span className="text-slate-400 text-[7.5px] truncate px-0.5" title={log.energyLossMode}>{log.energyLossMode}</span>
                    <span className="text-emerald-400 font-mono text-[8px]">{log.biomassDensity}</span>
                    <span className="text-amber-400 text-[8px]">تناقص عشري حاد</span>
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
