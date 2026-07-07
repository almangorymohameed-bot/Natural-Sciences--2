import React, { useState, useEffect } from 'react';
import { Database, Activity, ClipboardCheck, Layers, HelpCircle, RefreshCw, Wind } from 'lucide-react';

interface BirdAviationLabProps {
  onComplete: () => void;
}

interface AviationLogEntry {
  id: string;
  boneStructure: string;
  airSacsStatus: string;
  keelBoneStatus: string;
  liftOffCapability: string;
  oxygenationLevel: string;
  flightEfficiency: string;
  inference: string;
}

export const BirdAviationLab: React.FC<BirdAviationLabProps> = ({ onComplete }) => {
  const [boneType, setBoneType] = useState<'solid' | 'hollow'>('solid');
  const [airSacs, setAirSacs] = useState<boolean>(false);
  const [keelMuscle, setKeelMuscle] = useState<boolean>(false);
  const [isFlying, setIsFlying] = useState<boolean>(false);
  const [flightStatus, setFlightStatus] = useState<'idle' | 'success' | 'heavy' | 'fatigued' | 'weak'>('idle');
  const [measurementLog, setMeasurementLog] = useState<Array<AviationLogEntry>>([]);
  const [pulseSpeed, setPulseSpeed] = useState<number>(0);
  const [activeViewTab, setActiveViewTab] = useState<'flight' | 'skeleton' | 'respiratory'>('flight');

  const handleTestFlight = () => {
    setIsFlying(true);
    setFlightStatus('idle');
    setPulseSpeed(2.5);
    setActiveViewTab('flight'); // auto-switch to flight tab to view the simulation

    setTimeout(() => {
      setIsFlying(false);
      setPulseSpeed(0);
      let status: 'success' | 'heavy' | 'fatigued' | 'weak' = 'success';

      if (boneType === 'hollow' && airSacs && keelMuscle) {
        status = 'success';
        onComplete();
      } else if (boneType === 'solid') {
        status = 'heavy';
      } else if (!airSacs) {
        status = 'fatigued';
      } else {
        status = 'weak';
      }
      setFlightStatus(status);

      // تدوين فوري لنتائج الفحص التشريحي الطيراني ص ٧٧
      const newEntry: AviationLogEntry = {
        id: Math.random().toString(36).substr(2, 9),
        boneStructure: boneType === 'hollow' ? 'عظام تجويفية هوائية' : 'عظام صلدة ثقيلة',
        airSacsStatus: airSacs ? '٩ أكياس مفعّلة متصلة ص٧٧' : 'غياب الأكياس (رئة تقليدية)',
        keelBoneStatus: keelMuscle ? 'جؤجؤ عريض عريض ص٧٧' : 'عظمة جؤجؤ ضامرة',
        liftOffCapability: status === 'heavy' ? 'ممتنع (وزن زائد)' : 'ممكن ومستقر',
        oxygenationLevel: airSacs ? '١٠٠٪ (تدفق مستمر بالشهيق والزفير)' : '٤٠٪ (تعب عضلي مبكر)',
        flightEfficiency: status === 'success' ? 'طيران كوانتي متميز' : 'طيران فاشل مجهد',
        inference: status === 'success' 
          ? 'تكامل تام بين خفة الكتلة العظمية وضخ الأكسجين ومحركات عضلات الصدر' 
          : 'الإخلال بأحد التكيفات يعطل الطيران الطبيعي ص٧٧'
      };

      if (!measurementLog.some(item => item.boneStructure === newEntry.boneStructure && item.airSacsStatus === newEntry.airSacsStatus && item.keelBoneStatus === newEntry.keelBoneStatus)) {
        setMeasurementLog([...measurementLog, newEntry]);
      }
    }, 1800);
  };

  const handleResetLab = () => {
    setBoneType('solid');
    setAirSacs(false);
    setKeelMuscle(false);
    setFlightStatus('idle');
    setMeasurementLog([]);
  };

  return (
    <div className="space-y-4 w-full text-right bg-[#141813] p-5 rounded-2xl border border-[#4A6741]/30 shadow-2xl" id="lab-bird-aviation">
      
      {/* ترويسة التجربة */}
      <div className="flex items-center gap-3 border-b border-[#4A6741]/30 pb-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#4A6741]/40 to-emerald-900/20 flex items-center justify-center border border-[#4A6741]/40 shadow-inner">
          <span className="text-2xl text-emerald-400">🦅</span>
        </div>
        <div>
          <h4 className="text-sm font-black text-emerald-400 tracking-wide">الاستكشاف الميكانيكي والتشريحي لتكيفات الطيران لدى الطيور (ص ٧٧)</h4>
          <p className="text-[11px] text-slate-400">افحص مخبرياً كيف تآزرت عظام الطيور المجوفة لتقليل كتلة وزنها، مع كفاءة جهازها التنفسي (٩ أكياس هوائية لضمان تدفق مستمر للأكسجين ص ٧٧) وقوة محركاتها العضلية الصدرية (الجؤجؤ).</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        
        {/* اللوحة اليمنى */}
        <div className="lg:col-span-5 bg-[#1A2219] p-4 rounded-xl border border-[#4A6741]/20 flex flex-col justify-between gap-4 shadow-lg">
          <div className="space-y-4">
            
            <h5 className="text-xs font-bold text-slate-400 border-b border-[#4A6741]/10 pb-1.5 flex items-center gap-1 justify-end">
              ⚙️ لوحة المعايرة التشريحية والتكيفية للطائر
            </h5>

            {/* Bone Type Selection */}
            <div>
              <span className="text-[11px] text-[#A3B899] font-bold block mb-1.5">🦴 بنية وهيكل تجويف العظام:</span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setBoneType('solid')}
                  disabled={isFlying}
                  className={`py-2 rounded-xl text-xs font-black transition-all border text-center ${
                    boneType === 'solid'
                      ? 'bg-gradient-to-r from-red-800 to-red-700 text-white border-red-500 shadow-md'
                      : 'bg-[#0F140E] text-slate-300 border-slate-900 hover:text-slate-100'
                  }`}
                >
                  عظام صلدة (ثقيلة الوزن)
                </button>

                <button
                  type="button"
                  onClick={() => setBoneType('hollow')}
                  disabled={isFlying}
                  className={`py-2 rounded-xl text-xs font-black transition-all border text-center ${
                    boneType === 'hollow'
                      ? 'bg-gradient-to-r from-emerald-700 to-emerald-600 text-white border-emerald-400 shadow-md'
                      : 'bg-[#0F140E] text-slate-300 border-slate-900 hover:text-slate-100'
                  }`}
                >
                  مجوفة هوائية ص ٧٧
                </button>
              </div>
            </div>

            {/* Air Sacs Switch */}
            <div>
              <button
                type="button"
                onClick={() => setAirSacs(!airSacs)}
                disabled={isFlying}
                className={`w-full py-2.5 rounded-xl text-xs font-black border transition-all flex items-center justify-between px-3 ${
                  airSacs
                    ? 'bg-gradient-to-r from-emerald-700 to-emerald-600 text-white border-emerald-400 shadow-md'
                    : 'bg-[#0F140E] text-slate-400 border-slate-900 hover:text-slate-200'
                }`}
              >
                <span>🫁 ٩ أكياس هوائية تنفسية ص ٧٧</span>
                <span>{airSacs ? 'مفعّلة ومتصلة' : 'معطلة'}</span>
              </button>
            </div>

            {/* Keel Breast Muscle Switch */}
            <div>
              <button
                type="button"
                onClick={() => setKeelMuscle(!keelMuscle)}
                disabled={isFlying}
                className={`w-full py-2.5 rounded-xl text-xs font-black border transition-all flex items-center justify-between px-3 ${
                  keelMuscle
                    ? 'bg-gradient-to-r from-emerald-700 to-emerald-600 text-white border-emerald-400 shadow-md'
                    : 'bg-[#0F140E] text-slate-400 border-slate-900 hover:text-slate-200'
                }`}
              >
                <span>🦅 عظمة جؤجؤ القص العريضة ص ٧٧</span>
                <span>{keelMuscle ? 'مثبتة لعضلات الصدر' : 'ضامرة'}</span>
              </button>
            </div>

            {/* اختبار الطيران بالنفق الهوائي */}
            <div className="pt-1 flex gap-2">
              <button
                type="button"
                onClick={handleTestFlight}
                disabled={isFlying}
                className="flex-1 bg-gradient-to-b from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-slate-950 text-xs font-black py-3 rounded-xl transition-all shadow-md flex items-center justify-center gap-1"
              >
                <Wind className="w-3.5 h-3.5" />
                <span>{isFlying ? 'محاكاة الطيران بنفق الرياح... 🌪️' : 'اختبر كفاءة الطيران الهوائي 🚀'}</span>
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

          {/* لوحة ميزان الديناميكا الهوائية */}
          <div className="bg-[#0F140E] p-3 rounded-xl border border-[#4A6741]/10 text-xs text-slate-300 space-y-1.5">
            <span className="text-[10px] text-slate-400 font-bold block mb-1 flex items-center gap-1 justify-end">
              <Layers className="w-3.5 h-3.5 text-[#fbbf24]" /> موازين الديناميكا الحيوية ص ٧٧:
            </span>
            <div className="grid grid-cols-2 gap-y-1.5 text-left font-mono text-[11px] border-t border-slate-900/50 pt-1.5">
              <span className="text-slate-500 text-right font-sans">هيكل عظام الطائر:</span>
              <span className={boneType === 'hollow' ? 'text-emerald-400 font-bold' : 'text-rose-400 font-bold'}>
                {boneType === 'hollow' ? 'تجويفي هوائي (خفيف)' : 'ممتلئ صلد (ثقيل)'}
              </span>
              
              <span className="text-slate-500 text-right font-sans">مخازن الأكسجين (🫁):</span>
              <span className="text-cyan-400 font-bold">{airSacs ? '٩ أكياس تنفسية مفعّلة' : 'رئات عادية ضيقة'}</span>
              
              <span className="text-slate-500 text-right font-sans">عضلة جؤجؤ الصدر:</span>
              <span className="text-emerald-400 font-black">{keelMuscle ? 'عريضة جداً قوية' : 'ضامرة مرتخية'}</span>

              <span className="text-slate-500 text-right font-sans">كفاءة الأكسدة العضلية:</span>
              <span className="text-amber-400 font-black text-xs">{airSacs ? '١٠٠٪ تدفق مستمر' : '٤٠٪ تعب عضلي مبكر'}</span>
            </div>
          </div>

        </div>

        {/* مسرح نفق الرياح ثلاثي الأبعاد والتشريح التفاعلي بالـ SVG */}
        <div className="lg:col-span-7 bg-[#0D110C] p-4 rounded-xl border border-[#4A6741]/20 flex flex-col justify-between gap-4 shadow-inner relative overflow-hidden min-h-[440px]" id="simulation-stage">
          
          {/* تبويبات المنظور التشريحي ص ٧٧ */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#4A6741]/20 pb-2.5">
            <span className="text-[11px] text-amber-400 font-bold flex items-center gap-1">
              🔬 منظور الفحص ص ٧٧:
            </span>
            <div className="flex gap-1">
              <button
                type="button"
                onClick={() => setActiveViewTab('flight')}
                className={`px-2.5 py-1 rounded-lg text-[10px] font-black transition-all ${
                  activeViewTab === 'flight'
                    ? 'bg-amber-400 text-slate-950 shadow-md font-bold'
                    : 'bg-[#141813] text-slate-400 hover:text-slate-200 border border-slate-800'
                }`}
              >
                🦅 محاكاة الطيران والديناميكا
              </button>
              <button
                type="button"
                onClick={() => setActiveViewTab('skeleton')}
                className={`px-2.5 py-1 rounded-lg text-[10px] font-black transition-all ${
                  activeViewTab === 'skeleton'
                    ? 'bg-emerald-600 text-white shadow-md font-bold'
                    : 'bg-[#141813] text-slate-400 hover:text-slate-200 border border-slate-800'
                }`}
              >
                🦴 الهيكل العظمي والجؤجؤ
              </button>
              <button
                type="button"
                onClick={() => setActiveViewTab('respiratory')}
                className={`px-2.5 py-1 rounded-lg text-[10px] font-black transition-all ${
                  activeViewTab === 'respiratory'
                    ? 'bg-cyan-600 text-white shadow-md font-bold'
                    : 'bg-[#141813] text-slate-400 hover:text-slate-200 border border-slate-800'
                }`}
              >
                🫁 الأكياس التنفسية الـ ٩
              </button>
            </div>
          </div>

          <div className="relative w-full h-76 bg-gradient-to-b from-[#040604] via-[#091107] to-[#111610] rounded-xl border border-[#212B1E] overflow-hidden flex items-center justify-center shadow-2xl">
            
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 450 240" fill="none" xmlns="http://www.w3.org/2000/svg">
              <style>{`
                @keyframes svgWindFlow {
                  0% { stroke-dashoffset: 40; }
                  100% { stroke-dashoffset: 0; }
                }
                @keyframes wingFlapLeft {
                  0%, 100% { transform: rotate(0deg); }
                  50% { transform: rotate(35deg); }
                }
                @keyframes wingFlapRight {
                  0%, 100% { transform: rotate(0deg); }
                  50% { transform: rotate(-35deg); }
                }
                @keyframes sacBreathe {
                  0%, 100% { transform: scale(1); opacity: 0.8; }
                  50% { transform: scale(1.12); opacity: 1; }
                }
                .wind-stream {
                  animation: svgWindFlow 1s infinite linear;
                }
                .wing-left-g {
                  transform-origin: 215px 120px;
                  animation: wingFlapLeft 0.25s infinite ease-in-out;
                }
                .wing-right-g {
                  transform-origin: 235px 120px;
                  animation: wingFlapRight 0.25s infinite ease-in-out;
                }
                .sac-pulse {
                  animation: sacBreathe 1.5s infinite ease-in-out;
                }
              `}</style>

              {/* منظور محاكاة الطيران الهوائي والديناميكا */}
              {activeViewTab === 'flight' && (
                <g>
                  {/* خطوط حركة وتدفق الهواء الدوامية */}
                  {isFlying ? (
                    <g opacity="0.6">
                      <path d="M 10,40 L 440,40" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="15,10" className="wind-stream" />
                      <path d="M 10,120 L 440,120" stroke="#38bdf8" strokeWidth="2.5" strokeDasharray="30,15" className="wind-stream" />
                      <path d="M 10,200 L 440,200" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="10,12" className="wind-stream" />
                      
                      <path d="M 10,80 L 440,80" stroke="#38bdf8" strokeWidth="1" strokeDasharray="20,10" className="wind-stream" />
                      <path d="M 10,160 L 440,160" stroke="#38bdf8" strokeWidth="1" strokeDasharray="15,15" className="wind-stream" />
                    </g>
                  ) : (
                    <g opacity="0.15">
                      <line x1="10" y1="60" x2="440" y2="60" stroke="#475569" strokeWidth="1" />
                      <line x1="10" y1="120" x2="440" y2="120" stroke="#475569" strokeWidth="1" />
                      <line x1="10" y1="180" x2="440" y2="180" stroke="#475569" strokeWidth="1" />
                    </g>
                  )}

                  {/* قوى الرفع والمقاومة كمتجهات تفاعلية مرسومة على الشاشة */}
                  <g transform="translate(0, 0)">
                    {/* الجاذبية والوزن */}
                    {boneType === 'solid' ? (
                      <g>
                        <line x1="225" y1="120" x2="225" y2="190" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" />
                        <polygon points="220,185 225,195 230,185" fill="#ef4444" />
                        <text x="232" y="175" fill="#fca5a5" fontSize="8" fontWeight="bold">عظام صلبة ثقيلة (جاذبية زائدة ⚖️)</text>
                      </g>
                    ) : (
                      <g>
                        <line x1="225" y1="120" x2="225" y2="155" stroke="#10b981" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="2,2" />
                        <polygon points="222,152 225,157 228,152" fill="#10b981" />
                        <text x="232" y="145" fill="#a7f3d0" fontSize="8">هيكل تجويفي خفيف ص٧٧ 🍃</text>
                      </g>
                    )}

                    {/* قوة الرفع العضلية (الصدر الكبرى والجؤجؤ) */}
                    {keelMuscle ? (
                      <g>
                        <line x1="225" y1="120" x2="225" y2="50" stroke="#10b981" strokeWidth="3.5" strokeLinecap="round" />
                        <polygon points="220,55 225,45 230,55" fill="#10b981" />
                        <text x="232" y="60" fill="#a7f3d0" fontSize="9" fontWeight="bold">رفع عضلات الجؤجؤ القوية 💪</text>
                      </g>
                    ) : (
                      <g>
                        <line x1="225" y1="120" x2="225" y2="90" stroke="#64748b" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="3,3" />
                        <polygon points="222,94 225,89 228,94" fill="#64748b" />
                        <text x="232" y="85" fill="#cbd5e1" fontSize="8">عضلات ضعيفة لضمور القص ⚠️</text>
                      </g>
                    )}

                    {/* مدد الأكسجين المستمر */}
                    {airSacs && (
                      <g>
                        <circle cx="210" cy="95" r="4" fill="#0ea5e9" opacity="0.3" className="animate-ping" />
                        <text x="140" y="80" fill="#38bdf8" fontSize="8" fontWeight="bold">تدفق أكسجين مستمر ١٠٠٪ 🫧</text>
                      </g>
                    )}
                  </g>

                  {/* الطائر الأساسي */}
                  <g transform={boneType === 'solid' ? "translate(225, 135)" : "translate(225, 115)"}>
                    {/* ظل الطائر السفلي */}
                    <ellipse cx="0" cy="65" rx="35" ry="5" fill="#000000" opacity="0.4" />

                    <g className={isFlying ? 'animate-bounce' : ''}>
                      {/* الذيل */}
                      <polygon points="-30,0 -55,-12 -50,15 -35,5" fill="#451a03" stroke="#1c1917" strokeWidth="1" />
                      
                      {/* هيكل وعظام الطائر المجسمة */}
                      <ellipse cx="0" cy="0" rx="30" ry="16" fill="url(#birdBodyGrad)" stroke="#b45309" strokeWidth="2" />
                      
                      {/* الرأس والمنقار الفولاذي المتقوس */}
                      <circle cx="25" cy="-12" r="11" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
                      <polygon points="31,-15 45,-12 34,-5" fill="#eab308" stroke="#cbd5e1" strokeWidth="0.5" />
                      <circle cx="21" cy="-14" r="1.8" fill="#000000" />

                      {/* جناح الطائر الأيسر */}
                      <g className={isFlying && keelMuscle ? "wing-left-g" : ""}>
                        <path d="M -10,-8 C -35,-48 -80,-45 -90,-15 C -60,-10 -25,5 -10,-8 Z" fill="url(#wingGrad)" stroke="#451a03" strokeWidth="1.5" />
                        <path d="M -90,-15 Q -55,-5 -20,-4" stroke="#78350f" strokeWidth="1" opacity="0.5" />
                      </g>

                      {/* جناح الطائر الأيمن */}
                      <g className={isFlying && keelMuscle ? "wing-right-g" : ""}>
                        <path d="M 10,-8 C 35,-48 80,-45 90,-15 C 60,-10 25,5 10,-8 Z" fill="url(#wingGrad)" stroke="#451a03" strokeWidth="1.5" />
                        <path d="M 90,-15 Q 55,-5 20,-4" stroke="#78350f" strokeWidth="1" opacity="0.5" />
                      </g>
                    </g>
                  </g>
                </g>
              )}

              {/* منظور الهيكل العظمي وعظمة جؤجؤ القص ص ٧٧ */}
              {activeViewTab === 'skeleton' && (
                <g>
                  {/* مخطط شفاف للطائر للتشريح الخارجي */}
                  <g transform="translate(260, 115)" opacity="0.3">
                    <ellipse cx="0" cy="0" rx="30" ry="16" fill="none" stroke="#475569" strokeWidth="1.5" strokeDasharray="3,3" />
                    <circle cx="25" cy="-12" r="11" fill="none" stroke="#475569" strokeWidth="1.5" strokeDasharray="2,2" />
                    <path d="M -10,-8 C -35,-48 -80,-45 -90,-15" fill="none" stroke="#475569" strokeWidth="1" strokeDasharray="2,2" />
                    <path d="M 10,-8 C 35,-48 80,-45 90,-15" fill="none" stroke="#475569" strokeWidth="1" strokeDasharray="2,2" />
                  </g>

                  {/* إطار مكبّر للتكبير المجهري للعظام ص ٧٧ */}
                  <g transform="translate(15, 30)">
                    <rect x="0" y="0" width="185" height="180" rx="12" fill="#060905" stroke="#4A6741" strokeWidth="1.5" />
                    <text x="92" y="24" fill="#4ade80" fontSize="10.5" fontWeight="black" textAnchor="middle">🔬 مقطع عظم الطائر ص ٧٧</text>
                    
                    {boneType === 'hollow' ? (
                      <g>
                        {/* عظم مجوف */}
                        <rect x="25" y="45" width="135" height="50" rx="25" fill="#1c1917" stroke="#fbbf24" strokeWidth="3" />
                        {/* دعامات داخلية متقاطعة (trabeculae) رقيقة وقوية جداً */}
                        <line x1="45" y1="45" x2="65" y2="95" stroke="#fbbf24" strokeWidth="2.5" strokeLinecap="round" opacity="0.85" />
                        <line x1="75" y1="45" x2="55" y2="95" stroke="#fbbf24" strokeWidth="2.5" strokeLinecap="round" opacity="0.85" />
                        
                        <line x1="85" y1="45" x2="105" y2="95" stroke="#fbbf24" strokeWidth="2.5" strokeLinecap="round" opacity="0.85" />
                        <line x1="115" y1="45" x2="95" y2="95" stroke="#fbbf24" strokeWidth="2.5" strokeLinecap="round" opacity="0.85" />
                        
                        <line x1="125" y1="45" x2="140" y2="95" stroke="#fbbf24" strokeWidth="2.5" strokeLinecap="round" opacity="0.85" />
                        <line x1="145" y1="45" x2="130" y2="95" stroke="#fbbf24" strokeWidth="2.5" strokeLinecap="round" opacity="0.85" />

                        {/* مؤشرات الهواء */}
                        <circle cx="72" cy="70" r="5" fill="#0ea5e9" opacity="0.4" />
                        <text x="72" y="72" fill="#38bdf8" fontSize="6.5" fontWeight="bold" textAnchor="middle">هواء</text>

                        <circle cx="115" cy="70" r="5" fill="#0ea5e9" opacity="0.4" />
                        <text x="115" y="72" fill="#38bdf8" fontSize="6.5" fontWeight="bold" textAnchor="middle">هواء</text>

                        <text x="92" y="118" fill="#fef08a" fontSize="10" fontWeight="bold" textAnchor="middle">عظام مجوفة هوائية ص ٧٧</text>
                        <text x="92" y="132" fill="#a1a1aa" fontSize="8" textAnchor="middle">قوة ميكانيكية مذهلة + وزن منعدم</text>
                        <text x="92" y="144" fill="#a1a1aa" fontSize="8" textAnchor="middle">تسمح للطائر بمقاومة الجاذبية الأرضية</text>
                      </g>
                    ) : (
                      <g>
                        {/* عظم ممتلئ ثقيل */}
                        <rect x="25" y="45" width="135" height="50" rx="25" fill="#451a03" stroke="#ef4444" strokeWidth="3" />
                        {/* النخاع الثقيل الكثيف بالكامل باللون الأحمر والأصفر */}
                        <rect x="35" y="48" width="115" height="44" rx="22" fill="#d97706" opacity="0.9" />
                        <circle cx="55" cy="70" r="10" fill="#ea580c" />
                        <circle cx="80" cy="70" r="12" fill="#ea580c" />
                        <circle cx="110" cy="70" r="11" fill="#b45309" />
                        <circle cx="130" cy="70" r="9" fill="#ea580c" />
                        
                        <text x="92" y="118" fill="#fca5a5" fontSize="10" fontWeight="bold" textAnchor="middle">عظام صلدة ممتلئة بالنخاع</text>
                        <text x="92" y="132" fill="#fca5a5" fontSize="8" textAnchor="middle">كتلة زائدة تزيد وزن الطائر ⚖️</text>
                        <text x="92" y="144" fill="#cbd5e1" fontSize="8" textAnchor="middle">تعوق الطيران بسبب السحب للأسفل</text>
                      </g>
                    )}
                    <rect x="8" y="156" width="169" height="18" rx="4" fill="#141813" />
                    <text x="92" y="168" fill="#fbbf24" fontSize="7.5" fontWeight="bold" textAnchor="middle">التطبيق العملي ص٧٧: وزن خفيف = رفرفة ميسرة</text>
                  </g>

                  {/* تشريح عظمة جؤجؤ القص ص ٧٧ بالطائر المضاء */}
                  <g transform="translate(260, 115)">
                    {/* الهيكل العظمي الداخلي للطائر */}
                    {/* العمود الفقري المضاء بالذهب */}
                    <path d="M -40,-2 Q 0,-8 30,-12" stroke="#fbbf24" strokeWidth="2.5" fill="none" opacity="0.6" />
                    
                    {/* عظمة جؤجؤ القص البارزة في الصدر */}
                    {keelMuscle ? (
                      <g>
                        {/* جؤجؤ القص كبير وعريض */}
                        <polygon points="5,8 35,16 20,42" fill="url(#keelActiveGrad)" stroke="#10b981" strokeWidth="2" className="animate-pulse" />
                        {/* تمثيل حزم عضلات الطيران المتصلة بالجؤجؤ */}
                        <path d="M 5,8 C 0,22 15,30 20,42" stroke="#ef4444" strokeWidth="3" opacity="0.4" fill="none" />
                        <path d="M 35,16 C 30,28 25,36 20,42" stroke="#ef4444" strokeWidth="3" opacity="0.4" fill="none" />
                        
                        {/* مؤشر توضيحي */}
                        <line x1="20" y1="36" x2="110" y2="65" stroke="#10b981" strokeWidth="1.5" strokeDasharray="2,2" />
                        <circle cx="110" cy="65" r="3" fill="#10b981" />
                        
                        <text x="115" y="68" fill="#10b981" fontSize="10" fontWeight="bold">عظمة الجؤجؤ العريضة ص٧٧</text>
                        <text x="115" y="80" fill="#cbd5e1" fontSize="8">نقطة ارتكاز وتثبيت عضلات الصدر العريضة</text>
                        <text x="115" y="90" fill="#4ade80" fontSize="8" fontWeight="bold">تمنح قوة ضاربة للأجنحة للطيران المستقر</text>
                      </g>
                    ) : (
                      <g>
                        {/* جؤجؤ القص ضامر ومسطح */}
                        <line x1="5" y1="8" x2="35" y2="16" stroke="#475569" strokeWidth="2.5" />
                        
                        {/* مؤشر توضيحي */}
                        <line x1="20" y1="12" x2="110" y2="65" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="2,2" />
                        <circle cx="110" cy="65" r="3" fill="#ef4444" />
                        
                        <text x="115" y="68" fill="#ef4444" fontSize="10" fontWeight="bold">عظمة جؤجؤ مسطحة (ضامرة)</text>
                        <text x="115" y="80" fill="#cbd5e1" fontSize="8">تفتقر للمساحة الكافية لتثبيت العضلات</text>
                        <text x="115" y="90" fill="#fca5a5" fontSize="8" fontWeight="bold">عجز تام عن تحريك الأجنحة بقوة للارتفاع</text>
                      </g>
                    )}
                  </g>
                </g>
              )}

              {/* منظور الجهاز التنفسي والـ ٩ أكياس الهوائية ص ٧٧ */}
              {activeViewTab === 'respiratory' && (
                <g>
                  {/* مجسم شفاف كامل للطائر ليرى مكانه في الداخل */}
                  <g transform="translate(225, 115)" opacity="0.15">
                    <ellipse cx="0" cy="0" rx="30" ry="16" fill="none" stroke="#475569" strokeWidth="2" />
                    <circle cx="25" cy="-12" r="11" fill="none" stroke="#475569" strokeWidth="2" />
                    <path d="M -10,-8 C -35,-48 -80,-45 -90,-15" fill="none" stroke="#475569" strokeWidth="1.5" />
                    <path d="M 10,-8 C 35,-48 80,-45 90,-15" fill="none" stroke="#475569" strokeWidth="1.5" />
                  </g>

                  {/* لوحة الشرح الجانبية للآلية ص ٧٧ */}
                  <g transform="translate(15, 30)">
                    <rect x="0" y="0" width="185" height="180" rx="12" fill="#04080a" stroke="#0e7490" strokeWidth="1.5" />
                    <text x="92" y="24" fill="#22d3ee" fontSize="11" fontWeight="black" textAnchor="middle">🫁 منظومة الأكياس التسعة ص ٧٧</text>
                    
                    <rect x="10" y="38" width="165" height="110" rx="6" fill="#0b1317" />
                    <text x="20" y="54" fill="#e2e8f0" fontSize="8.5" fontWeight="bold" textAnchor="start">١. كفاءة تنفسية ميكانيكية متميزة:</text>
                    <text x="25" y="68" fill="#94a3b8" fontSize="8" textAnchor="start">- تضمن تدفق الأكسجين بشكل مستمر</text>
                    <text x="25" y="78" fill="#cbd5e1" fontSize="8" fontWeight="bold" textAnchor="start">  في كل من الشهيق والزفير معاً ص٧٧.</text>

                    <text x="20" y="98" fill="#e2e8f0" fontSize="8.5" fontWeight="bold" textAnchor="start">٢. تبريد حراري وتقليل الكثافة:</text>
                    <text x="25" y="112" fill="#94a3b8" fontSize="8" textAnchor="start">- تعمل كوسادات هوائية داخلية لحماية</text>
                    <text x="25" y="122" fill="#cbd5e1" fontSize="8" fontWeight="bold" textAnchor="start">  الأعضاء الداخلية وتقليل وزن الجسم النوعي.</text>

                    {airSacs ? (
                      <g>
                        <rect x="10" y="156" width="165" height="18" rx="4" fill="#064e3b" />
                        <text x="92" y="168" fill="#4ade80" fontSize="8" fontWeight="bold" textAnchor="middle">🟢 الأكياس الـ ٩ نشطة ومتصلة بالرئة</text>
                      </g>
                    ) : (
                      <g>
                        <rect x="10" y="156" width="165" height="18" rx="4" fill="#7f1d1d" />
                        <text x="92" y="168" fill="#fca5a5" fontSize="8" fontWeight="bold" textAnchor="middle">🔴 الأكياس معطلة (رئة تقليدية ضيقة)</text>
                      </g>
                    )}
                  </g>

                  {/* مخطط الرئة والـ ٩ أكياس الملونة والموزعة بدقة */}
                  <g transform="translate(300, 115)">
                    {/* القصبة الهوائية */}
                    <path d="M 45,-12 Q 25,-12 15,-2" stroke="#22d3ee" strokeWidth="3" fill="none" />
                    
                    {/* الرئتان بلون أحمر متفرع بالوسط */}
                    <ellipse cx="12" cy="0" rx="14" ry="12" fill="url(#lungsGrad)" stroke="#f43f5e" strokeWidth="1.5" />
                    <text x="12" y="3" fill="#ffffff" fontSize="7" fontWeight="bold" textAnchor="middle">الرئة</text>

                    {airSacs ? (
                      <g className="sac-pulse">
                        {/* ١. أكياس عنقية (عن العنق) - عدد ٢ */}
                        <circle cx="35" cy="-14" r="6.5" fill="url(#sacGrad)" stroke="#22d3ee" strokeWidth="1.5" />
                        <circle cx="30" cy="-19" r="5" fill="url(#sacGrad)" stroke="#22d3ee" strokeWidth="1.2" />
                        <line x1="32" y1="-14" x2="20" y2="-6" stroke="#22d3ee" strokeWidth="1" />
                        <text x="45" y="-24" fill="#22d3ee" fontSize="7.5" fontWeight="bold">أكياس عنقية (٢)</text>

                        {/* ٢. كيس ترقوي (بين الترقوة) - عدد ١ بالصدر الأمامي */}
                        <circle cx="38" cy="8" r="8.5" fill="url(#sacGrad)" stroke="#22d3ee" strokeWidth="1.5" />
                        <line x1="29" y1="5" x2="18" y2="2" stroke="#22d3ee" strokeWidth="1" />
                        <text x="49" y="16" fill="#22d3ee" fontSize="7.5" fontWeight="bold">كيس ترقوي (١)</text>

                        {/* ٣. أكياس صدرية أمامية - عدد ٢ */}
                        <circle cx="15" cy="22" r="8" fill="url(#sacGrad)" stroke="#22d3ee" strokeWidth="1.5" />
                        <circle cx="9" cy="24" r="6.5" fill="url(#sacGrad)" stroke="#22d3ee" strokeWidth="1.2" />
                        <line x1="12" y1="16" x2="12" y2="10" stroke="#22d3ee" strokeWidth="1" />
                        <text x="15" y="38" fill="#e2e8f0" fontSize="7.5" fontWeight="bold" textAnchor="middle">أكياس صدرية أمامية (٢)</text>

                        {/* ٤. أكياس صدرية خلفية - عدد ٢ */}
                        <circle cx="-12" cy="14" r="8.5" fill="url(#sacGrad)" stroke="#22d3ee" strokeWidth="1.5" />
                        <circle cx="-16" cy="18" r="7" fill="url(#sacGrad)" stroke="#22d3ee" strokeWidth="1.2" />
                        <line x1="-10" y1="8" x2="2" y2="4" stroke="#22d3ee" strokeWidth="1" />
                        <text x="-15" y="34" fill="#e2e8f0" fontSize="7.5" fontWeight="bold" textAnchor="middle">صدرية خلفية (٢)</text>

                        {/* ٥. أكياس بطنية (كبيرة للتوازن الحراري) - عدد ٢ بالخلف */}
                        <circle cx="-38" cy="-8" r="13" fill="url(#sacGrad)" stroke="#22d3ee" strokeWidth="1.8" />
                        <circle cx="-42" cy="-2" r="10.5" fill="url(#sacGrad)" stroke="#22d3ee" strokeWidth="1.2" />
                        <line x1="-28" y1="-5" x2="-2" y2="-2" stroke="#22d3ee" strokeWidth="1" />
                        <text x="-40" y="-24" fill="#a5f3fc" fontSize="8" fontWeight="bold" textAnchor="middle">أكياس بطنية خلفية (٢)</text>

                        {/* مجموع الأكياس = ٩ */}
                        <rect x="-65" y="50" width="130" height="15" rx="3" fill="#083344" />
                        <text x="0" y="61" fill="#22d3ee" fontSize="8" fontWeight="black" textAnchor="middle">المجموع: ٩ أكياس مفعّلة ص٧٧ 🫁</text>

                        {/* أسهم سريان الهواء المستمر للتنفس أحادي الاتجاه */}
                        <path d="M 45,-12 L 30,-12" stroke="#22d3ee" strokeWidth="1.5" markerEnd="url(#arrow)" />
                        <path d="M 10,22 Q -15,10 -25,-4" stroke="#38bdf8" strokeWidth="1.2" strokeDasharray="3,3" />
                      </g>
                    ) : (
                      <g opacity="0.3">
                        {/* أكياس معطلة رمادية مسطحة */}
                        <circle cx="35" cy="-14" r="5" fill="#334155" />
                        <circle cx="38" cy="8" r="6" fill="#334155" />
                        <circle cx="15" cy="22" r="5" fill="#334155" />
                        <circle cx="-12" cy="14" r="6" fill="#334155" />
                        <circle cx="-38" cy="-8" r="8" fill="#334155" />
                        <text x="0" y="58" fill="#ef4444" fontSize="8" fontWeight="bold" textAnchor="middle">⚠️ الأكياس الهوائية ضامرة ومعطلة</text>
                      </g>
                    )}
                  </g>
                </g>
              )}

              <defs>
                <linearGradient id="birdBodyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#7c2d12" />
                  <stop offset="60%" stopColor="#451a03" />
                  <stop offset="100%" stopColor="#1e1b4b" />
                </linearGradient>
                <linearGradient id="wingGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#ea580c" />
                  <stop offset="40%" stopColor="#9a3412" />
                  <stop offset="100%" stopColor="#451a03" />
                </linearGradient>
                <linearGradient id="keelActiveGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#10b981" />
                  <stop offset="100%" stopColor="#047857" />
                </linearGradient>
                <radialGradient id="sacGrad" cx="35%" cy="35%" r="65%">
                  <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.9" />
                  <stop offset="50%" stopColor="#0891b2" stopOpacity="0.7" />
                  <stop offset="100%" stopColor="#0369a1" stopOpacity="0.2" />
                </radialGradient>
                <radialGradient id="lungsGrad" cx="35%" cy="35%" r="65%">
                  <stop offset="0%" stopColor="#f43f5e" />
                  <stop offset="100%" stopColor="#be123c" />
                </radialGradient>
              </defs>
            </svg>
            
            {/* مؤشر تشريحي طائر سفلي ملتصق */}
            <div className="absolute bottom-3 right-3 bg-slate-950/80 px-2 py-1 rounded-xl border border-slate-800 flex items-center gap-1 z-10">
              <span className="text-[9px] text-amber-400 font-bold">المقاربة البيولوجية ص ٧٧: التآزر الوظيفي الميكانيكي يضمن الإعالة العضلية وخفة الوزن للطيران</span>
            </div>

          </div>

          {/* التفسير العلمي الكلي ص ٧٧ */}
          <div className="w-full bg-[#111610] p-3 rounded-xl border border-[#4A6741]/10 text-center text-xs shadow-md font-semibold text-amber-300 leading-normal" id="explanation-box">
            {flightStatus === 'idle' ? (
              "💡 توجيه الملاحظة ص ٧٧: عاير التكيفات التشريحية للطيور عبر لوحة التحكم، ثم انقر على زر نفق الرياح لتسجيل نجاح الطيران واستقراره."
            ) : (
              <p className="text-[11px] leading-relaxed">
                📊 برهان التكيف ص ٧٧: تم فحص التوازن الحركي لـ 
                <span className="text-white font-mono font-bold mx-1">العقاب البري ص ٧٧</span>. 
                {flightStatus === 'success' 
                  ? " أثبت نفق الرياح كفاءة طيران استثنائية؛ حيث منحت العظام المجوفة خفة مدهشة ضد الجاذبية، وقامت الأكياس التسعة بإمداد عضلات الصدر العريضة بمدد أكسجين لا ينقطع." 
                  : flightStatus === 'heavy' 
                  ? " فشل الطيران تماماً لثقل الوزن الناتج عن العظام الصلبة؛ حيث تغلبت قوى الجاذبية على قدرات دفع الأجنحة ص ٧٧." 
                  : flightStatus === 'fatigued'
                  ? " توقف الطيران بعد أمتار قليلة بسبب الإعياء العضلي المبكر؛ حيث عانت الخلايا من عجز الأكسجين لغياب الأكياس التسعة الرافعة للكفاءة التنفسية."
                  : " عجز الطائر عن تحريك أجنحته لضعف القوة الحركية وغياب عظمة جؤجؤ القص المخصصة لتثبيت العضلات ص ٧٧."}
              </p>
            )}
          </div>

          {/* جدول كراسة رصد الأنشطة ص ٧٧ */}
          <div className="w-full pt-1 border-t border-slate-800/80">
            <span className="text-[10px] text-slate-400 font-bold block mb-1 flex items-center gap-1 justify-end">
              <Database className="w-3 h-3 text-emerald-400" /> جدول رصد كراسة تكيفات طيران الطيور الميكانيكية ص ٧٧
            </span>
            <div className="max-h-24 overflow-y-auto text-[8px] font-mono border border-slate-900 rounded-lg bg-slate-950 p-1 shadow-inner">
              <div className="grid grid-cols-8 text-slate-500 pb-0.5 border-b border-slate-900 font-bold text-center">
                <span>نوع العظام</span>
                <span>الأكياس الهوائية</span>
                <span>جؤجؤ الصدر</span>
                <span>الوزن الإجمالي</span>
                <span>نسبة الأكسجين</span>
                <span>قوة تحريك الأجنحة</span>
                <span>نتيجة طيران ص٧٧</span>
                <span>الاستدلال الميكانيكي ص٧٧</span>
              </div>
              {measurementLog.length === 0 ? (
                <div className="text-center py-2 text-slate-600 font-sans font-medium text-[9px]">لم يتم تسجيل قياسات بعد. قم بتفعيل الخيارات الثلاثة للحصول على طيران ناجح وتوثيقه بالكراسة.</div>
              ) : (
                measurementLog.map((log) => (
                  <div key={log.id} className="grid grid-cols-8 text-center text-slate-300 py-1 border-b border-slate-900/30 items-center font-sans font-semibold">
                    <span className="text-amber-400 font-bold text-[8px]">{log.boneStructure}</span>
                    <span className="text-cyan-400 text-[8px]">{log.airSacsStatus}</span>
                    <span className="text-slate-400 font-mono text-[8px]">{log.keelBoneStatus}</span>
                    <span className="text-slate-400 font-mono text-[8px]">{log.boneStructure.includes('مجوفة') ? 'خفيف' : 'ثقيل جداً'}</span>
                    <span className="text-emerald-400 font-mono text-[8px] font-black">{log.oxygenationLevel}</span>
                    <span className="text-cyan-400 font-mono text-[8.5px] font-black">{log.keelBoneStatus.includes('عريض') ? 'قوية جداً' : 'واهية'}</span>
                    <span className="text-amber-500 font-mono text-[8px] font-black">{log.flightEfficiency}</span>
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
