import React, { useState, useEffect } from 'react';
import { Database, Activity, ClipboardCheck, Layers, HelpCircle, RefreshCw } from 'lucide-react';

interface SymbiosisLabProps {
  onComplete: () => void;
}

interface SymbiosisLogEntry {
  id: string;
  relationshipType: string;
  organismA: string;
  effectOnA: string;
  organismB: string;
  effectOnB: string;
  mathematicalModel: string;
  evolutionaryOutcome: string;
  inference: string;
}

export const SymbiosisLab: React.FC<SymbiosisLabProps> = ({ onComplete }) => {
  const [symbiosisType, setSymbiosisType] = useState<'mutualism' | 'commensalism' | 'parasitism'>('mutualism');
  const [partnerA, setPartnerA] = useState<string>('سمكة المهرج Clownfish');
  const [partnerB, setPartnerB] = useState<string>('شقائق النعمان Anemone');
  const [benefitA, setBenefitA] = useState<string>('تحصل على حماية ممتازة وطعام');
  const [benefitB, setBenefitB] = useState<string>('تحصل على تنظيف وجذب فرائس');
  const [measurementLog, setMeasurementLog] = useState<Array<SymbiosisLogEntry>>([]);

  useEffect(() => {
    if (symbiosisType === 'mutualism') {
      setPartnerA('سمكة المهرج Clownfish');
      setPartnerB('شقائق النعمان Anemone');
      setBenefitA('ملاذ محمي قرون شقائق النعمان السامة.');
      setBenefitB('حراسة وتنظيف من فضلات الطحالب وجذب الأسماك.');
    } else if (symbiosisType === 'commensalism') {
      setPartnerA('سمك الرمورا Remora');
      setPartnerB('سمك القرش Shark');
      setBenefitA('تلتصق بالقرش للتنقل مجاناً والتهام الفتات.');
      setBenefitB('لا تتأثر (لا تستفيد ولا تتضرر كلياً).');
    } else {
      setPartnerA('القراد الطفيلي Ticks');
      setPartnerB('الماشية والحيوانات Cow');
      setBenefitA('يمتص الدماء ويتغذى عليها بنشاط للتكاثر.');
      setBenefitB('هزال وفقر دم حاد ونقل أمراض وفيروسات تالفة.');
    }
  }, [symbiosisType]);

  const handleLogData = () => {
    let typeArabic = "🤝 تبادل منفعة / تقايض";
    let math = "(+/+) كلاهما رابح";
    let outcome = "تطور مشترك وتكافل إجباري بقائي";
    let inf = "سمكة المهرج تحصل على حماية فائقة من شقائق النعمان، وبالمقابل تجذب فرائس وتنظف قرونها السامة.";

    if (symbiosisType === 'commensalism') {
      typeArabic = "🦈 تعايش غذائي";
      math = "(+/0) مستفيد وحيادي";
      outcome = "علاقة حرة تيسر الحصول على القوت";
      inf = "تلتصق الرمورا بجسد القرش للتنقل الآمن المجاني والتهام الفضلات، دون إفادته أو إلحاق الضرر به.";
    } else if (symbiosisType === 'parasitism') {
      typeArabic = "🦟 تطفل خارجي ضار";
      math = "(+/-) مستفيد ومتضرر";
      outcome = "إهلاك مستمر للعائل لضمان تغذية الطفيل";
      inf = "يمتص القراد دماء الماشية مسبباً فقر دم ونقل الميكروبات الممرضة المهلكة للخلايا الحيوية.";
    }

    const newEntry: SymbiosisLogEntry = {
      id: Math.random().toString(36).substr(2, 9),
      relationshipType: typeArabic,
      organismA: partnerA,
      effectOnA: "مستفيد (+)",
      organismB: partnerB,
      effectOnB: symbiosisType === 'mutualism' ? "مستفيد (+)" : symbiosisType === 'commensalism' ? "متعادل (0)" : "متضرر (-)",
      mathematicalModel: math,
      evolutionaryOutcome: outcome,
      inference: inf
    };

    setMeasurementLog(current => {
      if (!current.some(item => item.relationshipType === newEntry.relationshipType)) {
        const nextLog = [...current, newEntry];
        if (nextLog.length === 3) {
          onComplete();
        }
        return nextLog;
      }
      return current;
    });
  };

  const handleResetLab = () => {
    setSymbiosisType('mutualism');
    setMeasurementLog([]);
  };

  return (
    <div className="space-y-4 w-full text-right bg-[#141813] p-5 rounded-2xl border border-[#4A6741]/30 shadow-2xl" id="lab-symbiosis">
      
      {/* ترويسة التجربة */}
      <div className="flex items-center gap-3 border-b border-[#4A6741]/30 pb-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#4A6741]/40 to-emerald-900/20 flex items-center justify-center border border-[#4A6741]/40 shadow-inner">
          <span className="text-2xl text-emerald-400">🤝</span>
        </div>
        <div>
          <h4 className="text-sm font-black text-emerald-400 tracking-wide">التحليل المعملي للشبكات والعلاقات التكافلية المتبادلة بين الكائنات الحية</h4>
          <p className="text-[11px] text-slate-400">حلل الفروق الرياضية والتطورية بين أنماط التفاعل البيئي: التقايض (+/+)، والتعايش (+/0)، والتطفل (+/-)، وراقب أثرها الفوري على توازن العشيرة.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        
        {/* اللوحة اليمنى */}
        <div className="lg:col-span-5 bg-[#1A2219] p-4 rounded-xl border border-[#4A6741]/20 flex flex-col justify-between gap-4 shadow-lg">
          <div className="space-y-4">
            
            <h5 className="text-xs font-bold text-slate-400 border-b border-[#4A6741]/10 pb-1.5 flex items-center gap-1 justify-end">
              ⚙️ لوحة تفعيل وتحليل أنماط التفاعل الحيوي
            </h5>

            {/* Select Symbiosis Type */}
            <div className="space-y-1.5">
              <span className="text-[11px] text-[#A3B899] font-bold block">🤝 اختر نمط العلاقة البيئية:</span>
              <div className="flex flex-col gap-1.5">
                {[
                  { id: 'mutualism', name: '🤝 تقايض / تبادل منفعة (+/+)' },
                  { id: 'commensalism', name: '🦈 تعايش / مستفيد ومتعادل (+/0)' },
                  { id: 'parasitism', name: '🦟 تطفل خارجي / مستفيد ومتضرر (+/-)' }
                ].map((rel) => (
                  <button
                    key={rel.id}
                    type="button"
                    onClick={() => setSymbiosisType(rel.id as any)}
                    className={`py-2.5 px-3 rounded-xl text-xs font-black text-right transition-all flex justify-between items-center border ${
                      symbiosisType === rel.id
                        ? 'bg-gradient-to-r from-amber-600 to-amber-500 text-slate-950 border-amber-400 shadow-md scale-[1.02]'
                        : 'bg-[#0F140E] text-slate-300 border-slate-900 hover:text-slate-100'
                    }`}
                  >
                    <span>{rel.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* تفاصيل التفاعل الحالية */}
            <div className="bg-[#0F140E] p-3 rounded-xl border border-[#4A6741]/10 space-y-2 text-xs">
              <div className="flex justify-between border-b border-slate-900 pb-1 text-[11px]">
                <span className="text-sky-400 font-bold">{partnerA}:</span>
                <span className="text-slate-300">{benefitA}</span>
              </div>
              <div className="flex justify-between text-[11px]">
                <span className="text-emerald-400 font-bold">{partnerB}:</span>
                <span className="text-slate-300">{benefitB}</span>
              </div>
            </div>

            {/* أزرار التجربة */}
            <div className="pt-1 flex gap-2">
              <button
                type="button"
                onClick={handleLogData}
                className="flex-1 bg-[#1e293b] hover:bg-[#334155] text-slate-100 text-xs font-black py-3 rounded-xl transition border border-slate-800 shadow-md flex items-center justify-center gap-1"
              >
                رصد وحفظ العلاقة بالكراسة 📊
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
              <ClipboardCheck className="w-3.5 h-3.5 text-emerald-400" /> كراسة رصد الأنماط البيئية:
            </span>
            <div className="flex justify-between items-center bg-slate-950 p-2 rounded border border-slate-900 font-sans text-[11px]">
              <span>الأنماط المرصودة:</span>
              <span className="text-emerald-400 font-bold">{measurementLog.length} / ٣ علاقات بيئية</span>
              {measurementLog.length === 3 ? (
                <span className="text-emerald-400 font-bold">✔️ مكتمل ومقيد</span>
              ) : (
                <span className="text-amber-400">قيد الرصد والمقارنة</span>
              )}
            </div>
          </div>

        </div>

        {/* مسرح التفاعل الحيوي بالـ SVG ثلاثي الأبعاد المضيء */}
        <div className="lg:col-span-7 bg-[#0D110C] p-4 rounded-xl border border-[#4A6741]/20 flex flex-col justify-between gap-4 shadow-inner relative overflow-hidden min-h-[380px]">
          
          <div className="relative w-full h-72 bg-gradient-to-b from-[#040604] via-[#091107] to-[#111610] rounded-xl border border-[#212B1E] overflow-hidden flex items-center justify-center shadow-2xl">
            
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 300 240" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* حوض بيئي زجاجي ثلاثي الأبعاد */}
              <rect x="30" y="40" width="240" height="170" fill="none" stroke="#475569" strokeWidth="2" opacity="0.6" rx="6" />
              <line x1="30" y1="50" x2="270" y2="50" stroke="#475569" strokeWidth="1" opacity="0.4" />

              {/* MUTUALISM: Clownfish & Sea Anemone */}
              {symbiosisType === 'mutualism' && (
                <g>
                  {/* شقائق النعمان مجسمة وردية الفتيل */}
                  <g transform="translate(150, 160)">
                    <ellipse cx="0" cy="20" rx="35" ry="10" fill="#db2777" />
                    {/* لوامس وردية سامة */}
                    <path d="M -25,20 C -35,-20 -20,-20 -25,20" stroke="#ec4899" strokeWidth="3.5" strokeLinecap="round" />
                    <path d="M -15,20 C -25,-30 -10,-30 -15,20" stroke="#f43f5e" strokeWidth="4" strokeLinecap="round" />
                    <path d="M 0,20 C 0,-40 10,-40 0,20" stroke="#db2777" strokeWidth="4.5" strokeLinecap="round" className="animate-bounce" />
                    <path d="M 15,20 C 10,-30 25,-30 15,20" stroke="#f43f5e" strokeWidth="4" strokeLinecap="round" />
                    <path d="M 25,20 C 20,-25 35,-25 25,20" stroke="#ec4899" strokeWidth="3.5" strokeLinecap="round" />
                    <text x="0" y="30" fill="#f43f5e" fontSize="6.5" fontWeight="bold" textAnchor="middle">شقائق النعمان (مستفيد +)</text>
                  </g>

                  {/* سمكة المهرج الملونة المخططة بالبرتقالي والأبيض تسبح بين اللوامس */}
                  <g transform="translate(150, 110)">
                    <g className="animate-bounce" style={{ animationDuration: '4s' }}>
                      <ellipse cx="0" cy="0" r="14" fill="#f97316" />
                      <ellipse cx="-15" cy="0" rx="8" ry="4" fill="#f97316" /> {/* ذيل */}
                      {/* خطوط بيضاء مميزة */}
                      <rect x="-4" y="-12" width="4" height="24" fill="#ffffff" />
                      <rect x="4" y="-8" width="3" height="16" fill="#ffffff" />
                      <circle cx="8" cy="-3" r="2" fill="#000000" />
                      <text x="0" y="-16" fill="#fb923c" fontSize="6" fontWeight="bold" textAnchor="middle">سمكة المهرج (مستفيد +)</text>
                    </g>
                  </g>

                  {/* تواصل وتبادل إيجابي هائل */}
                  <circle cx="150" cy="135" r="30" stroke="#10b981" strokeWidth="1" strokeDasharray="3,3" opacity="0.5" className="animate-ping" />
                  <text x="150" y="55" fill="#10b981" fontSize="7" fontWeight="bold" textAnchor="middle">تقايض بقائي متبادل (+/+)</text>
                </g>
              )}

              {/* COMMENSALISM: Shark & Remora */}
              {symbiosisType === 'commensalism' && (
                <g>
                  {/* سمك القرش الكبير الرمادي */}
                  <g transform="translate(150, 100)" className="animate-pulse">
                    <ellipse cx="0" cy="0" rx="45" ry="16" fill="#64748b" />
                    <polygon points="5,15 25,30 35,5" fill="#475569" /> {/* زعانف */}
                    <polygon points="-40,-5 -55,10 -55,-10" fill="#475569" /> {/* ذنب */}
                    <circle cx="30" cy="-5" r="2.5" fill="#0f172a" />
                    <text x="0" y="-22" fill="#94a3b8" fontSize="6.5" fontWeight="bold" textAnchor="middle">سمك القرش (لا يتأثر 0)</text>
                  </g>

                  {/* سمكة الرمورا الصغيرة الملتصقة تحت بطن القرش */}
                  <g transform="translate(150, 125)">
                    <ellipse cx="0" cy="0" rx="14" ry="4" fill="#334155" />
                    <polygon points="-12,-2 -18,2 -18,-2" fill="#1e293b" />
                    <text x="0" y="10" fill="#cbd5e1" fontSize="5.5" fontWeight="bold" textAnchor="middle">سمكة الرمورا (مستفيد +)</text>
                  </g>

                  {/* جزيئات فضلات اللحم المتناثرة للرمورا */}
                  <circle cx="120" cy="115" r="1.5" fill="#eab308" />
                  <circle cx="125" cy="118" r="2" fill="#eab308" />
                  <text x="150" y="55" fill="#38bdf8" fontSize="7" fontWeight="bold" textAnchor="middle">تعايش غذائي وتنقلي آمن (+/0)</text>
                </g>
              )}

              {/* PARASITISM: Ticks & Livestock host */}
              {symbiosisType === 'parasitism' && (
                <g>
                  {/* العائل: ثديي دافئ (بقرة أو ثور رمزي) */}
                  <g transform="translate(130, 110)">
                    <ellipse cx="0" cy="10" rx="35" ry="20" fill="#b45309" opacity="0.6" />
                    <ellipse cx="-30" cy="0" rx="12" ry="12" fill="#78350f" opacity="0.8" />
                    {/* عيون حزينة */}
                    <line x1="-34" y1="0" x2="-28" y2="0" stroke="#ef4444" strokeWidth="1.5" />
                    <text x="0" y="-18" fill="#fca5a5" fontSize="6.5" fontWeight="bold" textAnchor="middle">الماشية العائل (متضرر -)</text>
                  </g>

                  {/* الطفيل: حشرة القراد المنتفخة على جلد الظهر */}
                  <g transform="translate(150, 95)">
                    <g className="animate-bounce" style={{ animationDuration: '2s' }}>
                      <ellipse cx="0" cy="0" rx="7" ry="5" fill="#7f1d1d" stroke="#ef4444" strokeWidth="0.5" />
                      <line x1="-3" y1="4" x2="-5" y2="7" stroke="#000000" strokeWidth="1" />
                      <line x1="3" y1="4" x2="5" y2="7" stroke="#000000" strokeWidth="1" />
                      <text x="0" y="-10" fill="#f87171" fontSize="5.5" fontWeight="bold" textAnchor="middle">القراد الطفيلي (مستفيد +)</text>
                    </g>
                  </g>

                  {/* قطرات دم حمراء متوهجة تنسحب من العائل للقراد */}
                  <g className="animate-pulse">
                    <circle cx="145" cy="102" r="1.5" fill="#ef4444" />
                    <circle cx="148" cy="100" r="1.2" fill="#ef4444" />
                  </g>
                  <text x="150" y="55" fill="#f43f5e" fontSize="7" fontWeight="bold" textAnchor="middle">تطفل خارجي ضار وممرض (+/-)</text>
                </g>
              )}

            </svg>

            {/* تفاصيل العلاقات التكافلية */}
            <div className="absolute bottom-3 right-3 bg-slate-950/80 px-2 py-1 rounded-xl border border-slate-800 flex items-center gap-1">
              <span className="text-[9px] text-emerald-400 font-bold">الديناميكا البيئية: العلاقات هي شبكة تماسك الأمان التطوري للمجموعات الحيوية</span>
            </div>

          </div>

          {/* التفسير العلمي الكلي */}
          <div className="w-full bg-[#111610] p-3 rounded-xl border border-[#4A6741]/10 text-center text-xs shadow-md font-semibold text-amber-300 leading-normal">
            {measurementLog.length === 0 ? (
              "💡 توجيه الملاحظة: اختر أحد أشكال التكافلية الحية، ثم اضغط حفظ وتدوين لمقارنتها رياضياً وتطورياً بالكراسة."
            ) : (
              <p className="text-[11px] leading-relaxed">
                📊 برهان التماسك الحيوي: علاقة 
                <span className="text-white font-mono font-bold mx-1">{symbiosisType === 'mutualism' ? 'المقايضة وتبادل المنفعة' : symbiosisType === 'commensalism' ? 'التعايش الغذائي' : 'التطفل الخارجي الممرض'}</span>، 
                تصاغ رياضياً بهيئة <span className="text-cyan-400 font-mono font-black mx-1">{symbiosisType === 'mutualism' ? '(+/+)' : symbiosisType === 'commensalism' ? '(+/0)' : '(+/-)'}</span>. 
                {symbiosisType === 'mutualism' 
                  ? "وتكشف كراسة التحليل أن كلا الكائنين يعتمد بقائياً على رفيقه لتوفير حماية وخدمة ضرورية يتعذر نيلها منفرداً." 
                  : symbiosisType === 'commensalism' 
                  ? "وتثبت النتائج استفادة الرمورا التامة بينما لا يتكبد القرش أي هدر للطاقة أو تآكل بنيوي نتيجة الالتصاق والرفقة." 
                  : "ويؤكد هذا التفاعل استنزاف الطفيل لطاقة وخلايا الماشية، مسبباً لها ضعفاً مميتاً قد يعرضها للفناء السريع."}
              </p>
            )}
          </div>

          {/* جدول كراسة رصد الأنشطة */}
          <div className="w-full pt-1 border-t border-slate-800/80">
            <span className="text-[10px] text-slate-400 font-bold block mb-1 flex items-center gap-1 justify-end">
              <Database className="w-3 h-3 text-emerald-400" /> جدول رصد كراسة أنماط العلاقات والتوازن التكافلي المشترك
            </span>
            <div className="max-h-24 overflow-y-auto text-[8px] font-mono border border-slate-900 rounded-lg bg-slate-950 p-1 shadow-inner">
              <div className="grid grid-cols-8 text-slate-500 pb-0.5 border-b border-slate-900 font-bold text-center">
                <span>نمط العلاقة البيئية</span>
                <span>الكائن الأول (A)</span>
                <span>أثر الكائن A</span>
                <span>الكائن الثاني (B)</span>
                <span>أثر الكائن B</span>
                <span>الموديل الرياضي</span>
                <span>النتيجة التطورية</span>
                <span>الاستدلال الميكانيكي</span>
              </div>
              {measurementLog.length === 0 ? (
                <div className="text-center py-2 text-slate-600 font-sans font-medium text-[9px]">لم يتم تسجيل علاقات تكافلية بعد. غير التفاعل واضغط حفظ لتدوين المخرجات.</div>
              ) : (
                measurementLog.map((log) => (
                  <div key={log.id} className="grid grid-cols-8 text-center text-slate-300 py-1 border-b border-slate-900/30 items-center font-sans font-semibold">
                    <span className="text-amber-400 font-bold text-[8.5px]">{log.relationshipType}</span>
                    <span className="text-cyan-400 text-[8px]">{log.organismA}</span>
                    <span className="text-slate-400 font-mono text-[8px]">{log.effectOnA}</span>
                    <span className="text-rose-400 font-mono text-[8px]">{log.organismB}</span>
                    <span className="text-emerald-400 font-mono text-[8px] font-black">{log.effectOnB}</span>
                    <span className="text-amber-400 text-[8px]">{log.mathematicalModel}</span>
                    <span className="text-slate-400 text-[7.5px] truncate px-0.5" title={log.evolutionaryOutcome}>{log.evolutionaryOutcome}</span>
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
