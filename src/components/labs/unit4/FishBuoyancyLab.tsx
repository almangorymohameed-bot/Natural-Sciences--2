import React, { useState, useEffect } from 'react';
import { Database, Activity, ClipboardCheck, Layers, HelpCircle, RefreshCw, Wind } from 'lucide-react';

interface FishBuoyancyLabProps {
  onComplete: () => void;
}

interface FishLogEntry {
  id: string;
  fishClass: string;
  swimBladderState: string;
  swimmingActivity: string;
  buoyancyOutcome: string;
  energyExpenditure: string;
  inference: string;
}

export const FishBuoyancyLab: React.FC<FishBuoyancyLabProps> = ({ onComplete }) => {
  const [fishType, setFishType] = useState<'bony' | 'cartilaginous'>('bony');
  const [swimBladder, setSwimBladder] = useState<number>(10); // % inflation for bony fish
  const [isSwimming, setIsSwimming] = useState<boolean>(false);
  const [bonyComplete, setBonyComplete] = useState<boolean>(false);
  const [cartComplete, setCartComplete] = useState<boolean>(false);
  const [measurementLog, setMeasurementLog] = useState<Array<FishLogEntry>>([]);
  const [activeViewTab, setActiveViewTab] = useState<'swim_bladder' | 'shark_lift'>('swim_bladder');

  useEffect(() => {
    if (fishType === 'bony' && swimBladder >= 45 && swimBladder <= 55) {
      setBonyComplete(true);
    }
  }, [swimBladder, fishType]);

  useEffect(() => {
    if (fishType === 'cartilaginous' && isSwimming) {
      setCartComplete(true);
    }
  }, [isSwimming, fishType]);

  useEffect(() => {
    if (bonyComplete && cartComplete) {
      onComplete();
    }
  }, [bonyComplete, cartComplete]);

  // تسجيل القراءات في الكراسة
  const handleLogData = () => {
    let outcome = "توازن مائي مثالي";
    let energy = "منخفض جداً (كفاءة طاقة قصوى)";
    let inf = "تعديل الغاز يمنح السمكة استقراراً دون مجهود عضلي ص٦٨";

    if (fishType === 'bony') {
      if (swimBladder < 40) {
        outcome = "غرق مائل نحو القاع";
        energy = "مرتفع (تحتاج مجهود لتلافي الهبوط)";
        inf = "انكماش كيس العوم يزيد الكثافة النوعية فتغرق السمكة";
      } else if (swimBladder > 60) {
        outcome = "طفو جارف نحو السطح";
        energy = "متوسط (مقاومة الصعود)";
        inf = "امتلاء كيس العوم بالغاز يقلل الكثافة فتطفو السمكة قسرياً";
      }
    } else {
      if (isSwimming) {
        outcome = "حركة صعود ديناميكية متوازنة";
        energy = "مرتفع جداً (حركة ذيلية وزعانف صدرية مستمرة)";
        inf = "غياب كيس العوم يستلزم سباحة دائمة لتوليد دفع ديناميكي للأعلى ص٦٨";
      } else {
        outcome = "هبوط حتمي للقاع";
        energy = "صفر (خمول غارق)";
        inf = "بدون حركة وبلا كيس عوم، تهبط الكثافة العالية للغضروف بالقاع ص٦٨";
      }
    }

    const newEntry: FishLogEntry = {
      id: Math.random().toString(36).substr(2, 9),
      fishClass: fishType === 'bony' ? 'أسماك عظمية (البلطي ص٦٨)' : 'أسماك غضروفية (القرش ص٦٨)',
      swimBladderState: fishType === 'bony' ? `ممتلئ بنسبة ${swimBladder}٪` : 'معدوم (لا يوجد كيس عوم)',
      swimmingActivity: fishType === 'bony' ? 'طفو ساكن متزن' : isSwimming ? 'نشط متحرك' : 'ساكن خامل',
      buoyancyOutcome: outcome,
      energyExpenditure: energy,
      inference: inf
    };

    if (!measurementLog.some(item => item.fishClass === newEntry.fishClass && item.swimBladderState === newEntry.swimBladderState && item.swimmingActivity === newEntry.swimmingActivity)) {
      setMeasurementLog([...measurementLog, newEntry]);
    }
  };

  const handleResetLab = () => {
    setFishType('bony');
    setSwimBladder(10);
    setIsSwimming(false);
    setMeasurementLog([]);
  };

  // موازين العمق للسمكة بالـ SVG
  let fishY = 120; // Perfect balanced center
  if (fishType === 'bony') {
    if (swimBladder < 40) {
      fishY = 185;
    } else if (swimBladder > 60) {
      fishY = 55;
    } else {
      fishY = 120;
    }
  } else {
    fishY = isSwimming ? 110 : 190;
  }

  return (
    <div className="space-y-4 w-full text-right bg-[#141813] p-5 rounded-2xl border border-[#4A6741]/30 shadow-2xl" id="lab-fish-buoyancy">
      
      {/* ترويسة التجربة ص ٦٨ */}
      <div className="flex items-center gap-3 border-b border-[#4A6741]/30 pb-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#4A6741]/40 to-emerald-900/20 flex items-center justify-center border border-[#4A6741]/40 shadow-inner">
          <span className="text-2xl text-emerald-400">🐟</span>
        </div>
        <div>
          <h4 className="text-sm font-black text-emerald-400 tracking-wide">التحقيق الهيدروستاتيكي لآليات الطفو كيس العوم في الأسماك (ص ٦٨)</h4>
          <p className="text-[11px] text-slate-400">برهن مخبرياً الفوارق الفسيولوجية والميكانيكية بين الأسماك العظمية (تتحكم بالطفو بكيس عوم ممتلئ بغاز) والأسماك الغضروفية (تفتقر لكيس العوم وتعتمد على السباحة ص ٦٨).</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        
        {/* اللوحة اليمنى */}
        <div className="lg:col-span-5 bg-[#1A2219] p-4 rounded-xl border border-[#4A6741]/20 flex flex-col justify-between gap-4 shadow-lg">
          <div className="space-y-4">
            
            <h5 className="text-xs font-bold text-slate-400 border-b border-[#4A6741]/10 pb-1.5 flex items-center gap-1 justify-end">
              ⚙️ لوحة معايرة الصنف وضبط الغلاف الغازي
            </h5>

            {/* Fish Class Selector */}
            <div>
              <span className="text-[11px] text-[#A3B899] font-bold block mb-1.5">🐟 فئة الهيكل العظمي ص ٦٨:</span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => { setFishType('bony'); setActiveViewTab('swim_bladder'); }}
                  className={`py-2 rounded-xl text-xs font-black transition-all border text-center ${
                    fishType === 'bony'
                      ? 'bg-gradient-to-r from-emerald-700 to-emerald-600 text-white border-emerald-400 shadow-md'
                      : 'bg-[#0F140E] text-slate-300 border-slate-900 hover:text-slate-100'
                  }`}
                >
                  أسماك عظمية (بلطي ص٦٨)
                </button>

                <button
                  type="button"
                  onClick={() => { setFishType('cartilaginous'); setActiveViewTab('shark_lift'); }}
                  className={`py-2 rounded-xl text-xs font-black transition-all border text-center ${
                    fishType === 'cartilaginous'
                      ? 'bg-gradient-to-r from-amber-700 to-amber-600 text-white border-amber-400 shadow-md'
                      : 'bg-[#0F140E] text-slate-300 border-slate-900 hover:text-slate-100'
                  }`}
                >
                  أسماك غضروفية (قرش ص٦٨)
                </button>
              </div>
            </div>

            {/* Bony Controls */}
            {fishType === 'bony' ? (
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-300">🎈 غاز كيس العوم (المثانة الهوائية) ص٦٨:</span>
                  <span className="text-cyan-400 font-mono font-black">{swimBladder}٪</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  step="5"
                  value={swimBladder}
                  onChange={(e) => setSwimBladder(Number(e.target.value))}
                  className="w-full accent-sky-500 h-1.5 bg-slate-950 rounded cursor-pointer"
                />
                <span className="text-[9px] text-slate-500 block leading-normal">* الأسماك العظمية تفرز الغاز للطفو للأعلى، وتسحبه لتهبط بالقاع دون بذل طاقة ص٦٨.</span>
              </div>
            ) : (
              <div className="space-y-2">
                <span className="text-[11px] text-[#A3B899] font-bold block">🦈 نشاط السباحة الحركية للقرش ص ٦٨:</span>
                <div className="flex justify-between items-center bg-[#0F140E] p-2.5 rounded-lg border border-[#4A6741]/10">
                  <span className="text-[10px] text-slate-400">تعتمد على الزعانف الصدرية للرفع:</span>
                  <button
                    type="button"
                    onClick={() => setIsSwimming(!isSwimming)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-black transition ${
                      isSwimming ? 'bg-red-700 text-white border-red-500 animate-pulse' : 'bg-emerald-700 text-white border-emerald-500'
                    }`}
                  >
                    {isSwimming ? 'إيقاف السباحة' : 'سباحة مستمرة'}
                  </button>
                </div>
                <span className="text-[9px] text-slate-500 block leading-normal">* يفتقر القرش لكيس العوم، لذا فإن توقفه عن السباحة يؤدي لغرقه فوراً بالقاع ص٦٨.</span>
              </div>
            )}

            {/* تدوين ورصد البيانات */}
            <div className="pt-1 flex gap-2">
              <button
                type="button"
                onClick={handleLogData}
                className="flex-1 bg-gradient-to-b from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-slate-950 text-xs font-black py-3 rounded-xl transition-all shadow-md flex items-center justify-center gap-1"
              >
                رصد وتدوين قراءة الطفو بكراسة الأنشطة 📋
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
              <ClipboardCheck className="w-3.5 h-3.5 text-emerald-400" /> تقدم استقصاء الهيكل ص ٦٨:
            </span>
            <div className="space-y-1.5 text-[10px]">
              <div className="flex justify-between">
                <span>١. موازنة البلطي العظمي (٥٠٪):</span>
                <span className={bonyComplete ? 'text-emerald-400 font-bold' : 'text-amber-500'}>
                  {bonyComplete ? '✔️ مكتملة بنجاح ص٦٨' : 'معلقة (اضبط كيس العوم بين ٤٥-٥٥٪)'}
                </span>
              </div>
              <div className="flex justify-between">
                <span>٢. اختبار حركة القرش الغضروفي:</span>
                <span className={cartComplete ? 'text-emerald-400 font-bold' : 'text-amber-500'}>
                  {cartComplete ? '✔️ مكتملة بنجاح ص٦٨' : 'معلقة (فعل السباحة المستمرة)'}
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* مسرح الحوض المائي والتبويبات التفاعلية بالـ SVG */}
        <div className="lg:col-span-7 bg-[#0D110C] p-4 rounded-xl border border-[#4A6741]/20 flex flex-col justify-between gap-4 shadow-inner relative overflow-hidden min-h-[410px]">
          
          {/* تبويبات المنظور التوضيحي للدرس ص ٦٨ */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#4A6741]/20 pb-2.5">
            <span className="text-[11px] text-amber-400 font-bold flex items-center gap-1">
              🔬 منظور الفحص ص ٦٨:
            </span>
            <div className="flex gap-1">
              <button
                type="button"
                onClick={() => setActiveViewTab('swim_bladder')}
                className={`px-3 py-1 rounded-lg text-[10px] font-black transition-all ${
                  activeViewTab === 'swim_bladder'
                    ? 'bg-sky-500 text-slate-950 shadow-md font-bold'
                    : 'bg-[#141813] text-slate-400 hover:text-slate-200 border border-slate-800'
                }`}
              >
                🐟 كيس العوم وموازنة البلطي ص ٦٨
              </button>
              <button
                type="button"
                onClick={() => setActiveViewTab('shark_lift')}
                className={`px-3 py-1 rounded-lg text-[10px] font-black transition-all ${
                  activeViewTab === 'shark_lift'
                    ? 'bg-amber-600 text-white shadow-md font-bold'
                    : 'bg-[#141813] text-slate-400 hover:text-slate-200 border border-slate-800'
                }`}
              >
                🦈 كبد القرش والرفع الميكانيكي ص ٦٨
              </button>
            </div>
          </div>

          <div className="relative w-full h-72 bg-gradient-to-b from-[#021013] via-[#022329] to-[#01141a] rounded-xl border border-[#212B1E] overflow-hidden flex items-center justify-center shadow-2xl">
            
            {/* فقاعات الماء المتحركة بالأعماق */}
            <div className="absolute inset-x-0 bottom-0 h-full opacity-30 pointer-events-none flex justify-around items-end">
              <div className="w-1 h-1 bg-white rounded-full animate-ping" style={{ animationDelay: '0.1s' }} />
              <div className="w-1.5 h-1.5 bg-white rounded-full animate-ping" style={{ animationDelay: '0.4s' }} />
              <div className="w-1 h-1 bg-white rounded-full animate-ping" style={{ animationDelay: '0.8s' }} />
            </div>

            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 300 240" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* قاع الحوض الرملي ص ٦٨ */}
              <polygon points="10,210 290,210 270,238 30,238" fill="url(#sandGrad)" />
              <line x1="5" y1="210" x2="295" y2="210" stroke="#b45309" strokeWidth="1" opacity="0.4" />

              {/* خطوط تعادل واستقرار الطفو الإرشادي */}
              <line x1="15" y1="120" x2="285" y2="120" stroke="#22c55e" strokeWidth="1" strokeDasharray="5,5" opacity="0.3" />

              {/* عرض كيس العوم وموازنة البلطي ص ٦٨ */}
              {activeViewTab === 'swim_bladder' ? (
                <g transform={`translate(150, ${fishY})`} className="transition-all duration-500">
                  <g className="animate-pulse">
                    {/* جسم السمكة البلطي العظمية */}
                    <path d="M -45,0 C -25,24 25,24 45,0 C 25,-24 -25,-24 -45,0 Z" fill="url(#bonyFishGrad)" stroke="#1e293b" strokeWidth="1.5" />
                    {/* ذيل السمكة */}
                    <polygon points="-45,0 -65,-18 -58,0 -65,18" fill="#3b82f6" />
                    {/* زعانف علوية وسفلية */}
                    <path d="M -10,-20 Q 5,-30 20,-15" fill="#3b82f6" />
                    <path d="M -10,20 Q 5,30 20,15" fill="#3b82f6" opacity="0.8" />
                    {/* هيكل عظمي رمزي بداخل السمكة */}
                    <line x1="-35" y1="0" x2="30" y2="0" stroke="#cbd5e1" strokeWidth="1.5" opacity="0.4" />
                    {[-20, -10, 0, 10, 20].map((x, idx) => (
                      <line key={idx} x1={x} y1="-10" x2={x+2} y2="10" stroke="#cbd5e1" strokeWidth="0.8" opacity="0.3" />
                    ))}
                    {/* العين والغطاء الخيشومي */}
                    <circle cx="28" cy="-4" r="3" fill="#ffffff" />
                    <circle cx="28" cy="-4" r="1.5" fill="#000000" />
                    <path d="M 20,-10 Q 15,0 20,10" stroke="#1e3a8a" strokeWidth="1.5" />

                    {/* كيس العوم الشفاف ص ٦٨ يتمدد وينكمش تلقائياً */}
                    <ellipse 
                      cx="-4" 
                      cy="0" 
                      rx={10 + swimBladder * 0.22} 
                      ry={6 + swimBladder * 0.12} 
                      fill="url(#swimBladderGrad)" 
                      stroke="#38bdf8" 
                      strokeWidth="1.2" 
                      className="transition-all duration-300"
                    />
                    <text x="-4" y="2" fill="#ffffff" fontSize="5.5" fontWeight="bold" textAnchor="middle">كيس العوم ص٦٨</text>
                    <text x="-4" y="9" fill="#0284c7" fontSize="4.5" textAnchor="middle" fontWeight="bold">({swimBladder}%)</text>
                  </g>
                  {/* تلميح مائي لتوازن الطفو */}
                  <text x="0" y="34" fill="#a5f3fc" fontSize="7" fontWeight="bold" textAnchor="middle" className="bg-slate-950/80 px-1 py-0.5 rounded">
                    {swimBladder >= 45 && swimBladder <= 55 ? "✔️ توازن مائي هيدروستاتيكي تام" : swimBladder < 40 ? "⚠️ كثافة عالية ⬅️ هبوط للقاع" : "⚠️ كثافة منخفضة ⬅️ طفو قسري"}
                  </text>
                </g>
              ) : (
                // عرض كبد القرش وميكانيكا حركة زعانفه الصدرية
                <g transform={`translate(150, ${fishY})`} className="transition-all duration-500">
                  <g className={isSwimming ? 'animate-bounce' : ''}>
                    {/* جسم القرش الغضروفي المفترس ص ٦٨ */}
                    <path d="M -55,0 C -30,28 30,28 55,0 C 30,-28 -30,-28 -55,0 Z" fill="url(#sharkGrad)" stroke="#0f172a" strokeWidth="1.8" />
                    {/* الذيل القوي غير المتناظر (هتيرورسيركال ص ٦٨) */}
                    <polygon points="-55,0 -78,-24 -68,0 -78,24" fill="#475569" />
                    {/* زعنفة ظهرية حادة بارزة للأعلى */}
                    <path d="M -12,-20 Q -5,-40 20,-18" fill="#475569" />
                    {/* زعانف صدرية ديناميكية مائلة للأسفل للرفع ص ٦٨ */}
                    <path 
                      d={isSwimming ? "M 0,16 Q 18,36 32,24" : "M 0,16 Q 10,26 22,22"} 
                      fill="#334155" 
                      stroke="#475569" 
                      strokeWidth="1" 
                    />
                    
                    {/* الكبد الدهني الضخم ص ٦٨ بداخل تجويف القرش لتخفيف الكثافة */}
                    <path d="M -25,-6 Q -5,-14 15,-6 Q 5,10 -15,10 Z" fill="#b45309" stroke="#ea580c" strokeWidth="1" opacity="0.85" />
                    <text x="-5" y="-1" fill="#ffffff" fontSize="5.5" fontWeight="black" textAnchor="middle">الكبد الدهني ص٦٨</text>
                    <text x="-5" y="6" fill="#fef08a" fontSize="4.5" textAnchor="middle">(ممتلئ بالزيت لتقليل الكثافة)</text>

                    {/* العين والفتحات الخيشومية ٥-٧ */}
                    <circle cx="34" cy="-4" r="2.2" fill="#ef4444" />
                    <circle cx="34" cy="-4" r="1" fill="#000000" />
                    {[18, 21, 24, 27, 30].map((x, i) => (
                      <line key={i} x1={x} y1="0" x2={x} y2="6" stroke="#0f172a" strokeWidth="1" />
                    ))}
                    <text x="0" y="-30" fill="#cbd5e1" fontSize="7" fontWeight="bold" textAnchor="middle">الأسماك الغضروفية تفتقر لكيس العوم</text>
                  </g>
                  {/* تيارات الدفع الميكانيكي في حال السباحة */}
                  {isSwimming && (
                    <g opacity="0.6" className="animate-pulse">
                      <path d="M 50,20 Q 80,25 110,20" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="3,3" fill="none" />
                      <path d="M 50,10 Q 75,12 100,5" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="3,3" fill="none" />
                      <text x="80" y="32" fill="#38bdf8" fontSize="6" fontWeight="bold" textAnchor="middle">قوى رفع هيدروديناميكية ⬆️</text>
                    </g>
                  )}
                </g>
              )}

              <defs>
                <linearGradient id="sandGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#d97706" />
                  <stop offset="100%" stopColor="#451a03" />
                </linearGradient>
                <linearGradient id="bonyFishGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#3b82f6" />
                  <stop offset="100%" stopColor="#1e3a8a" />
                </linearGradient>
                <radialGradient id="swimBladderGrad" cx="35%" cy="35%" r="65%">
                  <stop offset="0%" stopColor="#e0f2fe" />
                  <stop offset="40%" stopColor="#38bdf8" />
                  <stop offset="100%" stopColor="#0284c7" stopOpacity="0.4" />
                </radialGradient>
                <linearGradient id="sharkGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#64748b" />
                  <stop offset="100%" stopColor="#1e293b" />
                </linearGradient>
              </defs>
            </svg>

            {/* تفاصيل كشفتها الهيدروستاتيكا */}
            <div className="absolute top-14 right-3 bg-slate-950/80 px-2 py-1 rounded-xl border border-slate-800 flex items-center gap-1">
              <span className="text-[9px] text-emerald-400 font-bold">قانون الكثافة ص ٦٨: تزيد السمكة العظمية كمية الغاز بكيس العوم لتقليل كثافتها الكلية فتطفو</span>
            </div>

          </div>

          {/* التفسير العلمي والبرهان ص ٦٨ */}
          <div className="w-full bg-[#111610] p-3 rounded-xl border border-[#4A6741]/10 text-center text-xs shadow-md font-semibold text-amber-300 leading-normal">
            {measurementLog.length === 0 ? (
              "💡 توجيه الملاحظة ص ٦٨: تحكم بحجم غاز كيس العوم للبلطي، أو فعل وضع السباحة للقرش، ثم اضغط تدوين القراءات بكراسة الأنشطة."
            ) : (
              <p className="text-[11px] leading-relaxed">
                📊 برهان الطفو ص ٦٨: بتتبع عينة 
                <span className="text-white font-mono font-bold mx-1">{fishType === 'bony' ? 'بلطي نيلي عظمي' : 'قرش بحري غضروفي'}</span>، 
                وجدنا أن {fishType === 'bony' 
                  ? `تعديل ملء غاز كيس العوم بنسبة ${swimBladder}٪ يُغير من الكثافة النوعية للسمكة مما يمنحها استقراراً تاماً عند العمق المستهدف دون إهدار طاقة الخلايا.` 
                  : `افتقار القرش لكيس عوم يفرض عليه السباحة بشكل دائب؛ إذ إن السكون المطلق يعيق قوى الرفع الهيدروديناميكية للزعانف الصدرية فيقودها للهبوط بالقاع فوراً ص٦٨.`}
              </p>
            )}
          </div>

          {/* جدول كراسة رصد الأنشطة ص ٦٨ */}
          <div className="w-full pt-1 border-t border-slate-800/80">
            <span className="text-[10px] text-slate-400 font-bold block mb-1 flex items-center gap-1 justify-end">
              <Database className="w-3 h-3 text-emerald-400" /> جدول رصد كراسة هيدروستاتيكا طفو وصعود الأسماك ص ٦٨
            </span>
            <div className="max-h-24 overflow-y-auto text-[8px] font-mono border border-slate-900 rounded-lg bg-slate-950 p-1 shadow-inner">
              <div className="grid grid-cols-7 text-slate-500 pb-0.5 border-b border-slate-900 font-bold text-center">
                <span>الصنف المدروس</span>
                <span>حالة كيس العوم ص٦٨</span>
                <span>النشاط الحركي</span>
                <span>الحالة الهيدروستاتيكية</span>
                <span>معدل بذل الطاقة</span>
                <span>التفسير الفيزيائي ص٦٨</span>
                <span>الاستدلال التشريحي الكلي</span>
              </div>
              {measurementLog.length === 0 ? (
                <div className="text-center py-2 text-slate-600 font-sans font-medium text-[9px]">لم يتم تسجيل قياسات بعد. وازن البلطي وفعل سباحة القرش لتوثيق الفارق بكراسة الأنشطة الكلية.</div>
              ) : (
                measurementLog.map((log) => (
                  <div key={log.id} className="grid grid-cols-7 text-center text-slate-300 py-1 border-b border-slate-900/30 items-center font-sans font-semibold">
                    <span className="text-amber-400 font-bold text-[8.5px]">{log.fishClass}</span>
                    <span className="text-cyan-400 text-[8px]">{log.swimBladderState}</span>
                    <span className="text-slate-400 font-mono text-[8px]">{log.swimmingActivity}</span>
                    <span className="text-emerald-400 font-mono text-[8px] font-bold">{log.buoyancyOutcome}</span>
                    <span className="text-rose-400 font-mono text-[8.5px] font-black">{log.energyExpenditure}</span>
                    <span className="text-slate-400 text-[7px] text-right truncate px-0.5" title={log.inference}>{log.inference}</span>
                    <span className="text-slate-500 text-[7px] truncate px-0.5">تلاؤم بيئي هيدروستاتيكي</span>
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
