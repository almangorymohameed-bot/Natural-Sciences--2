import React, { useState, useEffect } from 'react';
import { Database, Activity, ClipboardCheck, Layers, HelpCircle, RefreshCw } from 'lucide-react';

interface MassSpectrometerLabProps {
  onComplete: () => void;
}

interface SpectrometerLogEntry {
  id: string;
  isotopeName: string;
  magneticFieldB: string;
  radiusCurvature: string;
  deflectionDegree: string;
  naturalAbundance: string;
  inference: string;
}

export const MassSpectrometerLab: React.FC<MassSpectrometerLabProps> = ({ onComplete }) => {
  const [isotopeSelected, setIsotopeSelected] = useState<20 | 22>(20);
  const [magneticField, setMagneticField] = useState<number>(1.5); // Tesla
  const [isFiring, setIsFiring] = useState<boolean>(false);
  const [fireProgress, setFireProgress] = useState<number>(0);
  const [deflection, setDeflection] = useState<number>(0);
  const [measurementLog, setMeasurementLog] = useState<Array<SpectrometerLogEntry>>([]);

  const handleFire = () => {
    setIsFiring(true);
    setFireProgress(0);

    // حساب انحراف مسار الأيون تبعا للقصور الذاتي وكتلته النسبية وقوة لورنتز الكهرومغناطيسية
    const baseRadius = isotopeSelected === 20 ? 45 : 75;
    const computedRad = baseRadius / (magneticField / 1.5);

    const interval = setInterval(() => {
      setFireProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          setIsFiring(false);
          setDeflection(computedRad);

          // تدوين فوري لنتائج التحليل الطيفي ص ٧٣
          const newEntry: SpectrometerLogEntry = {
            id: Math.random().toString(36).substr(2, 9),
            isotopeName: isotopeSelected === 20 ? 'نيون-٢٠ (Ne-20)' : 'نيون-٢٢ (Ne-22)',
            magneticFieldB: `${magneticField} Tesla`,
            radiusCurvature: `${computedRad.toFixed(1)} mm`,
            deflectionDegree: isotopeSelected === 20 ? 'انحراف ضيق حاد' : 'انحراف واسع طفيف',
            naturalAbundance: isotopeSelected === 20 ? '٩٠.٤٨٪ (وفرة طبيعية عالية)' : '٩.٢٥٪ (وفرة طبيعية نادرة)',
            inference: isotopeSelected === 20 
              ? 'الكتلة الصغيرة تفتقر للقصور الذاتي فتطيع المغناطيس بقوة' 
              : 'الكتلة الأكبر تبدي مقاومة قصور ذاتي أكبر للمجال المغناطيسي'
          };

          if (!measurementLog.some(item => item.isotopeName === newEntry.isotopeName && item.magneticFieldB === newEntry.magneticFieldB)) {
            const updated = [...measurementLog, newEntry];
            setMeasurementLog(updated);
            if (updated.length >= 2) {
              onComplete();
            }
          }

          return 100;
        }
        return p + 4;
      });
    }, 40);
  };

  const handleResetLab = () => {
    setIsotopeSelected(20);
    setMagneticField(1.5);
    setIsFiring(false);
    setFireProgress(0);
    setMeasurementLog([]);
  };

  return (
    <div className="space-y-4 w-full text-right bg-[#141813] p-5 rounded-2xl border border-[#4A6741]/30 shadow-2xl" id="lab-mass-spectrometer">
      
      {/* ترويسة التجربة */}
      <div className="flex items-center gap-3 border-b border-[#4A6741]/30 pb-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#4A6741]/40 to-emerald-900/20 flex items-center justify-center border border-[#4A6741]/40 shadow-inner">
          <span className="text-2xl text-emerald-400">🧲</span>
        </div>
        <div>
          <h4 className="text-sm font-black text-emerald-400 tracking-wide">قياس وفصل نظائر نيون الكيميائية بمطياف الكتلة الكهرومغناطيسي (ص ٧٣)</h4>
          <p className="text-[11px] text-slate-400">تحقق مخبرياً من أثر اختلاف عدد النيوترونات داخل النواة على خصائص القصور الذاتي للأيونات، وافصل غاز نيون-٢٠ عن نيون-٢٢ في غرفة التفريغ الكهرومغناطيسية.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        
        {/* اللوحة اليمنى: أزرار التحكم بالمعايرة */}
        <div className="lg:col-span-5 bg-[#1A2219] p-4 rounded-xl border border-[#4A6741]/20 flex flex-col justify-between gap-4 shadow-lg">
          <div className="space-y-4">
            
            <h5 className="text-xs font-bold text-slate-400 border-b border-[#4A6741]/10 pb-1.5 flex items-center gap-1 justify-end">
              ⚙️ لوحة شحن النظائر الأيونية ومعايرة المجال المغناطيسي
            </h5>

            {/* Isotope Selection */}
            <div>
              <span className="text-[11px] text-[#A3B899] font-bold block mb-2">💨 اختر النظير الأيوني المراد رشه بمأين المعمل:</span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setIsotopeSelected(20)}
                  disabled={isFiring}
                  className={`py-3 px-3 rounded-xl text-xs font-black transition-all border text-center ${
                    isotopeSelected === 20
                      ? 'bg-gradient-to-r from-emerald-700 to-emerald-600 text-white border-emerald-400 shadow-md'
                      : 'bg-[#0F140E] text-slate-300 border-slate-900 hover:text-slate-100'
                  }`}
                >
                  🟢 نيون-٢٠ (خفيف الوزن)
                </button>

                <button
                  type="button"
                  onClick={() => setIsotopeSelected(22)}
                  disabled={isFiring}
                  className={`py-3 px-3 rounded-xl text-xs font-black transition-all border text-center ${
                    isotopeSelected === 22
                      ? 'bg-gradient-to-r from-cyan-700 to-cyan-600 text-white border-cyan-400 shadow-md'
                      : 'bg-[#0F140E] text-slate-300 border-slate-900 hover:text-slate-100'
                  }`}
                >
                  🔵 نيون-٢٢ (ثقيل نيوترونياً)
                </button>
              </div>
            </div>

            {/* Magnetic Field Slider */}
            <div>
              <div className="flex justify-between items-center text-xs mb-1.5">
                <span className="text-slate-300 font-bold">🧲 شدة تدفق المجال المغناطيسي ($B$):</span>
                <span className="text-cyan-400 font-mono font-black bg-slate-950 px-2 py-0.5 rounded border border-cyan-950/40">{magneticField} Tesla</span>
              </div>
              <input
                type="range"
                min="1.0"
                max="2.0"
                step="0.5"
                value={magneticField}
                disabled={isFiring}
                onChange={(e) => setMagneticField(Number(e.target.value))}
                className="w-full accent-cyan-500 h-1.5 bg-slate-950 rounded cursor-pointer disabled:opacity-40"
              />
            </div>

            {/* أزرار الإطلاق والنوظبة */}
            <div className="pt-1 flex gap-2">
              <button
                type="button"
                onClick={handleFire}
                disabled={isFiring}
                className="flex-1 bg-gradient-to-b from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-slate-950 text-xs font-black py-3 rounded-xl transition-all shadow-md flex items-center justify-center gap-1"
              >
                {isFiring ? 'جاري تسريع وقذف الأيونات وتأيينها... 🔄' : 'أطلق حزمة الأيونات في مطياف الكتلة ⚡'}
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

          {/* لوحة القراءات المغناطيسية الفورية */}
          <div className="bg-[#0F140E] p-3 rounded-xl border border-[#4A6741]/10 text-xs text-slate-300 space-y-1.5">
            <span className="text-[10px] text-slate-400 font-bold block mb-1 flex items-center gap-1 justify-end">
              <Layers className="w-3.5 h-3.5 text-[#fbbf24]" /> موازين القصور الذاتي وقوة لورنتز:
            </span>
            <div className="grid grid-cols-2 gap-y-1.5 text-left font-mono text-[11px] border-t border-slate-900/50 pt-1.5">
              <span className="text-slate-500 text-right font-sans">نواة الأيون المقذوف:</span>
              <span className="text-rose-400 font-bold">{isotopeSelected === 20 ? 'Ne-20 (١٠ بروتون + ١٠ نيوترون)' : 'Ne-22 (١٠ بروتون + ١٢ نيوترون)'}</span>
              
              <span className="text-slate-500 text-right font-sans">قوة المغناطيس المحفزة (B):</span>
              <span className="text-emerald-400 font-bold">{magneticField} T</span>
              
              <span className="text-slate-500 text-right font-sans">نصف قطر انحناء المسار (R):</span>
              <span className="text-cyan-400 font-black">{deflection ? `${deflection.toFixed(1)} mm` : 'بانتظار الإشعاع'}</span>

              <span className="text-slate-500 text-right font-sans">وفرة النظير الطبيعية كشفياً:</span>
              <span className="text-amber-400 font-black text-xs">{isotopeSelected === 20 ? '٩٠.٤٨٪' : '٩.٢٥٪'}</span>
            </div>
          </div>

        </div>

        {/* مسرح المحاكاة بالـ SVG ثلاثي الأبعاد المطور */}
        <div className="lg:col-span-7 bg-[#0D110C] p-4 rounded-xl border border-[#4A6741]/20 flex flex-col justify-between gap-4 shadow-inner relative overflow-hidden min-h-[380px]">
          
          <div className="relative w-full h-72 bg-gradient-to-b from-[#040604] via-[#091107] to-[#111610] rounded-xl border border-[#212B1E] overflow-hidden flex items-center justify-center shadow-2xl">
            
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 300 240" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* طاولة الفحص */}
              <polygon points="10,210 290,210 270,235 30,235" fill="#1e293b" opacity="0.1" />
              <line x1="5" y1="210" x2="295" y2="210" stroke="#4a5568" strokeWidth="1.5" opacity="0.3" />

              {/* مجسم مأين الغاز الأيوني (Ionizer) في الأسفل */}
              <g transform="translate(140, 190)">
                <rect x="-15" y="0" width="30" height="25" fill="url(#ionizerBodyGrad)" stroke="#64748b" strokeWidth="1" rx="2" />
                <rect x="-10" y="-8" width="20" height="8" fill="#1e293b" stroke="#475569" strokeWidth="1" />
                {/* الشعلة/التوهج الأزرق للمأين */}
                {isFiring && (
                  <circle cx="0" cy="-10" r="5" fill="#06b6d4" opacity="0.8" className="animate-ping" />
                )}
              </g>

              {/* مغناطيس نير الحذاء الضخم (Electro-Magnet Poles) كروي ثلاثي الأبعاد بالوسط */}
              <g transform="translate(150, 100)">
                {/* القطب الشمالي N */}
                <ellipse cx="-45" cy="0" rx="15" ry="25" fill="#ef4444" stroke="#b91c1c" strokeWidth="1.5" />
                <text x="-45" y="5" fill="#ffffff" fontSize="9" fontWeight="black" textAnchor="middle">N</text>

                {/* القطب الجنوبي S */}
                <ellipse cx="45" cy="0" rx="15" ry="25" fill="#3b82f6" stroke="#1d4ed8" strokeWidth="1.5" />
                <text x="45" y="5" fill="#ffffff" fontSize="9" fontWeight="black" textAnchor="middle">S</text>

                {/* خطوط القوة المغناطيسية المنحنية الوهمية */}
                <path d="M -30,0 Q 0,-25 30,0" stroke="#38bdf8" strokeWidth="1" strokeDasharray="3,3" opacity="0.25" />
                <path d="M -30,0 Q 0,25 30,0" stroke="#38bdf8" strokeWidth="1" strokeDasharray="3,3" opacity="0.25" />
              </g>

              {/* مسارات الحركة الكاشفة للنظائر الأيونية المقذوفة */}
              {isFiring && (
                <g>
                  {/* Ne-20 (ينحرف بشدة جهة اليسار/قوس ضيق لكتلته الخفيفة) */}
                  {isotopeSelected === 20 ? (
                    <path 
                      d={`M 150,182 Q 150,110 ${150 - 35 * (magneticField / 1.5)},60`} 
                      stroke="#10b981" 
                      strokeWidth="2.5" 
                      fill="none" 
                      strokeDasharray="2,2" 
                      className="animate-pulse" 
                    />
                  ) : (
                    /* Ne-22 (ينحرف بقوس واسع جداً لكتلته الثقيلة وقصوره الذاتي) */
                    <path 
                      d={`M 150,182 Q 150,120 ${150 + 40 * (magneticField / 1.5)},60`} 
                      stroke="#06b6d4" 
                      strokeWidth="2.5" 
                      fill="none" 
                      strokeDasharray="2,2" 
                      className="animate-pulse" 
                    />
                  )}

                  {/* نواة كروية مضيئة تطير على طول المسار */}
                  {(() => {
                    // حساب الإحداثي التقريبي بناء على تقدم الرمي
                    const t = fireProgress / 100;
                    let ballX = 150;
                    let ballY = 182 - t * 122;
                    if (isotopeSelected === 20) {
                      ballX = 150 - t * 35 * (magneticField / 1.5);
                    } else {
                      ballX = 150 + t * 40 * (magneticField / 1.5);
                    }

                    return (
                      <g transform={`translate(${ballX}, ${ballY})`}>
                        <circle cx="0" cy="0" r="5" fill={isotopeSelected === 20 ? '#10b981' : '#06b6d4'} />
                        <text x="0" y="-7" fill="#ffffff" fontSize="6" fontWeight="bold" textAnchor="middle">
                          {isotopeSelected === 20 ? 'Ne-20' : 'Ne-22'}
                        </text>
                      </g>
                    );
                  })()}
                </g>
              )}

              {/* لوحات الكاشف الفسفوري (Detectors) في الأعلى */}
              <g transform="translate(100, 35)">
                <rect x="0" y="0" width="40" height="15" fill="#0f172a" stroke="#10b981" strokeWidth="1" rx="2" />
                <text x="20" y="10" fill="#10b981" fontSize="6.5" fontWeight="bold" textAnchor="middle">كاشف Ne-20</text>
                {isFiring && isotopeSelected === 20 && fireProgress >= 90 && (
                  <rect x="0" y="0" width="40" height="15" fill="#10b981" opacity="0.3" rx="2" className="animate-ping" />
                )}
              </g>

              <g transform="translate(160, 35)">
                <rect x="0" y="0" width="40" height="15" fill="#0f172a" stroke="#06b6d4" strokeWidth="1" rx="2" />
                <text x="20" y="10" fill="#06b6d4" fontSize="6.5" fontWeight="bold" textAnchor="middle">كاشف Ne-22</text>
                {isFiring && isotopeSelected === 22 && fireProgress >= 90 && (
                  <rect x="0" y="0" width="40" height="15" fill="#06b6d4" opacity="0.3" rx="2" className="animate-ping" />
                )}
              </g>

              <defs>
                <linearGradient id="ionizerBodyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#94a3b8" />
                  <stop offset="100%" stopColor="#334155" />
                </linearGradient>
              </defs>
            </svg>

            {/* وهج تفاصيل لورنتز */}
            <div className="absolute top-3 left-3 bg-slate-950/80 px-2 py-1 rounded-xl border border-slate-800 flex items-center gap-1">
              <span className="text-[9px] text-amber-400 font-bold">قوة الانحناء الكهرومغناطيسية = الشحنة q × السرعة v × المجال المغناطيسي B</span>
            </div>

          </div>

          {/* التفسير العلمي الكلي ص ٧٣ */}
          <div className="w-full bg-[#111610] p-3 rounded-xl border border-[#4A6741]/10 text-center text-xs shadow-md font-semibold text-amber-300 leading-normal">
            {!isFiring && !deflection ? (
              "💡 توجيه الملاحظة ص ٧٣: اختر النظير الأيوني المستهدف وقوة المغناطيس، ثم انقر على قذف الأيونات لمراقبة القصور الذاتي الفيزيائي."
            ) : (
              <p className="text-[11px] leading-relaxed">
                📊 برهان الانحراف ص ٧٣: نظير النيون المسرّع 
                <span className="text-white font-mono font-bold mx-1">{isotopeSelected === 20 ? 'نيون-٢٠ الخفيف' : 'نيون-٢٢ الثقيل'}</span> 
                انحرف بمسار منحنٍ نصف قطره <span className="text-rose-400 font-mono font-black mx-1">{deflection.toFixed(1)} mm</span>. 
                {isotopeSelected === 20 
                  ? "ولأن ذرة نيون-٢٠ تحتوي على ١٠ نيوترونات فقط (كتلة أصغر)، فإنها تذعن للمجال الكهرومغناطيسي وتنحرف بشدة مقتربة من القطب المغناطيسي." 
                  : "بينما ذرة نيون-٢٢ لثقل كتلها بـ ١٢ نيوترون، تتمتع بعطالة وقصور ذاتي جبار يقاوم الانحراف فتتحرك بقوس ميكانيكي واسع مما يتيح فصل النظائر بدقة فيزيائية بالغة."}
              </p>
            )}
          </div>

          {/* جدول كراسة رصد الأنشطة ص ٧٣ */}
          <div className="w-full pt-1 border-t border-slate-800/80">
            <span className="text-[10px] text-slate-400 font-bold block mb-1 flex items-center gap-1 justify-end">
              <Database className="w-3 h-3 text-emerald-400" /> جدول رصد كراسة مطياف الكتلة وفصل النظائر ص ٧٣
            </span>
            <div className="max-h-24 overflow-y-auto text-[8px] font-mono border border-slate-900 rounded-lg bg-slate-950 p-1 shadow-inner">
              <div className="grid grid-cols-7 text-slate-500 pb-0.5 border-b border-slate-900 font-bold text-center">
                <span>اسم النظير</span>
                <span>الكتلة النسبية</span>
                <span>شدة المجال B</span>
                <span>انحناء المسار R</span>
                <span>درجة الانحراف الكلي</span>
                <span>وفرته الطبيعية</span>
                <span>الاستدلال الميكانيكي ص٧٣</span>
              </div>
              {measurementLog.length === 0 ? (
                <div className="text-center py-2 text-slate-600 font-sans font-medium text-[9px]">لم يتم تسجيل قياسات بعد. اختبر كلا النظيرين لتوثيق الفائدة الميكانيكية للسطوح المائلة.</div>
              ) : (
                measurementLog.map((log) => (
                  <div key={log.id} className="grid grid-cols-7 text-center text-slate-300 py-1 border-b border-slate-900/30 items-center font-sans font-semibold">
                    <span className="text-amber-400 font-bold text-[8px]">{log.isotopeName}</span>
                    <span className="text-rose-400 font-mono text-[8px]">{log.isotopeName.includes('20') ? '20 amu' : '22 amu'}</span>
                    <span className="text-emerald-400 font-mono text-[8px] font-black">{log.magneticFieldB}</span>
                    <span className="text-cyan-400 font-mono text-[8.5px] font-black">{log.radiusCurvature}</span>
                    <span className="text-slate-400 font-mono text-[8px]">{log.deflectionDegree}</span>
                    <span className="text-emerald-400 font-mono text-[8px]">{log.naturalAbundance}</span>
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
