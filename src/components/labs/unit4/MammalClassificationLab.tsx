import React, { useState, useEffect } from 'react';
import { Database, Activity, ClipboardCheck, Layers, HelpCircle, RefreshCw, Heart } from 'lucide-react';

interface MammalClassificationLabProps {
  onComplete: () => void;
}

interface MammalLogEntry {
  id: string;
  mammalGroup: string;
  incubationType: string;
  respiratoryFeature: string;
  nourishmentMethod: string;
  tempRegulation: string;
  observedAction: string;
  inference: string;
}

export const MammalClassificationLab: React.FC<MammalClassificationLabProps> = ({ onComplete }) => {
  const [mammalGroup, setMammalGroup] = useState<'monotremes' | 'marsupials' | 'placentals'>('placentals');
  const [tempSetting, setTempSetting] = useState<number>(37); // °C
  const [stage, setStage] = useState<number>(0); // 0: Start, 1: Birth, 2: Pouch/Placenta, 3: Mammal
  const [isNourishing, setIsNourishing] = useState<boolean>(false);
  const [measurementLog, setMeasurementLog] = useState<Array<MammalLogEntry>>([]);
  const [activeViewTab, setActiveViewTab] = useState<'subclasses' | 'diaphragm'>('subclasses');
  const [inhalationState, setInhalationState] = useState<'inhale' | 'exhale'>('inhale');

  useEffect(() => {
    // محاكاة دورية لآلية الحجاب الحاجز والشهيق والزفير ص ٧٩
    const interval = setInterval(() => {
      setInhalationState(prev => prev === 'inhale' ? 'exhale' : 'inhale');
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (stage === 3 && isNourishing && tempSetting === 37) {
      onComplete();
    }
  }, [stage, isNourishing, tempSetting, onComplete]);

  const handleNourish = () => {
    if (stage < 2) return;
    setIsNourishing(true);

    const groupNames = {
      monotremes: 'ثدييات أولية تبيض (منقار البط ص٧٩)',
      marsupials: 'ثدييات كيسية (الكنغر ص٧٩)',
      placentals: 'ثدييات مشيمية (الجمل ص٧٩)'
    };

    const groupIncubations = {
      monotremes: 'وضع بيض قشري خارجي ثم الغذاء بالحليب المفرز على غدد الجلد',
      marsupials: 'ولادة جنين ناقص النمو يتسلق لجراب الأم (الحجر ص٧٩) ليرضع الحليب',
      placentals: 'نمو الجنين داخل الرحم وتغذيته بمشيمة كاملة الاتصال ص٧٩'
    };

    const newEntry: MammalLogEntry = {
      id: Math.random().toString(36).substr(2, 9),
      mammalGroup: groupNames[mammalGroup],
      incubationType: groupIncubations[mammalGroup],
      respiratoryFeature: 'عضلة الحجاب الحاجز عالي الكفاءة ص٧٩',
      nourishmentMethod: mammalGroup === 'monotremes' ? 'الغدد اللبنية بلا حلمات (امتصاص)' : 'الغدد اللبنية عبر حلمات الرضاعة ص٧٩',
      tempRegulation: 'ثابتة درجة الحرارة (أجهزة تنظيم داخلي ٣٧م ص٧٩)',
      observedAction: 'امتصاص وإرضاع الصغار بالحليب المغذي',
      inference: 'تشترك الطوائف الثلاث في إرضاع صغارها حليباً مفرزاً من الغدد اللبنية وامتلاك حجاب حاجز ص٧٩'
    };

    if (!measurementLog.some(item => item.mammalGroup === newEntry.mammalGroup && item.observedAction === newEntry.observedAction)) {
      setMeasurementLog([...measurementLog, newEntry]);
    }
  };

  const handleResetLab = () => {
    setMammalGroup('placentals');
    setTempSetting(37);
    setStage(0);
    setIsNourishing(false);
    setMeasurementLog([]);
  };

  const groupDetails = {
    monotremes: {
      name: "الثدييات الأولية (Monotremes ص ٧٩)",
      eggLay: "تضع البيض ذو القشور الصلبة كحاضنات خارجية، وتفتقر الغدد اللبنية للحلمات المرضعة بل يفرز الحليب على جلد الأم ص ٧٩.",
      ex: "أكل النمل الشوكي، خلد الماء (منقار البط ص ٧٩).",
      pouch: "بلا جراب بطني."
    },
    marsupials: {
      name: "الثدييات الكيسية (Marsupials ص ٧٩)",
      eggLay: "تلد صغاراً غير مكتملة النمو إطلاقاً، فتتسلق الصغار زحفاً نحو جراب (كيس) الأم بالبطن ص ٧٩ لتكمل نموها وهي متشبثة بالحلمة.",
      ex: "الكنغر الاسترالي ص ٧٩، الكوالا، الأبوسوم.",
      pouch: "تمتلك جراباً حاضناً بالبطن ص ٧٩."
    },
    placentals: {
      name: "الثدييات المشيمية (Placentals ص ٧٩)",
      eggLay: "تلد صغاراً مكتملة النمو تماماً بعد قضاء فترة الحمل داخل الرحم، وتتغذى عبر المشيمة المتصلة بدم الأم ص ٧٩.",
      ex: "الجمل السوداني ص ٧٩، الفيل، الحوت، الإنسان.",
      pouch: "بلا جراب (اكتمال رحمي بالمشيمة)."
    }
  };

  const activeGroupDetail = groupDetails[mammalGroup];

  return (
    <div className="space-y-4 w-full text-right bg-[#141813] p-5 rounded-2xl border border-[#4A6741]/30 shadow-2xl" id="lab-mammal-classification">
      
      {/* ترويسة التجربة ص ٧٩ */}
      <div className="flex items-center gap-3 border-b border-[#4A6741]/30 pb-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#4A6741]/40 to-emerald-900/20 flex items-center justify-center border border-[#4A6741]/40 shadow-inner">
          <span className="text-2xl text-emerald-400">🐫</span>
        </div>
        <div>
          <h4 className="text-sm font-black text-emerald-400 tracking-wide">تصنيف ودراسة فسيولوجيا الطوائف الثلاث للثدييات ص ٧٩</h4>
          <p className="text-[11px] text-slate-400">تحقق مخبرياً من تصنيف طائفة الثدييات (أولية تبيض ص٧٩، كيسية ص٧٩، مشيمية ص٧٩) وتتبع ميكانيكية التنفس المعززة بعضلة الحجاب الحاجز ص ٧٩.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        
        {/* اللوحة اليمنى */}
        <div className="lg:col-span-5 bg-[#1A2219] p-4 rounded-xl border border-[#4A6741]/20 flex flex-col justify-between gap-4 shadow-lg">
          <div className="space-y-4">
            
            <h5 className="text-xs font-bold text-slate-400 border-b border-[#4A6741]/10 pb-1.5 flex items-center gap-1 justify-end">
              ⚙️ لوحة فرز الطوائف ومعايرة الحرارة الحيوية
            </h5>

            {/* Mammal subclass selector */}
            <div>
              <span className="text-[11px] text-[#A3B899] font-bold block mb-1.5">🐫 طائفة الثدييات المستهدفة ص ٧٩:</span>
              <div className="grid grid-cols-3 gap-1.5">
                <button
                  type="button"
                  onClick={() => { setMammalGroup('monotremes'); setStage(0); setIsNourishing(false); }}
                  className={`py-2 px-1 rounded-lg text-[10px] font-black transition border text-center ${
                    mammalGroup === 'monotremes'
                      ? 'bg-gradient-to-r from-amber-700 to-amber-600 text-white border-amber-400 shadow-sm'
                      : 'bg-[#0F140E] text-slate-300 border-slate-900 hover:text-slate-100'
                  }`}
                >
                  أولية تبيض (خلد الماء)
                </button>

                <button
                  type="button"
                  onClick={() => { setMammalGroup('marsupials'); setStage(0); setIsNourishing(false); }}
                  className={`py-2 px-1 rounded-lg text-[10px] font-black transition border text-center ${
                    mammalGroup === 'marsupials'
                      ? 'bg-gradient-to-r from-amber-700 to-amber-600 text-white border-amber-400 shadow-sm'
                      : 'bg-[#0F140E] text-slate-300 border-slate-900 hover:text-slate-100'
                  }`}
                >
                  كيسية (الكنغر)
                </button>

                <button
                  type="button"
                  onClick={() => { setMammalGroup('placentals'); setStage(0); setIsNourishing(false); }}
                  className={`py-2 px-1 rounded-lg text-[10px] font-black transition border text-center ${
                    mammalGroup === 'placentals'
                      ? 'bg-gradient-to-r from-emerald-700 to-emerald-600 text-white border-emerald-400 shadow-md'
                      : 'bg-[#0F140E] text-slate-300 border-slate-900 hover:text-slate-100'
                  }`}
                >
                  مشيمية (الجمل ص٧٩)
                </button>
              </div>
            </div>

            {/* Temp Control */}
            <div>
              <div className="flex justify-between items-center text-xs mb-1">
                <span className="text-slate-300">🌡️ نظام التنظيم الحراري الذاتي ص ٧٩:</span>
                <span className="text-emerald-400 font-mono font-black">{tempSetting}°م</span>
              </div>
              <input
                type="range"
                min="34"
                max="40"
                step="1"
                value={tempSetting}
                onChange={(e) => setTempSetting(Number(e.target.value))}
                className="w-full accent-emerald-500 h-1.5 bg-slate-950 rounded cursor-pointer"
              />
              <span className="text-[9px] text-slate-500 block leading-normal">* الثدييات ثابتة الحرارة ولها آلية تنظيم فسيولوجي داخلي مثالي عند ٣٧°م ص٧٩.</span>
            </div>

            {/* Stage Controls */}
            <div className="space-y-2 border-t border-slate-900/60 pt-2.5">
              <span className="text-[11px] text-[#A3B899] font-bold block">🐣 تتبع أطوار رعاية صغار الثدييات ص ٧٩:</span>
              <div className="grid grid-cols-4 gap-1.5">
                {[
                  { val: 0, label: '١. بويضات/حمل' },
                  { val: 1, label: '٢. ولادة/فقس' },
                  { val: 2, label: '٣. مشيمة/جراب' },
                  { val: 3, label: '٤. صغير مكتمل' }
                ].map((s) => (
                  <button
                    key={s.val}
                    type="button"
                    onClick={() => { setStage(s.val); if (s.val < 2) setIsNourishing(false); }}
                    className={`py-1.5 rounded-lg text-[10px] font-black transition-all border text-center ${
                      stage === s.val
                        ? 'bg-gradient-to-r from-emerald-700 to-emerald-600 text-white border-emerald-400 shadow-md'
                        : 'bg-[#0F140E] text-slate-400 border-slate-900 hover:text-slate-200'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Nourish button */}
            {stage >= 2 && (
              <div className="pt-2 border-t border-slate-900/60 flex justify-between items-center gap-2">
                <div className="text-right">
                  <span className="text-[11px] font-bold text-amber-300 block">🥛 إفراز الحليب المغذي ص ٧٩:</span>
                  <p className="text-[9px] text-slate-400 leading-normal">فعل تغذية الصغار من الغدد اللبنية لتدوين الاستنتاج.</p>
                </div>
                <button
                  type="button"
                  onClick={handleNourish}
                  className={`px-3 py-2 text-xs font-black rounded-xl border transition ${
                    isNourishing ? 'bg-amber-600 text-slate-950 border-amber-400' : 'bg-slate-900 text-slate-300 border-slate-800 hover:text-slate-100'
                  }`}
                >
                  {isNourishing ? 'غذاء نشط... 🥛' : 'أرضع الصغار'}
                </button>
              </div>
            )}

            <div className="flex gap-2">
              <button
                type="button"
                onClick={handleResetLab}
                className="w-full py-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-xl text-slate-400 hover:text-slate-200 transition text-xs font-bold"
              >
                إعادة ضبط تصنيف الثدييات
              </button>
            </div>

          </div>

          {/* التقدم والتقييم */}
          <div className="bg-[#0F140E] p-3 rounded-xl border border-[#4A6741]/10 text-xs text-slate-300 space-y-2">
            <span className="text-[10px] text-slate-400 font-bold block mb-1 flex items-center gap-1 justify-end">
              <ClipboardCheck className="w-3.5 h-3.5 text-emerald-400" /> كراسة رصد رعاية الصغار ص ٧٩:
            </span>
            <div className="space-y-1 text-[10.5px]">
              <div className="flex justify-between">
                <span>الكائن والحرارة (٣٧م):</span>
                <span className={tempSetting === 37 ? 'text-emerald-400 font-bold' : 'text-amber-500'}>
                  {tempSetting === 37 ? '✔️ حرارة ثابتة ص٧٩' : 'معلقة (اضبط المنظم على ٣٧°م)'}
                </span>
              </div>
              <div className="flex justify-between">
                <span>اكتمال رعاية الصغير وإرضاعه:</span>
                <span className={(stage === 3 && isNourishing) ? 'text-emerald-400 font-bold' : 'text-amber-500'}>
                  {(stage === 3 && isNourishing) ? '✔️ رعاية ناجحة وإرضاع ص٧٩' : 'معلقة (انقل للمرحلة ٤ وأرضع)'}
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* مسرح المحاكاة بالـ SVG والتبويبات التفاعلية */}
        <div className="lg:col-span-7 bg-[#0D110C] p-4 rounded-xl border border-[#4A6741]/20 flex flex-col justify-between gap-4 shadow-inner relative overflow-hidden min-h-[410px]">
          
          {/* تبويبات المنظور التوضيحي للدرس ص ٧٩ */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#4A6741]/20 pb-2.5">
            <span className="text-[11px] text-amber-400 font-bold flex items-center gap-1">
              🔬 منظور الفحص ص ٧٩:
            </span>
            <div className="flex gap-1">
              <button
                type="button"
                onClick={() => setActiveViewTab('subclasses')}
                className={`px-3 py-1 rounded-lg text-[10px] font-black transition-all ${
                  activeViewTab === 'subclasses'
                    ? 'bg-emerald-500 text-slate-950 shadow-md font-bold'
                    : 'bg-[#141813] text-slate-400 hover:text-slate-200 border border-slate-800'
                }`}
              >
                🐫 حاضنات ومقارنة الطوائف الثلاث ص ٧٩
              </button>
              <button
                type="button"
                onClick={() => setActiveViewTab('diaphragm')}
                className={`px-3 py-1 rounded-lg text-[10px] font-black transition-all ${
                  activeViewTab === 'diaphragm'
                    ? 'bg-sky-500 text-slate-950 shadow-md font-bold'
                    : 'bg-[#141813] text-slate-400 hover:text-slate-200 border border-slate-800'
                }`}
              >
                🌬️ الحجاب الحاجز والآلية التنفسية ص ٧٩
              </button>
            </div>
          </div>

          <div className="relative w-full h-72 bg-gradient-to-b from-[#040604] via-[#091107] to-[#111610] rounded-xl border border-[#212B1E] overflow-hidden flex items-center justify-center shadow-2xl">
            
            {activeViewTab === 'subclasses' ? (
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 300 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* خلفية تقسيم الحوض والبيئة الدائرية */}
                <circle cx="150" cy="115" r="95" fill="none" stroke="#4A6741" strokeWidth="0.5" strokeDasharray="4,4" opacity="0.3" />

                {/* رسم كائن الطائفة ص ٧٩ */}
                <g transform="translate(150, 110)">
                  {mammalGroup === 'placentals' && (
                    <g className="animate-pulse">
                      {/* مشيمية: الجمل السوداني ص ٧٩ */}
                      <path d="M -45,15 C -25,-10 25,-10 45,15 C 25,35 -25,35 -45,15 Z" fill="url(#camelGrad)" stroke="#7c2d12" strokeWidth="1.5" />
                      {/* السنام المميز للجمل */}
                      <path d="M -10,-8 Q 0,-32 15,-10" fill="url(#camelGrad)" stroke="#7c2d12" strokeWidth="1.5" />
                      {/* عنق ورأس الجمل الصامد ص ٧٩ */}
                      <path d="M 38,12 Q 52,-18 58,-12 Q 62,-8 58,15" fill="url(#camelGrad)" stroke="#7c2d12" strokeWidth="1" />
                      <circle cx="53" cy="-10" r="1.5" fill="#000000" />
                      {/* المشيمة وتغشية الجنين داخل الرحم ص ٧٩ */}
                      {stage < 3 ? (
                        <g>
                          <circle cx="-15" cy="14" r="14" fill="#ef4444" opacity="0.2" />
                          <circle cx="-15" cy="14" r="8" fill="#fca5a5" stroke="#ef4444" strokeWidth="0.8" />
                          <text x="-15" y="27" fill="#fca5a5" fontSize="5" textAnchor="middle">المشيمة والرحم ص٧٩</text>
                        </g>
                      ) : (
                        // صغير الجمل المشيمي المكتمل يرضع الحليب ص ٧٩
                        <g>
                          <path d="M -35,28 Q -48,45 -30,45" stroke="#b45309" strokeWidth="3" fill="none" strokeLinecap="round" />
                          <text x="-35" y="42" fill="#fed7aa" fontSize="5.5" fontWeight="black">صغير الجمل يرضع حليباً</text>
                        </g>
                      )}
                      <text x="0" y="-36" fill="#fed7aa" fontSize="9" fontWeight="black" textAnchor="middle">ثدييات مشيمية (الجمل ص ٧٩)</text>
                    </g>
                  )}

                  {mammalGroup === 'marsupials' && (
                    <g className="animate-pulse">
                      {/* كيسية: الكنغر بجراب بطني حاضن ص ٧٩ */}
                      <path d="M -35,20 C -20,-5 20,-5 35,20 C 20,40 -20,40 -35,20 Z" fill="url(#kangarooGrad)" stroke="#b45309" strokeWidth="1.5" />
                      {/* ذيل داعم متين */}
                      <path d="M -32,22 Q -65,36 -72,42" stroke="#78350f" strokeWidth="5.5" fill="none" strokeLinecap="round" />
                      {/* رأس الكنغر وأذناه الطويلتان */}
                      <path d="M 28,15 Q 42,-18 46,-12 T 32,22" fill="url(#kangarooGrad)" stroke="#b45309" strokeWidth="1" />
                      <circle cx="36" cy="-8" r="1.5" fill="#000000" />

                      {/* جراب الأم بالبطن (الكيس ص ٧٩) */}
                      <path d="M -15,14 Q 5,14 10,25 Q -5,35 -20,25 Z" fill="#451a03" stroke="#f59e0b" strokeWidth="1.2" />
                      <text x="-5" y="32" fill="#fbbf24" fontSize="5.5" fontWeight="bold">الجراب (الكيس ص٧٩)</text>

                      {/* الجنين داخل الجراب يرضع من الحلمة ص ٧٩ */}
                      {stage >= 2 && (
                        <g>
                          <circle cx="-5" cy="20" r="4.2" fill="#fed7aa" />
                          <circle cx="-5" cy="20" r="1" fill="#ef4444" />
                          <text x="-5" y="16" fill="#ffffff" fontSize="4.5" textAnchor="middle">جنين ناقص</text>
                        </g>
                      )}
                      <text x="0" y="-36" fill="#fde047" fontSize="9" fontWeight="black" textAnchor="middle">ثدييات كيسية (الكنغر ص ٧٩)</text>
                    </g>
                  )}

                  {mammalGroup === 'monotremes' && (
                    <g className="animate-pulse">
                      {/* أولية تبيض: خلد الماء (منقار البط ص ٧٩) */}
                      <path d="M -50,15 C -30,-5 20,-5 45,15 C 20,32 -25,32 -50,15 Z" fill="url(#platypusGrad)" stroke="#065f46" strokeWidth="1.5" />
                      {/* منقار البطة العريض ص ٧٩ */}
                      <path d="M 40,10 L 62,5 L 42,18 Z" fill="#0f172a" stroke="#047857" strokeWidth="1" />
                      {/* ذيل السباحة المفلطح */}
                      <path d="M -48,15 Q -72,25 -76,12" fill="#045d44" stroke="#065f46" strokeWidth="1.5" />
                      <circle cx="34" cy="4" r="1.5" fill="#ffffff" />
                      <circle cx="34" cy="4" r="0.8" fill="#000000" />

                      {/* بيض قشري ص ٧٩ */}
                      {stage < 2 ? (
                        <g>
                          <ellipse cx="-15" cy="18" rx="6" ry="4.5" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="0.8" />
                          <ellipse cx="-4" cy="19" rx="5" ry="4" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="0.8" opacity="0.9" />
                          <text x="-10" y="29" fill="#e2e8f0" fontSize="5" textAnchor="middle">بويضات بقشرة ص٧٩</text>
                        </g>
                      ) : (
                        // صغار خلد الماء يمتصون الحليب المنساب على شعر بطن الأم ص ٧٩
                        <g>
                          <circle cx="-10" cy="22" r="5" fill="#fca5a5" />
                          <path d="M -10,14 Q -10,22 -10,25" stroke="#f43f5e" strokeWidth="1" strokeDasharray="2,2" />
                          <text x="-10" y="32" fill="#fecdd3" fontSize="4.5" textAnchor="middle">امتصاص الحليب من غدد الجلد</text>
                        </g>
                      )}
                      <text x="0" y="-36" fill="#6ee7b7" fontSize="9" fontWeight="black" textAnchor="middle">ثدييات أولية تبيض (خلد الماء ص ٧٩)</text>
                    </g>
                  )}
                </g>
              </svg>
            ) : (
              // عضلة الحجاب الحاجز والآلية التنفسية للثدييات ص ٧٩
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 300 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <style>{`
                  @keyframes diaphragmMove {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(12px); }
                  }
                  @keyframes lungExpand {
                    0%, 100% { transform: scale(1); }
                    50% { transform: scale(1.15); }
                  }
                  .diaphragm-anim { animation: diaphragmMove 5s infinite ease-in-out; }
                  .lung-anim { animation: lungExpand 5s infinite ease-in-out; transform-origin: center; }
                `}</style>

                {/* رسم القفص الصدري والممرات الهوائية للثدييات ص ٧٩ */}
                <g transform="translate(150, 110)">
                  
                  {/* الرغامي والممرات الشعبية */}
                  <line x1="0" y1="-80" x2="0" y2="-45" stroke="#94a3b8" strokeWidth="5.5" strokeLinecap="round" />
                  {/* حلقات غضروفية للرغامي */}
                  {[-75, -67, -59, -51].map((y, i) => (
                    <line key={i} x1="-3.5" y1={y} x2="3.5" y2={y} stroke="#334155" strokeWidth="1.2" />
                  ))}
                  <path d="M 0,-45 Q -15,-30 -28,-18" stroke="#94a3b8" strokeWidth="4.5" fill="none" strokeLinecap="round" />
                  <path d="M 0,-45 Q 15,-30 28,-18" stroke="#94a3b8" strokeWidth="4.5" fill="none" strokeLinecap="round" />

                  {/* الرئتان الورديتان التوسعتان للثدييات ص ٧٩ */}
                  <g className="lung-anim">
                    {/* رئة يسرى */}
                    <path d="M -5,-40 C -25,-40 -48,-15 -42,15 C -35,32 -10,28 -5,-10 Z" fill="#f87171" stroke="#dc2626" strokeWidth="1.5" />
                    {/* رئة يمنى */}
                    <path d="M 5,-40 C 25,-40 48,-15 42,15 C 35,32 10,28 5,-10 Z" fill="#f87171" stroke="#dc2626" strokeWidth="1.5" />
                    {/* الحويصلات والشجيرات التنفسية */}
                    <path d="M -15,-25 Q -28,-15 -34,-2" stroke="#b91c1c" strokeWidth="1" fill="none" />
                    <path d="M 15,-25 Q 28,-15 34,-2" stroke="#b91c1c" strokeWidth="1" fill="none" />
                  </g>

                  {/* عضلة الحجاب الحاجز المطاطية المتطورة ص ٧٩ */}
                  <g className="diaphragm-anim">
                    {/* عضلة عريضة مقوسة تفصل الصدر عن البطن */}
                    <path 
                      d="M -72,25 Q 0,10 72,25" 
                      stroke="#ef4444" 
                      strokeWidth="5" 
                      fill="none" 
                      strokeLinecap="round" 
                      className="transition-all duration-500"
                    />
                    {/* أسهم اتجاه حركة العضلة */}
                    {inhalationState === 'inhale' ? (
                      <g fill="#ef4444">
                        <polygon points="0,28 -4,34 4,34" />
                        <polygon points="-40,26 -44,32 -36,32" />
                        <polygon points="40,26 36,32 44,32" />
                        <text x="0" y="44" fill="#38bdf8" fontSize="7" fontWeight="black" textAnchor="middle">⬇️ الحجاب الحاجز ينقبض ويهبط (شهيق)</text>
                      </g>
                    ) : (
                      <g fill="#ef4444">
                        <polygon points="0,18 -4,12 4,12" />
                        <polygon points="-40,16 -44,10 -36,10" />
                        <polygon points="40,16 36,10 44,10" />
                        <text x="0" y="44" fill="#f43f5e" fontSize="7" fontWeight="black" textAnchor="middle">⬆️ الحجاب الحاجز ينبسط ويرتفع (زفير)</text>
                      </g>
                    )}
                  </g>

                  {/* حدود القفص الصدري المحيط */}
                  <path d="M -75,-48 C -85,-10 -80,28 -72,32" stroke="#475569" strokeWidth="1.5" fill="none" strokeDasharray="3,3" opacity="0.4" />
                  <path d="M 75,-48 C 85,-10 80,28 72,32" stroke="#475569" strokeWidth="1.5" fill="none" strokeDasharray="3,3" opacity="0.4" />

                  {/* دخول وخروج الهواء بالشهيق والزفير */}
                  {inhalationState === 'inhale' ? (
                    <g className="animate-pulse">
                      <path d="M 0,-100 L 0,-85" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" />
                      <polygon points="0,-82 -4,-88 4,-88" fill="#38bdf8" />
                      <text x="-25" y="-90" fill="#38bdf8" fontSize="6.5" fontWeight="bold">أكسجين O₂ ⬇️</text>
                    </g>
                  ) : (
                    <g className="animate-pulse">
                      <path d="M 0,-85 L 0,-100" stroke="#f43f5e" strokeWidth="3" strokeLinecap="round" />
                      <polygon points="0,-103 -4,-97 4,-97" fill="#f43f5e" />
                      <text x="25" y="-90" fill="#f43f5e" fontSize="6.5" fontWeight="bold">⬆️ زفير CO₂</text>
                    </g>
                  )}
                  <text x="0" y="-115" fill="#e2e8f0" fontSize="9.5" fontWeight="bold" textAnchor="middle">عضلة الحجاب الحاجز (Diaphragm) ص ٧٩</text>
                </g>
              </svg>
            )}

            {/* تفاصيل فسيولوجية */}
            <div className="absolute top-14 right-3 bg-slate-950/80 px-2 py-1 rounded-xl border border-slate-800 flex items-center gap-1">
              <span className="text-[9px] text-emerald-400 font-bold">ميزة الثدييات ص ٧٩: الحجاب الحاجز يفصل تماماً التجويف الصدري عن التجويف البطني</span>
            </div>

          </div>

          {/* التفسير العلمي الكلي ص ٧٩ */}
          <div className="w-full bg-[#111610] p-3 rounded-xl border border-[#4A6741]/10 text-center text-xs shadow-md font-semibold text-amber-300 leading-normal">
            {measurementLog.length === 0 ? (
              "💡 توجيه الملاحظة ص ٧٩: اختر صنف الثدييات، واضبط الحرارة عند ٣٧م، وتتبع أطوار نمو الصغار ورعايتها، ثم أرضع الصغير لتسجيل القراءات."
            ) : (
              <p className="text-[11px] leading-relaxed">
                📊 برهان التصنيف ص ٧٩: بتحليل رعاية طائفة 
                <span className="text-white font-mono font-bold mx-1">{activeGroupDetail.name.split(' (')[0]}</span>، 
                وجدنا أن ثبات الحرارة عند <span className="text-emerald-400 font-mono font-black mx-1">{tempSetting}°م</span> يوفر أقصى كفاءة للأجهزة الخلوية الداخلية. 
                {mammalGroup === 'placentals' && "ويؤكد الفحص التشريحي نمو الجنين كاملاً بالرحم مع التغذية بالمشيمة ص٧٩، وإفراز الحليب عالي الدسم عبر حلمات الغدد اللبنية البالغة."}
                {mammalGroup === 'marsupials' && "ويثبت الاستقصاء تشبث الصغير الناقص بجراب الأم البطني (الكيس ص٧٩) لامتصاص حليب النمو المستمر حتى البلوغ الحركي."}
                {mammalGroup === 'monotremes' && "وبرهن الرصد الخارجي وضع الكائن لبويضات قشرية صلبة ص٧٩، مع انسياب الحليب مباشرة من غدد جلد الأم لعدم وجود حلمات رضاعة."}
              </p>
            )}
          </div>

          {/* جدول كراسة رصد الأنشطة ص ٧٩ */}
          <div className="w-full pt-1 border-t border-slate-800/80">
            <span className="text-[10px] text-slate-400 font-bold block mb-1 flex items-center gap-1 justify-end">
              <Database className="w-3 h-3 text-emerald-400" /> جدول رصد كراسة تصنيف ورعاية وحجاب حاجز الثدييات ص ٧٩
            </span>
            <div className="max-h-24 overflow-y-auto text-[8px] font-mono border border-slate-900 rounded-lg bg-slate-950 p-1 shadow-inner">
              <div className="grid grid-cols-8 text-slate-500 pb-0.5 border-b border-slate-900 font-bold text-center">
                <span>اسم الطائفة الفرعية</span>
                <span>بنية ونوع الحاضنة ص٧٩</span>
                <span>ميزة التنفس ص٧٩</span>
                <span>وسيلة إرضاع الحليب</span>
                <span>تنظيم درجة الحرارة</span>
                <span>الحدث التشريحي المرصود</span>
                <span>حالة الرعاية</span>
                <span>الاستدلال المنهجي ص٧٩</span>
              </div>
              {measurementLog.length === 0 ? (
                <div className="text-center py-2 text-slate-600 font-sans font-medium text-[9px]">لم يتم تسجيل قياسات بعد. اضبط الطور على البالغ (٤) وأرضع الصغير لتوثيق الطائفة بكراسة النشاط ص ٧٩.</div>
              ) : (
                measurementLog.map((log) => (
                  <div key={log.id} className="grid grid-cols-8 text-center text-slate-300 py-1 border-b border-slate-900/30 items-center font-sans font-semibold">
                    <span className="text-amber-400 font-bold text-[8.5px]">{log.mammalGroup}</span>
                    <span className="text-cyan-400 text-[8px] text-right truncate px-0.5" title={log.incubationType}>{log.incubationType}</span>
                    <span className="text-slate-400 font-mono text-[8px]">{log.respiratoryFeature}</span>
                    <span className="text-slate-400 font-mono text-[8px]">{log.nourishmentMethod}</span>
                    <span className="text-emerald-400 font-mono text-[8px]">{log.tempRegulation}</span>
                    <span className="text-rose-400 font-black text-[8px]">{log.observedAction}</span>
                    <span className="text-emerald-400 font-black text-[8.5px]">رعاية مكتملة ص٧٩</span>
                    <span className="text-slate-400 text-[7px] text-right truncate px-0.5" title={log.inference}>{log.inference}</span>
                  </div>
                ))
              )}
            </div>
          </div>

        </div>
      </div>

      <svg className="absolute w-0 h-0" aria-hidden="true" style={{ pointerEvents: 'none' }}>
        <defs>
          <radialGradient id="camelGrad" cx="30%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#ea580c" />
            <stop offset="70%" stopColor="#b45309" />
            <stop offset="100%" stopColor="#7c2d12" />
          </radialGradient>
          <radialGradient id="kangarooGrad" cx="30%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#f59e0b" />
            <stop offset="70%" stopColor="#d97706" />
            <stop offset="100%" stopColor="#78350f" />
          </radialGradient>
          <radialGradient id="platypusGrad" cx="30%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#059669" />
            <stop offset="70%" stopColor="#047857" />
            <stop offset="100%" stopColor="#064e3b" />
          </radialGradient>
        </defs>
      </svg>
    </div>
  );
};
