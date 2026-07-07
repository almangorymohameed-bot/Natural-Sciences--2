import React, { useState, useEffect } from 'react';
import { Database, Activity, ClipboardCheck, Layers, HelpCircle, RefreshCw } from 'lucide-react';

interface TrophicCascadeLabProps {
  onComplete: () => void;
}

interface CascadeLogEntry {
  id: string;
  keystoneStatus: string;
  urchinDensity: string;
  kelpCanopyHealth: string;
  biodiversityIndex: string;
  seafloorCondition: string;
  cascadeState: string;
  inference: string;
}

export const TrophicCascadeLab: React.FC<TrophicCascadeLabProps> = ({ onComplete }) => {
  const [ottersPresent, setOttersPresent] = useState<boolean>(true);
  const [urchinPopulation, setUrchinPopulation] = useState<number>(15); // Urchins per m²
  const [kelpDensity, setKelpDensity] = useState<number>(92); // % Kelp forest health
  const [isSimulating, setIsSimulating] = useState<boolean>(false);
  const [measurementLog, setMeasurementLog] = useState<Array<CascadeLogEntry>>([]);

  useEffect(() => {
    // ميكانيكية الشلال الغذائي ص ١١٦ - ١٢٠
    // قضاعة البحر (نوع مفتاحي) تلتهم القنافذ. غيابها يفجر أعداد القنافذ لتلتهم الأعشاب المائية
    let targetUrchins = ottersPresent ? 15 : 95;
    let targetKelp = ottersPresent ? 92 : 4;

    setUrchinPopulation(targetUrchins);
    setKelpDensity(targetKelp);
  }, [ottersPresent]);

  const handleSimulateCascade = () => {
    setIsSimulating(true);

    setTimeout(() => {
      setIsSimulating(false);

      // تدوين فوري للنتائج ص ١١٦
      const bioIndex = ottersPresent ? "ممتاز جداً (أكثر من ١٥٠ نوعاً)" : "فقير جداً (فصائل منقرضة)";
      const floorState = ottersPresent ? "قاع متوازن غني بالمغذيات" : "صحراء قنافذ قاحلة (Urchin Barren)";
      const cascadeName = ottersPresent ? "توازن طبيعي مستقر ص١١٦" : "شلال غذائي هابط مدمر ص١١٦";

      const newEntry: CascadeLogEntry = {
        id: Math.random().toString(36).substr(2, 9),
        keystoneStatus: ottersPresent ? "موجودة ونشطة 🦦" : "مستبعدة / منقرضة ❌",
        urchinDensity: `${urchinPopulation} فرد/م²`,
        kelpCanopyHealth: `${kelpDensity}٪ (سليمة خضراء)`,
        biodiversityIndex: bioIndex,
        seafloorCondition: floorState,
        cascadeState: cascadeName,
        inference: ottersPresent 
          ? "القضاعة تضبط نمو قنافذ البحر، مما يسمح لغابات الأعشاب البحرية بالنمو الهائل وتوفير مأوى لمئات الكائنات ص١١٦"
          : "الغياب الكلي للقضاعة أطلق عنان القنافذ لرعي والتهام جذور غابات الأعشاب المائية بالكامل، محولاً القاع لصحراء ميتة ص١١٦"
      };

      setMeasurementLog(current => {
        if (!current.some(item => item.keystoneStatus === newEntry.keystoneStatus)) {
          const nextLog = [...current, newEntry];
          if (nextLog.length === 2) {
            onComplete();
          }
          return nextLog;
        }
        return current;
      });
    }, 1500);
  };

  const handleResetLab = () => {
    setOttersPresent(true);
    setIsSimulating(false);
    setUrchinPopulation(15);
    setKelpDensity(92);
    setMeasurementLog([]);
  };

  return (
    <div className="space-y-4 w-full text-right bg-[#141813] p-5 rounded-2xl border border-[#4A6741]/30 shadow-2xl" id="lab-trophic-cascade">
      
      {/* ترويسة التجربة ص ١١٦ - ١٢٠ */}
      <div className="flex items-center gap-3 border-b border-[#4A6741]/30 pb-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#4A6741]/40 to-emerald-900/20 flex items-center justify-center border border-[#4A6741]/40 shadow-inner">
          <span className="text-2xl text-emerald-400">🦦</span>
        </div>
        <div>
          <h4 className="text-sm font-black text-emerald-400 tracking-wide">نمذجة الشلال الغذائي لغابات الأعشاب البحرية والنوع المفتاحي (ص ١١٦)</h4>
          <p className="text-[11px] text-slate-400">تحقق ميكانيكياً من تماسك النظام البيئي تحت تأثير "النوع المفتاحي ص ١١٦" (قضاعة البحر)، وكيف يسبب غيابها تفجر قنافذ البحر وتدمير غابات الأعشاب بالكامل.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        
        {/* اللوحة اليمنى */}
        <div className="lg:col-span-5 bg-[#1A2219] p-4 rounded-xl border border-[#4A6741]/20 flex flex-col justify-between gap-4 shadow-lg">
          <div className="space-y-4">
            
            <h5 className="text-xs font-bold text-slate-400 border-b border-[#4A6741]/10 pb-1.5 flex items-center gap-1 justify-end">
              ⚙️ لوحة محاكاة وتتبع النوع المفتاحي والشلال البيئي
            </h5>

            {/* Toggle Keystone Species */}
            <div className="flex items-center justify-between bg-[#0F140E] p-3 rounded-xl border border-slate-900">
              <span className="text-[11px] text-[#A3B899] font-bold">حالة قضاعة البحر (Keystone Species) 🦦:</span>
              <button
                type="button"
                onClick={() => setOttersPresent(!ottersPresent)}
                disabled={isSimulating}
                className={`py-2 px-4 rounded-full text-[10px] font-black transition-all border ${
                  ottersPresent
                    ? 'bg-gradient-to-r from-emerald-700 to-emerald-600 text-white border-emerald-400'
                    : 'bg-gradient-to-r from-rose-700 to-rose-600 text-white border-rose-400'
                }`}
              >
                {ottersPresent ? 'موجودة ونشطة ص١١٦ 🟢' : 'مستبعدة / منقرضة ⚠️'}
              </button>
            </div>

            {/* الإحصاءات الفورية للمسرح البحري */}
            <div className="bg-[#0F140E] p-3 rounded-xl border border-[#4A6741]/10 space-y-2.5 text-xs text-slate-300">
              <span className="text-[10px] text-emerald-400 font-bold block border-b border-slate-900/50 pb-1 flex items-center gap-1 justify-end">
                📊 التعداد السكاني تحت الماء ص١١٦
              </span>

              <div className="flex justify-between items-center">
                <span>كثافة قنافذ البحر (🌑):</span>
                <span className={`font-mono font-black ${ottersPresent ? 'text-sky-400' : 'text-rose-400 text-sm'}`}>
                  {urchinPopulation} فرد / م²
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span>سلامة غابات الكيلب والأعشاب البحرية:</span>
                <span className={`font-mono font-black ${ottersPresent ? 'text-green-400 text-sm' : 'text-rose-500 font-bold'}`}>
                  {kelpDensity}٪ {ottersPresent ? '(سليمة خضراء)' : '(إبادة تامة)'}
                </span>
              </div>
            </div>

            {/* أزرار التجربة */}
            <div className="pt-1 flex gap-2">
              <button
                type="button"
                onClick={handleSimulateCascade}
                disabled={isSimulating}
                className={`flex-1 py-3 px-2 rounded-xl text-xs font-black transition-all border flex items-center justify-center gap-1.5 ${
                  isSimulating
                    ? 'bg-slate-900 border-slate-800 text-slate-500 animate-pulse'
                    : 'bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white border-emerald-400 shadow-md'
                }`}
              >
                <span>{isSimulating ? 'حساب الشلال الغذائي...' : 'تنشيط المحاكاة البيئية للمحيط ص١١٦ ⏱️'}</span>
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
              <ClipboardCheck className="w-3.5 h-3.5 text-emerald-400" /> كراسة أبحاث السلاسل والشبكات ص ١١٦:
            </span>
            <div className="flex justify-between items-center bg-slate-950 p-2 rounded border border-slate-900 font-sans text-[11px]">
              <span>المدونات الشلالية:</span>
              <span className="text-emerald-400 font-bold">{measurementLog.length} / ٢ سيناريوهات</span>
              {measurementLog.length === 2 ? (
                <span className="text-emerald-400 font-bold">✔️ مكتمل ومقيد ص١١٦</span>
              ) : (
                <span className="text-amber-400">جرب بقاء واستبعاد القضاعة للمقارنة</span>
              )}
            </div>
          </div>

        </div>

        {/* مسرح غابات الأعشاب المائية بالـ SVG ثلاثي الأبعاد */}
        <div className="lg:col-span-7 bg-[#0D110C] p-4 rounded-xl border border-[#4A6741]/20 flex flex-col justify-between gap-4 shadow-inner relative overflow-hidden min-h-[380px]">
          
          <div className="relative w-full h-72 bg-gradient-to-b from-[#040604] via-[#091107] to-[#111610] rounded-xl border border-[#212B1E] overflow-hidden flex items-center justify-center shadow-2xl">
            
            {/* إشعاع مياه البحر الفيروزي أو الباهت المتدني */}
            <div className={`absolute inset-0 transition-all duration-700 ${
              ottersPresent ? 'bg-cyan-500/10' : 'bg-red-950/15'
            }`} />

            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 300 240" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* غابات الأعشاب البحرية الكيلب ص ١١٦ */}
              <g className="transition-all duration-500">
                {ottersPresent ? (
                  // غابات كيلب مورقة متأرجحة
                  <g className="animate-pulse">
                    <path d="M 60,220 C 50,150 90,100 70,40" stroke="#047857" strokeWidth="6" strokeLinecap="round" fill="none" />
                    <path d="M 150,220 C 170,160 130,90 150,30" stroke="#059669" strokeWidth="5.5" strokeLinecap="round" fill="none" />
                    <path d="M 230,220 C 210,140 250,80 230,45" stroke="#10b981" strokeWidth="6.5" strokeLinecap="round" fill="none" />
                    {/* فروع خضراء مورقة */}
                    <circle cx="75" cy="110" r="8" fill="#047857" opacity="0.9" />
                    <circle cx="140" cy="90" r="9" fill="#059669" opacity="0.9" />
                    <circle cx="235" cy="120" r="7" fill="#10b981" opacity="0.9" />
                    <text x="150" y="25" fill="#34d399" fontSize="6.5" fontWeight="bold" textAnchor="middle">غابة أعشاب بحرية سليمة خضراء ص١١٦</text>
                  </g>
                ) : (
                  // غابة ميتة متآكلة تماماً بفعل رعي القنافذ الفائق
                  <g>
                    <path d="M 60,220 Q 55,200 58,190" stroke="#78350f" strokeWidth="4" strokeLinecap="round" fill="none" />
                    <path d="M 150,220 Q 155,205 152,195" stroke="#78350f" strokeWidth="3" strokeLinecap="round" fill="none" />
                    <path d="M 230,220 Q 225,200 228,192" stroke="#78350f" strokeWidth="4" strokeLinecap="round" fill="none" />
                    <text x="150" y="25" fill="#f43f5e" fontSize="6.5" fontWeight="bold" textAnchor="middle">قاع قاحل ميت (صحراء قنافذ Urchin Barren)</text>
                  </g>
                )}
              </g>

              {/* قضاعة البحر اللطيفة (🦦) تسبح في الأعلى */}
              {ottersPresent && (
                <g transform="translate(150, 60)">
                  <g className="animate-bounce" style={{ animationDuration: '3s' }}>
                    <ellipse cx="0" cy="0" rx="14" ry="8" fill="#b45309" />
                    <ellipse cx="14" cy="-4" r="6" fill="#854d0e" /> {/* رأس */}
                    <polygon points="-10,4 -18,10 -16,-2" fill="#78350f" /> {/* ذيل */}
                    <text x="15" y="14" fill="#fbbf24" fontSize="5" fontWeight="black">🦦 قضاعة</text>
                  </g>
                </g>
              )}

              {/* قنافذ البحر الشوكية بالأسفل */}
              <g transform="translate(0, 195)">
                {/* قنفذ ١ */}
                <g transform="translate(60, 15)">
                  <circle cx="0" cy="0" r="6" fill="#1e1b4b" />
                  {/* أشواك سوداء */}
                  <line x1="0" y1="0" x2="-10" y2="-10" stroke="#000000" strokeWidth="1.2" />
                  <line x1="0" y1="0" x2="10" y2="-10" stroke="#000000" strokeWidth="1.2" />
                  <line x1="0" y1="0" x2="0" y2="-12" stroke="#000000" strokeWidth="1.2" />
                </g>

                {/* قنفذ ٢ */}
                <g transform="translate(230, 15)">
                  <circle cx="0" cy="0" r="5" fill="#1e1b4b" />
                  <line x1="0" y1="0" x2="-8" y2="-8" stroke="#000000" strokeWidth="1" />
                  <line x1="0" y1="0" x2="8" y2="-8" stroke="#000000" strokeWidth="1" />
                </g>

                {/* تكاثر انفجاري للقنافذ عند غياب القضاعة ص ١١٦ */}
                {!ottersPresent && (
                  <g className="animate-pulse">
                    {/* قنفذ ٣ */}
                    <g transform="translate(110, 10)">
                      <circle cx="0" cy="0" r="7" fill="#1e1b4b" />
                      <line x1="0" y1="0" x2="-12" y2="-12" stroke="#000000" strokeWidth="1.5" />
                      <line x1="0" y1="0" x2="12" y2="-12" stroke="#000000" strokeWidth="1.5" />
                    </g>
                    {/* قنفذ ٤ */}
                    <g transform="translate(160, 15)">
                      <circle cx="0" cy="0" r="6.5" fill="#1e1b4b" />
                      <line x1="0" y1="0" x2="-10" y2="-10" stroke="#000000" strokeWidth="1.2" />
                      <line x1="0" y1="0" x2="10" y2="-10" stroke="#000000" strokeWidth="1.2" />
                    </g>
                  </g>
                )}
              </g>

            </svg>

            {/* تفاصيل موازنة الشلال الغذائي */}
            <div className="absolute bottom-3 right-3 bg-slate-950/80 px-2 py-1 rounded-xl border border-slate-800 flex items-center gap-1">
              <span className="text-[9px] text-emerald-400 font-bold">الشلال الغذائي ص ١١٦: غياب مفترس القمة يحدث شللاً هابطاً مدمراً للبنية الخضراء للغذاء</span>
            </div>

          </div>

          {/* التفسير العلمي الكلي ص ١١٦ - ١٢٠ */}
          <div className="w-full bg-[#111610] p-3 rounded-xl border border-[#4A6741]/10 text-center text-xs shadow-md font-semibold text-amber-300 leading-normal">
            {measurementLog.length === 0 ? (
              "💡 توجيه الملاحظة ص ١١٦: اختبر حالة بقاء أو استبعاد قضاعة البحر (النوع المفتاحي)، ثم انقر تنشيط المحاكاة لحساب الشلال الغذائي المكتشف ص١١٦."
            ) : (
              <p className="text-[11px] leading-relaxed">
                📊 برهان الشلال الغذائي ص ١١٦: عند رصد الحالة 
                <span className="text-white font-mono font-bold mx-1">{ottersPresent ? 'البيئية الطبيعية المتكاملة' : 'المتدهورة المستبعد فيها المفترس'}</span>، 
                بلغت كثافة القنافذ <span className="text-rose-400 font-mono font-black mx-1">{urchinPopulation} فرد/م²</span> لتسجل سلامة الأعشاب البحرية 
                <span className="text-green-400 font-mono font-black mx-1">{kelpDensity}٪</span>. 
                {ottersPresent 
                  ? "ويبرهن هذا دور قضاعة البحر🦦 (النوع المفتاحي) الحاسم في صيانة التوازن واستدامة الثروة السمكية." 
                  : "ويثبت الكساد البيئي نشوء صحراء القنافذ (Urchin Barren) وفقدان الكفاءة الغذائية للشبكات البحرية ص١١٦."}
              </p>
            )}
          </div>

          {/* جدول كراسة رصد الأنشطة ص ١١٦ */}
          <div className="w-full pt-1 border-t border-slate-800/80">
            <span className="text-[10px] text-slate-400 font-bold block mb-1 flex items-center gap-1 justify-end">
              <Database className="w-3 h-3 text-emerald-400" /> جدول رصد مخرجات كراسة الشلالات الغذائية البحرية ص ١١٦ - ١٢٠
            </span>
            <div className="max-h-24 overflow-y-auto text-[8px] font-mono border border-slate-900 rounded-lg bg-slate-950 p-1 shadow-inner">
              <div className="grid grid-cols-8 text-slate-500 pb-0.5 border-b border-slate-900 font-bold text-center">
                <span>حالة قضاعة البحر ص١١٦</span>
                <span>كثافة قنافذ البحر</span>
                <span>سلامة غابات الكيلب</span>
                <span>مؤشر التنوع الحيوي</span>
                <span>طبيعة القاع البحري</span>
                <span>نمط الشلال الملاحظ</span>
                <span>طائفة العينة ص١١٦</span>
                <span>الاستدلال الميكانيكي ص١١٦</span>
              </div>
              {measurementLog.length === 0 ? (
                <div className="text-center py-2 text-slate-600 font-sans font-medium text-[9px]">لم يتم تسجيل سيناريوهات بعد. غير حالة القضاعة وشغل المحاكاة لحفظ النتائج.</div>
              ) : (
                measurementLog.map((log) => (
                  <div key={log.id} className="grid grid-cols-8 text-center text-slate-300 py-1 border-b border-slate-900/30 items-center font-sans font-semibold">
                    <span className="text-amber-400 font-bold text-[8.5px]">{log.keystoneStatus}</span>
                    <span className="text-cyan-400 text-[8px]">{log.urchinDensity}</span>
                    <span className="text-slate-400 font-mono text-[8px]">{log.kelpCanopyHealth}</span>
                    <span className="text-rose-400 font-mono text-[8px]">{log.biodiversityIndex}</span>
                    <span className="text-emerald-400 font-mono text-[8px] font-black">{log.seafloorCondition}</span>
                    <span className="text-amber-400 text-[8px]">{log.cascadeState}</span>
                    <span className="text-slate-400 text-[8px]">غابات مائية مالح</span>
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
