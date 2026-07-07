import React, { useState, useEffect } from 'react';
import { Database, Activity, ClipboardCheck, Layers, HelpCircle, RefreshCw, Sun } from 'lucide-react';

interface ReptileAdaptationLabProps {
  onComplete: () => void;
}

interface ReptileLogEntry {
  id: string;
  speciesClass: string;
  heartChambers: string;
  ambientTemp: string;
  heatLampStatus: string;
  bloodTemp: string;
  metabolicActivity: string;
  inference: string;
}

export const ReptileAdaptationLab: React.FC<ReptileAdaptationLabProps> = ({ onComplete }) => {
  const [reptileType, setReptileType] = useState<'lizard' | 'crocodile'>('lizard');
  const [ambientTemp, setAmbientTemp] = useState<number>(15); // °C
  const [heatLamp, setHeatLamp] = useState<boolean>(false);
  const [activityScore, setActivityScore] = useState<number>(0);
  const [measurementLog, setMeasurementLog] = useState<Array<ReptileLogEntry>>([]);
  const [activeViewTab, setActiveViewTab] = useState<'basking' | 'heart'>('basking');

  const calculatedBloodTemp = ambientTemp + (heatLamp ? 15 : 0);

  useEffect(() => {
    // درجة النشاط الأيضي تبلغ ذروتها بين ٣٠ - ٣٨ مئوية للزواحف
    let score = 10;
    if (calculatedBloodTemp >= 30 && calculatedBloodTemp <= 38) {
      score = 100;
    } else if (calculatedBloodTemp >= 20 && calculatedBloodTemp < 30) {
      score = 50;
    } else if (calculatedBloodTemp > 38 && calculatedBloodTemp <= 45) {
      score = 40; // ارتفاع مجهد
    } else {
      score = 10; // خمول وتصلب
    }
    setActivityScore(score);

    if (score === 100) {
      onComplete();
    }
  }, [ambientTemp, heatLamp, calculatedBloodTemp, onComplete]);

  const handleLogData = () => {
    const isSuccess = activityScore === 100;
    const newEntry: ReptileLogEntry = {
      id: Math.random().toString(36).substr(2, 9),
      speciesClass: reptileType === 'lizard' ? 'حرباء يمنية (سحلية ص٧٣)' : 'تمساح النيل العظيم (ص٧٤)',
      heartChambers: reptileType === 'lizard' ? '٣ غرف (بطين واحد شبه مقسم)' : '٤ غرف كاملة الفصل ص٧٤',
      ambientTemp: `${ambientTemp}°م`,
      heatLampStatus: heatLamp ? 'مضاءة (تدفئة شمسية)' : 'منطفئة (ظل معتم)',
      bloodTemp: `${calculatedBloodTemp}°م`,
      metabolicActivity: isSuccess ? '١٠٠٪ (نشاط خلوي مثالي)' : `${activityScore}٪ (خمول كلي)`,
      inference: reptileType === 'lizard'
        ? 'بطين السحلية غير الكامل يسمح باختلاط يسير للدم، بينما يضمن تشمس الجلد حيوية حركتها ص٧٣'
        : 'الحاجز الكامل لقلب التمساح يفصل الدوران الرئوي كلياً لرفع كفاءة تزويد العضلات ص٧٤'
    };

    if (!measurementLog.some(item => item.speciesClass === newEntry.speciesClass && item.bloodTemp === newEntry.bloodTemp)) {
      setMeasurementLog([...measurementLog, newEntry]);
    }
  };

  const handleResetLab = () => {
    setReptileType('lizard');
    setAmbientTemp(15);
    setHeatLamp(false);
    setMeasurementLog([]);
  };

  return (
    <div className="space-y-4 w-full text-right bg-[#141813] p-5 rounded-2xl border border-[#4A6741]/30 shadow-2xl" id="lab-reptile-adaptation">
      
      {/* ترويسة التجربة ص ٧٣ */}
      <div className="flex items-center gap-3 border-b border-[#4A6741]/30 pb-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#4A6741]/40 to-emerald-900/20 flex items-center justify-center border border-[#4A6741]/40 shadow-inner">
          <span className="text-2xl text-emerald-400">🦎</span>
        </div>
        <div>
          <h4 className="text-sm font-black text-emerald-400 tracking-wide">التحقيق الحراري وتشريح حجرات قلب الزواحف (ص ٧٣ - ص ٧٤)</h4>
          <p className="text-[11px] text-slate-400">افحص آلية "متغير درجة الحرارة" (الدم البارد ص ٧٣) وكيف يتكيف الزاحف سلوكياً بالتشمس، وقارن تقسيم حاجز قلب التماسيح الرباعي ص ٧٤ بالقلب ثلاثي التجاويف للسحالي.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        
        {/* اللوحة اليمنى */}
        <div className="lg:col-span-5 bg-[#1A2219] p-4 rounded-xl border border-[#4A6741]/20 flex flex-col justify-between gap-4 shadow-lg">
          <div className="space-y-4">
            
            <h5 className="text-xs font-bold text-slate-400 border-b border-[#4A6741]/10 pb-1.5 flex items-center gap-1 justify-end">
              ⚙️ لوحة معايرة البيئة الحرارية وبنية الدوران
            </h5>

            {/* Reptile Class Selector */}
            <div>
              <span className="text-[11px] text-[#A3B899] font-bold block mb-1.5">🦎 نوع كائن الدراسة المنهجي ص ٧٣:</span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => { setReptileType('lizard'); setActiveViewTab('basking'); }}
                  className={`py-2 rounded-xl text-xs font-black transition-all border text-center ${
                    reptileType === 'lizard'
                      ? 'bg-gradient-to-r from-emerald-700 to-emerald-600 text-white border-emerald-400 shadow-md'
                      : 'bg-[#0F140E] text-slate-300 border-slate-900 hover:text-slate-100'
                  }`}
                >
                  سحلية برية (٣ حجرات ص٧٣)
                </button>

                <button
                  type="button"
                  onClick={() => { setReptileType('crocodile'); setActiveViewTab('basking'); }}
                  className={`py-2 rounded-xl text-xs font-black transition-all border text-center ${
                    reptileType === 'crocodile'
                      ? 'bg-gradient-to-r from-emerald-700 to-emerald-600 text-white border-emerald-400 shadow-md'
                      : 'bg-[#0F140E] text-slate-300 border-slate-900 hover:text-slate-100'
                  }`}
                >
                  تمساح نيلى (٤ حجرات ص٧٤)
                </button>
              </div>
            </div>

            {/* Ambient Temp slider */}
            <div>
              <div className="flex justify-between items-center text-xs mb-1">
                <span className="text-slate-300">❄️ حرارة الهواء الخارجي للقفص:</span>
                <span className="text-cyan-400 font-mono font-black">{ambientTemp}°م</span>
              </div>
              <input
                type="range"
                min="5"
                max="30"
                step="5"
                value={ambientTemp}
                onChange={(e) => setAmbientTemp(Number(e.target.value))}
                className="w-full accent-amber-500 h-1.5 bg-slate-950 rounded cursor-pointer"
              />
            </div>

            {/* Heat Lamp Toggle Button */}
            <div>
              <button
                type="button"
                onClick={() => setHeatLamp(!heatLamp)}
                className={`w-full py-2.5 rounded-xl text-xs font-black border transition-all flex items-center justify-between px-3 ${
                  heatLamp
                    ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 border-amber-400 shadow-md animate-pulse'
                    : 'bg-[#0F140E] text-amber-400 border-slate-900 hover:bg-slate-900'
                }`}
              >
                <span className="flex items-center gap-1.5">
                  <Sun className={`w-4 h-4 ${heatLamp ? 'animate-spin' : ''}`} />
                  <span>مصباح شمس تدفئة القفص ص ٧٣</span>
                </span>
                <span>{heatLamp ? 'مفتوح (تدفئة)' : 'مغلق (سكون)'}</span>
              </button>
            </div>

            {/* تدوين ورصد البيانات */}
            <div className="pt-1 flex gap-2">
              <button
                type="button"
                onClick={handleLogData}
                className="flex-1 bg-[#1e293b] hover:bg-[#334155] border border-slate-800 text-slate-100 text-xs font-black py-3 rounded-xl transition-all shadow-md flex items-center justify-center gap-1"
              >
                رصد تجربة الحرارة والقلب بالكراسة ص ٧٤ 📋
              </button>

              <button
                type="button"
                onClick={handleResetLab}
                className="p-3 bg-[#0F140E] border border-slate-900 rounded-xl text-slate-400 hover:text-slate-200 transition"
              >
                <RefreshCw className="h-4 w-4" />
              </button>
            </div>

          </div>

          {/* التقدم والتقييم */}
          <div className="bg-[#0F140E] p-3 rounded-xl border border-[#4A6741]/10 text-xs text-slate-300 space-y-2">
            <span className="text-[10px] text-slate-400 font-bold block mb-1 flex items-center gap-1 justify-end">
              <ClipboardCheck className="w-3.5 h-3.5 text-emerald-400" /> كراسة رصد الأيض ص ٧٣:
            </span>
            <div className="flex justify-between items-center bg-slate-950 p-2 rounded border border-slate-900 font-sans text-[11px]">
              <span>حرارة دم الكائن الحالي: <strong className="text-white font-mono">{calculatedBloodTemp}°م</strong></span>
              <span>الأيض والنشاط: <strong className="text-amber-400 font-mono">{activityScore}٪</strong></span>
              {activityScore === 100 ? (
                <span className="text-emerald-400 font-bold">✔️ حرارة مثالية ص٧٣</span>
              ) : (
                <span className="text-rose-400">تدفئة مطلوبة (٣٠-٣٨م)</span>
              )}
            </div>
          </div>

        </div>

        {/* مسرح المحاكاة بالـ SVG والتبويبات التفاعلية */}
        <div className="lg:col-span-7 bg-[#0D110C] p-4 rounded-xl border border-[#4A6741]/20 flex flex-col justify-between gap-4 shadow-inner relative overflow-hidden min-h-[410px]">
          
          {/* تبويبات المنظور التوضيحي للدرس ص ٧٣ - ٧٤ */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#4A6741]/20 pb-2.5">
            <span className="text-[11px] text-amber-400 font-bold flex items-center gap-1">
              🔬 منظور الفحص ص ٧٣ - ٧٤:
            </span>
            <div className="flex gap-1">
              <button
                type="button"
                onClick={() => setActiveViewTab('basking')}
                className={`px-3 py-1 rounded-lg text-[10px] font-black transition-all ${
                  activeViewTab === 'basking'
                    ? 'bg-amber-400 text-slate-950 shadow-md font-bold'
                    : 'bg-[#141813] text-slate-400 hover:text-slate-200 border border-slate-800'
                }`}
              >
                🦎 التكيف الحراري والسلوك ص ٧٣
              </button>
              <button
                type="button"
                onClick={() => setActiveViewTab('heart')}
                className={`px-3 py-1 rounded-lg text-[10px] font-black transition-all ${
                  activeViewTab === 'heart'
                    ? 'bg-[#ef4444] text-white shadow-md font-bold'
                    : 'bg-[#141813] text-slate-400 hover:text-slate-200 border border-slate-800'
                }`}
              >
                ❤️ تشريح غرف القلب والدوران ص ٧٤
              </button>
            </div>
          </div>

          <div className="relative w-full h-72 bg-gradient-to-b from-[#040604] via-[#091107] to-[#111610] rounded-xl border border-[#212B1E] overflow-hidden flex items-center justify-center shadow-2xl">
            
            {activeViewTab === 'basking' ? (
              <>
                {/* مخروط الضوء الوهّاج للمصباح الشمسي */}
                {heatLamp && (
                  <polygon points="150,0 70,220 230,220" fill="url(#lampLightGrad)" opacity="0.35" className="pointer-events-none" />
                )}

                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 300 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* مصباح التدفئة في سقف القفص */}
                  <rect x="135" y="0" width="30" height="15" rx="3" fill="#475569" />
                  <circle cx="150" cy="15" r="8" fill={heatLamp ? "#fbbf24" : "#475569"} className="animate-pulse" />

                  {/* صخرة التدفئة والتشمس الطبيعي ص ٧٣ */}
                  <path d="M 60,195 Q 150,175 240,195 L 250,220 L 50,220 Z" fill="url(#stoneGrad)" />
                  <line x1="55" y1="195" x2="245" y2="195" stroke="#334155" strokeWidth="1" opacity="0.3" />

                  {/* الزاحف فوق صخرة التشمس ص ٧٣ */}
                  <g transform="translate(150, 160)">
                    <g className={activityScore === 100 ? 'animate-bounce' : ''}>
                      {reptileType === 'lizard' ? (
                        <g>
                          <path d="M -25,0 C -12,14 12,14 25,0 C 12,-14 -12,-14 -25,0 Z" fill="url(#lizardGrad)" stroke="#166534" strokeWidth="1.5" />
                          <path d="M -23,3 Q -35,15 -32,22 T -26,18" stroke="#15803d" strokeWidth="3.5" fill="none" strokeLinecap="round" />
                          <circle cx="21" cy="-8" r="7" fill="url(#lizardGrad)" stroke="#15803d" strokeWidth="1" />
                          <circle cx="21" cy="-8" r="2.5" fill="#facc15" />
                          <circle cx="21" cy="-8" r="1" fill="#000000" />
                          <text x="0" y="24" fill="#4ade80" fontSize="7.5" fontWeight="bold" textAnchor="middle">حرباء تشمس ص٧٣</text>
                        </g>
                      ) : (
                        <g>
                          <path d="M -35,5 C -15,18 15,18 35,5 C 15,-12 -15,-12 -35,5 Z" fill="url(#crocGrad)" stroke="#14532d" strokeWidth="1.8" />
                          <path d="M -32,6 Q -55,16 -65,2" stroke="#14532d" strokeWidth="5.5" fill="none" strokeLinecap="round" />
                          <polygon points="25,-3 45,2 25,12" fill="#14532d" stroke="#052e16" strokeWidth="1" />
                          <circle cx="28" cy="-1" r="2" fill="#ef4444" />
                          <text x="0" y="24" fill="#a3e635" fontSize="7.5" fontWeight="bold" textAnchor="middle">تمساح نيلى ص٧٤</text>
                        </g>
                      )}
                    </g>
                  </g>
                </svg>
              </>
            ) : (
              // تشريح غرف القلب والدوران والمقارنة ص ٧٤ بالـ SVG
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 320 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* خط فاصل */}
                <line x1="160" y1="10" x2="160" y2="230" stroke="#4A6741" strokeWidth="1" strokeDasharray="4,4" opacity="0.4" />

                {/* يسار: السحالي والزواحف العادية ص ٧٣ (٣ غرف) */}
                <g transform="translate(10, 15)">
                  <text x="70" y="14" fill="#e2e8f0" fontSize="8" fontWeight="black" textAnchor="middle">١. قلب معظم الزواحف ص٧٣</text>
                  <text x="70" y="24" fill="#fb923c" fontSize="6.5" textAnchor="middle">٣ حجرات (حاجز غير كامل)</text>

                  {/* هيكل القلب ثلاثي الحجرات */}
                  <g transform="translate(35, 45)">
                    {/* وعاء القلب الكلي */}
                    <rect x="0" y="0" width="70" height="95" rx="10" fill="#1e293b" stroke="#475569" strokeWidth="1.5" />
                    
                    {/* الأذينان */}
                    <rect x="5" y="8" width="28" height="24" rx="4" fill="#2563eb" opacity="0.7" />
                    <text x="19" y="22" fill="#ffffff" fontSize="5" textAnchor="middle">أذين أيمن</text>

                    <rect x="37" y="8" width="28" height="24" rx="4" fill="#dc2626" opacity="0.7" />
                    <text x="51" y="22" fill="#ffffff" fontSize="5" textAnchor="middle">أذين أيسر</text>

                    {/* البطين ذو الحاجز الجزئي ص ٧٣ */}
                    <rect x="5" y="38" width="60" height="48" rx="6" fill="url(#mixedVentricleGrad)" />
                    {/* حاجز طولي ناقص */}
                    <line x1="35" y1="38" x2="35" y2="72" stroke="#475569" strokeWidth="3" />
                    
                    <text x="35" y="52" fill="#ffffff" fontSize="6" fontWeight="bold" textAnchor="middle">بطين واحد</text>
                    <text x="35" y="62" fill="#fca5a5" fontSize="5" textAnchor="middle" fontWeight="bold">حاجز غير كامل ص٧٣</text>
                    <text x="35" y="78" fill="#fb923c" fontSize="4.5" textAnchor="middle">(اختلاط جزئي للدم)</text>
                  </g>
                </g>

                {/* يمين: التماسيح والطيور والثدييات ص ٧٤ (٤ غرف كاملة) */}
                <g transform="translate(170, 15)">
                  <text x="70" y="14" fill="#22c55e" fontSize="8" fontWeight="black" textAnchor="middle">٢. قلب التمساح ص٧٤</text>
                  <text x="70" y="24" fill="#4ade80" fontSize="6.5" textAnchor="middle">٤ حجرات كاملة الفصل</text>

                  {/* هيكل القلب رباعي الحجرات */}
                  <g transform="translate(35, 45)">
                    {/* وعاء القلب الكلي */}
                    <rect x="0" y="0" width="70" height="95" rx="10" fill="#1e293b" stroke="#22c55e" strokeWidth="1.5" />
                    
                    {/* الأذينان */}
                    <rect x="5" y="8" width="28" height="24" rx="4" fill="#1d4ed8" />
                    <text x="19" y="22" fill="#ffffff" fontSize="5" textAnchor="middle">أذين أيمن</text>

                    <rect x="37" y="8" width="28" height="24" rx="4" fill="#b91c1c" />
                    <text x="51" y="22" fill="#ffffff" fontSize="5" textAnchor="middle">أذين أيسر</text>

                    {/* البطين الأيمن والبطين الأيسر المنفصلان تماماً ص ٧٤ */}
                    <rect x="5" y="38" width="27" height="48" rx="4" fill="#1e3a8a" />
                    <text x="18" y="64" fill="#cbd5e1" fontSize="5" textAnchor="middle" fontWeight="bold">بطين أيمن</text>

                    <rect x="38" y="38" width="27" height="48" rx="4" fill="#7f1d1d" />
                    <text x="51" y="64" fill="#cbd5e1" fontSize="5" textAnchor="middle" fontWeight="bold">بطين أيسر</text>

                    {/* حاجز كامل عازل ص ٧٤ */}
                    <line x1="35" y1="38" x2="35" y2="86" stroke="#fbbf24" strokeWidth="2.5" />
                    
                    <text x="35" y="47" fill="#fbbf24" fontSize="5" textAnchor="middle" fontWeight="black" className="animate-pulse">حاجز كامل ص٧٤</text>
                    <text x="35" y="91" fill="#4ade80" fontSize="4" textAnchor="middle" fontWeight="bold">عدم اختلاط الدم نهائياً</text>
                  </g>
                </g>
              </svg>
            )}

            {/* تفاصيل كشفتها البيولوجيا */}
            <div className="absolute bottom-4 right-4 bg-slate-950/80 px-2 py-1 rounded-xl border border-slate-800 flex items-center gap-1">
              <span className="text-[9px] text-emerald-400 font-bold">بنية الأبهر ص ٧٤: يساهم حاجز التماسيح الكامل في توجيه دم عالي الأكسجين للجسد</span>
            </div>

          </div>

          {/* التفسير العلمي الكلي ص ٧٣ - ٧٤ */}
          <div className="w-full bg-[#111610] p-3 rounded-xl border border-[#4A6741]/10 text-center text-xs shadow-md font-semibold text-amber-300 leading-normal">
            {measurementLog.length === 0 ? (
              "💡 توجيه الملاحظة ص ٧٣: غير حرارة الوسط والمصباح الشمسي، ثم انقر على رصد وتدوين نتائج الحرارة وبنية قلب الزاحف ص ٧٤."
            ) : (
              <p className="text-[11px] leading-relaxed">
                📊 برهان التكيف ص ٧٣ - ٧٤: بتتبع عينة 
                <span className="text-white font-mono font-bold mx-1">{reptileType === 'lizard' ? 'الحرباء اليمنية' : 'تمساح النيل العظيم'}</span>، 
                وجدنا أن حيوية الأيض قفزت إلى <span className="text-emerald-400 font-mono font-black mx-1">{activityScore}٪</span> عند حرارة دم مثالية. 
                {reptileType === 'lizard' 
                  ? "وبرهن فحص قلب السحلية بقاء حاجز البطين غير مكتمل التقسيم ص٧٣، بينما ساهم تسخين الجلد بالمصباح برفع حرارة دمها لتوليد طاقة الحركة." 
                  : "وأثبت تخطيط قلب التمساح تشكل حاجز بطيني كامل الفصل ص٧٤، مما يمنع اختلاط الدم نهائياً ويزيد من كفاءة الأكسدة العضلية."}
              </p>
            )}
          </div>

          {/* جدول كراسة رصد الأنشطة ص ٧٣ - ٧٤ */}
          <div className="w-full pt-1 border-t border-slate-800/80">
            <span className="text-[10px] text-slate-400 font-bold block mb-1 flex items-center gap-1 justify-end">
              <Database className="w-3 h-3 text-emerald-400" /> جدول رصد كراسة تكيفات وحجرات قلوب الزواحف ص ٧٣ - ٧٤
            </span>
            <div className="max-h-24 overflow-y-auto text-[8px] font-mono border border-slate-900 rounded-lg bg-slate-950 p-1 shadow-inner">
              <div className="grid grid-cols-8 text-slate-500 pb-0.5 border-b border-slate-900 font-bold text-center">
                <span>الصنف الخاضع للفحص</span>
                <span>بنية وحواجز القلب ص٧٤</span>
                <span>الحرارة المحيطة</span>
                <span>مصباح شمس ص٧٣</span>
                <span>حرارة دم الزاحف</span>
                <span>كفاءة الأيض</span>
                <span>درجة الحيوية</span>
                <span>الاستدلال الميكانيكي ص٧٤</span>
              </div>
              {measurementLog.length === 0 ? (
                <div className="text-center py-2 text-slate-600 font-sans font-medium text-[9px]">لم يتم تسجيل قياسات بعد. اضبط قراءات الحرارة واضغط تدوين لحفظ التقرير بكراسة العلوم.</div>
              ) : (
                measurementLog.map((log) => (
                  <div key={log.id} className="grid grid-cols-8 text-center text-slate-300 py-1 border-b border-slate-900/30 items-center font-sans font-semibold">
                    <span className="text-amber-400 font-bold text-[8.5px]">{log.speciesClass}</span>
                    <span className="text-cyan-400 text-[8px]">{log.heartChambers}</span>
                    <span className="text-slate-400 font-mono text-[8px]">{log.ambientTemp}</span>
                    <span className="text-slate-400 font-mono text-[8px]">{log.heatLampStatus}</span>
                    <span className="text-rose-400 font-mono text-[8px] font-bold">{log.bloodTemp}</span>
                    <span className="text-emerald-400 font-mono text-[8.5px] font-black">{log.metabolicActivity}</span>
                    <span className="text-amber-400 text-[8px]">{log.metabolicActivity.includes('١٠٠٪') ? 'نشط حيوي ممتاز' : 'خامل متصلب'}</span>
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
          <linearGradient id="lampLightGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="100%" stopColor="#fef08a" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="stoneGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#64748b" />
            <stop offset="100%" stopColor="#334155" />
          </linearGradient>
          <radialGradient id="lizardGrad" cx="30%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#4ade80" />
            <stop offset="70%" stopColor="#15803d" />
            <stop offset="100%" stopColor="#052e16" />
          </radialGradient>
          <radialGradient id="crocGrad" cx="30%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#854d0e" />
            <stop offset="70%" stopColor="#166534" />
            <stop offset="100%" stopColor="#064e3b" />
          </radialGradient>
          <linearGradient id="mixedVentricleGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#1d4ed8" />
            <stop offset="50%" stopColor="#a855f7" />
            <stop offset="100%" stopColor="#b91c1c" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
};
