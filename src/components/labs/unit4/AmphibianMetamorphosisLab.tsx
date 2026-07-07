import React, { useState, useEffect } from 'react';
import { Database, Activity, ClipboardCheck, Layers, HelpCircle, RefreshCw } from 'lucide-react';

interface AmphibianMetamorphosisLabProps {
  onComplete: () => void;
}

interface MetamorphosisLogEntry {
  id: string;
  stageName: string;
  habitatType: string;
  respirationMode: string;
  locomotionType: string;
  dietSystem: string;
  insectsEaten: string;
  inference: string;
}

export const AmphibianMetamorphosisLab: React.FC<AmphibianMetamorphosisLabProps> = ({ onComplete }) => {
  const [stage, setStage] = useState<number>(1); // 1: Tadpole, 2: Froglet, 3: Adult
  const [insectsCaught, setInsectsCaught] = useState<number>(0);
  const [strikeActive, setStrikeActive] = useState<boolean>(false);
  const [strikeSuccess, setStrikeSuccess] = useState<boolean>(false);
  const [measurementLog, setMeasurementLog] = useState<Array<MetamorphosisLogEntry>>([]);
  const [activeViewTab, setActiveViewTab] = useState<'stages' | 'anatomy'>('stages');

  useEffect(() => {
    if (insectsCaught >= 2 && stage === 3) {
      onComplete();
    }
  }, [insectsCaught, stage]);

  const handleStrike = () => {
    if (stage !== 3) return;
    setStrikeActive(true);
    
    // احتمال اصطياد الذباب باللسان المخاطي اللزج يعادل ٨٥٪
    const success = Math.random() > 0.15;
    setStrikeSuccess(success);

    setTimeout(() => {
      setStrikeActive(false);
      if (success) {
        const newCount = insectsCaught + 1;
        setInsectsCaught(newCount);

        // تدوين فوري لبيانات التغذية في كراسة العلوم ص ٧١
        const newEntry: MetamorphosisLogEntry = {
          id: Math.random().toString(36).substr(2, 9),
          stageName: stage === 1 ? 'أبو ذنيبة اليرقي' : stage === 2 ? 'أبو ذنيبة المتحول' : 'ضفدع بالغ كامل ص٧١',
          habitatType: stage === 1 ? 'مائي كامل' : stage === 2 ? 'برمائي انتقالي' : 'برّي صخري رطب',
          respirationMode: stage === 1 ? 'خياشيم وجلد مائي' : stage === 2 ? 'رئات ضامرة وخياشيم' : 'رئات وجلد رطب لزج',
          locomotionType: stage === 1 ? 'ذيل مائي مرن' : stage === 2 ? 'أرجل خلفية ذيلية' : 'قفز وسحب بالأطراف',
          dietSystem: stage === 1 ? 'طحالب مجهرية كاشطة' : stage === 2 ? 'يرقات مائية صغيرة' : 'حشرات طائرة لاصقة',
          insectsEaten: `${newCount} بعوضات`,
          inference: 'تكيّف هيكلي فسيولوجي تام للتحول من المعيشة المائية إلى البرية ص ٧١'
        };

        if (!measurementLog.some(item => item.stageName === newEntry.stageName && item.insectsEaten === newEntry.insectsEaten)) {
          setMeasurementLog([...measurementLog, newEntry]);
        }
      }
    }, 600);
  };

  const handleResetLab = () => {
    setStage(1);
    setInsectsCaught(0);
    setMeasurementLog([]);
    setStrikeActive(false);
  };

  const stagesDetails = [
    {
      num: 1,
      name: "يرقة أبو ذنيبة المائية (ص ٧١)",
      respiration: "خياشيم مائية وجلد رقيق ينفذ منه الأكسجين المذاب بالماء.",
      locomotion: "ذيل طويل مرن مجهز بزعانف سباحة دائرية وبلا أطراف.",
      diet: "تغذية طحالب عشبي كاشط ملائم للنباتات المائية.",
      visualDesc: "يرقة كاملة العيش المائي تسبح بانسيابية."
    },
    {
      num: 2,
      name: "أبو ذنيبة المتحول بر-مائياً",
      respiration: "ضمور خياشيم مائي، مع نشوء رئات أولية داخلية للاستنشاق.",
      locomotion: "ظهور أرجل خلفية للقفز مع قصر طول الذيل بشكل تدريجي.",
      diet: "تحول ميكانيكي تدريجي نحو التغذية اللحومية بضمور الفم الكاشط.",
      visualDesc: "ظهور بوادر الأطراف وتراجع زعنفة الذيل."
    },
    {
      num: 3,
      name: "الضفدع البالغ اللاحم (ص ٧١)",
      respiration: "رئتان كاملتان وجلد رطب لزج مفرز للمخاط لتبادل الغازات برياً.",
      locomotion: "قفز بالأرجل الطويلة وسحب الأطراف وسريعة بالسباحة.",
      diet: "حيوان لاحم مفترس؛ يقتات على الحشرات بلسانه اللزج الطويل.",
      visualDesc: "ضفدع بالغ يتأهب لقنص الآفات باللسان."
    }
  ];

  const activeDetail = stagesDetails[stage - 1];

  return (
    <div className="space-y-4 w-full text-right bg-[#141813] p-5 rounded-2xl border border-[#4A6741]/30 shadow-2xl" id="lab-amphibian">
      
      {/* ترويسة التجربة */}
      <div className="flex items-center gap-3 border-b border-[#4A6741]/30 pb-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#4A6741]/40 to-emerald-900/20 flex items-center justify-center border border-[#4A6741]/40 shadow-inner">
          <span className="text-2xl text-emerald-400">🐸</span>
        </div>
        <div>
          <h4 className="text-sm font-black text-emerald-400 tracking-wide">التحول المورفولوجي والفسيولوجي وأطوار تغذية البرمائيات (ص ٧١)</h4>
          <p className="text-[11px] text-slate-400">تتبع مخبرياً التحول الشكلي المذهل في البرمائيات من يرقات أبو ذنيبة (التنفس بالخياشيم) إلى الأفراد البالغة برياً (التنفس بالجلد والرئة)، وافحص آلية التغذية الكاشفة.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        
        {/* اللوحة اليمنى */}
        <div className="lg:col-span-5 bg-[#1A2219] p-4 rounded-xl border border-[#4A6741]/20 flex flex-col justify-between gap-4 shadow-lg">
          <div className="space-y-4">
            
            <h5 className="text-xs font-bold text-slate-400 border-b border-[#4A6741]/10 pb-1.5 flex items-center gap-1 justify-end">
              ⚙️ لوحة محاكاة أطوار التحول وعمر الحاضنة
            </h5>

            {/* Stage Selector */}
            <div>
              <div className="flex justify-between items-center text-xs mb-1.5">
                <span className="text-slate-300 font-bold">🦎 حدد الطور والنمو الفسيولوجي ص ٧١:</span>
                <span className="text-cyan-400 font-mono font-black bg-slate-950 px-2 py-0.5 rounded border border-cyan-950/40">المرحلة {stage} من ٣</span>
              </div>
              <input
                type="range"
                min="1"
                max="3"
                step="1"
                value={stage}
                disabled={strikeActive}
                onChange={(e) => { setStage(Number(e.target.value)); setStrikeSuccess(false); }}
                className="w-full accent-emerald-500 h-1.5 bg-slate-950 rounded cursor-pointer"
              />
            </div>

            {/* تفاصيل الطور */}
            <div className="space-y-2 text-xs text-slate-300">
              <div className="bg-[#0F140E] p-2.5 rounded-lg border border-[#4A6741]/10">
                <span className="text-[9px] text-slate-500 block">جهاز التنفس المقارن:</span>
                <span className="font-bold text-slate-200 block mt-0.5">{activeDetail.respiration}</span>
              </div>
              <div className="bg-[#0F140E] p-2.5 rounded-lg border border-[#4A6741]/10">
                <span className="text-[9px] text-slate-500 block">طريقة التنقل والحركة:</span>
                <span className="font-bold text-slate-200 block mt-0.5">{activeDetail.locomotion}</span>
              </div>
              <div className="bg-[#0F140E] p-2.5 rounded-lg border border-[#4A6741]/10">
                <span className="text-[9px] text-slate-500 block">نمط الغذاء المستهدف:</span>
                <span className="font-bold text-slate-200 block mt-0.5">{activeDetail.diet}</span>
              </div>
            </div>

            {/* اصطياد الحشرات فقط في الطور البالغ */}
            {stage === 3 && (
              <div className="pt-2 border-t border-slate-900 flex justify-between items-center gap-3">
                <div className="text-right">
                  <span className="text-[11px] font-bold text-amber-300 block">قنص الحشرات باللسان ص ٧١:</span>
                  <p className="text-[9px] text-slate-400 leading-normal">اصطد بعوضتين لإنقاذ النبات وإتمام كراسة التجارب بنجاح.</p>
                </div>
                <button
                  type="button"
                  onClick={handleStrike}
                  disabled={strikeActive}
                  className="px-3.5 py-2.5 bg-rose-900 hover:bg-rose-800 text-rose-100 border border-rose-600 rounded-xl text-xs font-black transition-all shadow-md"
                >
                  {strikeActive ? 'إطلاق لزج... 👅' : 'أطلق اللسان 🦟'}
                </button>
              </div>
            )}

            <div className="flex gap-2">
              <button
                type="button"
                onClick={handleResetLab}
                className="w-full py-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-xl text-slate-400 hover:text-slate-200 transition text-xs font-bold"
              >
                إعادة ضبط المعمل بالكامل
              </button>
            </div>

          </div>

          {/* لوحة التقدم */}
          <div className="bg-[#0F140E] p-3 rounded-xl border border-[#4A6741]/10 text-xs text-slate-300 space-y-1.5">
            <span className="text-[10px] text-slate-400 font-bold block mb-1 flex items-center gap-1 justify-end">
              <ClipboardCheck className="w-3.5 h-3.5 text-emerald-400" /> كراسة الرصد والإنجاز ص ٧١:
            </span>
            <div className="flex justify-between items-center bg-slate-950 p-2 rounded border border-slate-900 font-sans">
              <span className="text-xs text-white">{insectsCaught} حشرات مصطادة</span>
              {insectsCaught >= 2 ? (
                <span className="text-emerald-400 text-[10px] font-bold">✔️ مخرجات ص ٧١ مكتملة</span>
              ) : (
                <span className="text-amber-400 text-[9px]">اصطد بعوضتين على الأقل</span>
              )}
            </div>
          </div>

        </div>

        {/* مسرح المحاكاة والتبويبات التفاعلية بالـ SVG */}
        <div className="lg:col-span-7 bg-[#0D110C] p-4 rounded-xl border border-[#4A6741]/20 flex flex-col justify-between gap-4 shadow-inner relative overflow-hidden min-h-[410px]">
          
          {/* تبويبات المنظور التوضيحي للدرس ص ٧١ */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#4A6741]/20 pb-2.5">
            <span className="text-[11px] text-amber-400 font-bold flex items-center gap-1">
              🔬 منظور الفحص ص ٧١:
            </span>
            <div className="flex gap-1">
              <button
                type="button"
                onClick={() => setActiveViewTab('stages')}
                className={`px-3 py-1 rounded-lg text-[10px] font-black transition-all ${
                  activeViewTab === 'stages'
                    ? 'bg-emerald-500 text-slate-950 shadow-md font-bold'
                    : 'bg-[#141813] text-slate-400 hover:text-slate-200 border border-slate-800'
                }`}
              >
                🦎 أطوار التحول الشكلي ص ٧١
              </button>
              <button
                type="button"
                onClick={() => setActiveViewTab('anatomy')}
                className={`px-3 py-1 rounded-lg text-[10px] font-black transition-all ${
                  activeViewTab === 'anatomy'
                    ? 'bg-amber-600 text-white shadow-md font-bold'
                    : 'bg-[#141813] text-slate-400 hover:text-slate-200 border border-slate-800'
                }`}
              >
                🫁 التحول التنفسي والتشريحي ص ٧١
              </button>
            </div>
          </div>

          <div className="relative w-full h-72 bg-gradient-to-b from-[#040604] via-[#091107] to-[#111610] rounded-xl border border-[#212B1E] overflow-hidden shadow-2xl">
            
            {activeViewTab === 'stages' ? (
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 450 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <style>{`
                  @keyframes svgTadpoleBounce {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(-8px); }
                  }
                  @keyframes svgHybridBounce {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(-6px); }
                  }
                  @keyframes svgFrogBounce {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(-4px); }
                  }
                  @keyframes svgInsectBounce {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(-10px); }
                  }
                  .tadpole-bounce-g { animation: svgTadpoleBounce 2s infinite ease-in-out; }
                  .hybrid-bounce-g { animation: svgHybridBounce 2.2s infinite ease-in-out; }
                  .frog-bounce-g { animation: svgFrogBounce 2.5s infinite ease-in-out; }
                  .insect-bounce-g { animation: svgInsectBounce 1.6s infinite ease-in-out; }
                `}</style>

                {/* البركة المائية */}
                <polygon points="15,90 220,90 190,230 15,230" fill="url(#waterBodyGrad)" opacity="0.8" />
                <line x1="15" y1="90" x2="220" y2="90" stroke="#38bdf8" strokeWidth="2.5" opacity="0.7" />

                {/* الشاطئ البري ص ٧١ */}
                <polygon points="220,90 435,90 435,230 190,230" fill="url(#sandBodyGrad)" />
                {/* صخور جلوس الضفدع */}
                <circle cx="320" cy="150" r="24" fill="#475569" stroke="#334155" strokeWidth="2" />
                <circle cx="360" cy="170" r="16" fill="#334155" stroke="#1e293b" strokeWidth="1.5" />

                {/* الطور ١: أبو ذنيبة اليرقي */}
                {stage === 1 && (
                  <g transform="translate(110, 150)">
                    <g className="tadpole-bounce-g">
                      <ellipse cx="0" cy="0" rx="14" ry="10" fill="url(#tadpoleHeadGrad)" stroke="#0ea5e9" strokeWidth="1.5" />
                      <path d="M -12,0 Q -32,-12 -45,4" stroke="#38bdf8" strokeWidth="3.5" fill="none" strokeLinecap="round" />
                      <circle cx="8" cy="-3" r="2.2" fill="#ffffff" />
                      <circle cx="8" cy="-3" r="1" fill="#000000" />
                      <text x="0" y="22" fill="#38bdf8" fontSize="9" fontWeight="bold" textAnchor="middle">يرقة مائية (أبو ذنيبة) ص ٧١</text>
                    </g>
                  </g>
                )}

                {/* الطور ٢: أبو ذنيبة المتحول */}
                {stage === 2 && (
                  <g transform="translate(210, 130)">
                    <g className="hybrid-bounce-g">
                      <ellipse cx="0" cy="0" rx="18" ry="13" fill="url(#tadpoleHybridGrad)" stroke="#34d399" strokeWidth="2" />
                      <path d="M -7,10 Q -15,22 -8,27" stroke="#047857" strokeWidth="3" fill="none" strokeLinecap="round" />
                      <path d="M 10,8 Q 16,16 20,20" stroke="#047857" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                      <path d="M -16,0 L -32,-3" stroke="#64748b" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                      <circle cx="10" cy="-4" r="2.5" fill="#ffffff" />
                      <circle cx="10" cy="-4" r="1.2" fill="#000000" />
                      <text x="0" y="28" fill="#a7f3d0" fontSize="9" fontWeight="bold" textAnchor="middle">طور متحول (تراجع الذيل)</text>
                    </g>
                  </g>
                )}

                {/* الطور ٣: ضفدع بالغ */}
                {stage === 3 && (
                  <g transform="translate(320, 115)">
                    <g className="frog-bounce-g">
                      <ellipse cx="0" cy="0" rx="24" ry="18" fill="url(#frogBodyGrad)" stroke="#15803d" strokeWidth="2.5" />
                      <ellipse cx="11" cy="-11" rx="11" ry="11" fill="url(#frogBodyGrad)" stroke="#15803d" strokeWidth="1.5" />
                      <path d="M -16,10 Q -32,26 -20,34" stroke="#14532d" strokeWidth="5.5" fill="none" strokeLinecap="round" />
                      <path d="M 16,14 L 16,30" stroke="#14532d" strokeWidth="3.5" fill="none" strokeLinecap="round" />
                      <circle cx="14" cy="-18" r="4.5" fill="#fbbf24" stroke="#14532d" strokeWidth="1.5" />
                      <circle cx="14" cy="-18" r="2" fill="#000000" />

                      {/* اللسان اللزج لقنص الحشرات */}
                      {strikeActive && (
                        <g>
                          <line x1="-12" y1="-8" x2="-190" y2="-35" stroke="#f43f5e" strokeWidth="3.5" strokeLinecap="round" />
                          <circle cx="-190" cy="-35" r="5" fill="#f43f5e" />
                          {strikeSuccess && (
                            <circle cx="-190" cy="-35" r="8" fill="#fbbf24" opacity="0.6" className="animate-ping" />
                          )}
                        </g>
                      )}
                      <text x="0" y="36" fill="#4ade80" fontSize="9.5" fontWeight="bold" textAnchor="middle">ضفدع بالغ (رئتان بريتان) ص ٧١</text>
                    </g>
                  </g>
                )}

                {/* بعوضة طائرة */}
                {stage === 3 && (
                  <g transform="translate(130, 80)">
                    <g className="insect-bounce-g">
                      <circle cx="0" cy="0" r="4.5" fill="#f59e0b" stroke="#d97706" strokeWidth="1" />
                      <ellipse cx="-3" cy="-6" rx="3" ry="7" fill="#38bdf8" opacity="0.7" />
                      <ellipse cx="3" cy="-6" rx="3" ry="7" fill="#38bdf8" opacity="0.7" />
                      <text x="0" y="12" fill="#cbd5e1" fontSize="8" fontWeight="bold">بعوضة 🦟</text>
                    </g>
                  </g>
                )}
              </svg>
            ) : (
              // فحص تشريحي مقارن للتنفس والقلب ص ٧١
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 450 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* خط فاصل */}
                <line x1="225" y1="10" x2="225" y2="230" stroke="#4A6741" strokeWidth="1" strokeDasharray="4,4" opacity="0.4" />

                {/* الجانب الأيمن: تنفس يرقات أبو ذنيبة ص ٧١ */}
                <g transform="translate(10, 10)">
                  <text x="100" y="18" fill="#38bdf8" fontSize="10" fontWeight="black" textAnchor="middle">١. تنفس يرقات البرمائيات (ص ٧١)</text>
                  <text x="100" y="30" fill="#cbd5e1" fontSize="7" textAnchor="middle">معيشة مائية كاملة - خياشيم خارجية</text>

                  {/* رسم الخياشيم والتدفق المائي */}
                  <g transform="translate(50, 70)">
                    {/* رأس اليرقة وجسمها */}
                    <path d="M 10,-20 C 50,-20 80,-5 100,20 C 80,45 50,40 10,20 Z" fill="#1e293b" stroke="#0ea5e9" strokeWidth="1.5" />
                    {/* ريش الخياشيم الحمراء ص ٧١ */}
                    {[5, 12, 19].map((y, i) => (
                      <g key={i} transform={`translate(25, ${y})`}>
                        <path d="M 0,0 Q -15,-10 -25,0" stroke="#f43f5e" strokeWidth="2" strokeLinecap="round" />
                        <path d="M 0,0 Q -12,10 -20,5" stroke="#f43f5e" strokeWidth="1.5" strokeLinecap="round" opacity="0.8" />
                      </g>
                    ))}
                    {/* أسهم سريان الأكسجين عبر الخياشيم */}
                    <path d="M -10,12 Q 10,12 20,12" stroke="#38bdf8" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="3,3" />
                    <text x="-12" y="8" fill="#38bdf8" fontSize="6.5">دخول ماء مفرز</text>
                    <text x="50" y="-2" fill="#fca5a5" fontSize="7.5" fontWeight="bold">الخياشيم ص ٧١</text>
                  </g>
                  {/* الدوران الدموي اليرقي: قلب ذو حجرتين */}
                  <g transform="translate(130, 160)">
                    <rect x="-30" y="-12" width="60" height="24" rx="4" fill="#0f172a" stroke="#0ea5e9" strokeWidth="1" />
                    <text x="0" y="-2" fill="#cbd5e1" fontSize="6" textAnchor="middle">قلب ذو حجرتين (سمكي)</text>
                    <text x="0" y="6" fill="#f43f5e" fontSize="6" fontWeight="bold" textAnchor="middle">أذين واحد + بطين واحد</text>
                  </g>
                </g>

                {/* الجانب الأيسر: تنفس الضفدع البالغ برياً ص ٧١ */}
                <g transform="translate(235, 10)">
                  <text x="100" y="18" fill="#22c55e" fontSize="10" fontWeight="black" textAnchor="middle">٢. تنفس الضفدع البالغ (ص ٧١)</text>
                  <text x="100" y="30" fill="#a7f3d0" fontSize="7" textAnchor="middle">جلد رطب لزج + رئتان صغيرتان</text>

                  {/* رسم مقطع تشريحي للرئتين والجلد المفرز للمخاط */}
                  <g transform="translate(50, 75)">
                    {/* الرئتان الزهريتان الصغيرتان */}
                    <ellipse cx="40" cy="15" rx="16" ry="12" fill="#fda4af" stroke="#f43f5e" strokeWidth="1.5" />
                    <ellipse cx="75" cy="15" rx="16" ry="12" fill="#fda4af" stroke="#f43f5e" strokeWidth="1.5" opacity="0.9" />
                    {/* الحويصلات الرئوية */}
                    <line x1="40" y1="15" x2="57" y2="25" stroke="#be123c" strokeWidth="1" />
                    <line x1="75" y1="15" x2="57" y2="25" stroke="#be123c" strokeWidth="1" />
                    <text x="57" y="34" fill="#f43f5e" fontSize="7" fontWeight="bold" textAnchor="middle">رئتان بريتان ص ٧١</text>

                    {/* غشاء الجلد اللزج الرطب (التنفس الجلدي ص ٧١) */}
                    <rect x="-10" y="-15" width="12" height="50" rx="2" fill="#064e3b" stroke="#34d399" strokeWidth="1.5" />
                    <text x="-25" y="15" fill="#34d399" fontSize="6.5" writingMode="tb" glyphRef="90">الجلد اللزج ص٧١</text>
                    {/* الأكسجين ينتشر عبر المخاط */}
                    <path d="M -22,12 C -18,12 -12,12 -8,12" stroke="#22c55e" strokeWidth="1.5" strokeLinecap="round" />
                    <text x="-25" y="-2" fill="#22c55e" fontSize="6" fontWeight="bold">نفاذ الغاز O₂</text>
                  </g>
                  {/* الدوران الدموي للبالغ: قلب ذو ٣ حجرات */}
                  <g transform="translate(100, 160)">
                    <rect x="-35" y="-12" width="70" height="24" rx="4" fill="#0f172a" stroke="#22c55e" strokeWidth="1" />
                    <text x="0" y="-2" fill="#cbd5e1" fontSize="6" textAnchor="middle">قلب ذو ٣ حجرات (برمائي)</text>
                    <text x="0" y="6" fill="#fbbf24" fontSize="5.5" fontWeight="black" textAnchor="middle">أذينان اثنان + بطين واحد</text>
                  </g>
                </g>
              </svg>
            )}

            {/* تفاصيل كشفتها البيولوجيا */}
            <div className="absolute bottom-4 right-4 bg-slate-950/80 px-2 py-1 rounded-xl border border-slate-800 flex items-center gap-1">
              <span className="text-[9px] text-emerald-400 font-bold">التنفس الجلدي ص ٧١: ينتشر الأكسجين عبر الغشاء المخاطي اللزج مباشرة للدم</span>
            </div>

          </div>

          {/* التفسير العلمي الكلي ص ٧١ */}
          <div className="w-full bg-[#111610] p-3 rounded-xl border border-[#4A6741]/10 text-center text-xs shadow-md font-semibold text-amber-300 leading-normal">
            {insectsCaught === 0 ? (
              "💡 توجيه الملاحظة ص ٧١: انقل المؤشر لدراسة تغير نظام التنفس والانتقال عبر مراحل البرمائيات، وعند البلوغ قنص البعوض باللسان اللاصق."
            ) : (
              <p className="text-[11px] leading-relaxed">
                📊 برهان التحول ص ٧١: تم رصد طور 
                <span className="text-white font-mono font-bold mx-1">{activeDetail.name}</span>. 
                أبدي الضفدع البالغ قدرة قنص ميكانيكية استثنائية باصطياد <span className="text-rose-400 font-mono font-black mx-1">{insectsCaught} بعوضات</span>. 
                ويوضح التحول من الخياشيم المائية إلى الرئتين الصغيرتين والجلد الرطب المفرز للمخاط التكيف المعيشي البيئي الكامل لضمان البقاء برياً وبحرياً ص ٧١.
              </p>
            )}
          </div>

          {/* جدول كراسة رصد الأنشطة ص ٧١ */}
          <div className="w-full pt-1 border-t border-slate-800/80">
            <span className="text-[10px] text-slate-400 font-bold block mb-1 flex items-center gap-1 justify-end">
              <Database className="w-3 h-3 text-emerald-400" /> جدول رصد كراسة تحول البرمائيات ومقاييس التغذية ص ٧١
            </span>
            <div className="max-h-24 overflow-y-auto text-[8px] font-mono border border-slate-900 rounded-lg bg-slate-950 p-1 shadow-inner">
              <div className="grid grid-cols-8 text-slate-500 pb-0.5 border-b border-slate-900 font-bold text-center">
                <span>اسم الطور</span>
                <span>نوع الموطن</span>
                <span>طريقة التنفس</span>
                <span>وسيلة الحركة</span>
                <span>النظام الغذائي</span>
                <span>الحشرات المصطادة</span>
                <span>حالة التحول ص٧١</span>
                <span>الاستدلال الميكانيكي ص٧١</span>
              </div>
              {measurementLog.length === 0 ? (
                <div className="text-center py-2 text-slate-600 font-sans font-medium text-[9px]">لم يتم تسجيل قياسات بعد. اضبط الطور على البالغ (3) واصطد الحشرات لتوثيق التحول بكراسة النشاط.</div>
              ) : (
                measurementLog.map((log) => (
                  <div key={log.id} className="grid grid-cols-8 text-center text-slate-300 py-1 border-b border-slate-900/30 items-center font-sans font-semibold">
                    <span className="text-amber-400 font-bold text-[8.5px]">{log.stageName}</span>
                    <span className="text-cyan-400 text-[8px]">{log.habitatType}</span>
                    <span className="text-slate-400 font-mono text-[8px]">{log.respirationMode}</span>
                    <span className="text-slate-400 font-mono text-[8px]">{log.locomotionType}</span>
                    <span className="text-slate-400 text-[8px]">{log.dietSystem}</span>
                    <span className="text-rose-400 font-mono text-[8.5px] font-black">{log.insectsEaten}</span>
                    <span className="text-emerald-400 font-black text-[8px]">طور بري ناجح</span>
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
