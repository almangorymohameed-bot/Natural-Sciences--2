import React, { useState } from 'react';
import { Database, Activity, ClipboardCheck, Layers, Eye, FlaskConical, Globe, RefreshCw } from 'lucide-react';

interface UnknownSampleAnalysisLabProps {
  onComplete: () => void;
}

interface AnalyticalTestLog {
  testType: string;
  fieldOfScience: string;
  measuredData: string;
  scientificInference: string;
}

export const UnknownSampleAnalysisLab: React.FC<UnknownSampleAnalysisLabProps> = ({ onComplete }) => {
  const [completedTests, setCompletedTests] = useState<string[]>([]);
  const [currentTest, setCurrentTest] = useState<'biology' | 'chemistry' | 'geology' | null>(null);
  const [testResult, setTestResult] = useState<string>('اضغط على أحد الفحوصات من اللوحة الجانبية لتشغيل منصات التحليل الثلاثية ثلاثية الأبعاد.');
  
  // كراسة التحليل الطبيعي المتكامل لعينة مياه نهر النيل
  const [analysisLog, setAnalysisLog] = useState<Array<AnalyticalTestLog>>([]);

  const handleRunTest = (testType: 'biology' | 'chemistry' | 'geology') => {
    setCurrentTest(testType);
    let resultText = '';
    let scienceField = '';
    let measured = '';
    let inference = '';

    if (testType === 'biology') {
      scienceField = 'علم الأحياء المائية (Biology)';
      measured = 'مستعمرات نيتروزوموناس + طحالب السبيروجيرا';
      inference = 'ص ٨٢: حيوية متزنة؛ البكتيريا تقوم بتدوير النيتروجين والطحالب تنتج الأوكسجين.';
      resultText = '🔬 فحص علوم الحياة (البيولوجيا الدقيقة): كشف الفحص المجهري المباشر لقطرة من ماء النيل عن وجود مستعمرات من بكتيريا النيتروزوموناس (Nitrosomonas) والبكتيريا المثبتة للنيتروجين، بالإضافة إلى خيوط من طحالب السبيروجيرا الخضراء، مما يؤكد نشاط التدوير الحيوي للعناصر المغذية.';
    } else if (testType === 'chemistry') {
      scienceField = 'الكيمياء التحليلية (Chemistry)';
      measured = 'الأس الهيدروجيني: 7.3 pH + أيونات الكبريتات والفوسفات';
      inference = 'ص ٨٥: مياه متعادلة وصالحة لنمو الكائنات المائية دون حموضة معوقة.';
      resultText = '🧪 فحص الكيمياء (تحليل العناصر والأس الهيدروجيني pH): أظهرت الكواشف الكيميائية الحساسة أن الرقم الهيدروجيني لماء العينة متزن تماماً ويساوي 7.3 pH. كما رصد الكاشف مستويات معتدلة من كبريتات الكالسيوم وأيونات الفوسفات الذائبة الضرورية لبناء جدران خلايا الكائنات المائية.';
    } else {
      scienceField = 'علوم الأرض والجيولوجيا (Geology)';
      measured = 'غرين طمي النيل + حبيبات الكوارتز ومعدن المايكا';
      inference = 'ص ٨٩: تربة فيضية خصبة ناتجة عن تفتت صخور هضبة الحبشة البازلتية البركانية.';
      resultText = '🌍 فحص علوم الأرض (الجيولوجيا ورسوبيات مجرى النيل): بينت أداة المغنطة والترسيب أن العينة تحتجز ذرات دقيقة جداً من الطمي الغريني الأسود الغني بمعدن الكوارتز وجزيئات دقيقة من الفلسبار والمايكا، وهي المعادن الأساسية الناتجة عن تفتت صخور الهضبة الإثيوبية البازلتية.';
    }

    setTestResult(resultText);

    if (!completedTests.includes(testType)) {
      const updatedTests = [...completedTests, testType];
      setCompletedTests(updatedTests);

      // رصد فوري للبيانات في جدول كراسة العلوم ص ٩٠
      const newEntry: AnalyticalTestLog = {
        testType: testType === 'biology' ? 'التحليل المجهري للأحياء' : testType === 'chemistry' ? 'كواشف الحموضة والعناصر' : 'مغنطة وفرز الرواسب الرملية',
        fieldOfScience: scienceField,
        measuredData: measured,
        scientificInference: inference
      };
      
      const updatedLog = [...analysisLog, newEntry];
      setAnalysisLog(updatedLog);

      if (updatedTests.length === 3) {
        onComplete();
      }
    }
  };

  const handleResetLab = () => {
    setCompletedTests([]);
    setCurrentTest(null);
    setTestResult('اضغط على أحد الفحوصات من اللوحة الجانبية لتشغيل منصات التحليل الثلاثية ثلاثية الأبعاد.');
    setAnalysisLog([]);
  };

  return (
    <div className="space-y-4 w-full text-right bg-[#141813] p-5 rounded-2xl border border-[#4A6741]/30 shadow-2xl" id="lab-unknown-sample">
      
      {/* ترويسة المعمل السينمائي */}
      <div className="flex items-center gap-3 border-b border-[#4A6741]/30 pb-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#4A6741]/40 to-emerald-900/20 flex items-center justify-center border border-[#4A6741]/40 shadow-inner">
          <span className="text-2xl text-emerald-400">💧</span>
        </div>
        <div>
          <h4 className="text-sm font-black text-emerald-400 tracking-wide">تحليل وتكامل العلوم الطبيعية في استكشاف عينة من مياه نهر النيل (ص ٨٢)</h4>
          <p className="text-[11px] text-slate-400">طبق مبدأ تكامل العلوم بفحص العينة مجهرياً، وتنقيب رسوبيات الطمي البركانية، واختبار كفاءة التوازن الكيميائي للعناصر.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        
        {/* اللوحة اليمنى: اختيار أدوات التحليل المتكاملة ص ٨٥ */}
        <div className="lg:col-span-5 bg-[#1A2219] p-4 rounded-xl border border-[#4A6741]/20 flex flex-col justify-between gap-4 shadow-lg">
          <div className="space-y-4">
            
            <div>
              <span className="text-[11px] text-[#A3B899] font-bold block mb-2">🔬 حدد محطة الفحص والتكامل العلمي المتاحة:</span>
              <div className="flex flex-col gap-2">
                
                <button
                  type="button"
                  onClick={() => handleRunTest('biology')}
                  className={`py-3 px-3 rounded-xl text-xs font-black transition-all border flex items-center justify-between text-right ${
                    currentTest === 'biology'
                      ? 'bg-gradient-to-r from-emerald-700 to-emerald-600 text-white border-emerald-400 shadow-md'
                      : 'bg-[#0F140E] text-slate-300 border-slate-900 hover:text-slate-100'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <Eye className="h-4 w-4 text-emerald-400" />
                    <span>١. الفحص المجهري المباشر (علم الأحياء)</span>
                  </span>
                  {completedTests.includes('biology') && <span className="text-emerald-400 text-[10px] font-mono font-bold bg-emerald-950 px-1.5 py-0.5 rounded border border-emerald-900/40">مكتمل ✓</span>}
                </button>

                <button
                  type="button"
                  onClick={() => handleRunTest('chemistry')}
                  className={`py-3 px-3 rounded-xl text-xs font-black transition-all border flex items-center justify-between text-right ${
                    currentTest === 'chemistry'
                      ? 'bg-gradient-to-r from-cyan-700 to-cyan-600 text-white border-cyan-400 shadow-md'
                      : 'bg-[#0F140E] text-slate-300 border-slate-900 hover:text-slate-100'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <FlaskConical className="h-4 w-4 text-cyan-400" />
                    <span>٢. كواشف الحموضة والعناصر (علم الكيمياء)</span>
                  </span>
                  {completedTests.includes('chemistry') && <span className="text-cyan-400 text-[10px] font-mono font-bold bg-cyan-950 px-1.5 py-0.5 rounded border border-cyan-900/40">مكتمل ✓</span>}
                </button>

                <button
                  type="button"
                  onClick={() => handleRunTest('geology')}
                  className={`py-3 px-3 rounded-xl text-xs font-black transition-all border flex items-center justify-between text-right ${
                    currentTest === 'geology'
                      ? 'bg-gradient-to-r from-amber-700 to-amber-600 text-slate-950 border-amber-400 shadow-md'
                      : 'bg-[#0F140E] text-slate-300 border-slate-900 hover:text-slate-100'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <Globe className="h-4 w-4 text-amber-500" />
                    <span>٣. مغنطة ورسوبيات الطمي (علوم الأرض)</span>
                  </span>
                  {completedTests.includes('geology') && <span className="text-amber-400 text-[10px] font-mono font-bold bg-amber-950 px-1.5 py-0.5 rounded border border-amber-900/40">مكتمل ✓</span>}
                </button>

              </div>
            </div>

            {/* زر تصفير وإعادة تعيين المختبر */}
            <button
              type="button"
              onClick={handleResetLab}
              className="w-full bg-[#1A2219] hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-[#4A6741]/20 py-2 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>إعادة تهيئة وتحليل عينات نهر النيل 🔄</span>
            </button>

          </div>

          {/* لوحة التقدم العلمي المتراكم ص ٨٢ */}
          <div className="bg-[#0F140E] p-3 rounded-xl border border-[#4A6741]/10 text-xs text-slate-300 space-y-1.5">
            <span className="text-[10px] text-slate-400 font-bold block mb-0.5 flex items-center gap-1 justify-end">
              <Layers className="w-3.5 h-3.5 text-amber-500" /> مؤشر الترابط والتكامل المعرفي:
            </span>
            <div className="flex justify-between border-t border-slate-900 pt-1.5 font-mono text-[11px]">
              <span className="text-slate-500 font-sans">عدد الفحوص المنجزة:</span>
              <span className="text-emerald-400 font-black">{completedTests.length} / ٣</span>
            </div>
            <div className="text-[10px] text-slate-400 leading-relaxed text-right font-sans">
              {completedTests.length === 3 ? (
                <span className="text-emerald-400 font-bold">🎉 تهانينا! اكتمل التقرير المعرفي المشترك، مياه النيل تعكس بيئة غنية متكاملة ص ٩٠.</span>
              ) : (
                "تبدأ عمليات الاستكشاف من تجميع البيانات مجهرياً وكيميائياً وجيولوجياً لتتضح صورة النظام البيئي بالكامل."
              )}
            </div>
          </div>
        </div>

        {/* اللوحة اليسرى: مسرح الإنفوجرافيك المطور بالكامل برسم 3D متكامل يعكس المحطة النشطة */}
        <div className="lg:col-span-7 bg-[#0D110C] p-4 rounded-xl border border-[#4A6741]/20 flex flex-col justify-between gap-4 shadow-inner relative overflow-hidden min-h-[360px]">
          
          <div className="relative w-full h-64 bg-gradient-to-b from-[#040604] via-[#091107] to-[#111610] rounded-xl border border-[#212B1E] overflow-hidden flex items-center justify-center shadow-2xl">
            
            {/* الخلفية الافتراضية للـ SVG ثلاثي الأبعاد */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 240 240" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* طاولة الفحص والتشريح ثلاثية الأبعاد */}
              <rect x="10" y="210" width="220" height="25" fill="#334155" opacity="0.3" rx="3" />
              <line x1="10" y1="210" x2="230" y2="210" stroke="#475569" strokeWidth="1.5" />
            </svg>

            {/* محطة ١: الأحياء المجهرية (Microscope Setup) */}
            {currentTest === 'biology' && (
              <div className="absolute inset-0 flex items-center justify-around p-3 animate-fadeIn">
                {/* رسم مجهر رقمي ثلاثي الأبعاد بالـ SVG */}
                <div className="w-5/12 h-full relative flex items-center justify-center">
                  <svg className="w-full h-full" viewBox="0 0 100 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                    {/* قاعدة المجهر */}
                    <rect x="20" y="95" width="60" height="15" rx="4" fill="#1e293b" stroke="#475569" strokeWidth="1.5" />
                    {/* ذراع الانحناء البصري */}
                    <path d="M70,95 C75,60 55,40 50,30" stroke="#475569" strokeWidth="8" strokeLinecap="round" />
                    {/* منصة الشريحة الزجاجية */}
                    <rect x="15" y="70" width="55" height="6" fill="#334155" rx="1" />
                    <line x1="25" y1="73" x2="60" y2="73" stroke="#94a3b8" strokeWidth="1" />
                    {/* الأنبوب البصري والعدسة */}
                    <rect x="35" y="20" width="16" height="45" rx="2" fill="#0f172a" stroke="#475569" strokeWidth="1.5" transform="rotate(-15, 43, 42)" />
                    {/* مصدر الضوء السفلي */}
                    <ellipse cx="45" cy="85" rx="8" ry="3" fill="#e0f2fe" className="animate-pulse" />
                    <line x1="45" y1="85" x2="45" y2="76" stroke="#38bdf8" strokeWidth="2" strokeDasharray="3,1" />
                  </svg>
                </div>

                {/* التكبير المجهري النشط (Microscopic Circular View) */}
                <div className="w-6/12 flex flex-col items-center justify-center p-2 bg-[#0D110C]/90 rounded-2xl border border-emerald-500/30 shadow-2xl relative">
                  <span className="text-[9px] text-emerald-400 font-black mb-1">عدسة التكبير البؤري (١٠٠٠x)</span>
                  <div className="w-28 h-28 rounded-full border-4 border-emerald-950 bg-[#020d04] relative overflow-hidden flex items-center justify-center shadow-inner">
                    {/* خيوط السبيروجيرا المتماوجة بالداخل */}
                    <svg className="w-full h-full absolute inset-0" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                      {/* السبيروجيرا (Spirogyra) */}
                      <path d="M10,30 Q30,15 50,30 T90,30" stroke="#10b981" strokeWidth="4" strokeLinecap="round" strokeDasharray="6,2" className="animate-pulse" />
                      <path d="M10,70 Q35,85 60,70 T90,75" stroke="#047857" strokeWidth="3" strokeLinecap="round" strokeDasharray="4,2" />
                      {/* البكتيريا المثبتة للنيتروجين (النقاط العائمة النشطة) */}
                      <circle cx="25" cy="45" r="2.5" fill="#34d399" className="animate-ping" style={{ animationDuration: '2s' }} />
                      <circle cx="75" cy="55" r="2" fill="#a7f3d0" className="animate-ping" style={{ animationDuration: '1.5s' }} />
                      <circle cx="50" cy="50" r="1.5" fill="#ffffff" className="animate-pulse" />
                    </svg>
                  </div>
                  <span className="text-[8px] text-slate-400 mt-1">Spirogyra + Nitrosomonas</span>
                </div>
              </div>
            )}

            {/* محطة ٢: الكيمياء والأس الهيدروجيني (Test Tubes & pH Drops) */}
            {currentTest === 'chemistry' && (
              <div className="absolute inset-0 flex items-center justify-around p-3 animate-fadeIn">
                {/* حامل ومخبار أنابيب الاختبار ثلاثي الأبعاد بالـ SVG */}
                <div className="w-5/12 h-full relative flex items-center justify-center">
                  <svg className="w-full h-full" viewBox="0 0 100 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                    {/* حامل خشبي للأنابيب */}
                    <rect x="10" y="90" width="80" height="10" fill="#78350f" rx="2" />
                    <rect x="20" y="40" width="8" height="50" fill="#78350f" />
                    <rect x="72" y="40" width="8" height="50" fill="#78350f" />
                    <rect x="10" y="40" width="80" height="6" fill="#78350f" />

                    {/* أنبوب اختبار ١ (ماء النيل الكاشف) */}
                    <rect x="32" y="20" width="14" height="65" rx="7" fill="#22d3ee" fillOpacity="0.4" stroke="#e2e8f0" strokeWidth="1" />
                    <ellipse cx="39" cy="20" rx="7" ry="2" fill="#22d3ee" stroke="#e2e8f0" strokeWidth="1" />
                    {/* أنبوب اختبار ٢ (المرجع الكيميائي pH) */}
                    <rect x="54" y="20" width="14" height="65" rx="7" fill="#0d9488" fillOpacity="0.5" stroke="#e2e8f0" strokeWidth="1" />
                    <ellipse cx="61" cy="20" rx="7" ry="2" fill="#0d9488" stroke="#e2e8f0" strokeWidth="1" />

                    {/* غاز وتفاعلات تخرج من الأنابيب */}
                    <circle cx="39" cy="45" r="1.5" fill="#ffffff" opacity="0.6" className="animate-bounce" />
                    <circle cx="61" cy="35" r="2" fill="#ffffff" opacity="0.8" className="animate-bounce" style={{ animationDelay: '0.2s' }} />
                  </svg>
                </div>

                {/* قطارة الكواشف النشطة الفورية (Pipette Action) */}
                <div className="w-6/12 flex flex-col items-center justify-center p-2 bg-[#0D110C]/90 rounded-2xl border border-cyan-500/30 shadow-2xl">
                  <span className="text-[9px] text-cyan-400 font-black mb-1">معايرة الأس الهيدروجيني (pH)</span>
                  <div className="h-28 w-28 bg-[#091114] border border-cyan-950 rounded-xl flex items-center justify-center p-2 relative overflow-hidden">
                    {/* قطرات كيميائية تتساقط ديناميكياً لتغيير لون الوسط */}
                    <svg className="w-full h-full" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                      {/* أنبوب القطارة */}
                      <rect x="27" y="0" width="6" height="35" fill="#e2e8f0" rx="1" />
                      <ellipse cx="30" cy="35" rx="3" ry="1.5" fill="#38bdf8" />
                      {/* قطرة فوتونية تسقط بالـ CSS */}
                      <circle cx="30" cy="48" r="2.5" fill="#06b6d4" className="animate-bounce [animation-duration:1s]" />
                      {/* دوائر تفاعلية مائية متموجة بالأسفل */}
                      <ellipse cx="30" cy="54" rx="12" ry="3" fill="#083344" stroke="#22d3ee" strokeWidth="1" className="animate-pulse" />
                    </svg>
                    <span className="absolute bottom-1 right-2 text-[10px] font-mono font-black text-cyan-400">7.3 pH</span>
                  </div>
                  <span className="text-[8px] text-slate-400 mt-1">توازن فسيولوجي تام ص ٨٥</span>
                </div>
              </div>
            )}

            {/* محطة ٣: الجيولوجيا والطمي (Sedimentation & Magnetism) */}
            {currentTest === 'geology' && (
              <div className="absolute inset-0 flex items-center justify-around p-3 animate-fadeIn">
                {/* جهاز ترسيب ومغنطة الطمي ثلاثي الأبعاد بالـ SVG */}
                <div className="w-5/12 h-full relative flex items-center justify-center">
                  <svg className="w-full h-full" viewBox="0 0 100 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                    {/* مخبار الترسيب الأسطواني */}
                    <rect x="35" y="15" width="30" height="85" rx="4" fill="#1e293b" fillOpacity="0.2" stroke="#64748b" strokeWidth="1.5" />
                    <ellipse cx="50" cy="15" rx="15" ry="3" fill="#475569" />

                    {/* طبقات الطمي المترسبة حسب الوزن النوعي ص ٨٩ */}
                    {/* طمي أسود بركاني */}
                    <rect x="36.5" y="80" width="27" height="18" fill="#1c1917" rx="1" />
                    {/* حبيبات المايكا والكوارتز */}
                    <rect x="36.5" y="65" width="27" height="15" fill="#78350f" opacity="0.8" rx="1" />
                    {/* ماء رائق مصفى بالقمة */}
                    <rect x="36.5" y="30" width="27" height="35" fill="#38bdf8" opacity="0.3" rx="1" />

                    {/* مغناطيس جانبي يسحب برادة المعادن الحديدية والمايكا */}
                    <path d="M12,45 C12,30 25,30 25,45 L20,45 C20,35 17,35 17,45 Z" fill="#ef4444" transform="rotate(-30, 18, 40)" />
                    <line x1="22" y1="42" x2="35" y2="50" stroke="#f59e0b" strokeWidth="1" strokeDasharray="3,2" className="animate-pulse" />
                  </svg>
                </div>

                {/* كاشف ونسب المعادن المستخلصة ص ٨٩ */}
                <div className="w-6/12 flex flex-col items-center justify-center p-2 bg-[#0D110C]/90 rounded-2xl border border-amber-500/30 shadow-2xl">
                  <span className="text-[9px] text-amber-500 font-black mb-1">كاشف وفرز الرواسب البازلتية</span>
                  <div className="h-28 w-28 bg-[#120e0a] border border-amber-950 rounded-xl flex flex-col items-center justify-center p-1 relative overflow-hidden">
                    {/* رسم بياني دائري مصغر للرسوبيات بالـ SVG */}
                    <svg className="w-16 h-16 animate-spin [animation-duration:8s]" viewBox="0 0 36 36">
                      <circle cx="18" cy="18" r="15.915" fill="none" stroke="#292524" strokeWidth="3" />
                      {/* الكوارتز (٥٠٪) */}
                      <circle cx="18" cy="18" r="15.915" fill="none" stroke="#facc15" strokeWidth="3" strokeDasharray="50 100" strokeDashoffset="25" />
                      {/* البازلت الأسود (٣٠٪) */}
                      <circle cx="18" cy="18" r="15.915" fill="none" stroke="#1c1917" strokeWidth="3" strokeDasharray="30 100" strokeDashoffset="75" />
                      {/* المايكا والفلسبار (٢٠٪) */}
                      <circle cx="18" cy="18" r="15.915" fill="none" stroke="#b45309" strokeWidth="3" strokeDasharray="20 100" strokeDashoffset="5" />
                    </svg>
                    <div className="flex gap-1 text-[7px] text-slate-400 mt-2">
                      <span className="flex items-center gap-0.5"><span className="w-1.5 h-1.5 bg-yellow-400 rounded-full"></span>كوارتز</span>
                      <span className="flex items-center gap-0.5"><span className="w-1.5 h-1.5 bg-stone-900 rounded-full"></span>بازلت</span>
                      <span className="flex items-center gap-0.5"><span className="w-1.5 h-1.5 bg-amber-700 rounded-full"></span>مايكا</span>
                    </div>
                  </div>
                  <span className="text-[8px] text-slate-400 mt-1">تفتت هضبة الحبشة ص ٨٩</span>
                </div>
              </div>
            )}

            {/* الوضع الابتدائي الفارغ بانتظار تفعيل الفحوصات */}
            {currentTest === null && (
              <div className="text-slate-500 text-xs flex flex-col items-center gap-2 animate-pulse">
                <span className="text-4xl">🔬🧪🌍</span>
                <span className="font-sans font-bold text-amber-400">منصة الاستكشاف والترابط العلمي الشامل</span>
                <span className="text-[10px] text-slate-500 max-w-xs leading-relaxed">الرجاء اختيار أحد المحاور باليمين لتشغيل التفاعلات المجهرية والكيميائية والجيولوجية الحية.</span>
              </div>
            )}

          </div>

          {/* نص التفسير والتحليل العلمي المنهجي العميق المأخوذ من متن كتاب نقلة للمناهج الالكترونية */}
          <div className="w-full bg-[#111610] p-2.5 rounded-xl border border-[#4A6741]/10 text-center text-xs shadow-md font-semibold text-amber-300 leading-normal">
            {currentTest === null ? (
              "💡 التوجيه المخبري ص ٨٢: يعتمد فهم نهر النيل كنظام حيوي وبيئي متكامل على تكامل وتداخل العلوم الثلاثة (علم الحياة، الكيمياء، وعلوم الأرض) معاً."
            ) : (
              <p className="text-[11px]">
                {currentTest === 'biology' && "📊 برهان الأحياء ص ٨٢: يثبت تواجد بكتيريا النيتروزوموناس خضراء التفاعل أن مياه النيل نظام بيئي حيوي قادر على تدوير النيتروجين والغازات لتغذية الطحالب المعلقة."}
                {currentTest === 'chemistry' && "📊 برهان الكيمياء ص ٨٥: رصد أيونات الفوسفات والكبريتات مع الـ pH المتعادل (7.3) يدل على ملاءمة مياه النيل لتوليد وتغذية خلايا الأحياء الدقيقة."}
                {currentTest === 'geology' && "📊 برهان الجيولوجيا ص ٨٩: يبرهن تواجد حبيبات الكوارتز ومعدن المايكا بجانب الطمي الغريني الأسود أن هذه المعادن ناتجة عن تفتت صخور الهضبة الإثيوبية البازلتية."}
              </p>
            )}
          </div>

          {/* كراسة الأنشطة ص ٩٠ لتوثيق نتائج تكامل العلوم */}
          <div className="w-full pt-1 border-t border-[#4A6741]/20/80">
            <span className="text-[10px] text-slate-400 font-bold block mb-1.5 flex items-center gap-1 justify-end">
              <Database className="w-3 h-3 text-emerald-400" /> جدول كراسة رصد الأنشطة وتكامل العلوم الطبيعية (ص ٩٠)
            </span>
            <div className="max-h-24 overflow-y-auto text-[8px] font-mono border border-slate-900 rounded-lg bg-[#0D110C] p-1.5 shadow-inner">
              <div className="grid grid-cols-4 text-slate-500 pb-0.5 border-b border-slate-900 font-bold text-center">
                <span>اسم فحص العينة</span>
                <span>العلم الطبيعي المتكامل</span>
                <span>المؤشرات المقاسة</span>
                <span>الاستدلال المنهجي ص ٩٠</span>
              </div>
              {analysisLog.length === 0 ? (
                <div className="text-center py-2 text-slate-600 font-sans font-medium text-[9px]">لم يتم رصد فحوصات بعد. شغّل أدوات التحليل باللوحة الجانبية للتوثيق المنهجي.</div>
              ) : (
                analysisLog.map((log, idx) => (
                  <div key={idx} className="grid grid-cols-4 text-center text-slate-300 py-1 border-b border-slate-900/30 items-center font-sans font-semibold">
                    <span className="text-amber-400 text-[8.5px] font-bold">{log.testType}</span>
                    <span className="text-sky-400 text-[8px]">{log.fieldOfScience}</span>
                    <span className="text-emerald-400 font-mono text-[8.5px]">{log.measuredData}</span>
                    <span className="text-slate-400 text-[8px] text-right truncate px-0.5" title={log.scientificInference}>{log.scientificInference}</span>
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
