import React, { useState, useEffect } from 'react';
import { Database, Activity, ClipboardCheck, Layers, HelpCircle, RefreshCw } from 'lucide-react';

interface MachineEfficiencyLabProps {
  onComplete: () => void;
}

interface EfficiencyLogEntry {
  id: string;
  surfaceType: string;
  appliedForce: string;
  workInput: string;
  workOutput: string;
  lostEnergy: string;
  efficiency: string;
  inference: string;
}

export const MachineEfficiencyLab: React.FC<MachineEfficiencyLabProps> = ({ onComplete }) => {
  const [roughness, setRoughness] = useState<'waxed' | 'wooden' | 'sandpaper'>('wooden');
  const [workInput, setWorkInput] = useState<number>(28);
  const [workOutput, setWorkOutput] = useState<number>(20);
  const [efficiency, setEfficiency] = useState<number>(71.4);
  const [isMeasuring, setIsMeasuring] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(0);
  const [measurementLog, setMeasurementLog] = useState<Array<EfficiencyLogEntry>>([]);

  useEffect(() => {
    // الشغل الصالح الخارج ثابت = 20 جول (رفع ثقل 20N لمسافة 1م)
    const wo = 20;
    setWorkOutput(wo);

    let force = 14;
    if (roughness === 'waxed') force = 11;
    if (roughness === 'sandpaper') force = 22;

    const wi = force * 2; // الشغل المدخل = القوة × المسافة 2م
    setWorkInput(wi);

    const eff = (wo / wi) * 100;
    setEfficiency(Number(eff.toFixed(1)));
  }, [roughness]);

  const handleRunTest = () => {
    setIsMeasuring(true);
    setProgress(0);
    
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          setIsMeasuring(false);
          
          // تدوين فوري للقراءات في كراسة العلوم ص ٥٦
          const lostE = workInput - workOutput;
          const newEntry: EfficiencyLogEntry = {
            id: Math.random().toString(36).substr(2, 9),
            surfaceType: roughness === 'waxed' ? 'سطح شمعي أملس' : roughness === 'wooden' ? 'سطح خشبي طبيعي' : 'ورق صنفرة خشن',
            appliedForce: roughness === 'waxed' ? '11 نيوتن' : roughness === 'wooden' ? '14 نيوتن' : '22 نيوتن',
            workInput: `${workInput} جول`,
            workOutput: `${workOutput} جول`,
            lostEnergy: `${lostE} جول`,
            efficiency: `${efficiency}%`,
            inference: roughness === 'waxed' 
              ? 'احتكاك ضئيل جداً، كفاءة مثالية تقريباً' 
              : roughness === 'wooden' 
              ? 'ضياع معتدل كطاقة حرارية بالاحتكاك' 
              : 'ضياع جسيم؛ الاحتكاك يحول الطاقة لحرارة'
          };

          if (!measurementLog.some(item => item.surfaceType === newEntry.surfaceType)) {
            const updated = [...measurementLog, newEntry];
            setMeasurementLog(updated);
            if (updated.length >= 2) {
              onComplete();
            }
          }
          return 100;
        }
        return p + 10;
      });
    }, 100);
  };

  const handleResetLab = () => {
    setRoughness('wooden');
    setIsMeasuring(false);
    setProgress(0);
    setMeasurementLog([]);
  };

  return (
    <div className="space-y-4 w-full text-right bg-[#141813] p-5 rounded-2xl border border-[#4A6741]/30 shadow-2xl" id="lab-machine-efficiency">
      
      {/* ترويسة التجربة */}
      <div className="flex items-center gap-3 border-b border-[#4A6741]/30 pb-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#4A6741]/40 to-emerald-900/20 flex items-center justify-center border border-[#4A6741]/40 shadow-inner">
          <span className="text-2xl text-emerald-400">⚙️</span>
        </div>
        <div>
          <h4 className="text-sm font-black text-emerald-400 tracking-wide">القياس المخبري لكفاءة الآلة وحساب الطاقة الحرارية المبددة (ص ٥٤)</h4>
          <p className="text-[11px] text-slate-400">ادرس مستحيل وجود آلة مثالية في الطبيعة بكفاءة 100% بالتحقق من تحول الطاقة المفقودة إلى حرارة نتيجة ملامسة الأسطح المجهرية.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        
        {/* اللوحة اليمنى: خيارات التحكم بالسطح */}
        <div className="lg:col-span-5 bg-[#1A2219] p-4 rounded-xl border border-[#4A6741]/20 flex flex-col justify-between gap-4 shadow-lg">
          <div className="space-y-4">
            
            <div>
              <span className="text-[11px] text-[#A3B899] font-bold block mb-2">🧱 اختر طبيعة خامة ونوع سطح السحب:</span>
              <div className="flex flex-col gap-2">
                
                <button
                  type="button"
                  onClick={() => setRoughness('waxed')}
                  disabled={isMeasuring}
                  className={`py-3 px-3 rounded-xl text-xs font-black transition-all border flex items-center justify-between text-right ${
                    roughness === 'waxed'
                      ? 'bg-gradient-to-r from-emerald-700 to-emerald-600 text-white border-emerald-400 shadow-md'
                      : 'bg-[#0F140E] text-slate-300 border-slate-900 hover:text-slate-100'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span className="text-base">🧼</span>
                    <span>١. سطح مغطى بالشمع (أملس جداً)</span>
                  </span>
                  <span className="text-[9px] text-emerald-400">احتكاك خفيف</span>
                </button>

                <button
                  type="button"
                  onClick={() => setRoughness('wooden')}
                  disabled={isMeasuring}
                  className={`py-3 px-3 rounded-xl text-xs font-black transition-all border flex items-center justify-between text-right ${
                    roughness === 'wooden'
                      ? 'bg-gradient-to-r from-amber-600 to-amber-500 text-slate-950 border-amber-400 shadow-md'
                      : 'bg-[#0F140E] text-slate-300 border-slate-900 hover:text-slate-100'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span className="text-base">🪵</span>
                    <span>٢. مسار خشبي طبيعي (معتدل)</span>
                  </span>
                  <span className="text-[9px] text-amber-400">احتكاك طبيعي</span>
                </button>

                <button
                  type="button"
                  onClick={() => setRoughness('sandpaper')}
                  disabled={isMeasuring}
                  className={`py-3 px-3 rounded-xl text-xs font-black transition-all border flex items-center justify-between text-right ${
                    roughness === 'sandpaper'
                      ? 'bg-gradient-to-r from-rose-700 to-rose-600 text-white border-rose-400 shadow-md'
                      : 'bg-[#0F140E] text-slate-300 border-slate-900 hover:text-slate-100'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span className="text-base">🧱</span>
                    <span>٣. ورق صنفرة خشن (احتكاك قوي)</span>
                  </span>
                  <span className="text-[9px] text-rose-400">ضياع حراري كبير</span>
                </button>

              </div>
            </div>

            {/* زر تشغيل الفحص */}
            <div className="pt-1 flex gap-2">
              <button
                type="button"
                onClick={handleRunTest}
                disabled={isMeasuring}
                className="flex-1 bg-gradient-to-b from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-slate-950 text-xs font-black py-3 rounded-xl transition-all shadow-md flex items-center justify-center gap-1"
              >
                {isMeasuring ? 'جاري السحب والقياس مجهرياً... 🔄' : 'اسحب الكتلة وقس الكفاءة الكلية ⚡'}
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

          {/* لوحة المؤشرات الرقمية المباشرة */}
          <div className="bg-[#0F140E] p-3 rounded-xl border border-[#4A6741]/10 text-xs text-slate-300 space-y-1.5">
            <span className="text-[10px] text-slate-400 font-bold block mb-1 flex items-center gap-1 justify-end">
              <Layers className="w-3.5 h-3.5 text-amber-500" /> تحليل ميزان الشغل والطاقة:
            </span>
            <div className="grid grid-cols-2 gap-y-1.5 text-left font-mono text-[11px] border-t border-slate-900/50 pt-1.5">
              <span className="text-slate-500 text-right font-sans">الشغل المستفاد (Work Output):</span>
              <span className="text-emerald-400 font-bold">{workOutput} جول (J)</span>
              
              <span className="text-slate-500 text-right font-sans">الشغل المبذول (Work Input):</span>
              <span className="text-rose-400 font-bold">{workInput} جول (J)</span>
              
              <span className="text-slate-500 text-right font-sans">الطاقة الضائعة كحرارة:</span>
              <span className="text-amber-500 font-black">{workInput - workOutput} جول</span>

              <span className="text-slate-500 text-right font-sans">كفاءة الآلة الكلية (η):</span>
              <span className="text-emerald-400 font-black text-xs">{efficiency}%</span>
            </div>
          </div>

        </div>

        {/* اللوحة اليسرى: مسرح المحاكاة ثلاثي الأبعاد المطور بالـ SVG */}
        <div className="lg:col-span-7 bg-[#0D110C] p-4 rounded-xl border border-[#4A6741]/20 flex flex-col justify-between gap-4 shadow-inner relative overflow-hidden min-h-[380px]">
          
          <div className="relative w-full h-72 bg-gradient-to-b from-[#040604] via-[#091107] to-[#111610] rounded-xl border border-[#212B1E] overflow-hidden flex items-center justify-center shadow-2xl">
            
            {/* رسم المنحدر ثلاثي الأبعاد والمجهر الافتراضي لعرض النتوءات المجهرية */}
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 300 240" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* طاولة المعمل والأرضية */}
              <polygon points="15,200 285,200 265,225 35,225" fill="#1e293b" opacity="0.1" />
              <line x1="10" y1="200" x2="290" y2="200" stroke="#4a5568" strokeWidth="1" opacity="0.4" />

              {/* مجسم السطح المائل (المنحدر) ثلاثي الأبعاد */}
              {/* الارتفاع ثابت h=1م (يمثل 60px عموديا)، الطول L=2م (يمثل 160px أفقياً) */}
              <polygon points="40,190 200,130 200,190" fill="url(#rampGrad)" stroke="#475569" strokeWidth="1.5" />
              <polygon points="200,130 220,138 220,198 200,190" fill="#334155" opacity="0.7" />
              
              {/* تلوين السطح العلوي للمنحدر تبعا لنوعه ليعكس ملمسه الخشن أو الناعم */}
              <polygon 
                points="40,190 200,130 220,138 60,198" 
                fill={
                  roughness === 'waxed' 
                    ? 'url(#waxedTexture)' 
                    : roughness === 'wooden' 
                    ? 'url(#woodenTexture)' 
                    : 'url(#sandpaperTexture)'
                } 
                stroke="#64748b" 
                strokeWidth="1" 
              />

              {/* خطاف وبكرة حبل السحب في القمة */}
              <circle cx="200" cy="130" r="4" fill="#94a3b8" />
              <line x1="200" y1="130" x2="210" y2="135" stroke="#475569" strokeWidth="2" />

              {/* القالب الحديدي المسحوب على السطح */}
              {/* يتحرك القالب بالتوازي مع المجرى من x=50 إلى x=190 تبعا لـ progress */}
              {(() => {
                const startX = 60;
                const endX = 180;
                const currentX = startX + (progress / 100) * (endX - startX);
                // معادلة الخط المائل: y = 190 - ((x - 40) * (190 - 130) / (200 - 40))
                // y = 190 - ((x - 40) * 60 / 160)
                const currentY = 190 - ((currentX - 40) * 60 / 160);

                return (
                  <g>
                    {/* حبل السحب */}
                    <line x1="200" y1="126" x2={currentX + 8} y2={currentY - 10} stroke="#facc15" strokeWidth="1.5" strokeDasharray="3,1" />

                    {/* قالب الاحتكاك المجسم ثلاثي الأبعاد */}
                    <g transform={`translate(${currentX}, ${currentY}) rotate(-20)`}>
                      <rect x="-14" y="-14" width="28" height="14" fill="#38bdf8" rx="1" stroke="#0284c7" strokeWidth="1" />
                      <polygon points="-14,-14 14,-14 20,-20 -8,-20" fill="#0284c7" opacity="0.6" />
                      <polygon points="14,-14 14,0 20,-6 20,-20" fill="#0369a1" />
                      
                      {/* خطوط وهج حراري أحمر عند نقطة الاحتكاك السفلية تزداد شدتها بالخشونة */}
                      {isMeasuring && (
                        <g className="animate-pulse">
                          <path 
                            d="M-10,2 L-6,6 M0,2 L4,6 M10,2 L14,6" 
                            stroke={roughness === 'sandpaper' ? '#f43f5e' : roughness === 'wooden' ? '#f59e0b' : '#34d399'} 
                            strokeWidth="1.5" 
                            strokeLinecap="round" 
                          />
                        </g>
                      )}
                    </g>
                  </g>
                );
              })()}

              {/* دائرة عدسة التكبير المجهري (تظهر تداخل النتوءات بالأسفل) */}
              <g transform="translate(110, 60)">
                <circle cx="0" cy="0" r="34" fill="#090d08" stroke="#4A6741" strokeWidth="3" />
                <circle cx="0" cy="0" r="32" stroke="#4A6741" strokeWidth="1" fill="none" opacity="0.5" />
                {/* رسم النتوءات المجهرية المتداخلة للأسطح */}
                {roughness === 'sandpaper' ? (
                  // صنفرة خشنة: نتوءات حادة وكبيرة جدا متداخلة
                  <path d="M-30,5 L-20,-10 L-10,5 L0,-12 L10,6 L20,-11 L30,5 M-30,12 L-20,2 L-10,14 L0,0 L10,15 L20,1 M-32,5" stroke="#f43f5e" strokeWidth="2.5" fill="none" strokeLinecap="round" className="animate-pulse" />
                ) : roughness === 'wooden' ? (
                  // خشب متوسط: نتوءات متموجة عادية
                  <path d="M-30,0 Q-15,-10 0,0 T30,0 M-30,10 Q-15,3 0,11 T30,10" stroke="#f59e0b" strokeWidth="2" fill="none" strokeLinecap="round" />
                ) : (
                  // مغطى بالشمع: خط مستقيم ناعم جداً
                  <path d="M-30,-2 L30,-2 M-30,8 L30,8" stroke="#34d399" strokeWidth="1.5" fill="none" />
                )}
                <text x="0" y="24" fill="#fbbf24" fontSize="7" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">تكبير مجهري للأسطح</text>
              </g>

              {/* تعريفات النسيج */}
              <defs>
                <linearGradient id="rampGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#1e293b" />
                  <stop offset="100%" stopColor="#0f172a" />
                </linearGradient>

                {/* نقش نسيج الشمع */}
                <linearGradient id="waxedTexture" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#10b981" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#047857" stopOpacity="0.2" />
                </linearGradient>

                {/* نقش نسيج الخشب */}
                <linearGradient id="woodenTexture" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#d97706" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="#78350f" stopOpacity="0.3" />
                </linearGradient>

                {/* نقش نسيج الصنفرة */}
                <linearGradient id="sandpaperTexture" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#f43f5e" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#be123c" stopOpacity="0.4" />
                </linearGradient>
              </defs>
            </svg>

            {/* تلميح دقة المعايرة بالقمة */}
            <div className="absolute top-3 left-3 bg-slate-950/80 px-2 py-1.5 rounded-xl border border-slate-800 flex items-center gap-1">
              <span className="text-[9px] text-amber-400 font-bold">معايرة الفقد الحراري: (الشغل المدخل - الشغل الخارج)</span>
            </div>

          </div>

          {/* التفسير والبرهان ص ٥٤ */}
          <div className="w-full bg-[#111610] p-3 rounded-xl border border-[#4A6741]/10 text-center text-xs shadow-md font-semibold text-amber-300 leading-normal">
            {progress < 100 ? (
              "💡 توجيه الملاحظة ص ٥٤: انقر على زر السحب لبدء التجربة ومراقبة صعود الجسم وتدفق الحرارة المتبددة في عدسة التكبير المجهري."
            ) : (
              <p className="text-[11px] leading-relaxed">
                📊 برهان ص ٥٤: الشغل النافع لإيصال الكتلة لقمة المنحدر يساوي دائماً 20 جول. ولكن بسبب ممانعة الاحتكاك المجهري، قمنا ببذل 
                <span className="text-white font-mono font-bold mx-1">{workInput} جول</span>. 
                أي أن الفقد المبدد كحرارة يعادل 
                <span className="text-rose-400 font-mono font-black mx-1">{workInput - workOutput} جول</span>. 
                مما يهبط بكفاءة الآلة الكلية إلى 
                <span className="text-emerald-400 font-mono font-black mx-1">{efficiency}%</span>. 
                تثبت هذه التجربة علمياً مبدأ تشتت الطاقة وصحة القانون الثاني للديناميكا الحرارية.
              </p>
            )}
          </div>

          {/* جدول كراسة رصد الأنشطة ص ٥٤ */}
          <div className="w-full pt-1 border-t border-slate-800/80">
            <span className="text-[10px] text-slate-400 font-bold block mb-1 flex items-center gap-1 justify-end">
              <Database className="w-3 h-3 text-emerald-400" /> جدول رصد كراسة الكفاءة الميكانيكية والحرارة ص ٥٤
            </span>
            <div className="max-h-24 overflow-y-auto text-[8px] font-mono border border-slate-900 rounded-lg bg-slate-950 p-1 shadow-inner">
              <div className="grid grid-cols-8 text-slate-500 pb-0.5 border-b border-slate-900 font-bold text-center">
                <span>طبيعة السطح</span>
                <span>قوة السحب F</span>
                <span>المسافة L</span>
                <span>الشغل المدخل W_in</span>
                <span>الشغل الخارج W_out</span>
                <span>الفقد الحراري</span>
                <span>الكفاءة الميكانيكية</span>
                <span>الاستدلال الفيزيائي ص٥٤</span>
              </div>
              {measurementLog.length === 0 ? (
                <div className="text-center py-2 text-slate-600 font-sans font-medium text-[9px]">لم يتم رصد قراءات بعد. غير طبيعة السطح لتوثيق قانون حفظ وتشتت الطاقة.</div>
              ) : (
                measurementLog.map((log, idx) => (
                  <div key={idx} className="grid grid-cols-8 text-center text-slate-300 py-1 border-b border-slate-900/30 items-center font-sans font-semibold">
                    <span className="text-amber-400 font-bold text-[8px]">{log.surfaceType}</span>
                    <span className="text-emerald-400 font-mono text-[8px]">{log.appliedForce}</span>
                    <span className="text-slate-400 font-mono text-[8px]">2 متر</span>
                    <span className="text-rose-400 font-mono text-[8px]">{log.workInput}</span>
                    <span className="text-emerald-400 font-mono text-[8px]">{log.workOutput}</span>
                    <span className="text-amber-400 font-mono text-[8px] font-bold">{log.lostEnergy}</span>
                    <span className="text-emerald-400 font-mono text-[8.5px] font-black">{log.efficiency}</span>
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
