import React from 'react';

// Import image assets
import scientificMethodLab from '../assets/images/scientific_method_lab_1783335347817.jpg';
import simpleMachinesPulleys from '../assets/images/simple_machines_pulleys_1783335361501.jpg';
import atomicStructureBohr from '../assets/images/atomic_structure_bohr_1783335371689.jpg';
import vertebratesDiversity from '../assets/images/vertebrates_diversity_1783335382902.jpg';
import photosynthesisPlant from '../assets/images/photosynthesis_plant_1783335395114.jpg';
import ecologyCycles from '../assets/images/ecology_cycles_1783335409190.jpg';

interface NotebookSlideRendererProps {
  unitId: number;
  slideIndex: number;
  title: string;
  onlyImg?: boolean;
}

export const NotebookSlideRenderer: React.FC<NotebookSlideRendererProps> = ({ unitId, slideIndex, title, onlyImg }) => {
  if (onlyImg) {
    let imgPath = scientificMethodLab;
    if (unitId === 1) imgPath = scientificMethodLab;
    else if (unitId === 2) imgPath = simpleMachinesPulleys;
    else if (unitId === 3) imgPath = atomicStructureBohr;
    else if (unitId === 4) imgPath = vertebratesDiversity;
    else if (unitId === 5) imgPath = photosynthesisPlant;
    else if (unitId === 6) imgPath = ecologyCycles;
    
    return <img src={imgPath} alt={title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />;
  }

  // RENDER UNIT 1: طبيعة العلم
  if (unitId === 1) {
    switch (slideIndex) {
      case 0: // Cover
        return (
          <div className="flex flex-col items-center justify-center text-center p-6 bg-[#FAF9F5] border-4 border-dashed border-[#CCD5AE] rounded-3xl min-h-[400px]">
            <div className="w-full max-w-sm mb-4 rounded-2xl overflow-hidden shadow-md border-4 border-white transform rotate-1 hover:rotate-0 transition-all">
              <img src={scientificMethodLab} alt={title} className="w-full h-44 object-cover" referrerPolicy="no-referrer" />
            </div>
            <h1 className="text-2xl font-black text-emerald-800 mb-2 leading-normal">{title}</h1>
            <span className="bg-emerald-100 text-emerald-800 px-3 py-1.5 rounded-full text-[11px] font-bold shadow-xs mb-3 inline-block">
              الدفتر التجريبي التفاعلي • المنهج السوداني
            </span>
            <p className="text-xs text-gray-600 max-w-md font-bold leading-relaxed">
              أهلاً بك في الفصل الأول من مذكرتك العلمية المصورة. هنا نتفكر في الملاحظات، نبني الفرضيات، ونكتشف كيف يجيب العلم عن ألغاز الكون الطبيعي.
            </p>
          </div>
        );
      case 1: // حدود المعرفة
        return (
          <div className="space-y-4 text-right">
            <h4 className="text-sm font-black text-emerald-800 mb-2">{title}</h4>
            <p className="text-[11px] text-gray-500 font-bold mb-4">يصنع العلم فوارق مذهلة في كشف أسرار المادة والكون، ولكنه يقف حائراً أمام العواطف والجمال والأخلاق:</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-emerald-50 border-2 border-emerald-200 rounded-2xl p-4 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-2 border-b border-emerald-100 pb-1.5">
                    <span className="text-emerald-700 font-extrabold text-sm">✓ ضمن حدود العلم</span>
                  </div>
                  <ul className="space-y-2 text-[11px] text-gray-700 font-bold">
                    <li className="flex items-start gap-1">⏱️ • دراسة تأثير الجاذبية على سقوط الأجسام بدقة.</li>
                    <li className="flex items-start gap-1">🧬 • كشف التركيب الكيميائي ومكونات الخلية النباتية.</li>
                    <li className="flex items-start gap-1">⛈️ • التنبؤ بالطقس وحركة الرياح بناءً على الضغط والحرارة.</li>
                  </ul>
                </div>
                <div className="mt-4 pt-3 border-t border-emerald-100/60 flex justify-center">
                  <svg className="w-12 h-12 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
              </div>

              <div className="bg-rose-50 border-2 border-rose-200 rounded-2xl p-4 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-2 border-b border-rose-100 pb-1.5">
                    <span className="text-rose-700 font-extrabold text-sm">✕ خارج حدود العلم</span>
                  </div>
                  <ul className="space-y-2 text-[11px] text-gray-700 font-bold">
                    <li className="flex items-start gap-1">🎨 • تحديد أي اللوحات الفنية أكثر جمالاً وإبداعاً.</li>
                    <li className="flex items-start gap-1">⚖️ • إيجاد إجابة مادية مطلقة للعدالة والأخلاق البشرية.</li>
                    <li className="flex items-start gap-1">❤️ • قياس مشاعر الود وتفضيل الألوان الشخصي للطلبة.</li>
                  </ul>
                </div>
                <div className="mt-4 pt-3 border-t border-rose-100/60 flex justify-center">
                  <svg className="w-12 h-12 text-rose-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        );
      case 2: // لماذا لا يقدم العلم إجابات قاطعة؟
        return (
          <div className="space-y-4 text-right">
            <h4 className="text-sm font-black text-emerald-800 mb-2">{title}</h4>
            <p className="text-[11px] text-gray-500 font-bold mb-2">العلم متجدد، وكلما ظهرت بيانات أو تكنولوجيا جديدة، تتطور فرضياتنا وتتعدل تفاسيرنا:</p>
            <div className="bg-[#FAF9F5] border border-gray-200 rounded-2xl p-4 relative overflow-hidden">
              <div className="flex flex-col md:flex-row items-center justify-between gap-4 py-2">
                <div className="bg-white border border-gray-200 rounded-xl p-3 text-center flex-1 w-full">
                  <span className="text-[10px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full font-bold block w-fit mx-auto mb-1">الملاحظة</span>
                  <p className="text-xs font-bold text-gray-800">طرح تساؤل علمي</p>
                </div>
                <div className="text-emerald-500 font-extrabold text-lg transform rotate-90 md:rotate-0">←</div>
                <div className="bg-white border border-gray-200 rounded-xl p-3 text-center flex-1 w-full">
                  <span className="text-[10px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full font-bold block w-fit mx-auto mb-1">البيانات</span>
                  <p className="text-xs font-bold text-gray-800">جمع حقائق وأدلة</p>
                </div>
                <div className="text-emerald-500 font-extrabold text-lg transform rotate-90 md:rotate-0">←</div>
                <div className="bg-amber-100 border border-amber-300 rounded-xl p-3 text-center flex-1 w-full shadow-xs">
                  <span className="text-[10px] bg-amber-200 text-amber-800 px-2 py-0.5 rounded-full font-bold block w-fit mx-auto mb-1">المفاجأة 💡</span>
                  <p className="text-xs font-black text-amber-900">بيانات جديدة تعارض القديم</p>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-2 mt-4 pt-3 border-t border-gray-200">
                <div className="bg-emerald-50 border border-emerald-100 p-2.5 rounded-xl text-center">
                  <span className="font-extrabold text-xs text-emerald-800 block mb-1">1. التثبيت والقبول</span>
                  <p className="text-[10px] text-gray-600 font-bold">بقاء التفسير إذا دعمته الأدلة الجديدة تماماً.</p>
                </div>
                <div className="bg-amber-50 border border-amber-100 p-2.5 rounded-xl text-center">
                  <span className="font-extrabold text-xs text-amber-800 block mb-1">2. التعديل والدمج</span>
                  <p className="text-[10px] text-gray-600 font-bold">تطوير وتحديث التفسير ليستوعب البيانات الجديدة.</p>
                </div>
                <div className="bg-rose-50 border border-rose-100 p-2.5 rounded-xl text-center">
                  <span className="font-extrabold text-xs text-rose-800 block mb-1">3. الرفض التام</span>
                  <p className="text-[10px] text-gray-600 font-bold">التخلي عن النموذج القديم والبحث عن تفسير بديل.</p>
                </div>
              </div>
            </div>
          </div>
        );
      case 3: // الطريقة العلمية
        return (
          <div className="space-y-4 text-right">
            <h4 className="text-sm font-black text-emerald-800 mb-2">{title}</h4>
            <p className="text-[11px] text-gray-500 font-bold mb-2">خريطة طريق ديناميكية لا تتوقف تدور في حلقة متكاملة لإنتاج المعرفة:</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-fade-in">
              <div className="bg-[#FAF9F5] border border-gray-200 rounded-2xl p-4 flex flex-col items-center justify-center">
                {/* Loop Diagram */}
                <div className="relative w-full max-w-lg h-36 flex items-center justify-center">
                  <svg className="absolute w-full h-full text-emerald-600 opacity-20" viewBox="0 0 400 200" fill="none">
                    <path d="M 50 100 A 150 70 0 1 1 350 100 A 150 70 0 1 1 50 100" stroke="currentColor" strokeWidth="4" strokeDasharray="8 6" />
                  </svg>
                  <div className="grid grid-cols-2 gap-2 w-full relative z-10">
                    <div className="bg-white border border-emerald-500 rounded-xl p-1.5 text-center shadow-xs">
                      <div className="text-[10px] font-black text-emerald-800">1. تحديد المشكلة</div>
                    </div>
                    <div className="bg-white border border-emerald-500 rounded-xl p-1.5 text-center shadow-xs">
                      <div className="text-[10px] font-black text-emerald-800">2. وضع الفرضية</div>
                    </div>
                    <div className="bg-white border border-emerald-500 rounded-xl p-1.5 text-center shadow-xs">
                      <div className="text-[10px] font-black text-emerald-800">3. التجريب العلمي</div>
                    </div>
                    <div className="bg-white border border-emerald-500 rounded-xl p-1.5 text-center shadow-xs">
                      <div className="text-[10px] font-black text-emerald-800">4. الاستنتاج</div>
                    </div>
                  </div>
                </div>
                <div className="bg-emerald-50 border border-emerald-200 p-2 rounded-xl text-center w-full mt-2">
                  <span className="text-[9px] text-emerald-800 font-extrabold">🚨 التغذية الراجعة: إذا لم تدعم التجربة الفرضية، نعود لتعديلها وصياغة فرضية جديدة!</span>
                </div>
              </div>

              <div className="bg-white border-2 border-emerald-100 rounded-2xl p-3 flex flex-col justify-between">
                <div className="rounded-xl overflow-hidden border border-gray-200 shadow-sm relative">
                  <img src={scientificMethodLab} alt="مخطط الطريقة العلمية " className="w-full h-32 object-cover" referrerPolicy="no-referrer" />
                  <span className="absolute top-2 right-2 bg-emerald-600 text-white text-[8px] font-bold px-1.5 py-0.5 rounded shadow">
                    صورة المنهج الأصلي
                  </span>
                </div>
                <div className="mt-2 text-right">
                  <span className="text-[10px] font-black text-emerald-800 block mb-0.5">📌 رسم توضيحي: مختبر التقصي العلمي</span>
                  <p className="text-[9px] text-gray-500 font-bold leading-relaxed">
                    من كتيبات نقلة للمناهج الالكترونية: يمثل الخطوات المنظمة التي يتخذها العلماء لاستجواب الطبيعة والتوصل لقوانينها المبرهنة.
                  </p>
                </div>
              </div>
            </div>
          </div>
        );
      case 4: // لغز الصندوق المغلق: الفرق بين الملاحظة والفرضية
        return (
          <div className="space-y-4 text-right">
            <h4 className="text-sm font-black text-emerald-800 mb-2">{title}</h4>
            <p className="text-[11px] text-gray-500 font-bold mb-2">كيف يتوصل العلماء إلى معرفة الأشياء التي لا يستطيعون رؤيتها مباشرة؟</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white border-2 border-gray-200 rounded-2xl p-4 flex flex-col items-center justify-center">
                {/* 3D Cardboard box drawing */}
                <div className="relative w-28 h-28 my-2 transform hover:scale-105 transition-transform duration-300">
                  <svg className="w-full h-full" viewBox="0 0 100 100" fill="none">
                    {/* Isometric cardboard box */}
                    <path d="M50 20 L80 35 L50 50 L20 35 Z" fill="#DDB892" stroke="#B08968" strokeWidth="2" />
                    <path d="M20 35 L50 50 L50 85 L20 70 Z" fill="#B08968" stroke="#7F5539" strokeWidth="2" />
                    <path d="M50 50 L80 35 L80 70 L50 85 Z" fill="#9C6644" stroke="#7F5539" strokeWidth="2" />
                    {/* Questions marks floating */}
                    <text x="15" y="25" fill="#E63946" fontSize="16" fontWeight="bold">؟</text>
                    <text x="80" y="25" fill="#E63946" fontSize="16" fontWeight="bold">؟</text>
                    <text x="50" y="70" fill="#FFFFFF" fontSize="10" fontWeight="bold" textAnchor="middle">صندوق مغلق</text>
                  </svg>
                </div>
                <span className="text-[11px] font-black text-gray-800 text-center">أحجية الصندوق الغامض نقلة للمناهج الالكترونية</span>
              </div>
              <div className="space-y-2">
                <div className="bg-amber-50 border border-amber-200 p-3 rounded-xl">
                  <span className="bg-amber-200 text-amber-950 px-2 py-0.5 rounded text-[10px] font-bold inline-block mb-1">الملاحظات (أدلة حسية ملموسة):</span>
                  <p className="text-[10px] text-gray-700 font-bold leading-relaxed">
                     الصندوق ثقيل، ويصدر صوتاً معدنياً رناناً عند رجّه، ويتحرك شيء داخله بشكل مستدير.
                  </p>
                </div>
                <div className="bg-blue-50 border border-blue-200 p-3 rounded-xl">
                  <span className="bg-blue-200 text-blue-950 px-2 py-0.5 rounded text-[10px] font-bold inline-block mb-1">الفرضية (تخمين وتفسير علمي):</span>
                  <p className="text-[10px] text-gray-700 font-bold leading-relaxed">
                    يفترض الطالب وجود قطعة نقود معدنية دائرية داخل صندوق كرتوني صغير الحجم.
                  </p>
                </div>
              </div>
            </div>
          </div>
        );
      case 5: // اختبار الفرضية والوصول إلى الاستدلال
        return (
          <div className="space-y-4 text-right">
            <h4 className="text-sm font-black text-emerald-800 mb-2">{title}</h4>
            <p className="text-[11px] text-gray-500 font-bold mb-2">كيف نتأكد من الفرضية؟ نقوم بإنشاء نموذج مماثل لغرض المقارنة المخبرية:</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white border border-gray-200 rounded-2xl p-4 flex flex-col items-center">
                {/* SVG Balance Scale */}
                <svg className="w-48 h-32 text-gray-600" viewBox="0 0 200 120" fill="none">
                  {/* Base of scale */}
                  <path d="M80 110 L120 110 L100 100 Z" fill="#6B7280" />
                  <line x1="100" y1="100" x2="100" y2="40" stroke="#4B5563" strokeWidth="4" />
                  {/* Balance beam (tilted) */}
                  <g transform="rotate(8 100 40)">
                    <line x1="40" y1="40" x2="160" y2="40" stroke="#4B5563" strokeWidth="4" />
                    {/* Left pan */}
                    <line x1="40" y1="40" x2="20" y2="80" stroke="#9CA3AF" strokeWidth="1.5" />
                    <line x1="40" y1="40" x2="60" y2="80" stroke="#9CA3AF" strokeWidth="1.5" />
                    <ellipse cx="40" cy="80" rx="20" ry="4" fill="#374151" />
                    <rect x="30" y="65" width="20" height="13" fill="#DDB892" stroke="#9C6644" rx="2" />
                    <text x="40" y="75" fill="#fff" fontSize="8" textAnchor="middle" fontWeight="bold">300g</text>
                    {/* Right pan */}
                    <line x1="160" y1="40" x2="140" y2="84" stroke="#9CA3AF" strokeWidth="1.5" />
                    <line x1="160" y1="40" x2="180" y2="84" stroke="#9CA3AF" strokeWidth="1.5" />
                    <ellipse cx="160" cy="84" rx="20" ry="4" fill="#374151" />
                    <rect x="150" y="67" width="20" height="15" fill="#DDB892" stroke="#9C6644" rx="2" />
                    <text x="160" y="78" fill="#fff" fontSize="8" textAnchor="middle" fontWeight="bold">350g</text>
                  </g>
                </svg>
                <span className="text-[10px] font-black text-gray-700 mt-2">اختبار الوزن: مقارنة الصندوق الأصلي بنموذج تجريبي</span>
              </div>
              <div className="space-y-2 text-xs font-bold text-gray-700">
                <div className="bg-[#FAF9F5] p-3 rounded-2xl border border-gray-200">
                  <span className="text-emerald-800 block mb-1">الاستدلال (Inference):</span>
                  <p className="text-[10px] text-gray-600 leading-relaxed">
                    هو التوصل إلى تفسير منطقي بناءً على الملاحظات والخبرات السابقة. عندما يتطابق الوزن والصوت للنموذج مع الصندوق الغامض، نستدل على صحة فرضيتنا!
                  </p>
                </div>
              </div>
            </div>
          </div>
        );
      default:
        // Other slides in Unit 1
        return (
          <div className="space-y-4 text-right">
            <h4 className="text-sm font-black text-emerald-800 mb-2">{title}</h4>
            <div className="bg-[#FAF9F5] border border-gray-200 rounded-2xl p-4">
              <p className="text-xs text-gray-700 font-bold leading-relaxed mb-3">
                تكامل رائع بين العلوم النظرية والتطبيق التكنولوجي في المنهج السوداني المعاصر.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white p-3 rounded-xl border border-gray-200">
                  <span className="text-emerald-700 font-black text-xs block mb-1">النظرية العلمية:</span>
                  <p className="text-[10px] text-gray-600 leading-relaxed">محاولة لتفسير سلوك الطبيعة ولماذا تحدث الأشياء (مثل نظرية الخلية الحية).</p>
                </div>
                <div className="bg-white p-3 rounded-xl border border-gray-200">
                  <span className="text-amber-700 font-black text-xs block mb-1">القانون العلمي:</span>
                  <p className="text-[10px] text-gray-600 leading-relaxed">قاعدة تصف نمطاً ثابتاً متكرراً في الطبيعة ولا تشرحه (مثل قانون الجاذبية العام).</p>
                </div>
              </div>
            </div>
          </div>
        );
    }
  }

  // RENDER UNIT 2: الشغل والآلات البسيطة
  if (unitId === 2) {
    switch (slideIndex) {
      case 0: // Cover
        return (
          <div className="flex flex-col items-center justify-center text-center p-6 bg-[#FAF9F5] border-4 border-dashed border-[#CCD5AE] rounded-3xl min-h-[400px]">
            <div className="w-full max-w-sm mb-4 rounded-2xl overflow-hidden shadow-md border-4 border-white transform rotate-1 hover:rotate-0 transition-all">
              <img src={simpleMachinesPulleys} alt={title} className="w-full h-44 object-cover" referrerPolicy="no-referrer" />
            </div>
            <h1 className="text-2xl font-black text-[#D4A373] mb-2 leading-normal">{title}</h1>
            <span className="bg-[#FEFAE0] text-amber-800 px-3 py-1.5 rounded-full text-[11px] font-bold shadow-xs mb-3 inline-block">
              الآلات البسيطة والميكانيكا • المنهج السوداني
            </span>
            <p className="text-xs text-gray-600 max-w-md font-bold leading-relaxed">
              كيف يضاعف الإنسان قوته المحدودة لرفع الأثقال وبناء الأهرامات والمنشآت الضخمة؟ مرحباً بك في عالم الفيزياء التطبيقية وحيل الآلات الست.
            </p>
          </div>
        );
      case 1: // الجهد لا يساوي الشغل دائماً!
        return (
          <div className="space-y-4 text-right">
            <h4 className="text-sm font-black text-amber-800 mb-2">{title}</h4>
            <p className="text-[11px] text-gray-500 font-bold mb-2">فيزيائياً، بذل الجهد وحده ليس شغلاً ما لم يتحرك الجسم مسافة في اتجاه القوة المؤثرة:</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-rose-50 border-2 border-rose-200 rounded-2xl p-4 flex flex-col justify-between items-center text-center">
                <span className="text-xs bg-rose-100 text-rose-800 px-2 py-0.5 rounded-full font-bold block w-fit mb-2">❌ جهد مهدور (شغل = 0)</span>
                {/* SVG push wall */}
                <svg className="w-32 h-24" viewBox="0 0 100 70">
                  <rect x="75" y="10" width="15" height="50" fill="#E63946" />
                  <circle cx="40" cy="40" r="8" fill="#457B9D" />
                  <line x1="40" y1="48" x2="40" y2="60" stroke="#457B9D" strokeWidth="2" />
                  <line x1="40" y1="48" x2="75" y2="35" stroke="#457B9D" strokeWidth="2" />
                  <line x1="40" y1="60" x2="30" y2="70" stroke="#457B9D" strokeWidth="2" />
                  <line x1="40" y1="60" x2="50" y2="70" stroke="#457B9D" strokeWidth="2" />
                  <text x="45" y="25" fill="#E63946" fontSize="8" fontWeight="black">دفع جدار ثابت</text>
                </svg>
                <p className="text-[10px] text-gray-600 font-bold mt-2">القوة موجودة، لكن المسافة صفر، لذا الشغل = صفر جول.</p>
              </div>

              <div className="bg-emerald-50 border-2 border-emerald-200 rounded-2xl p-4 flex flex-col justify-between items-center text-center">
                <span className="text-xs bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full font-bold block w-fit mb-2">✓ شغل منجز فاعلاً</span>
                {/* SVG lift box */}
                <svg className="w-32 h-24" viewBox="0 0 100 70">
                  <circle cx="50" cy="25" r="8" fill="#457B9D" />
                  <line x1="50" y1="33" x2="50" y2="50" stroke="#457B9D" strokeWidth="2" />
                  <line x1="50" y1="40" x2="35" y2="52" stroke="#457B9D" strokeWidth="2" />
                  <line x1="50" y1="40" x2="65" y2="52" stroke="#457B9D" strokeWidth="2" />
                  <rect x="40" y="52" width="20" height="15" fill="#DDB892" stroke="#9C6644" />
                  {/* Arrow indicating motion */}
                  <path d="M 25 55 L 25 25" stroke="#2A9D8F" strokeWidth="3" markerEnd="url(#arrow)" fill="none" />
                  <text x="20" y="20" fill="#2A9D8F" fontSize="8" fontWeight="black">الحركة ↑</text>
                  <text x="75" y="45" fill="#1D3557" fontSize="8" fontWeight="black">القوة ↑</text>
                </svg>
                <p className="text-[10px] text-gray-600 font-bold mt-2">القوة للأعلى والمسافة للأعلى، تم إنجاز شغل فيزيائي حقيقي!</p>
              </div>
            </div>
          </div>
        );
      case 2: // قاعدة الشغل
        return (
          <div className="space-y-4 text-right">
            <h4 className="text-sm font-black text-amber-800 mb-2">{title}</h4>
            <div className="bg-[#FAF9F5] border border-gray-200 rounded-2xl p-4 flex flex-col md:flex-row items-center gap-4">
              <div className="flex-1 space-y-2">
                <div className="bg-amber-100 p-3 rounded-xl border border-amber-300 text-center">
                  <span className="text-xs font-black text-amber-900 block mb-1">القانون الذهبي للميكانيكا:</span>
                  <div className="text-xl font-black text-amber-950">ش = ق × ف</div>
                  <span className="text-[10px] text-gray-600 block">الشغل (جول) = القوة (نيوتن) × المسافة (متر)</span>
                </div>
                <div className="bg-white p-3 rounded-xl border border-gray-100 text-xs text-gray-700 font-bold leading-relaxed">
                  📌 <strong>مثال عملي:</strong> إذا بذل عامل قوة قدرها 500 نيوتن لرفع صندوق طوب لمسافة 2 متر للأعلى:
                  <div className="bg-gray-50 p-1.5 rounded text-center font-mono mt-1 text-emerald-800">
                    الشغل = 500 نيوتن × 2 متر = 1000 جول!
                  </div>
                </div>
              </div>
              <div className="w-full md:w-1/3 bg-white border border-gray-200 rounded-xl p-4 flex flex-col items-center">
                {/* Visual triangle of formulas */}
                <svg className="w-32 h-32" viewBox="0 0 100 100">
                  <polygon points="50,10 90,80 10,80" fill="none" stroke="#D4A373" strokeWidth="3" />
                  <line x1="28" y1="48" x2="72" y2="48" stroke="#D4A373" strokeWidth="2" />
                  <line x1="50" y1="48" x2="50" y2="80" stroke="#D4A373" strokeWidth="2" />
                  <text x="50" y="38" fill="#A5A58D" fontSize="12" fontWeight="black" textAnchor="middle">ش (جول)</text>
                  <text x="32" y="68" fill="#A5A58D" fontSize="12" fontWeight="black" textAnchor="middle">ق</text>
                  <text x="68" y="68" fill="#A5A58D" fontSize="12" fontWeight="black" textAnchor="middle">ف</text>
                </svg>
              </div>
            </div>
          </div>
        );
      case 3: // البكرة
        return (
          <div className="space-y-4 text-right">
            <h4 className="text-sm font-black text-amber-800 mb-2">{title}</h4>
            <p className="text-[11px] text-gray-500 font-bold mb-2">البكرة طوق دائري مجوف يمر من خلاله حبل، وتستخدم لتسهيل العمل إما بتغيير الاتجاه أو بمضاعفة القوة:</p>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 animate-fade-in">
              <div className="bg-white border-2 border-gray-100 rounded-2xl p-3 flex flex-col items-center justify-between">
                <span className="text-[10px] bg-amber-100 text-amber-900 px-2 py-0.5 rounded font-black mb-1.5">بكرة ثابتة مفردة (فائدة = 1)</span>
                {/* SVG Single Pulley */}
                <svg className="w-24 h-24 animate-pulse" viewBox="0 0 100 100">
                  <line x1="50" y1="5" x2="50" y2="25" stroke="#9ca3af" strokeWidth="3" />
                  <circle cx="50" cy="35" r="15" fill="#e5e7eb" stroke="#4b5563" strokeWidth="3" />
                  <circle cx="50" cy="35" r="4" fill="#4b5563" />
                  <line x1="35" y1="35" x2="35" y2="75" stroke="#b45309" strokeWidth="2" />
                  <line x1="65" y1="35" x2="65" y2="75" stroke="#b45309" strokeWidth="2" />
                  <rect x="25" y="75" width="20" height="15" fill="#78350f" rx="2" />
                  <text x="35" y="85" fill="#fff" fontSize="8" textAnchor="middle" fontWeight="bold">100 N</text>
                  <path d="M 65 75 L 65 85" stroke="#4b5563" strokeWidth="2" markerEnd="url(#arrow)" />
                </svg>
                <p className="text-[9px] text-gray-600 font-bold mt-1 text-center">تغير اتجاه القوة فقط لتسهيل رفع الأحمال ميكانيكياً.</p>
              </div>

              <div className="bg-white border-2 border-gray-100 rounded-2xl p-3 flex flex-col items-center justify-between">
                <span className="text-[10px] bg-emerald-100 text-emerald-950 px-2 py-0.5 rounded font-black mb-1.5">بكرة متحركة (فائدة = 2)</span>
                {/* SVG Movable Pulley */}
                <svg className="w-24 h-24 animate-pulse" viewBox="0 0 100 100">
                  <line x1="35" y1="5" x2="35" y2="55" stroke="#b45309" strokeWidth="2" />
                  <circle cx="50" cy="55" r="15" fill="#e5e7eb" stroke="#4b5563" strokeWidth="3" />
                  <path d="M 35 55 A 15 15 0 0 0 65 55" stroke="#b45309" strokeWidth="2" fill="none" />
                  <line x1="65" y1="5" x2="65" y2="55" stroke="#b45309" strokeWidth="2" />
                  <rect x="40" y="75" width="20" height="15" fill="#065f46" rx="2" />
                  <text x="50" y="85" fill="#fff" fontSize="8" textAnchor="middle" fontWeight="bold">100 N</text>
                </svg>
                <p className="text-[9px] text-gray-600 font-bold mt-1 text-center">تقسم الثقل على حبلين، فتقل القوة المطلوبة إلى النصف تماماً!</p>
              </div>

              <div className="bg-white border-2 border-amber-100 rounded-2xl p-3 flex flex-col justify-between">
                <div className="rounded-xl overflow-hidden border border-gray-200 shadow-xs relative">
                  <img src={simpleMachinesPulleys} alt="مخطط البكرات والآلات البسيطة" className="w-full h-24 object-cover" referrerPolicy="no-referrer" />
                  <span className="absolute top-2 right-2 bg-amber-600 text-white text-[8px] font-bold px-1.5 py-0.5 rounded shadow">
                    أطلس الميكانيكا المنهجي
                  </span>
                </div>
                <div className="mt-2 text-right">
                  <span className="text-[10px] font-black text-amber-800 block mb-0.5">⚙️ التوضيح الواقعي للأدوات</span>
                  <p className="text-[9px] text-gray-500 font-bold leading-relaxed">
                    من كتيبات نقلة للمناهج الالكترونية: يجسد البكرة والرافعة والمستوى المائل لمضاعفة الفوائد الميكانيكية للآلات.
                  </p>
                </div>
              </div>
            </div>
          </div>
        );
      case 4: // الرافعة
        return (
          <div className="space-y-4 text-right">
            <h4 className="text-sm font-black text-amber-800 mb-2">{title}</h4>
            <p className="text-[11px] text-gray-500 font-bold mb-2">أقدم اختراع ميكانيكي للبشرية، يعتمد على ذراع صلب يدور حول نقطة ارتكاز:</p>
            <div className="bg-white border-2 border-gray-200 rounded-2xl p-4 flex flex-col items-center">
              {/* SVG Lever Anatomy */}
              <svg className="w-full max-w-sm h-32" viewBox="0 0 300 100">
                {/* Fulcrum */}
                <polygon points="120,70 140,70 130,45" fill="#E63946" stroke="#C32F27" strokeWidth="1.5" />
                <text x="130" y="85" fill="#E63946" fontSize="9" fontWeight="bold" textAnchor="middle">نقطة الارتكاز</text>
                {/* Lever arm */}
                <rect x="30" y="40" width="240" height="6" fill="#8B5A2B" rx="2" />
                {/* Load (left side - shorter distance to fulcrum) */}
                <rect x="40" y="15" width="35" height="25" fill="#1D3557" rx="2" />
                <text x="57" y="30" fill="#fff" fontSize="8" textAnchor="middle" fontWeight="bold">المقاومة (الثقل)</text>
                {/* Effort (right side - longer distance to fulcrum) */}
                <path d="M 250 15 L 250 35" stroke="#2A9D8F" strokeWidth="2.5" markerEnd="url(#arrow)" />
                <text x="250" y="10" fill="#2A9D8F" fontSize="8" textAnchor="middle" fontWeight="bold">القوة المبذولة</text>
                {/* Helper dimensions */}
                <line x1="57" y1="52" x2="130" y2="52" stroke="#457B9D" strokeWidth="1" strokeDasharray="3 2" />
                <text x="93" y="62" fill="#457B9D" fontSize="8" textAnchor="middle">ذراع المقاومة</text>
                <line x1="130" y1="52" x2="250" y2="52" stroke="#2A9D8F" strokeWidth="1" strokeDasharray="3 2" />
                <text x="190" y="62" fill="#2A9D8F" fontSize="8" textAnchor="middle">ذراع القوة</text>
              </svg>
              <div className="bg-amber-50 p-2 rounded-xl text-center w-full mt-2 text-[10px] text-amber-900 font-extrabold">
                💡 قانون الروافع الذهبي: القوة × ذراعها = المقاومة × ذراعها. كلما زاد ذراع قوتك، قل الجهد الذي تبذله لرفع جبال مادية!
              </div>
            </div>
          </div>
        );
      default:
        // Render simple machines table or summary
        return (
          <div className="space-y-4 text-right">
            <h4 className="text-sm font-black text-[#D4A373] mb-2">{title}</h4>
            <div className="bg-[#FAF9F5] border border-gray-200 rounded-2xl p-4">
              <p className="text-xs text-gray-700 font-bold leading-relaxed mb-3">
                مصفوفة الآلات البسيطة الأساسية الستة في حياتنا ودور كل منها:
              </p>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2 text-[10px] text-gray-700 font-bold">
                <div className="bg-white p-2.5 rounded-xl border border-gray-200">
                  <span className="text-amber-800 block mb-0.5 font-black">1. البكرة (Pulley):</span>
                  تغيير الاتجاه وتقليل القوة (مثال: سارية العلم).
                </div>
                <div className="bg-white p-2.5 rounded-xl border border-gray-200">
                  <span className="text-amber-800 block mb-0.5 font-black">2. الرافعة (Lever):</span>
                  قضيب يدور لرفع الأثقال (مثال: العتلة والأرجوحة).
                </div>
                <div className="bg-white p-2.5 rounded-xl border border-gray-200">
                  <span className="text-amber-800 block mb-0.5 font-black">3. العجلة والمحور:</span>
                  مضاعفة عزم الدوران (مثال: مقبض الباب ومقود السيارة).
                </div>
                <div className="bg-white p-2.5 rounded-xl border border-gray-200">
                  <span className="text-amber-800 block mb-0.5 font-black">4. المستوى المائل:</span>
                  رفع الأثقال بقوة أقل ولمسافة أطول (مثال: رمبة التحميل).
                </div>
                <div className="bg-white p-2.5 rounded-xl border border-gray-200">
                  <span className="text-amber-800 block mb-0.5 font-black">5. الإسفين (Wedge):</span>
                  مستويان مائلان لشق وقص الأشياء (مثال: الفأس والسكين).
                </div>
                <div className="bg-white p-2.5 rounded-xl border border-gray-200">
                  <span className="text-amber-800 block mb-0.5 font-black">6. المسمار اللولبي:</span>
                  تثبيت الأخشاب وتحويل الحركة الدائرية لمستقيمة.
                </div>
              </div>
            </div>
          </div>
        );
    }
  }

  // RENDER UNIT 3: تركيب المادة
  if (unitId === 3) {
    switch (slideIndex) {
      case 0: // Cover
        return (
          <div className="flex flex-col items-center justify-center text-center p-6 bg-[#FAF9F5] border-4 border-dashed border-[#CCD5AE] rounded-3xl min-h-[400px]">
            <div className="w-full max-w-sm mb-4 rounded-2xl overflow-hidden shadow-md border-4 border-white transform rotate-1 hover:rotate-0 transition-all">
              <img src={atomicStructureBohr} alt={title} className="w-full h-44 object-cover" referrerPolicy="no-referrer" />
            </div>
            <h1 className="text-2xl font-black text-indigo-800 mb-2 leading-normal">{title}</h1>
            <span className="bg-indigo-100 text-indigo-800 px-3 py-1.5 rounded-full text-[11px] font-bold shadow-xs mb-3 inline-block">
              الكيمياء والذرة والفيزياء الحديثة • المنهج السوداني
            </span>
            <p className="text-xs text-gray-600 max-w-md font-bold leading-relaxed">
              كيف يتكون الكون الشاسع من لبنات متناهية الصغر تسمى الذرة؟ رحلة في أعماق تطور النموذج الذري، شفرة الأعداد الذرية، وأسرار التفاعلات الكيميائية.
            </p>
          </div>
        );
      case 1: // تطور نماذج الذرة
        return (
          <div className="space-y-4 text-right">
            <h4 className="text-sm font-black text-indigo-800 mb-2">{title}</h4>
            <p className="text-[11px] text-gray-500 font-bold mb-2">كيف تدرج ذكاء العلماء من التخمين الفلسفي إلى النماذج التجريبية الحديثة؟</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <div className="bg-white border border-gray-200 rounded-xl p-2.5 text-center flex flex-col items-center justify-between">
                <div>
                  <span className="text-[10px] bg-indigo-100 text-indigo-800 px-2 py-0.5 rounded-full font-bold inline-block mb-1">دالتون (1808)</span>
                  <div className="font-extrabold text-xs text-gray-800 mb-2">كرة صلبة ومصمتة</div>
                </div>
                {/* Sphere drawing */}
                <svg className="w-16 h-16" viewBox="0 0 50 50">
                  <circle cx="25" cy="25" r="18" fill="url(#billiardBall)" stroke="#4b5563" strokeWidth="1" />
                  <defs>
                    <radialGradient id="billiardBall" cx="30%" cy="30%" r="70%">
                      <stop offset="0%" stopColor="#93c5fd" />
                      <stop offset="50%" stopColor="#2563eb" />
                      <stop offset="100%" stopColor="#1e3a8a" />
                    </radialGradient>
                  </defs>
                </svg>
                <p className="text-[9px] text-gray-500 leading-normal font-bold mt-2">مادة متجانسة مصمتة ملساء تماماً لا تقبل التجزئة.</p>
              </div>

              <div className="bg-white border border-gray-200 rounded-xl p-2.5 text-center flex flex-col items-center justify-between">
                <div>
                  <span className="text-[10px] bg-indigo-100 text-indigo-800 px-2 py-0.5 rounded-full font-bold inline-block mb-1">طومسون (1897)</span>
                  <div className="font-extrabold text-xs text-gray-800 mb-2">ثمرة البطيخ</div>
                </div>
                {/* Watermelon plum pudding drawing */}
                <svg className="w-16 h-16" viewBox="0 0 50 50">
                  <circle cx="25" cy="25" r="18" fill="#fecdd3" stroke="#e11d48" strokeWidth="1.5" />
                  {/* Electrons inside */}
                  <circle cx="17" cy="18" r="2.5" fill="#1e3a8a" />
                  <circle cx="33" cy="20" r="2.5" fill="#1e3a8a" />
                  <circle cx="23" cy="32" r="2.5" fill="#1e3a8a" />
                  <circle cx="28" cy="14" r="2.5" fill="#1e3a8a" />
                  <text x="25" y="4" fill="#e11d48" fontSize="10" fontWeight="bold" textAnchor="middle">+</text>
                </svg>
                <p className="text-[9px] text-gray-500 leading-normal font-bold mt-2">شحنة موجبة متجانسة مغروس بداخلها إلكترونات سالبة.</p>
              </div>

              <div className="bg-white border border-gray-200 rounded-xl p-2.5 text-center flex flex-col items-center justify-between">
                <div>
                  <span className="text-[10px] bg-indigo-100 text-indigo-800 px-2 py-0.5 rounded-full font-bold inline-block mb-1">رذرفورد (1911)</span>
                  <div className="font-extrabold text-xs text-gray-800 mb-2">النواة والفراغ</div>
                </div>
                {/* Nuclear model drawing */}
                <svg className="w-16 h-16" viewBox="0 0 50 50">
                  <ellipse cx="25" cy="25" rx="18" ry="6" stroke="#d97706" fill="none" strokeWidth="1" transform="rotate(30 25 25)" />
                  <ellipse cx="25" cy="25" rx="18" ry="6" stroke="#d97706" fill="none" strokeWidth="1" transform="rotate(-30 25 25)" />
                  {/* Nucleus in center */}
                  <circle cx="25" cy="25" r="4" fill="#dc2626" />
                  {/* Electrons */}
                  <circle cx="10" cy="16" r="2" fill="#1e3a8a" />
                  <circle cx="40" cy="34" r="2" fill="#1e3a8a" />
                </svg>
                <p className="text-[9px] text-gray-500 leading-normal font-bold mt-2">اكتشف النواة الصلبة بالمركز ومعظم الذرة فراغ.</p>
              </div>

              <div className="bg-white border border-gray-200 rounded-xl p-2.5 text-center flex flex-col items-center justify-between">
                <div>
                  <span className="text-[10px] bg-indigo-100 text-indigo-800 px-2 py-0.5 rounded-full font-bold inline-block mb-1">بوهر (1913)</span>
                  <div className="font-extrabold text-xs text-gray-800 mb-2">مدارات الطاقة الثابتة</div>
                </div>
                {/* Bohr orbits drawing */}
                <svg className="w-16 h-16" viewBox="0 0 50 50">
                  <circle cx="25" cy="25" r="18" stroke="#4f46e5" fill="none" strokeWidth="1" strokeDasharray="2 2" />
                  <circle cx="25" cy="25" r="11" stroke="#4f46e5" fill="none" strokeWidth="1" strokeDasharray="2 2" />
                  <circle cx="25" cy="25" r="4" fill="#dc2626" />
                  {/* Electrons orbiting */}
                  <circle cx="25" cy="7" r="1.5" fill="#1e3a8a" />
                  <circle cx="14" cy="25" r="1.5" fill="#1e3a8a" />
                </svg>
                <p className="text-[9px] text-gray-500 leading-normal font-bold mt-2">تدور الإلكترونات في مدارات دائرية محددة ثابتة الطاقة.</p>
              </div>
            </div>
          </div>
        );
      case 2: // المدارات الثابتة لبوهر
        return (
          <div className="space-y-4 text-right">
            <h4 className="text-sm font-black text-indigo-800 mb-2">{title}</h4>
            <p className="text-[11px] text-gray-500 font-bold mb-2">التصميم البنيوي العبقري لنموذج بوهر الذري لغاز الصوديوم مثلاً:</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-fade-in">
              <div className="bg-white border-2 border-indigo-100 rounded-2xl p-4 flex flex-col items-center">
                {/* Large high-quality Bohr SVG */}
                <svg className="w-48 h-48" viewBox="0 0 100 100">
                  {/* Concentric orbits */}
                  <circle cx="50" cy="50" r="40" stroke="#818cf8" strokeWidth="1" fill="none" strokeDasharray="3 3" />
                  <circle cx="50" cy="50" r="28" stroke="#818cf8" strokeWidth="1" fill="none" strokeDasharray="3 3" />
                  <circle cx="50" cy="50" r="16" stroke="#818cf8" strokeWidth="1" fill="none" strokeDasharray="3 3" />
                  {/* Nucleus */}
                  <circle cx="50" cy="50" r="8" fill="#ef4444" stroke="#b91c1c" strokeWidth="1" />
                  <text x="50" y="53" fill="#fff" fontSize="8" fontWeight="black" textAnchor="middle">11P</text>
                  {/* Electrons: K shell (2) */}
                  <circle cx="50" cy="34" r="2" fill="#1e3a8a" />
                  <circle cx="50" cy="66" r="2" fill="#1e3a8a" />
                  {/* Electrons: L shell (8) */}
                  <circle cx="22" cy="50" r="2" fill="#1e3a8a" />
                  <circle cx="78" cy="50" r="2" fill="#1e3a8a" />
                  <circle cx="30" cy="30" r="2" fill="#1e3a8a" />
                  <circle cx="70" cy="70" r="2" fill="#1e3a8a" />
                  <circle cx="30" cy="70" r="2" fill="#1e3a8a" />
                  <circle cx="70" cy="30" r="2" fill="#1e3a8a" />
                  {/* Electrons: M shell (1) */}
                  <circle cx="50" cy="10" r="2.5" fill="#f59e0b" className="animate-pulse" />
                  {/* Outer label */}
                  <path d="M 50 10 L 68 8" stroke="#f59e0b" strokeWidth="1" />
                  <text x="85" y="8" fill="#b45309" fontSize="6.5" fontWeight="bold" textAnchor="middle">إلكترون التكافؤ الأخير</text>
                </svg>
                <span className="text-[10px] font-black text-indigo-900 mt-2">التمثيل البصري للتوزيع الإلكتروني لذرة الصوديوم (2, 8, 1)</span>
              </div>
              <div className="space-y-3 flex flex-col justify-between">
                <div className="bg-indigo-50 border border-indigo-200 p-3 rounded-2xl">
                  <span className="text-xs font-black text-indigo-950 block mb-1">القواعد الذهبية لنموذج بوهر:</span>
                  <ul className="space-y-1 text-[9px] text-gray-700 font-bold leading-normal pr-4 list-disc marker:text-indigo-600">
                    <li>لا يسقط الإلكترون في النواة الموجبة بسبب قوة الطرد المركزي.</li>
                    <li>يتحرك الإلكترون في مستويات طاقة دائرية محددة ثابتة.</li>
                    <li>لا يكتسب ولا يفقد طاقة طالما بقي مستقراً في مستواه الأصلي.</li>
                  </ul>
                </div>
                
                <div className="bg-white border border-indigo-100 rounded-2xl p-2.5 flex items-center gap-3">
                  <img src={atomicStructureBohr} alt="بنية الذرة والمدارات" className="w-20 h-20 object-cover rounded-xl border border-gray-100 shadow-xs shrink-0" referrerPolicy="no-referrer" />
                  <div>
                    <span className="text-[10px] font-black text-indigo-800 block mb-0.5">🔬 الرسم الذري للمنهج الأصلي</span>
                    <p className="text-[9px] text-gray-500 font-bold leading-relaxed">
                      صورة البنية الذرية والمدارات الدائرية الثابتة لنيلز بوهر كما تظهر في كتب الكيمياء نقلة للمناهج الالكترونية.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      case 3: // شفرة الذرة: العدد الكتلي والعدد الذري
        return (
          <div className="space-y-4 text-right">
            <h4 className="text-sm font-black text-indigo-800 mb-2">{title}</h4>
            <p className="text-[11px] text-gray-500 font-bold mb-2">كيف نقرأ بيانات أي عنصر كيميائي في الجدول الدوري باحترافية؟</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white border-2 border-indigo-100 rounded-3xl p-6 flex flex-col items-center justify-center">
                {/* Element box */}
                <div className="border-4 border-indigo-600 rounded-2xl w-32 h-36 flex flex-col items-center justify-between p-4 relative bg-indigo-50/20">
                  <span className="absolute top-2 left-3 text-indigo-700 font-black text-sm">23</span>
                  <h1 className="text-4xl font-black text-indigo-900 my-auto">Na</h1>
                  <span className="absolute bottom-2 left-3 text-indigo-700 font-black text-sm">11</span>
                  <span className="text-[10px] text-gray-600 font-bold mt-1">صوديوم (Sodium)</span>
                </div>
                <span className="text-[10px] font-black text-gray-700 mt-2">شفرة الرمز الكيميائي نقلة للمناهج الالكترونية</span>
              </div>
              <div className="space-y-2 text-xs font-bold text-gray-700">
                <div className="bg-[#FAF9F5] p-3 rounded-xl border border-gray-200">
                  <span className="text-indigo-800 block mb-1">العدد الكتلي (A = 23):</span>
                  <p className="text-[10px] text-gray-600 leading-normal">يمثل مجموع عدد البروتونات الموجبة والنيوترونات المتعادلة داخل النواة.</p>
                </div>
                <div className="bg-[#FAF9F5] p-3 rounded-xl border border-gray-200">
                  <span className="text-indigo-800 block mb-1">العدد الذري (Z = 11):</span>
                  <p className="text-[10px] text-gray-600 leading-normal">يمثل عدد البروتونات الموجبة في النواة (وهو نفسه عدد الإلكترونات في الذرة المتعادلة).</p>
                </div>
                <div className="bg-indigo-900 text-white p-3 rounded-xl text-center">
                  <span className="text-[10px] block font-bold">معادلة حساب النيوترونات (N):</span>
                  <div className="text-sm font-black">N = A - Z = 23 - 11 = 12 نيوترون</div>
                </div>
              </div>
            </div>
          </div>
        );
      default:
        // Default slide for chemistry
        return (
          <div className="space-y-4 text-right">
            <h4 className="text-sm font-black text-indigo-800 mb-2">{title}</h4>
            <div className="bg-[#FAF9F5] border border-gray-200 rounded-2xl p-4">
              <p className="text-xs text-gray-700 font-bold leading-relaxed mb-3">
                السلالم الموسيقية لتوزيع الإلكترونات وسر التفاعلات الكيميائية:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white p-4 rounded-xl border border-gray-200">
                  <span className="text-indigo-700 font-black text-xs block mb-1">السلالم الموسيقية (سعة المدارات):</span>
                  <p className="text-[10px] text-gray-600 leading-relaxed">المدار الأول K يسع 2، المدار الثاني L يسع 8، المدار الثالث M يسع 18، بناءً على القاعدة الذهبية 2n².</p>
                </div>
                <div className="bg-white p-4 rounded-xl border border-gray-200">
                  <span className="text-indigo-700 font-black text-xs block mb-1">قاعدة الاستقرار (البحث عن الرقم 8):</span>
                  <p className="text-[10px] text-gray-600 leading-relaxed">تميل الذرات النشطة لفقد أو كسب إلكترونات للوصول لتوزيع مستقر كالأحجار الكريمة الخاملة (ثمانية إلكترونات بالخارج).</p>
                </div>
              </div>
            </div>
          </div>
        );
    }
  }

  // RENDER UNIT 4: الحيوانات الفقارية
  if (unitId === 4) {
    switch (slideIndex) {
      case 0: // Cover
        return (
          <div className="flex flex-col items-center justify-center text-center p-6 bg-[#FAF9F5] border-4 border-dashed border-[#CCD5AE] rounded-3xl min-h-[400px]">
            <div className="w-full max-w-sm mb-4 rounded-2xl overflow-hidden shadow-md border-4 border-white transform rotate-1 hover:rotate-0 transition-all">
              <img src={vertebratesDiversity} alt={title} className="w-full h-44 object-cover" referrerPolicy="no-referrer" />
            </div>
            <h1 className="text-2xl font-black text-blue-800 mb-2 leading-normal">{title}</h1>
            <span className="bg-blue-100 text-blue-800 px-3 py-1.5 rounded-full text-[11px] font-bold shadow-xs mb-3 inline-block">
              علم تصنيف الحيوان والفقاريات • المنهج السوداني
            </span>
            <p className="text-xs text-gray-600 max-w-md font-bold leading-relaxed">
              أهلاً بك في دليل مستكشفي عالم الحبليات والفقاريات الخمس. نغوص في أعماق البحار لدراسة الأسماك، ونتحسس جلد البرمائيات، ونطير مع الطيور بهيكلها الخفيف المذهل.
            </p>
          </div>
        );
      case 1: // ما هي الحبليات؟
        return (
          <div className="space-y-4 text-right">
            <h4 className="text-sm font-black text-blue-800 mb-2">{title}</h4>
            <p className="text-[11px] text-gray-500 font-bold mb-2">تتميز الحبليات بأربعة صفات فريدة تظهر كاملة في الأطوار الجنينية الأولى للحيوان:</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white border-2 border-blue-100 rounded-2xl p-4 flex flex-col items-center justify-center">
                {/* Chordata Embryo Drawing */}
                <svg className="w-full max-w-xs h-36" viewBox="0 0 200 90">
                  {/* Embryo body outline */}
                  <path d="M 20 40 C 40 10, 160 10, 180 40 C 190 50, 180 70, 160 65 C 130 60, 60 60, 30 75 C 20 80, 10 70, 20 40 Z" fill="#FEE2E2" stroke="#EF4444" strokeWidth="1.5" />
                  {/* 1. Nerve cord (yellow) */}
                  <path d="M 28 35 C 50 18, 140 18, 168 35" stroke="#F59E0B" strokeWidth="3" fill="none" />
                  <text x="110" y="15" fill="#B45309" fontSize="6" fontWeight="bold">1. الحبل العصبي الظهري 🟡</text>
                  {/* 2. Notochord (green) */}
                  <path d="M 26 42 C 50 25, 140 25, 165 42" stroke="#10B981" strokeWidth="2.5" fill="none" />
                  <text x="110" y="27" fill="#047857" fontSize="6" fontWeight="bold">2. الحبل الظهري (الدعامة) 🟢</text>
                  {/* 3. Pharyngeal slits */}
                  <line x1="45" y1="46" x2="45" y2="56" stroke="#EF4444" strokeWidth="2.5" />
                  <line x1="53" y1="46" x2="53" y2="56" stroke="#EF4444" strokeWidth="2.5" />
                  <line x1="61" y1="46" x2="61" y2="56" stroke="#EF4444" strokeWidth="2.5" />
                  <text x="50" y="68" fill="#B91C1C" fontSize="6.5" fontWeight="bold" textAnchor="middle">3. الجيوب البلعومية (الخياشيم)</text>
                  {/* 4. Post-anal tail */}
                  <text x="175" y="60" fill="#374151" fontSize="6.5" fontWeight="bold">4. الذيل خلف الشرجي</text>
                </svg>
                <span className="text-[10px] font-black text-blue-900 mt-2">المخطط الهندسي التوضيحي لأجنة الحبليات</span>
              </div>
              <div className="space-y-2">
                <div className="bg-blue-50 border border-blue-200 p-3 rounded-xl text-[10px] text-gray-700 font-bold leading-relaxed">
                  🩺 <strong>الحبل الظهري (Notochord):</strong> هو قضيب مرن يمتد على طول الجسم ليدعمه، يستبدل في الفقاريات البالغة تدريجياً بالعمود الفقري الصلب لحماية الحبل الشوكي.
                </div>
              </div>
            </div>
          </div>
        );
      case 2: // الأسماك: أسياد المياه
        return (
          <div className="space-y-4 text-right">
            <h4 className="text-sm font-black text-blue-800 mb-2">{title}</h4>
            <p className="text-[11px] text-gray-500 font-bold mb-2">كيف تتكيف سمكة البلطي (البلطي النيلي) للعيش بحرية تحت ضغوط المياه العميقة؟</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white border-2 border-blue-100 rounded-2xl p-4 flex flex-col items-center">
                {/* Tilapia Fish Anatomy Drawing */}
                <svg className="w-full max-w-xs h-36" viewBox="0 0 200 90">
                  {/* Water waves background */}
                  <path d="M 0 80 Q 50 75, 100 80 T 200 80" stroke="#93C5FD" fill="none" strokeWidth="1" />
                  {/* Fish outline */}
                  <path d="M 20 45 C 50 20, 140 15, 170 45 C 180 35, 195 25, 195 45 C 195 65, 180 55, 170 45 C 140 75, 50 70, 20 45 Z" fill="#BFDBFE" stroke="#2563EB" strokeWidth="1.5" />
                  {/* Eye & mouth */}
                  <circle cx="45" cy="38" r="3" fill="#1E3A8A" />
                  <path d="M 20 45 Q 28 48, 35 45" stroke="#2563EB" fill="none" strokeWidth="1.5" />
                  {/* Gills (خياشيم) */}
                  <path d="M 60 30 Q 55 45, 60 60" stroke="#EF4444" strokeWidth="2.5" fill="none" />
                  <text x="65" y="75" fill="#EF4444" fontSize="6.5" fontWeight="black" textAnchor="middle">الخياشيم 🫁</text>
                  {/* Fins (الزعانف) */}
                  <path d="M 80 23 Q 110 10, 140 21 Z" fill="#93C5FD" stroke="#2563EB" />
                  <path d="M 90 64 Q 105 78, 120 64 Z" fill="#93C5FD" stroke="#2563EB" />
                  <text x="110" y="15" fill="#1E3A8A" fontSize="6.5" fontWeight="bold">الزعانف الظهرية</text>
                  {/* Lateral line (الخط الجانبي) */}
                  <path d="M 68 45 Q 120 42, 170 45" stroke="#1D4ED8" strokeWidth="1.5" strokeDasharray="3 3" fill="none" />
                  <text x="120" y="55" fill="#1D4ED8" fontSize="6" fontWeight="bold">الخط الجانبي الحسي 🔍</text>
                </svg>
                <span className="text-[10px] font-black text-blue-900 mt-2">تشريح سمكة البلطي ومقومات التكيف المائي نقلة للمناهج الالكترونية</span>
              </div>
              <div className="space-y-2 text-[10px] font-bold text-gray-700">
                <div className="bg-blue-50 border border-blue-200 p-2.5 rounded-xl">
                  <span className="text-blue-800 block mb-0.5">🟢 الخط الجانبي الحسي:</span>
                  يستشعر أدنى ذبذبات وحركة واهتزازات الماء من حوله، مما ينبه السمكة للأعداء والغذاء.
                </div>
                <div className="bg-blue-50 border border-blue-200 p-2.5 rounded-xl">
                  <span className="text-blue-800 block mb-0.5">🔴 الخياشيم الرقيقة:</span>
                  مغطاة بغطاء عظمي متحرك، مجهزة بشعيرات دموية مجهرية لامتصاص الأكسجين الذائب في الماء.
                </div>
              </div>
            </div>
          </div>
        );
      case 3: // الطيور: هندسة الطيران المذهلة
        return (
          <div className="space-y-4 text-right">
            <h4 className="text-sm font-black text-blue-800 mb-2">{title}</h4>
            <p className="text-[11px] text-gray-500 font-bold mb-2">كيف غير الطائر من قوانين جسمه المادية والتشريحية ليتغلب على وزن الأرض ويحلق؟</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white border-2 border-blue-100 rounded-2xl p-4 flex flex-col items-center">
                {/* Pigeon Aerodynamics Drawing */}
                <svg className="w-full max-w-xs h-36" viewBox="0 0 200 90">
                  {/* Cloud/Wind effects */}
                  <path d="M 10 20 Q 30 15, 50 20 T 90 20" stroke="#E2E8F0" fill="none" strokeWidth="2" />
                  {/* Bird body outline */}
                  <path d="M 40 45 C 60 25, 120 25, 140 45 C 160 50, 150 70, 130 65 C 110 60, 60 60, 40 45 Z" fill="#F1F5F9" stroke="#64748B" strokeWidth="1.5" />
                  {/* Wings expanded */}
                  <path d="M 80 40 C 90 5, 130 5, 120 40 Z" fill="#CBD5E1" stroke="#475569" strokeWidth="1" />
                  {/* Beak & eye */}
                  <polygon points="40,45 30,42 40,39" fill="#F59E0B" />
                  <circle cx="50" cy="40" r="2.5" fill="#000" />
                  {/* Internal Hollow Bones zoom callout */}
                  <circle cx="100" cy="48" r="8" fill="#FEE2E2" stroke="#EF4444" strokeWidth="1" />
                  <path d="M 100 48 L 145 25" stroke="#EF4444" strokeWidth="1" strokeDasharray="2 2" />
                  <text x="145" y="22" fill="#B91C1C" fontSize="6.5" fontWeight="black">عظام مجوفة كأنابيب القش 🪶</text>
                  {/* Air Sacs Callout */}
                  <ellipse cx="75" cy="48" rx="5" ry="3" fill="#93C5FD" opacity="0.8" />
                  <ellipse cx="87" cy="50" rx="4" ry="2.5" fill="#93C5FD" opacity="0.8" />
                  <text x="80" y="66" fill="#1D4ED8" fontSize="6" fontWeight="bold" textAnchor="middle">تسعة أكياس هوائية ممتدة</text>
                </svg>
                <span className="text-[10px] font-black text-blue-900 mt-2">أعاجيب التكيف الهوائي للحمام الجبلي نقلة للمناهج الالكترونية</span>
              </div>
              <div className="space-y-2 text-[10px] font-bold text-gray-700">
                <div className="bg-blue-50 border border-blue-200 p-2.5 rounded-xl">
                  <span className="text-blue-800 block mb-0.5">🦴 العظام المجوفة الخفيفة:</span>
                  مملوءة بالهواء بدلاً من النخاع الثقيل، لتوفر أقصى خفة ممكنة مع متانة ميكانيكية لا تقصف.
                </div>
                <div className="bg-blue-50 border border-blue-200 p-2.5 rounded-xl">
                  <span className="text-blue-800 block mb-0.5">🎈 الأكياس الهوائية التسعة:</span>
                  تخزن الهواء النقي وتمد الرئة بتدفق مستمر من الأكسجين أثناء الصعود والهبوط وتخفف الوزن النوعي للطائر.
                </div>
              </div>
            </div>
          </div>
        );
      default:
        // Default comparison table
        return (
          <div className="space-y-4 text-right">
            <h4 className="text-sm font-black text-blue-800 mb-2">{title}</h4>
            <div className="bg-[#FAF9F5] border border-gray-200 rounded-2xl p-4">
              <p className="text-xs text-gray-700 font-bold leading-relaxed mb-3">
                أهم معايير التميز بين طوائف الفقاريات الخمسة المقررة:
              </p>
              <div className="overflow-hidden rounded-xl border border-gray-200">
                <table className="w-full text-right text-[10px]">
                  <thead>
                    <tr className="bg-blue-600 text-white font-black">
                      <th className="p-2">الطائفة</th>
                      <th className="p-2">تنظيم الحرارة</th>
                      <th className="p-2">نمط التنفس</th>
                      <th className="p-2">غطاء الجسم المميز</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 font-medium">
                    <tr className="bg-white">
                      <td className="p-2 font-bold text-blue-700">الأسماك والبرمائيات</td>
                      <td className="p-2">باردة الدم (متغيرة)</td>
                      <td className="p-2">خياشيم / جلد رطب</td>
                      <td className="p-2">قشور / جلد ناعم مخاطي</td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className="p-2 font-bold text-blue-700">الزواحف</td>
                      <td className="p-2">باردة الدم (متغيرة)</td>
                      <td className="p-2">رئات قوية بالتراب</td>
                      <td className="p-2">حراشف قرنية جافة مانعة تبخر</td>
                    </tr>
                    <tr className="bg-white">
                      <td className="p-2 font-bold text-blue-700">الطيور والثدييات</td>
                      <td className="p-2">ثابتة الحرارة (دافئة)</td>
                      <td className="p-2">رئات متطورة للغاية</td>
                      <td className="p-2">ريش / شعر، صوف، وبر</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        );
    }
  }

  // RENDER UNIT 5: حياة النبات
  if (unitId === 5) {
    switch (slideIndex) {
      case 0: // Cover
        return (
          <div className="flex flex-col items-center justify-center text-center p-6 bg-[#FAF9F5] border-4 border-dashed border-[#CCD5AE] rounded-3xl min-h-[400px]">
            <div className="w-full max-w-sm mb-4 rounded-2xl overflow-hidden shadow-md border-4 border-white transform rotate-1 hover:rotate-0 transition-all">
              <img src={photosynthesisPlant} alt={title} className="w-full h-44 object-cover" referrerPolicy="no-referrer" />
            </div>
            <h1 className="text-2xl font-black text-green-800 mb-2 leading-normal">{title}</h1>
            <span className="bg-green-100 text-green-800 px-3 py-1.5 rounded-full text-[11px] font-bold shadow-xs mb-3 inline-block">
              عالم النبات، البناء الضوئي والنقل • المنهج السوداني
            </span>
            <p className="text-xs text-gray-600 max-w-md font-bold leading-relaxed">
              أهلاً بك في المصنع الأخضر العبقري للطبيعة. نكشف هنا أسرار البناء الضوئي، وتحدي الصعود المستمر للمياه عبر أوعية الخشب واللحاء ضد قوى جاذبية كوكب الأرض.
            </p>
          </div>
        );
      case 1: // البناء الضوئي: خط الإنتاج الأول
        return (
          <div className="space-y-4 text-right">
            <h4 className="text-sm font-black text-green-800 mb-2">{title}</h4>
            <p className="text-[11px] text-gray-500 font-bold mb-2">كيف تحول البلاستيدات الخضراء بالورقة طاقة الشمس الساقطة إلى سكر نقي وغذاء مادي؟</p>
            <div className="bg-white border-2 border-green-100 rounded-2xl p-4 flex flex-col items-center">
              {/* Photosynthesis Leaf & Sun Diagram */}
              <svg className="w-full max-w-sm h-40" viewBox="0 0 250 110">
                {/* Sun */}
                <circle cx="30" cy="25" r="12" fill="#FBBF24" className="animate-pulse" />
                <path d="M 30 5 L 30 10 M 30 40 L 30 45 M 10 25 L 15 25 M 45 25 L 50 25 M 16 11 L 21 15" stroke="#FBBF24" strokeWidth="2" />
                <text x="30" y="48" fill="#B45309" fontSize="6.5" fontWeight="bold" textAnchor="middle">أشعة الشمس ☀️</text>
                
                {/* Green Leaf on stem */}
                <path d="M 70 85 Q 110 50, 180 50 C 190 60, 180 80, 150 85 C 110 88, 80 88, 70 85 Z" fill="#34D399" stroke="#059669" strokeWidth="2" />
                <path d="M 70 85 Q 115 67, 180 50" stroke="#059669" strokeWidth="1.5" fill="none" />
                
                {/* Inputs: Water (Blue) */}
                <path d="M 72 105 L 82 92" stroke="#3B82F6" strokeWidth="2.5" markerEnd="url(#arrow)" />
                <text x="75" y="108" fill="#1D4ED8" fontSize="7" fontWeight="bold">ماء H₂O (من التربة)</text>
                
                {/* Inputs: Carbon Dioxide (Grey) */}
                <path d="M 100 20 Q 115 35, 125 50" stroke="#6B7280" strokeWidth="2" strokeDasharray="3 2" markerEnd="url(#arrow)" fill="none" />
                <text x="100" y="15" fill="#374151" fontSize="7" fontWeight="bold">غاز ثاني أكسيد الكربون CO₂</text>
                
                {/* Outputs: Oxygen (Blue bubbles) */}
                <path d="M 160 55 Q 175 40, 190 25" stroke="#10B981" strokeWidth="2" strokeDasharray="3 2" markerEnd="url(#arrow)" fill="none" />
                <text x="195" y="20" fill="#047857" fontSize="7" fontWeight="black">غاز الأكسجين O₂ (المطلق بالهواء)</text>
                
                {/* Outputs: Glucose (Gold) */}
                <rect x="145" y="72" width="30" height="11" fill="#FBBF24" stroke="#D97706" rx="2" />
                <text x="160" y="80" fill="#78350f" fontSize="6.5" fontWeight="black" textAnchor="middle">سكر الجلوكوز</text>
              </svg>
              <div className="bg-green-50 border border-green-200 p-2.5 rounded-xl text-center w-full text-[10px] text-green-900 font-extrabold leading-relaxed mt-2">
                 معادلة البناء الضوئي: ثاني أكسيد الكربون + ماء + ضوء شمس ← سكر جلوكوز + أكسجين
              </div>
            </div>
          </div>
        );
      case 2: // أوعية النقل: الخشب واللحاء
        return (
          <div className="space-y-4 text-right">
            <h4 className="text-sm font-black text-green-800 mb-2">{title}</h4>
            <p className="text-[11px] text-gray-500 font-bold mb-2">شبكة الطرق والمواسير السريعة في النبات لتأمين التوزيع المتوازن للغذاء والماء:</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-[#FAF9F5] border-2 border-[#E9EDC9] rounded-2xl p-4 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] bg-sky-100 text-sky-800 px-2 py-0.5 rounded-full font-bold inline-block mb-1">صعوداً فقط (اتجاه واحد)</span>
                  <h5 className="font-extrabold text-xs text-sky-900 mb-1">أوعية الخشب (Xylem)</h5>
                  <p className="text-[10px] text-gray-600 leading-relaxed mb-2">
                    تنقل الماء الصافي والذائب فيه الأملاح المعدنية من الجذور صعوداً باتجاه الساق والأوراق فقط.
                  </p>
                </div>
                {/* Xylem Pipe SVG */}
                <svg className="w-16 h-20 mx-auto mt-2" viewBox="0 0 40 50">
                  <rect x="12" y="0" width="16" height="50" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2" />
                  {/* Water drops moving up */}
                  <circle cx="20" cy="10" r="2.5" fill="#3b82f6" />
                  <circle cx="20" cy="25" r="2.5" fill="#3b82f6" />
                  <circle cx="20" cy="40" r="2.5" fill="#3b82f6" />
                  <path d="M 20 46 L 20 32" stroke="#0284c7" strokeWidth="1.5" markerEnd="url(#arrow)" />
                </svg>
              </div>

              <div className="bg-[#FAF9F5] border-2 border-[#E9EDC9] rounded-2xl p-4 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full font-bold inline-block mb-1">في جميع الاتجاهات</span>
                  <h5 className="font-extrabold text-xs text-amber-900 mb-1">أوعية اللحاء (Phloem)</h5>
                  <p className="text-[10px] text-gray-600 leading-relaxed mb-2">
                    تنقل الغذاء الجاهز المصنع (السكريات الكثيفة) من مصانع الأوراق إلى البراعم والجذور للتخزين والنمو.
                  </p>
                </div>
                {/* Phloem Pipe SVG */}
                <svg className="w-16 h-20 mx-auto mt-2" viewBox="0 0 40 50">
                  <rect x="12" y="0" width="16" height="50" fill="#fef3c7" stroke="#d97706" strokeWidth="2" strokeDasharray="1 1" />
                  {/* Food molecules moving up and down */}
                  <circle cx="20" cy="12" r="3" fill="#f59e0b" />
                  <circle cx="20" cy="38" r="3" fill="#f59e0b" />
                  <path d="M 20 22 L 20 8" stroke="#d97706" strokeWidth="1" markerEnd="url(#arrow)" />
                  <path d="M 20 28 L 20 42" stroke="#d97706" strokeWidth="1" markerEnd="url(#arrow)" />
                </svg>
              </div>
            </div>
          </div>
        );
      case 3: // تحدي الجاذبية: قوة النتح الساحبة
        return (
          <div className="space-y-4 text-right">
            <h4 className="text-sm font-black text-green-800 mb-2">{title}</h4>
            <p className="text-[11px] text-gray-500 font-bold mb-2">كيف تصعد قطرات الماء لعلو أشجار الصمغ العربي دون مضخات كهربائية؟</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white border-2 border-green-100 rounded-2xl p-4 flex flex-col items-center justify-center">
                {/* Suction Straw SVG */}
                <svg className="w-full max-w-xs h-36" viewBox="0 0 200 90">
                  {/* Tree Trunk */}
                  <rect x="90" y="30" width="20" height="60" fill="#8B5A2B" />
                  {/* Leaves on top */}
                  <circle cx="100" cy="20" r="22" fill="#10B981" opacity="0.9" />
                  {/* Water vapor escaping (النتح) */}
                  <path d="M 100 10 Q 105 0, 100 -5" stroke="#93C5FD" strokeWidth="1.5" strokeDasharray="2 2" />
                  <path d="M 112 12 Q 117 2, 112 -3" stroke="#93C5FD" strokeWidth="1.5" strokeDasharray="2 2" />
                  <text x="130" y="8" fill="#2563EB" fontSize="7" fontWeight="black">تبخر بخار الماء من الثغور 💨</text>
                  {/* Suction Arrow inside trunk */}
                  <path d="M 100 80 L 100 35" stroke="#3B82F6" strokeWidth="2.5" markerEnd="url(#arrow)" />
                  <text x="75" y="65" fill="#1D4ED8" fontSize="6.5" fontWeight="bold">قوة السحب للأعلى ↑</text>
                </svg>
                <span className="text-[10px] font-black text-green-900 mt-2">محاكاة النتح كقشة شراب تسحب الماء من قاع الكأس</span>
              </div>
              <div className="space-y-2">
                <div className="bg-green-50 border border-green-200 p-3 rounded-2xl text-[10px] text-gray-700 font-bold leading-normal">
                   السر يكمن في <strong>النتح (Transpiration)</strong>: عند تبخر جزيء ماء واحد من ثغور الورقة بفعل حرارة شمس السودان الحارقة، فإنه يسحب خلفه سلسلة كاملة متماسكة من جزيئات الماء المترابطة بالخشب من قاع الجذور بفضل قوى التماسك والتلاصق العجيبة!
                </div>
              </div>
            </div>
          </div>
        );
      default:
        // Default table
        return (
          <div className="space-y-4 text-right">
            <h4 className="text-sm font-black text-green-800 mb-2">{title}</h4>
            <div className="bg-[#FAF9F5] border border-gray-200 rounded-2xl p-4">
              <p className="text-xs text-gray-700 font-bold leading-relaxed mb-3">
                المخطط المعماري وخلايا الورقة والجذور المقررة:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[10px] text-gray-700 font-bold">
                <div className="bg-white p-3 rounded-xl border border-gray-200">
                  <span className="text-green-800 block mb-1">الورقة (أرضية المصنع):</span>
                  مغطاة بطبقة الكيوتيكل الشمعية لحفظ الرطوبة، وتحتوي الثغور تفتح وتغلق عبر الخلايا الحارسة لضبط عبور غاز الأكسجين وبخار الماء.
                </div>
                <div className="bg-white p-3 rounded-xl border border-gray-200">
                  <span className="text-green-800 block mb-1">الجذور (بوابات الدخول):</span>
                  مجهزة بشعيرات جذرية دقيقة متفرعة بكثافة هائلة، توفر أكبر مساحة سطح ملامسة للتربة لامتصاص الماء والنيتروجين الميسر.
                </div>
              </div>
            </div>
          </div>
        );
    }
  }

  // RENDER UNIT 6: البيئة
  if (unitId === 6) {
    switch (slideIndex) {
      case 0: // Cover
        return (
          <div className="flex flex-col items-center justify-center text-center p-6 bg-[#FAF9F5] border-4 border-dashed border-[#CCD5AE] rounded-3xl min-h-[400px]">
            <div className="w-full max-w-sm mb-4 rounded-2xl overflow-hidden shadow-md border-4 border-white transform rotate-1 hover:rotate-0 transition-all">
              <img src={ecologyCycles} alt={title} className="w-full h-44 object-cover" referrerPolicy="no-referrer" />
            </div>
            <h1 className="text-2xl font-black text-teal-800 mb-2 leading-normal">{title}</h1>
            <span className="bg-teal-100 text-teal-800 px-3 py-1.5 rounded-full text-[11px] font-bold shadow-xs mb-3 inline-block">
              علم البيئة وحماية الكوكب • المنهج السوداني
            </span>
            <p className="text-xs text-gray-600 max-w-md font-bold leading-relaxed">
              كيف يتنفس الكوكب؟ رحلة لدراسة دورات المادة كحلقات أبدية مغلقة، وفهم التحديات الكبرى كالتصحر وزوال الغابات، واستكشاف حلول ذكية كأحزمة شجر الهشاب.
            </p>
          </div>
        );
      case 1: // دورة الماء في الطبيعة
        return (
          <div className="space-y-4 text-right">
            <h4 className="text-sm font-black text-teal-800 mb-2">{title}</h4>
            <p className="text-[11px] text-gray-500 font-bold mb-2">الدورة اللامتناهية لشريان الحياة وصعود قطرات المياه وهبوطها مبرهنة بمراحل ثلاثة:</p>
            <div className="bg-white border-2 border-teal-100 rounded-2xl p-4 flex flex-col items-center">
              {/* Water cycle SVG */}
              <svg className="w-full max-w-sm h-40" viewBox="0 0 250 110">
                {/* Sea/Ocean */}
                <rect x="0" y="85" width="250" height="25" fill="#3B82F6" opacity="0.8" />
                <path d="M 0 85 Q 30 80, 60 85 T 120 85 T 180 85 T 240 85" stroke="#1D4ED8" fill="none" strokeWidth="1.5" />
                <text x="40" y="100" fill="#fff" fontSize="8" fontWeight="bold">البحار والمحيطات 🌊</text>
                
                {/* Sun */}
                <circle cx="210" cy="25" r="12" fill="#F59E0B" />
                
                {/* Clouds */}
                <ellipse cx="60" cy="25" rx="18" ry="8" fill="#E2E8F0" />
                <ellipse cx="74" cy="28" rx="14" ry="7" fill="#E2E8F0" />
                <text x="67" y="28" fill="#475569" fontSize="6.5" fontWeight="bold" textAnchor="middle">غيوم متحملة ☁️</text>
                
                {/* Step 1: Evaporation (صعود) */}
                <path d="M 180 80 Q 185 60, 190 40" stroke="#EF4444" strokeWidth="1.5" strokeDasharray="3 2" markerEnd="url(#arrow)" fill="none" />
                <text x="210" y="60" fill="#B91C1C" fontSize="7" fontWeight="black" textAnchor="middle">1. التبخر ☀️</text>
                
                {/* Step 2: Condensation (تكثيف) */}
                <path d="M 160 25 L 105 25" stroke="#3B82F6" strokeWidth="1.5" strokeDasharray="2 2" markerEnd="url(#arrow)" fill="none" />
                <text x="135" y="18" fill="#1D4ED8" fontSize="7" fontWeight="black" textAnchor="middle">2. التكاثف ❄️</text>
                
                {/* Step 3: Precipitation (هطول) */}
                <path d="M 60 38 L 60 70" stroke="#3B82F6" strokeWidth="1.5" markerEnd="url(#arrow)" fill="none" />
                {/* rain drops */}
                <circle cx="56" cy="46" r="1" fill="#3B82F6" />
                <circle cx="64" cy="54" r="1" fill="#3B82F6" />
                <circle cx="56" cy="62" r="1" fill="#3B82F6" />
                <text x="32" y="55" fill="#1E3A8A" fontSize="7" fontWeight="black">3. الهطول (المطر) 🌧️</text>
              </svg>
              <div className="bg-teal-50 border border-teal-200 p-2 rounded-xl text-center w-full text-[10px] text-teal-900 font-extrabold leading-relaxed mt-2">
                 تبخر مستمر بفعل الشمس ← تكاثف في طبقات الجو الباردة ← هطول أمطار تغذي المياه الجوفية والأنهار.
              </div>
            </div>
          </div>
        );
      case 2: // بطل الدورة: بكتيريا الرايزوبيوم وتثبيت النيتروجين الجوي
        return (
          <div className="space-y-4 text-right">
            <h4 className="text-sm font-black text-teal-800 mb-2">{title}</h4>
            <p className="text-[11px] text-gray-500 font-bold mb-2">كيف يتكامل نبات الفول السوداني وبكتيريا الرايزوبيوم لالتقاط النيتروجين العصي من هواء الأرض؟</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white border-2 border-teal-100 rounded-2xl p-4 flex flex-col items-center justify-center">
                {/* Root nodules drawing */}
                <svg className="w-full max-w-xs h-36" viewBox="0 0 200 90">
                  {/* Soil Line */}
                  <line x1="0" y1="20" x2="200" y2="20" stroke="#78350F" strokeWidth="2" />
                  {/* Legume Stem */}
                  <line x1="100" y1="5" x2="100" y2="20" stroke="#10B981" strokeWidth="3" />
                  {/* Roots */}
                  <path d="M 100 20 Q 90 40, 70 65" stroke="#D97706" strokeWidth="2" fill="none" />
                  <path d="M 100 20 Q 110 50, 130 75" stroke="#D97706" strokeWidth="2" fill="none" />
                  {/* Root nodules (العقد الجذرية) */}
                  <circle cx="85" cy="35" r="4.5" fill="#EF4444" stroke="#B91C1C" strokeWidth="1" />
                  <circle cx="108" cy="45" r="5" fill="#EF4444" stroke="#B91C1C" strokeWidth="1" />
                  <circle cx="120" cy="60" r="4.5" fill="#EF4444" stroke="#B91C1C" strokeWidth="1" />
                  {/* Zoom glass circle */}
                  <circle cx="155" cy="45" r="18" stroke="#1D4ED8" strokeWidth="1.5" fill="none" />
                  <line x1="124" y1="47" x2="137" y2="45" stroke="#1D4ED8" strokeWidth="1" strokeDasharray="2 2" />
                  <text x="155" y="48" fill="#1E3A8A" fontSize="6" fontWeight="black" textAnchor="middle">بكتيريا الرايزوبيوم</text>
                  <text x="155" y="56" fill="#1E3A8A" fontSize="5" fontWeight="bold" textAnchor="middle">تثبت النيتروجين</text>
                  
                  <text x="80" y="55" fill="#78350F" fontSize="6.5" fontWeight="black">العقد الجذرية 🔴</text>
                </svg>
                <span className="text-[10px] font-black text-teal-900 mt-2">علاقة المنفعة المتبادلة والتعايش البكتيري نقلة للمناهج الالكترونية</span>
              </div>
              <div className="space-y-2 text-[10px] font-bold text-gray-700">
                <div className="bg-teal-50 border border-teal-200 p-2.5 rounded-xl">
                  <span className="text-teal-800 block mb-0.5">🌾 بكتيريا الرايزوبيوم في العقد:</span>
                  تأخذ غاز النيتروجين المعقد وتحوله لنترات ميسرة جداً ليمتصها نبات الفول ليبني بروتينه الثمين.
                </div>
                <div className="bg-teal-50 border border-teal-200 p-2.5 rounded-xl">
                  <span className="text-teal-800 block mb-0.5">☀️ ماذا يقدم الفول بالمقابل؟</span>
                  يوفر مأوىً آمناً جداً للبكتيريا، ويمدها بسكر الجلوكوز الفائض من عملية البناء الضوئي.
                </div>
              </div>
            </div>
          </div>
        );
      case 3: // تكامل دورات الطبيعة
        return (
          <div className="space-y-4 text-right">
            <h4 className="text-sm font-black text-teal-800 mb-2">{title}</h4>
            <p className="text-[11px] text-gray-500 font-bold mb-2">ثلاث تروس مخفية تدور في تماسك بديع طوال ملايين السنين لدعم توازن الكوكب الطبيعي:</p>
            <div className="bg-white border-2 border-teal-100 rounded-2xl p-4 flex flex-col items-center">
              {/* Interlocking Gears SVG */}
              <svg className="w-44 h-44 text-teal-600 animate-spin-slow" viewBox="0 0 100 100">
                {/* 3 interlocking gears representations */}
                <circle cx="50" cy="50" r="14" fill="#0D9488" stroke="#042F2E" strokeWidth="2" />
                <text x="50" y="53" fill="#fff" fontSize="5" textAnchor="middle" fontWeight="bold">دورة الكربون</text>
                <circle cx="34" cy="34" r="14" fill="#0284C7" stroke="#0369A1" strokeWidth="2" />
                <text x="34" y="37" fill="#fff" fontSize="5" textAnchor="middle" fontWeight="bold">دورة الماء</text>
                <circle cx="66" cy="34" r="14" fill="#16A34A" stroke="#15803D" strokeWidth="2" />
                <text x="66" y="37" fill="#fff" fontSize="5" textAnchor="middle" fontWeight="bold">دورة النيتروجين</text>
              </svg>
              <div className="bg-[#FEFAE0]/50 p-2.5 rounded-xl text-center w-full mt-2 text-[10px] text-amber-900 font-extrabold">
                ⚙️ الترابط المطلق: أي تدهور أو خلل في تروس دورة واحدة (كحرق الوقود المفرط وتلويث المياه) يؤدي لخلل وتوقف شامل لباقي التروس الطبيعية على الكوكب!
              </div>
            </div>
          </div>
        );
      default:
        // Default table/solutions page
        return (
          <div className="space-y-4 text-right">
            <h4 className="text-sm font-black text-teal-800 mb-2">{title}</h4>
            <div className="bg-[#FAF9F5] border border-gray-200 rounded-2xl p-4">
              <p className="text-xs text-gray-700 font-bold leading-relaxed mb-3">
                المشكلات البيئية الكبرى المقررة وحلول التوازن الذكي للبلاد:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[10px] text-gray-700 font-bold">
                <div className="bg-white p-3 rounded-xl border border-gray-200">
                  <span className="text-teal-800 block mb-1">التصحر وزحف الرمال:</span>
                  تدهور خصوبة الأراضي بسبب الجفاف والرعي المفرط.<br />
                  <strong>المبادرة الذكية:</strong> أحزمة شجر الهشاب كحواجز خضراء رادعة للرمال وتدر ذهب الصمغ العربي.
                </div>
                <div className="bg-white p-3 rounded-xl border border-gray-200">
                  <span className="text-teal-800 block mb-1">محمية الدندر الوطنية 🐆:</span>
                  تعتبر واحدة من أكبر المحميات في قارة أفريقيا لإنقاذ السلالات النادرة من التماسيح والنمور والطيور، وحفظ توازن شبكات الغذاء.
                </div>
              </div>
            </div>
          </div>
        );
    }
  }

  return (
    <div className="text-center p-6 bg-gray-50 border border-gray-200 rounded-2xl">
      <h3 className="font-bold text-sm text-gray-800">{title}</h3>
      <p className="text-xs text-gray-500 mt-2">لم يتم العثور على محتوى مخصص لهذه الصفحة.</p>
    </div>
  );
};
