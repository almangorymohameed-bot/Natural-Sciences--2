import React, { useState, useEffect } from 'react';
import { Database, ClipboardCheck, Layers, HelpCircle, RefreshCw, Scale } from 'lucide-react';

interface DensityWaterDisplacementLabProps {
  onComplete: () => void;
}

interface MeasurementLogEntry {
  id: string;
  materialName: string;
  measuredMass: string;
  volumeInitial: string;
  volumeFinal: string;
  volumeDisplaced: string;
  calculatedDensity: string;
  inference: string;
}

export const DensityWaterDisplacementLab: React.FC<DensityWaterDisplacementLabProps> = ({ onComplete }) => {
  const [material, setMaterial] = useState<'iron' | 'aluminum' | 'wood' | 'plastic'>('iron');
  const [step, setStep] = useState<number>(1);
  const [initialVol, setInitialVol] = useState<number>(50); // ml (50 to 80)
  const [finalVol, setFinalVol] = useState<number>(50);
  const [mass, setMass] = useState<number>(0);
  const [density, setDensity] = useState<number | null>(null);
  const [isSubmerged, setIsSubmerged] = useState<boolean>(false);
  const [measurementLog, setMeasurementLog] = useState<Array<MeasurementLogEntry>>([]);

  const materialProps = {
    iron: { 
      name: 'قالب حديد صلب مصمت', 
      density: 7.87, 
      expectedMass: 78.7, 
      color: '#4b5563', 
      label: 'حديد (Fe)', 
      glares: '#9ca3af',
      desc: 'عنصر فلزي ثقيل ذو كثافة عالية جداً مقارنة بالماء.'
    },
    aluminum: { 
      name: 'قالب ألومنيوم خفيف', 
      density: 2.70, 
      expectedMass: 27.0, 
      color: '#cbd5e1', 
      label: 'ألومنيوم (Al)', 
      glares: '#f1f5f9',
      desc: 'فلز خفيف الوزن يُستخدم بكثرة في الصناعات الهوائية لقلة كثافته.'
    },
    wood: { 
      name: 'كتلة خشب جاف', 
      density: 0.75, 
      expectedMass: 7.5, 
      color: '#b45309', 
      label: 'خشب (Wood)', 
      glares: '#d97706',
      desc: 'مادة عضوية مسامية كثافتها أقل من الماء (١ جم/سم³)، مما يجعلها تطفو.'
    },
    plastic: { 
      name: 'مكعب بلاستيك مقوى', 
      density: 1.20, 
      expectedMass: 12.0, 
      color: '#2563eb', 
      label: 'بلاستيك (Plastic)', 
      glares: '#60a5fa',
      desc: 'مادة مصنعة ذات كثافة أعلى بقليل من الماء، مما يؤدي لغوصها ببطء.'
    }
  };

  useEffect(() => {
    // إعادة تعيين مؤقت عند تغيير المادة لضمان نزاهة القراءات
    setStep(1);
    setMass(0);
    setFinalVol(initialVol);
    setDensity(null);
    setIsSubmerged(false);
  }, [material, initialVol]);

  const handleRunStep = () => {
    if (step === 1) {
      // قياس الكتلة على الميزان الحساس
      setMass(materialProps[material].expectedMass);
      setStep(2);
    } else if (step === 2) {
      // غمر الجسم في المخبار
      const displacedVolume = 10; // حجم القالب الثابت لتبسيط الحساب 10 سم مكعب
      setFinalVol(initialVol + displacedVolume);
      setIsSubmerged(true);
      setStep(3);
    } else if (step === 3) {
      // حساب الكثافة وقفل التجربة ص ١٤
      const v = finalVol - initialVol;
      const computedDensity = mass / v;
      const dFixed = Number(computedDensity.toFixed(2));
      setDensity(dFixed);
      setStep(4);

      // تدوين فوري لبيانات التلميذ بكراسة العلوم ص ١٤
      const newEntry: MeasurementLogEntry = {
        id: Math.random().toString(36).substr(2, 9),
        materialName: materialProps[material].label,
        measuredMass: `${materialProps[material].expectedMass.toFixed(1)} جم`,
        volumeInitial: `${initialVol} مل`,
        volumeFinal: `${initialVol + 10} مل`,
        volumeDisplaced: '10 سم³',
        calculatedDensity: `${dFixed} جم/سم³`,
        inference: computedDensity < 1.0 
          ? 'تطفو: كثافتها أقل من كثافة الماء (1g/cm³)' 
          : 'تغوص: كثافتها أكبر من كثافة الماء (1g/cm³)'
      };

      if (!measurementLog.some(item => item.materialName === newEntry.materialName && item.volumeInitial === newEntry.volumeInitial)) {
        const updated = [...measurementLog, newEntry];
        setMeasurementLog(updated);
        if (updated.length >= 2) {
          onComplete();
        }
      }
    }
  };

  const handleResetLab = () => {
    setStep(1);
    setMass(0);
    setInitialVol(50);
    setFinalVol(50);
    setDensity(null);
    setIsSubmerged(false);
    setMeasurementLog([]);
  };

  return (
    <div className="space-y-4 w-full text-right bg-[#141813] p-5 rounded-2xl border border-[#4A6741]/30 shadow-2xl" id="lab-density-displacement">
      
      {/* ترويسة المعمل التفاعلية الفائقة ص ١٤ */}
      <div className="flex items-center gap-3 border-b border-[#4A6741]/30 pb-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#4A6741]/40 to-emerald-900/20 flex items-center justify-center border border-[#4A6741]/40 shadow-inner">
          <span className="text-2xl text-emerald-400">⚖️</span>
        </div>
        <div>
          <h4 className="text-sm font-black text-emerald-400 tracking-wide">القياس المخبري لكثافة المواد الصلبة بطريقة إزاحة السائل (ص ١٤)</h4>
          <p className="text-[11px] text-slate-400">املك زمام الملاحظة بقياس كتلة العينات جافة، ثم غمرها مائياً لحساب حجمها من السائل المزاح ودراسة قوانين الطفو لـ أرخميدس.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        
        {/* اللوحة اليمنى: أزرار التحكم والمراحل المتسلسلة */}
        <div className="lg:col-span-5 bg-[#1A2219] p-4 rounded-xl border border-[#4A6741]/20 flex flex-col justify-between gap-4 shadow-lg">
          <div className="space-y-4">
            
            <div>
              <span className="text-[11px] text-[#A3B899] font-bold block mb-2">🎬 اختر المادة الصلبة المراد فحص كثافتها النوعية:</span>
              <div className="grid grid-cols-2 gap-2">
                {Object.entries(materialProps).map(([key, prop]) => (
                  <button
                    key={key}
                    type="button"
                    disabled={step > 1}
                    onClick={() => setMaterial(key as any)}
                    className={`py-2.5 px-2 rounded-xl text-[11px] font-black transition-all border duration-300 flex flex-col items-center gap-0.5 ${
                      material === key 
                        ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 border-amber-400 shadow-md shadow-amber-950/40' 
                        : 'bg-[#0F140E] text-slate-400 border-slate-900 hover:text-slate-100 disabled:opacity-40'
                    }`}
                  >
                    <span>{prop.label}</span>
                    <span className="text-[9.5px] opacity-75 font-sans font-medium">{prop.name.split(' ')[1]}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* منزلق تعيين الحجم الابتدائي V1 لضمان تفاعل الطالب */}
            <div>
              <div className="flex justify-between items-center text-xs mb-1.5">
                <span className="text-slate-300 font-bold">🧪 حدد كمية الماء الابتدائية بالمخبار ($V_1$):</span>
                <span className="text-cyan-400 font-mono font-black bg-[#0D110C] px-2 py-0.5 rounded border border-cyan-950/40">{initialVol} مل (سم³)</span>
              </div>
              <input
                type="range"
                min="50"
                max="80"
                step="5"
                value={initialVol}
                disabled={step > 1}
                onChange={(e) => setInitialVol(Number(e.target.value))}
                className="w-full accent-cyan-500 h-1.5 bg-[#0D110C] rounded cursor-pointer disabled:opacity-40"
              />
            </div>

            {/* متتبع المراحل التجريبية المتسلسلة */}
            <div className="bg-[#0F140E] p-3 rounded-xl border border-[#4A6741]/10 space-y-2">
              <span className="text-[10px] text-[#A3B899] font-bold block mb-1">📋 خطوات الفحص الاستقصائي المنهجي:</span>
              
              <div className={`flex items-center gap-2 text-xs transition-colors duration-300 ${step >= 1 ? 'text-amber-400 font-black' : 'text-slate-600'}`}>
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center text-[10px] font-mono ${step >= 1 ? 'border-amber-400 bg-amber-950/30' : 'border-[#4A6741]/20'}`}>1</div>
                <span>قراءة الحجم المائي الابتدائي {initialVol} مل</span>
              </div>
              
              <div className={`flex items-center gap-2 text-xs transition-colors duration-300 ${step >= 2 ? 'text-amber-400 font-black' : 'text-slate-600'}`}>
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center text-[10px] font-mono ${step >= 2 ? 'border-amber-400 bg-amber-950/30' : 'border-[#4A6741]/20'}`}>2</div>
                <span>قياس كتلة {materialProps[material].label} جافاً بالميزان</span>
              </div>

              <div className={`flex items-center gap-2 text-xs transition-colors duration-300 ${step >= 3 ? 'text-amber-400 font-black' : 'text-slate-600'}`}>
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center text-[10px] font-mono ${step >= 3 ? 'border-amber-400 bg-amber-950/30' : 'border-[#4A6741]/20'}`}>3</div>
                <span>غمر القالب وارتفاع منسوب السائل لإزاحة الحجم</span>
              </div>
            </div>

            <div className="pt-1 flex gap-2">
              <button
                type="button"
                onClick={handleRunStep}
                disabled={step === 4}
                className="flex-1 bg-gradient-to-b from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-slate-950 text-xs font-black py-3 rounded-xl transition-all shadow-md disabled:from-slate-800 disabled:to-slate-800 disabled:text-slate-500 active:scale-[0.99] flex items-center justify-center gap-1"
              >
                {step === 1 ? 'الخطوة الأولى: قس كتلة القالب جافاً ⚖️' :
                 step === 2 ? 'الخطوة الثانية: اغمر القالب في الماء 💧' :
                 step === 3 ? 'الخطوة الثالثة: حساب واستنتاج الكثافة 🧮' : 'رُصدت البيانات بنجاح بكراسة العلوم ✓'}
              </button>

              <button
                type="button"
                onClick={handleResetLab}
                title="إعادة تهيئة المعمل"
                className="p-3 bg-[#1A2219] hover:bg-slate-800 border border-[#4A6741]/20 rounded-xl text-slate-400 hover:text-slate-200 transition"
              >
                <RefreshCw className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* صندوق ملخص القراءات الرقمية المباشرة */}
          <div className="bg-[#0F140E] p-3 rounded-xl border border-[#4A6741]/10 text-xs text-slate-300 space-y-2">
            <span className="text-[10px] text-slate-400 font-bold block mb-1 flex items-center gap-1 justify-end">
              <Layers className="w-3.5 h-3.5 text-amber-500" /> لوحة قياس المعطيات الفورية:
            </span>
            <div className="grid grid-cols-2 gap-y-1.5 text-left font-mono text-[11px] border-t border-slate-900/50 pt-1.5">
              <span className="text-slate-500 text-right font-sans">كتلة القالب المقاسة (Mass):</span>
              <span className="text-emerald-400 font-bold">{mass > 0 ? `${mass.toFixed(1)} جم` : '---'}</span>
              
              <span className="text-slate-500 text-right font-sans">الحجم الابتدائي $V_1$:</span>
              <span className="text-cyan-400 font-bold">{initialVol} مل</span>
              
              <span className="text-slate-500 text-right font-sans">الحجم النهائي $V_2$:</span>
              <span className="text-cyan-400 font-bold">{step >= 3 ? `${finalVol} مل` : '---'}</span>
              
              <span className="text-slate-500 text-right font-sans">الكثافة الناتجة ($\rho = M / V$):</span>
              <span className="text-amber-400 font-black">{density !== null ? `${density} جم/سم³` : '---'}</span>
            </div>
          </div>
        </div>

        {/* اللوحة اليسرى: مسرح المحاكاة ثلاثي الأبعاد بالـ SVG والتحريكات المطور بالكامل */}
        <div className="lg:col-span-7 bg-[#0D110C] p-4 rounded-xl border border-[#4A6741]/20 flex flex-col justify-between gap-4 shadow-inner relative overflow-hidden min-h-[380px]">
          
          <div className="relative w-full h-72 bg-gradient-to-b from-[#040604] via-[#091107] to-[#111610] rounded-xl border border-[#212B1E] overflow-hidden flex items-center justify-center shadow-2xl">
            
            {/* الخلفية الافتراضية للـ SVG ثلاثي الأبعاد الفاخر */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 300 240" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* طاولة المعمل مع إضاءة شبكية */}
              <polygon points="10,210 290,210 270,235 30,235" fill="#1e293b" opacity="0.1" />
              <line x1="5" y1="210" x2="295" y2="210" stroke="#4a5568" strokeWidth="1.5" opacity="0.3" />

              {/* ============ الميزان الرقمي المجسم ثلاثي الأبعاد (على اليسار) ============ */}
              {/* حامل وقاعدة الميزان */}
              <path d="M25,185 L115,185 L125,210 L15,210 Z" fill="#1e293b" stroke="#334155" strokeWidth="1.5" />
              <rect x="35" y="177" width="70" height="8" fill="#475569" rx="1.5" />
              <line x1="70" y1="185" x2="70" y2="177" stroke="#334155" strokeWidth="4" />
              {/* شاشة رقمية مضيئة على الميزان */}
              <rect x="40" y="192" width="45" height="12" fill="#020617" rx="2" stroke="#334155" strokeWidth="1" />

              {/* ============ المخبار المدرج الأسطواني ثلاثي الأبعاد (على اليمين) ============ */}
              {/* قاعدة المخبار */}
              <ellipse cx="210" cy="205" rx="28" ry="8" fill="#334155" stroke="#475569" strokeWidth="1.5" />
              
              {/* جدار المخبار المدرج الزجاجي */}
              <path d="M185,55 L185,205 A25,6 0 0,0 235,205 L235,55" fill="#38bdf8" fillOpacity="0.03" stroke="#475569" strokeWidth="1.5" />
              <ellipse cx="210" cy="55" rx="25" ry="5" fill="#1e1b4b" fillOpacity="0.1" stroke="#475569" strokeWidth="1" />

              {/* تدريجات المليلتر على المخبار */}
              <g stroke="#475569" strokeWidth="1" opacity="0.5" fontSize="7" fontFamily="monospace">
                <line x1="185" y1="70" x2="195" y2="70" /><text x="165" y="73" fill="#64748b">100ml</text>
                <line x1="185" y1="95" x2="192" y2="95" />
                <line x1="185" y1="120" x2="195" y2="120" /><text x="169" y="123" fill="#64748b">80ml</text>
                <line x1="185" y1="145" x2="192" y2="145" />
                <line x1="185" y1="170" x2="195" y2="170" /><text x="169" y="173" fill="#64748b">60ml</text>
                <line x1="185" y1="195" x2="192" y2="195" />
              </g>

              {/* مياه المخبار الملونة بشكل متدرج ترتفع ديناميكياً */}
              {/* حساب منسوب المياه الابتدائي والنهائي */}
              {/* الحجم 50 مل يقع عند y=182, وكل 10 مل ترفع المنسوب بمقدار 12.5px */}
              <path 
                d={`M185.5,${203 - (initialVol - 30) * 1.25} L185.5,204 A24.5,5.5 0 0,0 234.5,204 L234.5,${203 - (step >= 3 ? initialVol + 10 - 30 : initialVol - 30) * 1.25} A24.5,5.5 0 0,1 185.5,${203 - (step >= 3 ? initialVol + 10 - 30 : initialVol - 30) * 1.25}`} 
                fill="url(#waterGradBlue)" 
                opacity="0.5" 
                className="transition-all duration-1000 ease-in-out"
              />
              <ellipse 
                cx="210" 
                cy={203 - (step >= 3 ? initialVol + 10 - 30 : initialVol - 30) * 1.25} 
                rx="24.5" 
                ry="5.5" 
                fill="#38BDF8" 
                fillOpacity="0.7" 
                stroke="#0ea5e9" 
                strokeWidth="0.5"
                className="transition-all duration-1000 ease-in-out"
              />

              {/* تأثير الانعكاس ثلاثي الأبعاد على الأنبوب الزجاجي */}
              <line x1="228" y1="56" x2="228" y2="204" stroke="#ffffff" strokeWidth="1" opacity="0.15" />

              <defs>
                <linearGradient id="waterGradBlue" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#0284c7" />
                  <stop offset="100%" stopColor="#0f172a" />
                </linearGradient>
              </defs>
            </svg>

            {/* شاشة قراءة كتلة الميزان المدمجة */}
            <div className="absolute bottom-[52px] left-[182px] bg-[#020617] border border-slate-900 px-1.5 py-0.5 rounded font-mono text-center w-14 shadow-inner">
              <span className="text-[10px] text-emerald-400 font-bold">
                {step >= 2 ? `${mass.toFixed(1)}g` : "0.0g"}
              </span>
            </div>

            {/* مجسم المادة الصلبة التفاعلي */}
            {/* الحالة ١: القالب فوق كفة الميزان الرقمي لقياس الكتلة جافاً */}
            {step === 2 && (
              <div 
                className="absolute transition-all duration-500 rounded-lg flex flex-col items-center justify-center text-[8.5px] font-black font-mono text-slate-950 border animate-pulse shadow-2xl"
                style={{
                  width: '36px',
                  height: '36px',
                  backgroundColor: materialProps[material].color,
                  borderColor: materialProps[material].glares,
                  bottom: '68px',
                  left: '172px',
                  boxShadow: `0 4px 12px rgba(0,0,0,0.5), inset 0 2px 4px ${materialProps[material].glares}`
                }}
              >
                <span className="text-[9px] text-white select-none">{materialProps[material].label.split(' ')[0]}</span>
                <span className="text-[7px] text-white/80 font-sans font-bold">{materialProps[material].expectedMass}g</span>
              </div>
            )}

            {/* الحالة ٢: القالب مغمور بالكامل أو طافٍ داخل أسطوانة الماء المدرجة */}
            {step >= 3 && (
              <div 
                className="absolute transition-all duration-1000 ease-out rounded-md flex flex-col items-center justify-center text-[7.5px] font-black font-mono text-white border shadow-lg"
                style={{
                  width: '28px',
                  height: '28px',
                  backgroundColor: materialProps[material].color,
                  borderColor: materialProps[material].glares,
                  // الخشب كثافته أقل من الماء (0.75) فيطفو على السطح، بقية المواد تغرق تماماً في القاع ص ١٤
                  bottom: material === 'wood' 
                    ? `${50 + (initialVol - 30) * 1.25}px` 
                    : '46px',
                  left: '71px',
                  transform: material === 'wood' ? 'rotate(8deg)' : 'none',
                  opacity: 0.85,
                  boxShadow: `inset 0 1px 3px ${materialProps[material].glares}`
                }}
              >
                <span className="select-none text-[8px] text-white">{material === 'wood' ? 'طافٍ 🪵' : 'Fe'}</span>
              </div>
            )}

            {/* شاشة رقمية تابعة لعرض حجم السائل الفوري المقروء بالمخبار */}
            <div className="absolute top-4 right-4 bg-[#050704] border border-[#4A6741]/20 rounded-xl p-2 text-center font-mono w-20 shadow-lg">
              <span className="text-[7px] text-slate-500 font-sans font-bold block mb-0.5">Vol Reading</span>
              <span className="text-xs font-black text-cyan-400 tracking-tight">
                {step >= 3 ? `${initialVol + 10}` : `${initialVol}`} <span className="text-[8px] text-slate-500">مل</span>
              </span>
            </div>

            {/* تلميح صغير لشرح الفرضية */}
            <div className="absolute bottom-3 right-3 bg-[#0D110C]/80 px-2 py-1 rounded-xl border border-[#4A6741]/20/80 flex items-center gap-1">
              <HelpCircle className="h-3 w-3 text-amber-500" />
              <span className="text-[8px] text-slate-400 font-sans">قانون الطفو: الكثافة المرجعية للماء = ١ جم/سم³</span>
            </div>
          </div>

          {/* نص التفسير والتحليل العلمي المنهجي العميق المأخوذ من متن كتاب نقلة للمناهج الالكترونية */}
          <div className="w-full bg-[#111610] p-3 rounded-xl border border-[#4A6741]/10 text-center text-xs shadow-md font-semibold text-amber-300 leading-normal">
            {step < 4 ? (
              "💡 توجيه الملاحظة ص ١٤: قياس الكثافة يتطلب معرفة كتلة الجسم أولاً بالميزان، ثم غمره بالمخبر لمشاهدة صعود سطح الماء وتحديد حجم الجسم المساوٍ لتيار السائل المزاح."
            ) : (
              <p className="text-[11px] leading-relaxed">
                📊 برهان ص ١٤: حجم القالب يعادل تماماً حجم الماء الذي أزيح من مكانه: 
                <span className="text-white font-mono font-bold mx-1">V = V₂ - V₁ = {initialVol + 10} - {initialVol} = 10 سم³</span>. 
                وبقسمة الكتلة على الحجم نجد كثافة {materialProps[material].name} تساوي 
                <span className="text-emerald-400 font-mono font-black mx-1">{density} جم/سم³</span>.
                {material === 'wood' 
                  ? " وبما أن كثافة الخشب أقل من الماء النقي، فإنه يطفو فوق السطح بقوة دفع السائل للأعلى." 
                  : " ونظراً لأن كثافته أعلى من الماء، فإنه يغوص بالكامل مستقراً في القاع."}
              </p>
            )}
          </div>

          {/* جدول كراسة رصد الأنشطة ص ١٤ */}
          <div className="w-full pt-1 border-t border-[#4A6741]/20/80">
            <span className="text-[10px] text-slate-400 font-bold block mb-1 flex items-center gap-1 justify-end">
              <Database className="w-3 h-3 text-emerald-400" /> جدول رصد كراسة العلوم والأنشطة ص ١٤
            </span>
            <div className="max-h-24 overflow-y-auto text-[8px] font-mono border border-slate-900 rounded-lg bg-[#0D110C] p-1 shadow-inner">
              <div className="grid grid-cols-7 text-slate-500 pb-0.5 border-b border-slate-900 font-bold text-center">
                <span>المادة</span>
                <span>الكتلة</span>
                <span>الحجم V₁</span>
                <span>الحجم V₂</span>
                <span>الحجم المزاح</span>
                <span>الكثافة المقدرة</span>
                <span>الاستدلال المنهجي ص١٤</span>
              </div>
              {measurementLog.length === 0 ? (
                <div className="text-center py-2 text-slate-600 font-sans font-medium text-[9px]">لم يتم رصد قراءات بعد. قس كتلة واغمر مادتين مختلفتين لتوثيق الاستنتاج.</div>
              ) : (
                measurementLog.map((log) => (
                  <div key={log.id} className="grid grid-cols-7 text-center text-slate-300 py-1 border-b border-slate-900/30 items-center font-sans font-semibold">
                    <span className="text-amber-400 font-bold text-[8.5px]">{log.materialName}</span>
                    <span className="text-emerald-400 font-mono text-[8px]">{log.measuredMass}</span>
                    <span className="text-slate-400 font-mono text-[8px]">{log.volumeInitial}</span>
                    <span className="text-slate-400 font-mono text-[8px]">{log.volumeFinal}</span>
                    <span className="text-cyan-400 font-mono text-[8px] font-bold">{log.volumeDisplaced}</span>
                    <span className="text-amber-400 font-mono text-[8px] font-black">{log.calculatedDensity}</span>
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
