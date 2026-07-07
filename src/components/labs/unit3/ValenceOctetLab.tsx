import React, { useState, useEffect } from 'react';
import { Database, Activity, ClipboardCheck, Layers, HelpCircle, RefreshCw } from 'lucide-react';

interface ValenceOctetLabProps {
  onComplete: () => void;
}

interface ValenceLogEntry {
  id: string;
  elementSymbol: string;
  elementName: string;
  valenceCount: string;
  groupNumber: string;
  reactivityLevel: string;
  octetRuleMet: string;
  inference: string;
}

export const ValenceOctetLab: React.FC<ValenceOctetLabProps> = ({ onComplete }) => {
  const [valenceCount, setValenceCount] = useState<number>(1); // valence electrons (1-8)
  const [isStable, setIsStable] = useState<boolean>(false);
  const [elementName, setElementName] = useState<string>('الصوديوم Na (نشط جداً)');
  const [groupNumber, setGroupNumber] = useState<number>(1);
  const [elementSymbol, setElementSymbol] = useState<string>('Na');
  const [measurementLog, setMeasurementLog] = useState<Array<ValenceLogEntry>>([]);
  const [isMeasuring, setIsMeasuring] = useState<boolean>(false);

  useEffect(() => {
    setIsStable(valenceCount === 8);
    
    // تصنيف العناصر الممثلة تبعا للغلاف الخارجي
    if (valenceCount === 1) {
      setElementName('الصوديوم Na (قلوي نشط جداً)');
      setElementSymbol('Na');
      setGroupNumber(1);
    } else if (valenceCount === 2) {
      setElementName('المغنيسيوم Mg (ترابي نشط)');
      setElementSymbol('Mg');
      setGroupNumber(2);
    } else if (valenceCount === 4) {
      setElementName('السيليكون Si (شبه موصل متعادل)');
      setElementSymbol('Si');
      setGroupNumber(14);
    } else if (valenceCount === 7) {
      setElementName('الكلور Cl (هالوجين شديد النشاط)');
      setElementSymbol('Cl');
      setGroupNumber(17);
    } else if (valenceCount === 8) {
      setElementName('النيون Ne (نبيل مستقر وخامل)');
      setElementSymbol('Ne');
      setGroupNumber(18);
    } else {
      setElementName('أيون ممثل للمجموعة');
      setElementSymbol('X');
      setGroupNumber(valenceCount + 10);
    }
  }, [valenceCount]);

  const handleMeasure = () => {
    setIsMeasuring(true);
    setTimeout(() => {
      setIsMeasuring(false);

      // تدوين فوري لبيانات التكافؤ والثمانية في كراسة ص ٧٩
      const newEntry: ValenceLogEntry = {
        id: Math.random().toString(36).substr(2, 9),
        elementSymbol,
        elementName,
        valenceCount: `${valenceCount} إلكترون`,
        groupNumber: `المجموعة ${groupNumber}`,
        reactivityLevel: valenceCount === 8 ? 'خامل لا يتفاعل' : 'شديد الفعالية والنشاط',
        octetRuleMet: valenceCount === 8 ? 'مستوفاة (ثماني كامل)' : 'غير مستوفاة (نشط)',
        inference: valenceCount === 1 
          ? 'يسعى لخلع إلكترونه الخارجي الوحيد ليستقر بأي غلاف ممتلئ' 
          : valenceCount === 7 
          ? 'يسعى بقوة كهرومغناطيسية عالية لجذب إلكترون ثامن يستكمل به الثمانية' 
          : valenceCount === 8 
          ? 'غلاف خارجي مشبع ومغلق؛ يمتنع تماماً عن الروابط التلقائية'
          : 'يبحث عن المشاركة أو الاتحاد لاستيفاء شروط الثمانية'
      };

      if (!measurementLog.some(item => item.elementName === newEntry.elementName)) {
        const updated = [...measurementLog, newEntry];
        setMeasurementLog(updated);
        
        // لإنهاء التجربة بنجاح، يجب أن يصل الطالب لحالة الثمانية المستقرة (8)
        if (valenceCount === 8) {
          onComplete();
        }
      }
    }, 1000);
  };

  const handleResetLab = () => {
    setValenceCount(1);
    setMeasurementLog([]);
    setIsMeasuring(false);
  };

  return (
    <div className="space-y-4 w-full text-right bg-[#141813] p-5 rounded-2xl border border-[#4A6741]/30 shadow-2xl" id="lab-valence-octet">
      
      {/* ترويسة اللاب ص ٧٩ */}
      <div className="flex items-center gap-3 border-b border-[#4A6741]/30 pb-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#4A6741]/40 to-emerald-900/20 flex items-center justify-center border border-[#4A6741]/40 shadow-inner">
          <span className="text-2xl text-emerald-400">🧪</span>
        </div>
        <div>
          <h4 className="text-sm font-black text-emerald-400 tracking-wide">التحقق التجريبي من توزيع إلكترونات التكافؤ وقاعدة الثمانية (ص ٧٩)</h4>
          <p className="text-[11px] text-slate-400">افحص حركية استقرار الغلاف الخارجي الأخير للذرة (Valence Shell)، وقس نشاط العناصر أو خمولها استناداً لقاعدة الثمانية الكيميائية المثالية لإنتاج المركبات المستقرة.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        
        {/* اللوحة اليمنى */}
        <div className="lg:col-span-5 bg-[#1A2219] p-4 rounded-xl border border-[#4A6741]/20 flex flex-col justify-between gap-4 shadow-lg">
          <div className="space-y-4">
            
            <h5 className="text-xs font-bold text-slate-400 border-b border-[#4A6741]/10 pb-1.5 flex items-center gap-1 justify-end">
              ⚙️ لوحة شحن إلكترونات التكافؤ الخارجية
            </h5>

            {/* Slider to adjust valence count */}
            <div>
              <div className="flex justify-between items-center text-xs mb-1.5">
                <span className="text-slate-300 font-bold">🔵 عدد إلكترونات التكافؤ (الغلاف الأخير):</span>
                <span className="text-cyan-400 font-mono font-black bg-slate-950 px-2 py-0.5 rounded border border-cyan-950/40">
                  {valenceCount} / 8
                </span>
              </div>
              <input
                type="range"
                min="1"
                max="8"
                step="1"
                value={valenceCount}
                disabled={isMeasuring}
                onChange={(e) => setValenceCount(Number(e.target.value))}
                className="w-full accent-cyan-500 h-1.5 bg-slate-950 rounded cursor-pointer"
              />
            </div>

            {/* أزرار القياس والتحقق */}
            <div className="pt-1 flex gap-2">
              <button
                type="button"
                onClick={handleMeasure}
                disabled={isMeasuring}
                className="flex-1 bg-gradient-to-b from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-slate-950 text-xs font-black py-3 rounded-xl transition-all shadow-md flex items-center justify-center gap-1"
              >
                {isMeasuring ? 'جاري قياس النشاط الذري ومستوى كولوم... 🔄' : 'تحقق من استقرار العنصر الكيميائي ⚡'}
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

          {/* لوحة ميزان التكافؤ */}
          <div className="bg-[#0F140E] p-3 rounded-xl border border-[#4A6741]/10 text-xs text-slate-300 space-y-1.5">
            <span className="text-[10px] text-slate-400 font-bold block mb-1 flex items-center gap-1 justify-end">
              <Layers className="w-3.5 h-3.5 text-amber-500" /> تحليل ميزان النشاط والاستقرار:
            </span>
            <div className="grid grid-cols-2 gap-y-1.5 text-left font-mono text-[11px] border-t border-slate-900/50 pt-1.5">
              <span className="text-slate-500 text-right font-sans">العنصر النموذجي للغلاف:</span>
              <span className="text-rose-400 font-bold">{elementName}</span>
              
              <span className="text-slate-500 text-right font-sans">عدد إلكترونات التكافؤ:</span>
              <span className="text-cyan-400 font-bold">{valenceCount}</span>
              
              <span className="text-slate-500 text-right font-sans">تصنيف المجموعة بالجدول:</span>
              <span className="text-amber-400 font-bold">المجموعة {groupNumber}</span>

              <span className="text-slate-500 text-right font-sans">حالة القاعدة الثمانية:</span>
              <span className={isStable ? 'text-emerald-400 font-black' : 'text-rose-400 font-bold'}>
                {isStable ? 'مستوفاة (ممتلئ تماماً)' : 'نشط (يبحث عن روابط)'}
              </span>
            </div>
          </div>

        </div>

        {/* مسرح المحاكاة بالـ SVG ثلاثي الأبعاد */}
        <div className="lg:col-span-7 bg-[#0D110C] p-4 rounded-xl border border-[#4A6741]/20 flex flex-col justify-between gap-4 shadow-inner relative overflow-hidden min-h-[380px]">
          
          <div className="relative w-full h-72 bg-gradient-to-b from-[#040604] via-[#091107] to-[#111610] rounded-xl border border-[#212B1E] overflow-hidden flex items-center justify-center shadow-2xl">
            
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 300 240" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* طاولة المعمل */}
              <polygon points="10,210 290,210 270,235 30,235" fill="#1e293b" opacity="0.1" />
              <line x1="5" y1="210" x2="295" y2="210" stroke="#4a5568" strokeWidth="1.5" opacity="0.3" />

              {/* منصة التكافؤ الكيميائية ثلاثية الأبعاد بالوسط */}
              <ellipse cx="150" cy="120" rx="75" ry="40" fill="url(#pedestalGrad)" stroke="#4A6741" strokeWidth="1.5" />
              
              {/* حلقة التوصيل الكهربائي الوهّاجة */}
              <ellipse cx="150" cy="120" rx="65" ry="32" fill="none" stroke="#22c55e" strokeWidth="1" strokeDasharray="4,2" opacity="0.4" />

              {/* صفيحة واسم العنصر الكيميائي العائمة ثلاثية الأبعاد */}
              <g transform="translate(150, 110)">
                <rect x="-25" y="-15" width="50" height="30" fill="url(#plateGrad)" stroke="#cbd5e1" strokeWidth="1.5" rx="3" />
                <text x="0" y="5" fill="#e2e8f0" fontSize="14" fontWeight="black" textAnchor="middle" fontFamily="sans-serif">{elementSymbol}</text>
              </g>

              {/* تمثيل إلكترونات التكافؤ كروياً تحوم وتدور حول الصفيحة تبعا لـ valenceCount */}
              {Array.from({ length: valenceCount }).map((_, idx) => {
                // نوزع الزاوية بانتظام
                const angleRad = (idx * 2 * Math.PI) / valenceCount + (isMeasuring ? 1.0 : 0.4);
                // نصف القطر ثلاثي الأبعاد
                const rx = 65;
                const ry = 32;
                const x = 150 + rx * Math.cos(angleRad);
                const y = 120 + ry * Math.sin(angleRad);

                return (
                  <g key={idx}>
                    {/* وهج وتوهج لكل إلكترون */}
                    <circle cx={x} cy={y} r="5" fill="#0284c7" filter="blur(3px)" opacity="0.5" />
                    <circle cx={x} cy={y} r="3.5" fill="url(#electronGrad)" stroke="#0ea5e9" strokeWidth="0.5" />
                  </g>
                );
              })}

              <defs>
                <linearGradient id="pedestalGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#1e293b" />
                  <stop offset="100%" stopColor="#0f172a" />
                </linearGradient>
                <linearGradient id="plateGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#d97706" />
                  <stop offset="100%" stopColor="#78350f" />
                </linearGradient>
                <radialGradient id="electronGrad" cx="30%" cy="30%" r="70%">
                  <stop offset="0%" stopColor="#e0f2fe" />
                  <stop offset="50%" stopColor="#38bdf8" />
                  <stop offset="100%" stopColor="#0284c7" />
                </radialGradient>
              </defs>
            </svg>

            {/* توجيهات قاعدة الثمانية */}
            <div className="absolute top-3 left-3 bg-slate-950/80 px-2 py-1 rounded-xl border border-slate-800 flex items-center gap-1">
              <span className="text-[9px] text-amber-400 font-bold">قانون الثمانية: تسعى العناصر لتعبئة غلافها الخارجي الأخير بـ ٨ إلكترونات</span>
            </div>

          </div>

          {/* التفسير العلمي الكلي ص ٧٩ */}
          <div className="w-full bg-[#111610] p-3 rounded-xl border border-[#4A6741]/10 text-center text-xs shadow-md font-semibold text-amber-300 leading-normal">
            {measurementLog.length === 0 ? (
              "💡 توجيه الملاحظة ص ٧٩: عيّر عدد إلكترونات التكافؤ الخارجية عبر شريط التحكم، ثم اضغط للتحقق لرصد أثرها على تفاعلات العنصر."
            ) : (
              <p className="text-[11px] leading-relaxed">
                📊 برهان الاستقرار ص ٧٩: غلاف التكافؤ الأخير لعنصر 
                <span className="text-white font-mono font-bold mx-1">{elementName}</span> 
                يحتوي على <span className="text-rose-400 font-mono font-black mx-1">{valenceCount} إلكترون</span>. 
                {isStable 
                  ? "وحيث أن الذرة مستوفية لقاعدة الثمانية بالكامل، فإنها تشبه التوزيع المستقر لغاز النيون الخامل والمثالي الممتنع عن التفاعل." 
                  : `ونظراً لوجود غلاف غير مكتمل، فإن العنصر يسلك نشاطاً كهربياً عالياً متمثلاً في الرغبة العارمة بخلع أو كسب إلكترونات التكافؤ لاسترداد الاستقرار.`}
              </p>
            )}
          </div>

          {/* جدول كراسة رصد الأنشطة ص ٧٩ */}
          <div className="w-full pt-1 border-t border-slate-800/80">
            <span className="text-[10px] text-slate-400 font-bold block mb-1 flex items-center gap-1 justify-end">
              <Database className="w-3 h-3 text-emerald-400" /> جدول رصد كراسة إلكترونات التكافؤ وقاعدة الثمانية ص ٧٩
            </span>
            <div className="max-h-24 overflow-y-auto text-[8px] font-mono border border-slate-900 rounded-lg bg-slate-950 p-1 shadow-inner">
              <div className="grid grid-cols-7 text-slate-500 pb-0.5 border-b border-slate-900 font-bold text-center">
                <span>الرمز الكيميائي</span>
                <span>اسم العنصر</span>
                <span>إلكترونات التكافؤ</span>
                <span>المجموعة بالجدول</span>
                <span>درجة الفعالية</span>
                <span>تحقق الثمانية</span>
                <span>الاستدلال الفيزيائي ص٧٩</span>
              </div>
              {measurementLog.length === 0 ? (
                <div className="text-center py-2 text-slate-600 font-sans font-medium text-[9px]">لم يتم تسجيل قياسات بعد. اضبط التكافؤ على القيمة 8 لإنهاء تجربة الثمانية بنجاح وتسجيل النتيجة بكراسة الأنشطة.</div>
              ) : (
                measurementLog.map((log) => (
                  <div key={log.id} className="grid grid-cols-7 text-center text-slate-300 py-1 border-b border-slate-900/30 items-center font-sans font-semibold">
                    <span className="text-amber-400 font-bold text-[8.5px]">{log.elementSymbol}</span>
                    <span className="text-slate-400 text-[8px]">{log.elementName}</span>
                    <span className="text-cyan-400 font-mono text-[8px] font-black">{log.valenceCount}</span>
                    <span className="text-amber-500 font-mono text-[8px]">{log.groupNumber}</span>
                    <span className="text-rose-400 text-[8px] font-bold">{log.reactivityLevel}</span>
                    <span className="text-emerald-400 text-[8px] font-black">{log.octetRuleMet}</span>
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
