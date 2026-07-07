import React, { useState, useEffect } from 'react';
import { Database, ClipboardCheck, Zap } from 'lucide-react';

interface SimplifiedLabProps {
  lessonIndex: number;
  onComplete: () => void;
}

const getAtomicInfo = (z: number) => {
  const elementsList: Record<number, { name: string; symbol: string; mass: number; desc: string; group: string; isStable: boolean; valency: number; type: 'metal' | 'nonmetal' | 'noble' }> = {
    1: { name: "الهيدروجين", symbol: "H", mass: 1, desc: "غاز خفيف جداً، ذرة فريدة ببروتون واحد وبدون نيوترونات في نظيره الشائع.", group: "لا فلزات نشطة", isStable: false, valency: 1, type: 'nonmetal' },
    2: { name: "الهيليوم", symbol: "He", mass: 4, desc: "غاز خفيف مستقر خامل كيميائياً، مداره الأول K ممتلئ تماماً بإلكترونين.", group: "غازات نبيلة", isStable: true, valency: 0, type: 'noble' },
    3: { name: "الليثيوم", symbol: "Li", mass: 7, desc: "فلز قلوي خفيف وفوق النشاط، يملك إلكتروناً واحداً حراً في مداره الخارجي L.", group: "فلزات قلوية نشطة جداً", isStable: false, valency: 1, type: 'metal' },
    4: { name: "البيريليوم", symbol: "Be", mass: 9, desc: "فلز صلب رمادي خفيف الوزن، يملك إلكترونين في المدار الخارجي L.", group: "فلزات قلوية ترابية", isStable: false, valency: 2, type: 'metal' },
    5: { name: "البورون", symbol: "B", mass: 11, desc: "شبه فلز صلب بني، يستخدم في تطبيقات التكنولوجيا النووية والزجاج المعزز.", group: "أشباه الفلزات", isStable: false, valency: 3, type: 'nonmetal' },
    6: { name: "الكربون", symbol: "C", mass: 12, desc: "أساس كيمياء الحياة والمركبات العضوية، يتميز بقدرته الهائلة على التشارك الكيميائي.", group: "لا فلزات هامة", isStable: false, valency: 4, type: 'nonmetal' },
    7: { name: "النيتروجين", symbol: "N", mass: 14, desc: "يشكل ٧٨٪ من الغلاف الجوي للأرض، غاز رئيس لتغذية النبات وتكوين البروتين الأصيل.", group: "لا فلزات غازية", isStable: false, valency: 3, type: 'nonmetal' },
    8: { name: "الأكسجين", symbol: "O", mass: 16, desc: "إكسير التنفس والبناء الضوئي، نشط جداً ويكون مركبات الأكاسيد المستقرة مع العناصر.", group: "لا فلزات غازية نشطة", isStable: false, valency: 2, type: 'nonmetal' },
    9: { name: "الفلور", symbol: "F", mass: 19, desc: "أقوى اللا فلزات نشاطاً كيميائياً على الإطلاق، غاز أصفر باهت شديد التفاعل الكيميائي.", group: "الهالوجينات", isStable: false, valency: 1, type: 'nonmetal' },
    10: { name: "النيون", symbol: "Ne", mass: 20, desc: "غاز نبيل ومستقر يضيء باللون المتوهج عند تمرير تيار كهربائي في أنبوب التفريغ.", group: "غازات نبيلة", isStable: true, valency: 0, type: 'noble' },
    11: { name: "الصوديوم", symbol: "Na", mass: 23, desc: "فلز نشط لدرجة التفاعل الحار بالماء، يتوزع إلكترونياً (٢-٨-١) ويسعى لفقد إلكترونه الخارجي ليتكثف كأيون.", group: "فلزات قلوية حارة", isStable: false, valency: 1, type: 'metal' },
    12: { name: "المغنيسيوم", symbol: "Mg", mass: 24, desc: "فلز يدخل في تركيب الكلوروفيل الأساسي لعملية البناء الضوئي في أوراق النبات ص ٩٠.", group: "فلزات قلوية ترابية", isStable: false, valency: 2, type: 'metal' },
    13: { name: "الألومنيوم", symbol: "Al", mass: 27, desc: "فلز خفيف وقوي مقاوم للتآكل، يكثر استخدامه في صناعة الطائرات والأواني المنزلية.", group: "فلزات بعد انتقالية", isStable: false, valency: 3, type: 'metal' },
    14: { name: "السيليكون", symbol: "Si", mass: 28, desc: "شبه فلز رئيس في صناعة الرقائق الإلكترونية والخلايا الشمسية لإنتاج الطاقة المتجددة.", group: "أشباه الفلزات والشباه", isStable: false, valency: 4, type: 'nonmetal' },
    15: { name: "الفوسفور", symbol: "P", mass: 31, desc: "عنصر هام لتطور الجذور وبناء الطاقة الخلوية ATP في النباتات والكائنات الحية.", group: "لا فلزات نشطة", isStable: false, valency: 3, type: 'nonmetal' },
    16: { name: "الكبريت", symbol: "S", mass: 32, desc: "لا فلز أصفر صلب يكثر بالصخور البركانية، أساسي لتكوين الأحماض الأمينية الهامة.", group: "لا فلزات صلبة", isStable: false, valency: 2, type: 'nonmetal' },
    17: { name: "الكلور", symbol: "Cl", mass: 35.5, desc: "غاز سام أخضر باهت، يتفاعل مع الصوديوم لينتج ملح الطعام غير السام والحيوي (ص ٥٩).", group: "الهالوجينات النشطة", isStable: false, valency: 1, type: 'nonmetal' },
    18: { name: "الأرجون", symbol: "Ar", mass: 40, desc: "ثالث أكثر الغازات وفرة بغلافنا الجوي، مستقر تماماً ولا يتفاعل بظروف الغرفة العادية.", group: "غازات نبيلة", isStable: true, valency: 0, type: 'noble' },
    19: { name: "البوتاسيوم", symbol: "K", mass: 39, desc: "فلز شديد الحساسية، توزيع إلكتروناته المعتمد بصفحة ٥٣ حتماً هو (٢-٨-٨-١).", group: "فلزات قلوية فائقة", isStable: false, valency: 1, type: 'metal' },
    20: { name: "الكالسيوم", symbol: "Ca", mass: 40, desc: "فلز هام لبناء الهياكل العظمية في الحيوانات الفقارية ص ٦٤ وقشور البيض في الطبيعة.", group: "فلزات قلوية ترابية", isStable: false, valency: 2, type: 'metal' }
  };
  return elementsList[z] || { name: "عنصر مجهول", symbol: "X", mass: z * 2, desc: "عنصر افتراضي خارج نطاق الدراسة المبسطة.", group: "غير مصنف", isStable: false, valency: 0, type: 'noble' };
};

export const SimplifiedUnit3Lab: React.FC<SimplifiedLabProps> = ({ lessonIndex, onComplete }) => {
  const [inputVal1, setInputVal1] = useState<number>(6); // العدد الذري للكربون كبداية تفاعلية مشوقة
  const [ionMode, setIonMode] = useState<'neutral' | 'ion'>('neutral'); // حالة الذرة: متعادلة أم أيون (ص ٥٧)
  const [atomLog, setAtomLog] = useState<Array<{ symbol: string; z: number; config: string; type: string; state: string }>>([]);

  const zVal = Math.round(inputVal1);
  const activeElement = getAtomicInfo(zVal);

  // حساب توزيع الإلكترونات الفعلي بناءً على حالة الأيون أو الذرة المتعادلة (ص ٥٧)
  let totalElectrons = zVal;
  let chargeText = "متعادلة كهربياً الشحنة = ٠";
  let ionStatusLabel = "ذرة متعادلة";

  if (ionMode === 'ion' && !activeElement.isStable) {
    if (activeElement.type === 'metal') {
      // الفلزات تفقد إلكترونات المدار الأخير وتتحول لأيون موجب (ص ٥٧)
      totalElectrons = zVal - activeElement.valency;
      chargeText = `أيون موجب (كاتيون) الشحنة = +${activeElement.valency}`;
      ionStatusLabel = `أيون ${activeElement.name} الموجب (${activeElement.symbol}^+${activeElement.valency})`;
    } else if (activeElement.type === 'nonmetal') {
      // اللا فلزات تكتسب إلكترونات وتتحول لأيون سالب (ص ٥٩)
      totalElectrons = zVal + activeElement.valency;
      chargeText = `أيون سالب (أنيون) الشحنة = -${activeElement.valency}`;
      ionStatusLabel = `أيون ${activeElement.name} السالب (${activeElement.symbol}^-${activeElement.valency})`;
    }
  }

  let k = 0, l = 0, m = 0, n = 0;
  let tempElectrons = totalElectrons;

  if (tempElectrons > 0) { k = Math.min(2, tempElectrons); tempElectrons -= k; }
  if (tempElectrons > 0) { l = Math.min(8, tempElectrons); tempElectrons -= l; }

  // تطبيق القاعدة المقررة للصف الثاني المتوسط في السودان (ص ٥٣) وحالة الاستقرار الأيوني
  if ((zVal === 19 || zVal === 20) && ionMode === 'neutral') {
    m = 8;
    n = zVal - 10;
  } else {
    if (tempElectrons > 0) { m = Math.min(8, tempElectrons); tempElectrons -= m; }
    if (tempElectrons > 0) { n = Math.min(8, tempElectrons); tempElectrons -= n; }
  }

  // تدوين البيانات ورصدها بالجدول تماشياً مع كراسة العمل ص ٦٠
  const handleRecordAtom = () => {
    const configString = `K:${k} L:${l} M:${m} N:${n}`;
    const stateString = ionMode === 'neutral' ? "ذرة متعادلة" : chargeText;

    if (!atomLog.some(item => item.symbol === activeElement.symbol && item.state === stateString)) {
      const updatedLog = [
        ...atomLog,
        { symbol: activeElement.symbol, z: zVal, config: configString, type: activeElement.group, state: stateString }
      ];
      setAtomLog(updatedLog);

      // يكتمل المعمل بنجاح عند فحص حالتين مختلفتين لتعزيز الفهم الإنساني التعليمي
      if (updatedLog.length >= 2) {
        onComplete();
      }
    }
  };

  return (
    <div className="space-y-4 w-full text-right" id="simplified-lab-3">
      <div className="flex items-center gap-2 border-b border-[#4A6741]/40 pb-2">
        <span className="text-xl">⚛️</span>
        <div>
          <h4 className="text-sm font-bold text-[#DDA15E]">المختبر المجهري لتركيب الذرة ومستويات الطاقة (ص ٤٧ - ص ٥٥)</h4>
          <p className="text-[10px] text-slate-400">شاهد توزيع الإلكترونات الفعلي حول النواة. حوّل الذرة إلى أيون موجب أو سالب لفهم التفاعل الكيميائي ص ٥٧.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* مدخل المدار وبناء العنصر الأكاديمي */}
        <div className="lg:col-span-5 bg-[#1A1F19] p-4 rounded-xl border border-[#4A6741]/30 flex flex-col justify-between gap-3">
          <div className="space-y-4">
            
            {/* منزلق التحكم بالعدد الذري */}
            <div>
              <div className="flex justify-between items-center text-xs mb-1">
                <span className="text-slate-300 font-bold">العدد الذري للعنصر (Z):</span>
                <span className="text-[#DDA15E] font-mono font-bold text-sm">Z = {zVal}</span>
              </div>
              <input
                type="range"
                min="1"
                max="20"
                step="1"
                value={inputVal1}
                onChange={(e) => { setInputVal1(parseInt(e.target.value)); setIonMode('neutral'); }}
                className="w-full accent-amber-500 bg-[#0D110C]"
              />
              <div className="flex justify-between text-[8px] text-slate-500 font-mono mt-0.5">
                <span>٢٠ (Ca)</span>
                <span>١ (H)</span>
              </div>
            </div>

            {/* بطاقة العنصر الدوري التفاعلية المضيئة */}
            <div className="bg-[#121612] p-3 rounded-lg border border-[#4A6741]/30 flex items-center gap-3">
              <div className="w-12 h-12 bg-[#2D332B] border-2 border-amber-500/40 rounded-xl flex items-center justify-center font-mono font-black text-lg text-amber-300">
                {activeElement.symbol}
              </div>
              <div className="flex-grow text-right">
                <h5 className="text-xs font-bold text-white">{activeElement.name} ({activeElement.symbol})</h5>
                <span className="text-[8px] text-slate-400 block mt-0.5">الفئة: {activeElement.group}</span>
                <span className="text-[8px] text-amber-400 block">الكتلة التقريبية بالنواة: {activeElement.mass} u</span>
              </div>
            </div>

            {/* وحدة التفاعل والتحول الأيوني ص ٥٧ */}
            {!activeElement.isStable && (
              <div className="pt-2 border-t border-[#4A6741]/20">
                <span className="text-[10px] text-emerald-300 block mb-1.5 font-bold">⚡ وحدة تفاعل الغلاف الخارجي (ص ٥٧):</span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setIonMode('neutral')}
                    className={`py-1.5 px-2 rounded-lg text-[10px] font-bold transition border ${
                      ionMode === 'neutral' ? 'bg-emerald-700 text-white border-emerald-500' : 'bg-[#1A2219] text-slate-400 border-[#4A6741]/20'
                    }`}
                  >
                    ذرة متعادلة (شحنها=٠)
                  </button>
                  <button
                    onClick={() => setIonMode('ion')}
                    className={`py-1.5 px-2 rounded-lg text-[10px] font-bold transition border ${
                      ionMode === 'ion' ? 'bg-amber-600 text-white border-amber-500 shadow-md' : 'bg-[#1A2219] text-slate-400 border-[#4A6741]/20'
                    }`}
                  >
                    {activeElement.type === 'metal' ? "فقد الإلكترونات (أيون موجب)" : "كسب الإلكترونات (أيون سالب)"}
                  </button>
                </div>
              </div>
            )}

            <div className="p-2 bg-[#0D110C]/70 rounded-lg text-[9px] text-slate-400 leading-normal border border-slate-900">
              {activeElement.desc}
            </div>

            <button 
              onClick={handleRecordAtom}
              className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 text-[10px] font-black py-2 rounded-xl transition flex items-center justify-center gap-1.5 shadow"
            >
              <span>رصد حالة غلاف الطاقة الحالية بجدول ص ٦٠ 📊</span>
            </button>
          </div>
        </div>

          

        {/* مسرح رسم الذرة والمدارات السحابية الفورية */}
        <div className="lg:col-span-7 bg-[#131713] p-4 rounded-xl border border-[#4A6741]/30 flex flex-col justify-between min-h-[260px] relative overflow-hidden">
          
          <div className="relative w-full h-40 bg-[#0D110C] rounded-lg border border-slate-900 overflow-hidden flex items-center justify-center select-none">
            
            {/* النواة المركزية الساطعة ص ٤٥ */}
            <div className="w-10 h-10 bg-gradient-to-br from-rose-500 to-rose-950 border-2 border-rose-400 rounded-full flex flex-col items-center justify-center text-white z-10 shadow-lg relative animate-pulse">
              <span className="text-[9px] font-mono font-bold">+{zVal} p</span>
              <span className="text-[6px] text-rose-200 font-bold font-mono">النواة</span>
            </div>

            {/* المدار K الأول - سعة ٢ إلكترون ص ٤٩ */}
            {k > 0 && (
              <div className="absolute w-16 h-16 border border-dashed border-sky-500/30 rounded-full flex items-center justify-center">
                {Array.from({ length: k }).map((_, i) => {
                  const angle = (i * 2 * Math.PI) / k;
                  const x = Math.cos(angle) * 32;
                  const y = Math.sin(angle) * 32;
                  return (
                    <div key={`k-${i}`} className="absolute w-2 h-2 bg-sky-400 rounded-full animate-pulse shadow" style={{ transform: `translate(${x}px, ${y}px)` }} />
                  );
                })}
              </div>
            )}

            {/* المدار L الثاني - سعة ٨ إلكترونات ص ٤٩ */}
            {l > 0 && (
              <div className="absolute w-28 h-28 border border-dashed border-indigo-500/20 rounded-full flex items-center justify-center">
                {Array.from({ length: l }).map((_, i) => {
                  const angle = (i * 2 * Math.PI) / l;
                  const x = Math.cos(angle) * 56;
                  const y = Math.sin(angle) * 56;
                  return (
                    <div key={`l-${i}`} className="absolute w-2 h-2 bg-indigo-400 rounded-full shadow" style={{ transform: `translate(${x}px, ${y}px)` }} />
                  );
                })}
              </div>
            )}

            {/* المدار M الثالث - ص ٥٠ */}
            {m > 0 && (
              <div className="absolute w-40 h-40 border border-dashed border-amber-500/15 rounded-full flex items-center justify-center">
                {Array.from({ length: m }).map((_, i) => {
                  const angle = (i * 2 * Math.PI) / m;
                  const x = Math.cos(angle) * 80;
                  const y = Math.sin(angle) * 80;
                  return (
                    <div key={`m-${i}`} className="absolute w-2 h-2 bg-amber-400 rounded-full shadow" style={{ transform: `translate(${x}px, ${y}px)` }} />
                  );
                })}
              </div>
            )}

            {/* المدار N الرابع - ص ٥٣ */}
            {n > 0 && (
              <div className="absolute w-52 h-52 border border-dashed border-rose-500/10 rounded-full flex items-center justify-center">
                {Array.from({ length: n }).map((_, i) => {
                  const angle = (i * 2 * Math.PI) / n;
                  const x = Math.cos(angle) * 104;
                  const y = Math.sin(angle) * 104;
                  return (
                    <div key={`n-${i}`} className="absolute w-2 h-2 bg-rose-400 rounded-full shadow" style={{ transform: `translate(${x}px, ${y}px)` }} />
                  );
                })}
              </div>
            )}

            <div className="absolute top-2 left-2 bg-[#1A2219]/90 px-2 py-0.5 rounded text-[9px] text-amber-400 border border-[#4A6741]/20 font-mono">
              إجمالي الإلكترونات الحالية: {totalElectrons} e⁻
            </div>
          </div>

          {/* التفسير العلمي المطابق لنصوص الكيمياء ص ٥٥ وص ٥٧ */}
          <div className="w-full bg-[#0D110C]/70 p-2 rounded-lg border border-[#4A6741]/20/80 text-center text-xs">
            <p className="text-amber-300 leading-normal">
              {ionMode === 'neutral' ? (
                activeElement.isStable 
                  ? `🟢 ص ٥٥: غاز نبيل خامل ومستقر؛ المدار الخارجي يحتوي على إلكترونات مكتملة فلا يدخل في تفاعلات كيميائية بظروفنا الطبيعية.`
                  : `🔴 ص ٥٥: المدار الخارجي يحتوي على أقل من ٨ إلكترونات؛ الذرة في حالة نشاط وعدم استقرار وتسعى للاتحاد الكيميائي.`
              ) : (
                `⚡ ص ٥٧ (${ionStatusLabel}): تحولت الذرة لـ ${chargeText} للحصول على تركيب إلكتروني ثماني مستقر شبيه بالغازات النبيلة.`
              )}
            </p>
          </div>

          {/* جدول رصد كفاءة المدارات الكيميائية ص ٦٠ المطور والواقعي */}
          <div className="w-full pt-1 border-t border-[#4A6741]/20/60">
            <span className="text-[9px] text-slate-400 font-bold block mb-1 flex items-center gap-1 justify-end">
              <Zap className="w-3 h-3 text-amber-400" /> جدول رصد بنية مستويات الطاقة والأيونات (ص ٦٠)
            </span>
            <div className="max-h-20 overflow-y-auto text-[8px] font-mono border border-slate-900 rounded bg-[#0D110C] p-1">
              <div className="grid grid-cols-5 text-slate-500 pb-0.5 border-b border-slate-900 font-bold text-center">
                <span>الرمز</span>
                <span>العدد الذري</span>
                <span>توزيع المدارات</span>
                <span>فئة العنصر</span>
                <span>حالة الشحنة والاستقرار</span>
              </div>
              {atomLog.length === 0 ? (
                <div className="text-center py-2 text-slate-600 text-[8px]">قم برصد حالتين (ذرة متعادلة وأيون مستقر) لتأكيد النجاح بكراسة العلوم (ص ٦٠).</div>
              ) : (
                atomLog.map((log, idx) => (
                  <div key={idx} className="grid grid-cols-5 text-center text-slate-300 py-0.5 border-b border-slate-900/40 items-center">
                    <span className="text-amber-400 font-bold font-mono">{log.symbol}</span>
                    <span className="text-slate-400 font-bold font-mono">{log.z}</span>
                    <span className="text-emerald-400 font-bold font-mono">{log.config}</span>
                    <span className="text-slate-400">{log.type}</span>
                    <span className="text-slate-300 text-[7px] text-right truncate px-1">{log.state}</span>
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