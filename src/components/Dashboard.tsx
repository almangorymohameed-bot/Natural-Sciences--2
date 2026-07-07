import React from 'react';
import { Unit, UserProgress } from '../types';
import * as Icons from 'lucide-react';

interface DashboardProps {
  units: Unit[];
  progress: UserProgress;
  onSelectUnit: (unitId: number, tab: 'lessons' | 'labs' | 'quizzes') => void;
  onOpenNotebook?: () => void;
}

// Icon helper mapping to dynamically resolve Lucide components from strings
const iconMap: { [key: string]: React.ComponentType<any> } = {
  GraduationCap: Icons.GraduationCap,
  Settings: Icons.Settings,
  Atom: Icons.Atom,
  PawPrint: Icons.PawPrint,
  Leaf: Icons.Leaf,
  Globe: Icons.Globe,
};

export const Dashboard: React.FC<DashboardProps> = ({ units, progress, onSelectUnit, onOpenNotebook }) => {
  // Analyze academic performance and identify learning gaps / weaknesses
  const weakUnits = units.filter(unit => 
    progress.completedQuizzes[unit.id] !== undefined && 
    progress.completedQuizzes[unit.id] < 80
  );

  const strongUnits = units.filter(unit => 
    progress.completedQuizzes[unit.id] !== undefined && 
    progress.completedQuizzes[unit.id] >= 80
  );

  const untestedUnits = units.filter(unit => 
    progress.completedQuizzes[unit.id] === undefined
  );

  const totalQuizzesTaken = Object.keys(progress.completedQuizzes).length;

  const [showDiagnosticStatus, setShowDiagnosticStatus] = React.useState(false);
  const [showNotebookBanner, setShowNotebookBanner] = React.useState(false);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in" id="dashboard-container">
      {/* Dynamic Academic Diagnosis & Learning Gaps Panel */}
      <div className="bg-white border-2 border-[#D4A373]/30 rounded-3xl p-6 sm:p-8 shadow-sm mb-10 text-right">
        <div className={`flex flex-col md:flex-row items-start md:items-center justify-between gap-4 transition-all duration-300 ${showDiagnosticStatus ? 'border-b border-natural-border pb-4 mb-6' : ''}`}>
          <div>
            <span className="bg-[#E9EDC9] text-[#4A6741] px-3.5 py-1 rounded-full text-xs font-bold tracking-widest mb-2 inline-block">
              🩺 مركز تشخيص مستوى التحصيل الدراسي والدعم الأكاديمي
            </span>
            <h2 className="text-2xl font-extrabold text-natural-green">
              <span className="text-[#D4A373] font-black">{progress.studentName}</span> • تقرير الأداء الحالي
            </h2>
          </div>
          <button
            onClick={() => setShowDiagnosticStatus(!showDiagnosticStatus)}
            className="flex items-center gap-2 bg-natural-green-pale px-4 py-2.5 rounded-xl border border-natural-border hover:bg-natural-green-pale/80 active:scale-95 transition cursor-pointer select-none"
            title={showDiagnosticStatus ? "انقر لإخفاء الحالة" : "انقر لإظهار الحالة"}
          >
            <Icons.Activity className="h-5 w-5 text-natural-green animate-pulse" />
            <span className="text-xs text-natural-muted font-bold">
              حالة التشخيص: {showDiagnosticStatus ? (
                <span className="text-natural-green mr-1 font-extrabold">{totalQuizzesTaken > 0 ? "نشط ومحدث (انقر للإخفاء)" : "بانتظار الاختبارات (انقر للإخفاء)"}</span>
              ) : (
                <span className="text-stone-500 bg-stone-200/60 hover:bg-stone-200 px-2.5 py-1 rounded-lg font-bold text-[10px] mr-1 transition-all">اضغط للكشف 👁️</span>
              )}
            </span>
          </button>
        </div>

        {/* Diagnostic content shown only when toggled */}
        {showDiagnosticStatus && (
          <div className="animate-slide-up space-y-6">
            {/* 1. Case: No tests taken yet */}
            {totalQuizzesTaken === 0 && (
              <div className="bg-[#FEFAE0]/40 border border-[#E9EDC9] rounded-2xl p-6 text-natural-text">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-[#FEFAE0] rounded-xl text-2xl">💡</div>
                  <div className="flex-1">
                    <h4 className="text-base font-bold text-natural-brown mb-1.5">
                      بطلنا المتميز، ابدأ باختبار معلوماتك لتفعيل محلل القصور الدراسي!
                    </h4>
                    <p className="text-xs text-natural-muted leading-relaxed mb-4">
                      لكي نتمكن من تحديد الدروس التي تجد فيها صعوبة وتقديم النصائح المخصصة لمراجعتها، يرجى تصفح شروحات الدروس ثم الضغط على زر <strong>«الاختبار»</strong> في أسفل أي وحدة لحل الأسئلة وقياس مستواك.
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {units.slice(0, 3).map((u) => (
                        <button
                          key={u.id}
                          onClick={() => onSelectUnit(u.id, 'quizzes')}
                          className="text-xs bg-white border border-[#D4A373] hover:bg-[#FEFAE0] text-[#D4A373] px-3 py-1.5 rounded-lg font-bold transition flex items-center gap-1 cursor-pointer"
                        >
                          <span>📝 اختبار:</span>
                          <span>{u.title}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 2. Case: Learning Gaps Detected (Weak Units with Score < 80%) */}
            {totalQuizzesTaken > 0 && weakUnits.length > 0 && (
              <div className="space-y-4">
                <div className="bg-red-50/50 border border-red-100 rounded-2xl p-5">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-red-100 text-red-600 rounded-lg">
                      <Icons.AlertTriangle className="h-5 w-5" />
                    </div>
                    <div className="flex-grow">
                      <h4 className="text-base font-bold text-red-800 mb-1">
                        تنبيه القصور الأكاديمي: تم رصد فجوات استيعاب في بعض الدروس!
                      </h4>
                      <p className="text-xs text-red-600/90 leading-relaxed">
                        لقد أحرزت درجات أقل من المأمول (أقل من ٨٠٪) في اختبارات الوحدات التالية. ننصحك بشدة بمراجعة الدروس المحددة وتجربة أنشطتها الاستقصائية مجدداً لرفع تحصيلك الدراسي.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {weakUnits.map((unit) => {
                    const score = progress.completedQuizzes[unit.id];
                    const isCritical = score < 50;

                    return (
                      <div 
                        key={unit.id}
                        className="border border-natural-border hover:border-[#D4A373] bg-[#FAFAF5]/60 rounded-2xl p-4 transition-all"
                      >
                        <div className="flex items-center justify-between mb-3 border-b border-natural-border/60 pb-2">
                          <span className="font-bold text-xs text-natural-text flex items-center gap-1">
                            <span>{unit.badgeIcon}</span>
                            <span>{unit.title}</span>
                          </span>
                          <span className={`text-xs px-2.5 py-1 rounded-full font-bold ${
                            isCritical ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'
                          }`}>
                            {isCritical ? `قصور حرج: ${score}%` : `قصور متوسط: ${score}%`}
                          </span>
                        </div>

                        <p className="text-[11px] text-natural-muted mb-2 font-medium">
                          ⚠️ يتوجب عليك مراجعة الدروس التالية لتقوية فهمك:
                        </p>
                        
                        <ul className="space-y-1.5 mb-4 text-xs text-natural-text pr-3 border-r-2 border-[#D4A373]/30">
                          {unit.lessons.map((lesson) => (
                            <li key={lesson.id} className="flex items-center gap-1.5">
                              <span className="text-[#D4A373] text-[8px]">●</span>
                              <span className="truncate">{lesson.title}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => onSelectUnit(unit.id, 'lessons')}
                            className="flex-1 py-1.5 bg-natural-green text-white hover:bg-natural-green/90 rounded-lg text-xs font-bold transition flex items-center justify-center gap-1 cursor-pointer"
                          >
                            <Icons.BookOpen className="h-3.5 w-3.5" />
                            <span>مراجعة الشروحات والدروس</span>
                          </button>
                          <button
                            onClick={() => onSelectUnit(unit.id, 'quizzes')}
                            className="py-1.5 px-3 bg-[#E9EDC9] hover:bg-[#CCD5AE] text-[#4A6741] rounded-lg text-xs font-bold transition flex items-center gap-1 cursor-pointer"
                            title="إعادة الاختبار لرفع الدرجة"
                          >
                            <Icons.RefreshCw className="h-3.5 w-3.5" />
                            <span>إعادة التقييم</span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 3. Case: Tested & Score is Excellent (>= 80%) in All taken quizzes */}
            {totalQuizzesTaken > 0 && weakUnits.length === 0 && (
              <div className="bg-emerald-50/50 border border-emerald-100 rounded-2xl p-5 text-emerald-800">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-emerald-100 text-emerald-600 rounded-lg">
                    <Icons.Award className="h-5 w-5" />
                  </div>
                  <div className="flex-grow">
                    <h4 className="text-base font-bold mb-1">
                      أداء ممتاز وباهر جداً! مستواك الأكاديمي مثالي ومبهر 🏆
                    </h4>
                    <p className="text-xs text-emerald-700/90 leading-relaxed">
                      تهانينا! لقد حصلت على درجات متفوقة (أعلى من ٨٠٪) في جميع الوحدات التي اختبرتها حتى الآن. ذكاؤك واجتهادك يثبتان أنك عالم المستقبل الاستثنائي! واصل المذاكرة لتحافظ على هذا المستوى الرفيع.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* 4. Display Untested Units as "Recommendations to assess" */}
            {totalQuizzesTaken > 0 && untestedUnits.length > 0 && (
              <div className="mt-4 pt-4 border-t border-natural-border/60">
                <p className="text-xs font-bold text-natural-muted mb-2 flex items-center gap-1.5">
                  <span>📝 وحدات متبقية لم يجرِ تقييمها بعد:</span>
                </p>
                <div className="flex flex-wrap gap-2">
                  {untestedUnits.map((unit) => (
                    <button
                      key={unit.id}
                      onClick={() => onSelectUnit(unit.id, 'quizzes')}
                      className="bg-natural-green-pale border border-natural-border hover:bg-natural-green-light text-natural-text text-xs px-3 py-1.5 rounded-lg transition flex items-center gap-1 cursor-pointer"
                    >
                      <span className="text-sm">{unit.badgeIcon}</span>
                      <span>{unit.title}</span>
                      <span className="text-[10px] text-natural-muted font-normal">(اضغط للتقييم)</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Interactive Science Notebook Promo Banner */}
      {showNotebookBanner ? (
        <div className="bg-gradient-to-r from-emerald-50/70 via-[#FAF9F5] to-amber-50/70 border-2 border-emerald-200/60 rounded-3xl p-6 mb-8 text-right flex flex-col md:flex-row items-center justify-between gap-6 shadow-xs relative animate-slide-up">
          <button 
            onClick={() => setShowNotebookBanner(false)}
            className="absolute top-4 left-4 text-emerald-800/60 hover:text-emerald-800 p-1.5 hover:bg-emerald-100/50 rounded-lg transition active:scale-90"
            title="إخفاء"
          >
            <span className="text-sm font-bold">✖ إخفاء</span>
          </button>
          <div className="flex items-start gap-4">
            <div 
              onClick={() => setShowNotebookBanner(false)}
              className="p-4 bg-emerald-600 text-white rounded-2xl shadow-sm shrink-0 cursor-pointer hover:bg-emerald-700 active:scale-95 transition"
              title="اضغط للتصغير"
            >
              <span className="text-3xl">📚</span>
            </div>
            <div>
              <span className="bg-[#FEFAE0] text-amber-800 px-3 py-1 rounded-full text-[10px] font-black select-none inline-block mb-2">
                جديد وحصري • ركن الطالب الاستكشافي
              </span>
              <h3 className="text-lg font-black text-emerald-800 mb-1 leading-snug">دفتر العلوم التفاعلي (مذكرة  )</h3>
              <p className="text-xs text-gray-600 font-bold leading-relaxed max-w-2xl">
                تصفح أوراق مذكرات نقلة للمناهج الالكترونية التلخيصية الذكية لجميع وحدات المقرر (طبيعة العلم، الشغل، تركيب المادة، الحبليات والبيئة). معزز بالبودكاست العلمي الحواري التوضيحي بين أحمد وسارة وأسئلة الفهم العبقرية!
              </p>
            </div>
          </div>
          {onOpenNotebook && (
            <button
              onClick={onOpenNotebook}
              className="w-full md:w-auto py-3 px-6 bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs rounded-xl shadow-xs transition duration-300 cursor-pointer flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
            >
              <span>📖 تصفح المذكرة الآن</span>
            </button>
          )}
        </div>
      ) : (
        <div className="bg-emerald-50/40 border border-emerald-100 rounded-2xl p-4 mb-8 text-right flex items-center justify-between gap-4 animate-fade-in">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowNotebookBanner(true)}
              className="p-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-2xl shadow-md transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer flex items-center justify-center shrink-0"
              title="انقر لفتح دفتر العلوم التفاعلي"
              id="show-notebook-banner-btn"
            >
              <span className="text-2xl">📚</span>
            </button>
            <div>
              <h4 className="text-xs font-black text-emerald-800 mb-0.5">📚 هل تريد تصفح دفتر العلوم التفاعلي والمذكرات؟</h4>
              <p className="text-[10px] text-natural-muted">اضغط على الأيقونة الخضراء الاستكشافية لكشف الملخصات الذكية المخصصة لوحدات المقرر والبودكاست الصوتي!</p>
            </div>
          </div>
          <button
            onClick={() => setShowNotebookBanner(true)}
            className="text-[10px] sm:text-xs font-bold text-emerald-700 hover:text-emerald-800 bg-white border border-emerald-200 px-3 py-1.5 rounded-xl transition shadow-2xs active:scale-95 whitespace-nowrap"
          >
            كشف المذكرة 👁️
          </button>
        </div>
      )}

      {/* Grid of the 6 Curriculum Units */}
      <h3 className="text-2xl font-bold text-natural-green mb-6 flex items-center gap-2">
        <span>📖 وحدات المنهج الدراسي المقرر</span>
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="units-grid">
        {units.map((unit) => {
          const IconComponent = iconMap[unit.icon] || Icons.BookOpen;
          const isUnitCompleted = progress.completedUnits.includes(unit.id);
          const quizScore = progress.completedQuizzes[unit.id];
          const isLabDone = progress.completedLabs[unit.id];

          return (
            <div
              key={unit.id}
              className="bg-white border border-natural-border rounded-3xl overflow-hidden hover:shadow-md transition-all duration-300 flex flex-col group relative"
              id={`unit-card-${unit.id}`}
            >
              {/* Unit Card Header Color Banner */}
              <div className={`h-3 bg-[#4A6741]/80`}></div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 bg-natural-green-pale text-natural-green rounded-2xl group-hover:scale-110 transition-transform duration-300">
                      <IconComponent className="h-6 w-6 text-natural-green" />
                    </div>
                    {/* Badge Stamp if complete */}
                    {isUnitCompleted ? (
                      <span className="bg-natural-green-light text-natural-green border border-[#CCD5AE] px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 shadow-sm">
                        <span>{unit.badgeIcon}</span>
                        <span>مكتملة</span>
                      </span>
                    ) : (
                      <span className="bg-natural-green-pale text-natural-muted border border-natural-border/60 px-2.5 py-1 rounded-full text-xs font-medium">
                        قيد الدراسة
                      </span>
                    )}
                  </div>

                  <h4 className="text-lg font-bold text-natural-text mb-2 leading-snug group-hover:text-natural-green transition-colors">
                    {unit.title}
                  </h4>

                  {/* Badges Description */}
                  <div className="text-xs text-natural-muted font-medium mb-4 flex items-center gap-1.5 bg-natural-green-pale px-2.5 py-1.5 rounded-lg border border-natural-border/60">
                    <span className="text-sm">🏅</span>
                    <span>الوسام: {unit.badgeName}</span>
                  </div>

                  {/* Progress Items Indicators */}
                  <div className="space-y-2.5 mb-6">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-natural-muted font-medium flex items-center gap-1">
                        📚 الشروحات والدروس المصورة
                      </span>
                      <span className="text-natural-khaki font-semibold">{unit.lessons.length} دروس</span>
                    </div>

                    <div className="flex justify-between items-center text-xs">
                      <span className="text-natural-muted font-medium flex items-center gap-1">
                        🧪 التجربة الافتراضية
                      </span>
                      {isLabDone ? (
                        <span className="text-natural-green font-bold flex items-center gap-0.5">
                          ✓ تم الاستقصاء
                        </span>
                      ) : (
                        <span className="text-natural-brown font-semibold">بانتظار التجربة</span>
                      )}
                    </div>

                    <div className="flex justify-between items-center text-xs">
                      <span className="text-natural-muted font-medium flex items-center gap-1">
                        🏆 اختبار قياس المستوى
                      </span>
                      {quizScore !== undefined ? (
                        <span className="text-natural-green font-bold">
                          درجة: {quizScore}%
                        </span>
                      ) : (
                        <span className="text-natural-khaki">لم يختبر</span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Sub Action Buttons */}
                <div className="grid grid-cols-3 gap-2 mt-auto border-t border-natural-border/50 pt-4">
                  <button
                    onClick={() => onSelectUnit(unit.id, 'lessons')}
                    className="py-2 px-1 text-center bg-natural-green-pale hover:bg-natural-green-light hover:text-natural-green text-natural-text rounded-xl text-xs font-bold transition flex flex-col items-center gap-1"
                    title="دراسة الدروس وشروحات الصور"
                  >
                    <span>📖</span>
                    <span>الدروس</span>
                  </button>
                  <button
                    onClick={() => onSelectUnit(unit.id, 'labs')}
                    className="py-2 px-1 text-center bg-natural-green-pale hover:bg-natural-yellow hover:text-natural-brown text-natural-text rounded-xl text-xs font-bold transition flex flex-col items-center gap-1"
                    title="القيام بالتجارب الافتراضية التفاعلية"
                  >
                    <span>🧪</span>
                    <span>التجربة</span>
                  </button>
                  <button
                    onClick={() => onSelectUnit(unit.id, 'quizzes')}
                    className="py-2 px-1 text-center bg-natural-green-pale hover:bg-natural-yellow/80 hover:text-natural-muted text-natural-text rounded-xl text-xs font-bold transition flex flex-col items-center gap-1"
                    title="بدء الاختبار القصير"
                  >
                    <span>📝</span>
                    <span>الاختبار</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Curriculum Philosophy / Ministry Card */}
      <div className="mt-12 bg-white border border-natural-border rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col sm:flex-row items-center gap-6 text-right">
        <div className="text-4xl">🏛️</div>
        <div>
          <h4 className="text-base font-bold text-natural-green mb-1">تنمية الفكر العلمي والتعلم بالاستقصاء</h4>
          <p className="text-xs text-natural-muted leading-relaxed">
            تم تصميم هذا المنهج التفاعلي بالكامل لخدمة الطالب السوداني، وتحفيزه على طرح الأسئلة، تدوين الملاحظات، صياغة الفرضيات وتجربتها، لتسهيل استيعاب مفاهيم الكيمياء والفيزياء والأحياء والبيئة، تطبيقاً لرؤية «نتعلم لنعمل».
          </p>
        </div>
      </div>
    </div>
  );
};
