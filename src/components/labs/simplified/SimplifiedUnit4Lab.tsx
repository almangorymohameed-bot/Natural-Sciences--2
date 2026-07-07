import React, { useState, useEffect } from 'react';
import { Activity, Thermometer, Database, ClipboardCheck } from 'lucide-react';

interface SimplifiedLabProps {
  lessonIndex: number;
  onComplete: () => void;
}

const vertebrateClasses: Record<string, {
  name: string;
  emoji: string;
  bloodType: "cold" | "warm";
  chambers: 2 | 3 | 4;
  heartDesc: string;
  anatomyDetail: string;
  heartColor: string;
}> = {
  fish: {
    name: "الأسماك العظمية والغضروفية",
    emoji: "🐟",
    bloodType: "cold",
    chambers: 2,
    heartDesc: "قلب ذو حجرتين (أذين واحد وبطين واحد). يدفع الدم غير المؤكسج للخياشيم ليتخلص من ثاني أكسيد الكربون ويأخذ الأكسجين المذاب (ص ٦٧).",
    anatomyDetail: "يتكون الجسم من رأس وجذع وذيل، وتتحرك بالزعانف الفردية والزوجية، وتتنفس بالأكسجين المذاب بواسطة الخياشيم (ص ٦٧).",
    heartColor: "border-sky-500 from-sky-900/80 to-sky-950/90 text-sky-400"
  },
  amphibian: {
    name: "البرمائيات (الضفادع)",
    emoji: "🐸",
    bloodType: "cold",
    chambers: 3,
    heartDesc: "قلب ذو ٣ حجرات (أذينان وبطين واحد مشترك). يحدث اختلاط جزئي للدم في البطين المفرد (ص ٧٠).",
    anatomyDetail: "تمتلك جلداً رطباً تتنفس به أثناء السباحة يفرز مادة مخاطية، وهي حيوانات لاحمة تتغذى على الحشرات والديدان (ص ٧٠).",
    heartColor: "border-purple-500 from-purple-900/80 to-purple-950/90 text-purple-400"
  },
  reptile: {
    name: "الزواحف (السحالي والتماسيح)",
    emoji: "🦎",
    bloodType: "cold",
    chambers: 3,
    heartDesc: "قلب ذو ٣ حجرات ببطين مجزأ جزئياً بحاجز غير كامل (ص ٧٣)، ما عدا التماسيح المتطورة ذات الـ ٤ حجرات.",
    anatomyDetail: "جلد جاف تماماً يخلو من الغدد وتغطيه الحراشف القرنية لحمايتها من الجفاف، وتتنفس بالرئة الواحدة غالباً (ص ٧٣).",
    heartColor: "border-amber-500 from-amber-900/80 to-amber-950/90 text-amber-400"
  },
  bird: {
    name: "الطيور المنزلية والبرية",
    emoji: "🦅",
    bloodType: "warm",
    chambers: 4,
    heartDesc: "قلب متطور ذو ٤ حجرات منفصلة تماماً (أذينان وبطينان) لمنع اختلاط الدم المحمل بالأكسجين (ص ٧٦).",
    anatomyDetail: "عظام الهيكل خفيفة (هوائية) بداخلها هواء، وتملك حويصلات وأكياس هوائية داخل جسمها لتقليل كثافة الطائر أثناء الطيران (ص ٧٦).",
    heartColor: "border-red-500 from-red-900/80 to-red-950/90 text-red-400"
  },
  mammal: {
    name: "الثدييات (الأرانب والإنسان)",
    emoji: "🐋",
    bloodType: "warm",
    chambers: 4,
    heartDesc: "نظام دوران رباعي التجاويف متكامل. فصل تام وذكي بين الدم الشرياني النقي والدم الوريدي المحمل بالكربون (ص ٨٢).",
    anatomyDetail: "أشبه الحيوانات بالإنسان، يغطي جلدها الشعر أو الصوف، وتلد وترضع صغارها حليباً من الغدد اللبنية بالأثداء (ص ٨٠ - ٨٢).",
    heartColor: "border-rose-500 from-rose-900/80 to-rose-950/90 text-rose-400"
  }
};

export const SimplifiedUnit4Lab: React.FC<SimplifiedLabProps> = ({ lessonIndex, onComplete }) => {
  const tabs = ['fish', 'fish', 'amphibian', 'reptile', 'bird', 'mammal'];
  const [activeTab, setActiveTab] = useState<string>(tabs[lessonIndex] || 'fish');
  const [inputVal1, setInputVal1] = useState<number>(25); // منظم حرارة بيئة المختبر (°م)
  const [heartbeatActive, setHeartbeatActive] = useState<boolean>(true);
  const [classLog, setClassLog] = useState<Array<{ name: string; type: string; chambers: string; temp: string }>>([]);

  useEffect(() => {
    setActiveTab(tabs[lessonIndex] || 'fish');
  }, [lessonIndex]);

  const activeVertebrate = vertebrateClasses[activeTab] || vertebrateClasses.fish;

  const getHeartbeatDuration = () => {
    if (!heartbeatActive) return '0s';
    if (activeVertebrate.bloodType === 'warm') return '0.6s';
    if (inputVal1 <= 10) return '2.0s'; 
    if (inputVal1 >= 35) return '0.3s'; 
    return '0.8s'; 
  };

  const handleRecordClass = () => {
    const currentTempText = activeVertebrate.bloodType === 'cold' ? `${inputVal1}°م (متغير)` : "٣٧°م (ثابتة)";
    const currentChambersText = `${activeVertebrate.chambers} حجرات`;
    const currentBloodLabel = activeVertebrate.bloodType === 'cold' ? "ذوات دم بارد (ص ٧٣)" : "ذوات دم حار (ص ٨٢)";

    if (!classLog.some(item => item.name === activeVertebrate.name)) {
      const updatedLog = [
        ...classLog,
        { name: activeVertebrate.name, type: currentBloodLabel, chambers: currentChambersText, temp: currentTempText }
      ];
      setClassLog(updatedLog);

      if (updatedLog.length >= 2) {
        onComplete();
      }
    }
  };

  return (
    <div className="space-y-4 w-full text-right" id="simplified-lab-4">
      <div className="flex items-center gap-2 border-b border-[#4A6741]/40 pb-2">
        <span className="text-xl">🐸</span>
        <div>
          <h4 className="text-sm font-bold text-emerald-400">مختبر وظائف القلوب وتصنيف الفقاريات التفاعلي (ص ٦٤ - ص ٨٠)</h4>
          <p className="text-[10px] text-slate-400">شاهد بنية تجاويف قلوب الكائنات ص ٧٣. حرّك منظم الحرارة لملاحظة كيف تتبدل حرارة ذوات الدم البارد تلقائياً!</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* مبدل فئات الفقاريات الخمس المنهجية */}
        <div className="lg:col-span-5 bg-[#1A1F19] p-4 rounded-xl border border-[#4A6741]/30 flex flex-col justify-between gap-3">
          <div className="space-y-2">
            <span className="text-[11px] text-emerald-300 font-bold block mb-1">🐾 اختر الفئة من الفقاريات لدراستها (ص ٦٢):</span>
            
            <div className="space-y-1.5 max-h-[220px] overflow-y-auto pr-1">
              {Object.entries(vertebrateClasses).map(([key, item]) => (
                <button
                  key={key}
                  onClick={() => setActiveTab(key)}
                  className={`w-full text-right p-2.5 rounded-xl text-xs font-bold flex items-center justify-between border transition ${
                    activeTab === key
                      ? 'bg-emerald-700 border-emerald-500 text-white shadow-md'
                      : 'bg-[#1A2219]/60 border-[#4A6741]/20 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span className="text-lg">{item.emoji}</span>
                    <span>{item.name}</span>
                  </span>
                  <span className={`text-[9px] font-mono px-2 py-0.5 rounded-md font-bold ${
                    item.bloodType === "cold" ? 'bg-blue-950 text-blue-400 border border-blue-900' : 'bg-red-950 text-red-400 border border-red-900'
                  }`}>
                    {item.bloodType === "cold" ? "دم بارد ❄️" : "دم حار 🔥"}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* منظم درجات الحرارة لاختبار ثبات وتغير الدم ص ٧٣ */}
          <div className="pt-2 border-t border-[#4A6741]/20 space-y-2">
            <div className="flex justify-between items-center text-xs mb-1">
              <span className="text-slate-300 flex items-center gap-1">
                <Thermometer className="h-3.5 w-3.5 text-amber-400" /> تعديل حرارة بيئة المختبر الخارجية:
              </span>
              <strong className="text-amber-400 font-mono font-bold text-sm">{inputVal1}°م</strong>
            </div>
            <input
              type="range"
              min="5"
              max="45"
              step="5"
              value={inputVal1}
              onChange={(e) => setInputVal1(parseInt(e.target.value))}
              className="w-full accent-amber-500 bg-[#0D110C]"
            />
            
            <button 
              onClick={handleRecordClass}
              className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 text-[11px] font-black py-2 rounded-xl transition flex items-center justify-center gap-1.5 shadow mt-1"
            >
              <span>رصد مواصفات الطائفة بجدول التقويم ص ٨٥ 📊</span>
            </button>
          </div>
        </div>

        {/* مسرح العرض البصري وتصميم مجسم شكل القلب الحقيقي المطور */}
        <div className="lg:col-span-7 bg-[#131713] p-4 rounded-xl border border-[#4A6741]/30 flex flex-col justify-between gap-4 min-h-[260px]">
          
          <div className="bg-[#0D110C] p-4 rounded-xl border border-slate-900/60 flex flex-col md:flex-row gap-4 items-center justify-between flex-grow w-full">
            
            {/* تصميم مجسم على شكل قلب حقيقي تشريحي ونابض */}
            <div className="flex flex-col items-center gap-2 w-full md:w-1/2 justify-center py-2">
              <span className="text-[10px] text-slate-400 block font-bold text-center mb-1">التشريح الداخلي للقلب (ص ٧٣):</span>
              
              {/* حاوية شكل قلب باستخدام حيل انحناء الحواف المتقاطعة CSS */}
              <div 
                onClick={() => setHeartbeatActive(!heartbeatActive)}
                className={`relative w-32 h-32 border-2 bg-gradient-to-br flex flex-col p-3 cursor-pointer transition-all duration-300 shadow-2xl ${
                  activeVertebrate.heartColor
                } ${heartbeatActive ? 'animate-heartbeat' : ''}`}
                style={{ 
                  animationDuration: getHeartbeatDuration(),
                  borderRadius: '50% 50% 50% 50% / 40% 40% 60% 60%',
                  clipPath: 'path("M64,15 C45,0 0,0 0,55 C0,95 45,120 64,130 C83,120 128,95 128,55 C128,0 83,0 64,15 Z")'
                }}
              >
                {/* صف الأذينات العلوي */}
                <div className="flex gap-1 h-1/2 pt-6 px-2 justify-center">
                  <div className="w-11 h-8 bg-blue-600/50 border border-blue-400/50 text-[8px] flex items-center justify-center rounded-full font-bold text-blue-100 shadow-inner">أذين.ي</div>
                  <div className="w-11 h-8 bg-red-600/50 border border-red-400/50 text-[8px] flex items-center justify-center rounded-full font-bold text-red-100 shadow-inner">أذين.ش</div>
                </div>
                
                {/* صف البطينات السفلي المتغير حسب الفئة والمنهج ص ٦٧ - ص ٨٢ */}
                <div className="h-1/2 flex px-3 pb-3 justify-center items-start mt-1">
                  {activeVertebrate.chambers === 2 ? (
                    <div className="w-20 h-8 bg-blue-500/40 border border-blue-400 text-[8px] flex items-center justify-center rounded-b-xl font-bold text-white text-center leading-tight">بطين واحد</div>
                  ) : activeVertebrate.chambers === 3 ? (
                    <div className="w-20 h-8 bg-purple-500/40 border border-purple-400 text-[8px] flex items-center justify-center rounded-b-xl font-bold text-amber-200 text-center leading-tight">
                      بطين مشترك
                    </div>
                  ) : (
                    <div className="flex gap-1 w-full justify-center">
                      <div className="w-11 h-8 bg-blue-800/50 border border-blue-600 text-[8px] flex items-center justify-center rounded-bl-xl font-bold text-blue-100">بطين.ي</div>
                      <div className="w-11 h-8 bg-red-800/50 border border-red-600 text-[8px] flex items-center justify-center rounded-br-xl font-bold text-red-100">بطين.ش</div>
                    </div>
                  )}
                </div>
              </div>

              <span className="text-[10px] font-mono font-bold text-amber-300 bg-[#1A2219] px-2 py-0.5 rounded border border-[#4A6741]/20 mt-1 shadow">
                {activeVertebrate.chambers} تجاويف داخلية
              </span>
            </div>

            {/* شاشة قراءة حرارة الدم الفورية ومقارنتها بالبيئة الخارجي */}
            <div className="flex-1 space-y-2.5 pr-2 w-full md:w-1/2">
              <div className="bg-[#1D221C] p-2.5 rounded-lg border border-[#4A6741]/20 text-center shadow">
                <span className="text-[10px] text-slate-400 block font-bold">قياس درجة حرارة دم الحيوان الداخلية:</span>
                <div className="flex items-center gap-2 mt-1 justify-center">
                  <Thermometer className={`h-4 w-4 ${activeVertebrate.bloodType === 'cold' ? 'text-sky-400' : 'text-rose-400'}`} />
                  <span className="text-lg font-black font-mono text-white">
                    {activeVertebrate.bloodType === "cold" ? `${inputVal1}°م (متغير)` : "٣٧°م (ثابتة)"}
                  </span>
                </div>
              </div>

              <p className="text-[10px] text-slate-300 leading-relaxed text-justify">
                {activeVertebrate.bloodType === "cold" 
                  ? "💡 ص ٧٣ (خارجيات الحرارة): نلاحظ طردياً تغير حرارة دم الكائن لتطابق الوسط تماماً. عند التبريد لـ ٥°م يتباطأ نبض غرف القلب بشدة لحفظ طاقة الجسم (محاكاة الخمول الشتوي)." 
                  : "💡 ص ٨٢ (داخليات الحرارة): يظل دم الطائر أو الثدييات ثابتاً ومستقلاً تماماً عن حرارة بيئة المختبر بفضل الأيض الغذائي العالي والشعر أو الريش العازل."}
              </p>
            </div>

          </div>

          {/* مخرجات تشريحية دقيقة مأخوذة نصاً من صفحات المنهج السوداني */}
          <div className="p-2.5 bg-[#1A1F19] rounded-lg border border-[#4A6741]/30 text-right w-full shadow">
            <span className="text-[10px] text-emerald-400 font-bold block mb-1">🧬 صياغة الصفات والتشريح الخارجي (نقلة للمناهج الالكترونية):</span>
            <p className="text-xs text-slate-300 leading-normal">{activeVertebrate.anatomyDetail}</p>
          </div>

          {/* جدول مخطط رصد وتصنيف الكائنات ص ٨٥ المطور والواقعي */}
          <div className="w-full pt-1 border-t border-[#4A6741]/20/60">
            <span className="text-[9px] text-slate-400 font-bold block mb-1 flex items-center gap-1 justify-end">
              <Database className="w-3 h-3 text-emerald-400" /> جدول رصد وتطابق مواصفات الفقاريات (ص ٨٥)
            </span>
            <div className="max-h-20 overflow-y-auto text-[8px] font-mono border border-slate-900 rounded bg-[#0D110C] p-1">
              <div className="grid grid-cols-4 text-slate-500 pb-0.5 border-b border-slate-900 font-bold text-center">
                <span>الفئة المقارنة</span>
                <span>نوع الدم والحرارة</span>
                <span>غرف القلب</span>
                <span>ملاحظة درجة الدم الحالية</span>
              </div>
              {classLog.length === 0 ? (
                <div className="text-center py-2 text-slate-600 text-[8px]">قم برصد طائفتين مختلفتين (دم بارد ودم حار) لتأكيد الفهم بكراسة التقويم (ص ٨٥).</div>
              ) : (
                classLog.map((log, idx) => (
                  <div key={idx} className="grid grid-cols-4 text-center text-slate-300 py-0.5 border-b border-slate-900/40 items-center">
                    <span className="text-amber-400 font-bold">{log.name}</span>
                    <span className="text-slate-300 font-bold">{log.type}</span>
                    <span className="text-emerald-400 font-bold font-mono">{log.chambers}</span>
                    <span className="text-slate-400 font-mono font-bold">{log.temp}</span>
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