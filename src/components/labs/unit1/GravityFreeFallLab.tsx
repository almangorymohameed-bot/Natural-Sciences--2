import React, { useState, useEffect } from 'react';
import { Play, Database, Activity, ClipboardCheck, Layers } from 'lucide-react';

interface GravityFreeFallLabProps {
  onComplete: () => void;
}

export const GravityFreeFallLab: React.FC<GravityFreeFallLabProps> = ({ onComplete }) => {
  const [height, setHeight] = useState<number>(20); // meters
  const [object, setObject] = useState<'steel' | 'feather'>('steel');
  const [environment, setEnvironment] = useState<'vacuum' | 'air'>('vacuum');
  const [isFalling, setIsFalling] = useState<boolean>(false);
  const [fallProgress, setFallProgress] = useState<number>(0);
  const [measuredTime, setMeasuredTime] = useState<number | null>(null);
  const [calculatedG, setCalculatedG] = useState<number | null>(null);
  const [dataLog, setDataLog] = useState<Array<{ id: number; obj: string; env: string; h: number; t: string; g: string }>>([]);

  const handleRun = () => {
    setIsFalling(true);
    setFallProgress(0);
    setMeasuredTime(null);
    setCalculatedG(null);

    const gReal = 9.806;
    let t = 0;
    if (environment === 'vacuum') {
      t = Math.sqrt((2 * height) / gReal);
    } else {
      if (object === 'steel') {
        t = Math.sqrt((2 * height) / 9.6);
      } else {
        t = height / 1.8; 
      }
    }

    const duration = t * 1000;
    const fps = 60;
    const intervalTime = 1000 / fps;
    const totalSteps = duration / intervalTime;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      const progress = Math.min(step / totalSteps, 1);
      setFallProgress(progress);

      if (progress >= 1) {
        clearInterval(timer);
        setIsFalling(false);
        setMeasuredTime(Number(t.toFixed(4)));
        
        const expG = (2 * height) / (t * t);
        setCalculatedG(Number(expG.toFixed(2)));

        setDataLog(prev => [
          ...prev,
          {
            id: Date.now(),
            obj: object === 'steel' ? 'كرة فولاذية' : 'ريشة طائر',
            env: environment === 'vacuum' ? 'فراغ (مفرغ)' : 'هواء طبيعي',
            h: height,
            t: t.toFixed(3),
            g: environment === 'air' && object === 'feather' ? 'متغير حدّي' : expG.toFixed(2)
          }
        ]);
        onComplete();
      }
    }, intervalTime);
  };

  return (
    <div className="space-y-4 w-full text-right bg-[#141813] p-5 rounded-2xl border border-[#4A6741]/30 shadow-2xl" id="lab-gravity-fall">
      
      {/* ترويسة المعمل */}
      <div className="flex items-center gap-3 border-b border-[#4A6741]/30 pb-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#4A6741]/40 to-emerald-900/20 flex items-center justify-center border border-[#4A6741]/40 shadow-inner">
          <span className="text-2xl text-amber-400">🚀</span>
        </div>
        <div>
          <h4 className="text-sm font-black text-emerald-400 tracking-wide">تحقيق السقوط الحر وأنبوب غاليليو المفرغ (ص ٢٤)</h4>
          <p className="text-[11px] text-slate-400">راقب بعين الفيزياء كيف تسقط الأجسام وتتأثر بمقاومة جزيئات الهواء داخل أنابيب الإطلاق الضوئية.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        
        {/* اللوحة اليمنى الموسعة لمنع حشرة المدخلات وانكسار النصوص */}
        <div className="lg:col-span-5 bg-[#1A2219] p-4 rounded-xl border border-[#4A6741]/20 flex flex-col justify-between gap-4 shadow-lg">
          <div className="space-y-4">
            
            {/* إعدادات وسط الأنبوب */}
            <div>
              <span className="text-[11px] text-[#A3B899] font-bold block mb-2">🌌 الوسط داخل أنبوب الإطلاق (ص ٢٤):</span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  disabled={isFalling}
                  onClick={() => setEnvironment('vacuum')}
                  className={`py-2 px-1.5 rounded-xl text-[11px] font-black transition-all border duration-300 ${
                    environment === 'vacuum' 
                      ? 'bg-gradient-to-r from-emerald-700 to-emerald-600 text-white border-emerald-400 shadow-md shadow-emerald-950/50' 
                      : 'bg-[#0F140E] text-slate-400 border-slate-900 hover:text-slate-200'
                  }`}
                >
                  🌌 مفرغ من الهواء
                </button>
                <button
                  type="button"
                  disabled={isFalling}
                  onClick={() => setEnvironment('air')}
                  className={`py-2 px-1.5 rounded-xl text-[11px] font-black transition-all border duration-300 ${
                    environment === 'air' 
                      ? 'bg-gradient-to-r from-emerald-700 to-emerald-600 text-white border-emerald-400 shadow-md shadow-emerald-950/50' 
                      : 'bg-[#0F140E] text-slate-400 border-slate-900 hover:text-slate-200'
                  }`}
                >
                  💨 وسط هواء طبيعي
                </button>
              </div>
            </div>

            {/* اختيار الجسم */}
            <div>
              <span className="text-[11px] text-[#A3B899] font-bold block mb-2">🌑 الجسم المراد إسقاطه واستقصاء حركته:</span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  disabled={isFalling}
                  onClick={() => setObject('steel')}
                  className={`py-2 px-1.5 rounded-xl text-[11px] font-black transition-all border duration-300 ${
                    object === 'steel' 
                      ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 border-amber-400 shadow-md' 
                      : 'bg-[#0F140E] text-slate-300 border-slate-900 hover:text-slate-100'
                  }`}
                >
                  🌑 كرة فولاذية مصمتة
                </button>
                <button
                  type="button"
                  disabled={isFalling}
                  onClick={() => setObject('feather')}
                  className={`py-2 px-1.5 rounded-xl text-[11px] font-black transition-all border duration-300 ${
                    object === 'feather' 
                      ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 border-amber-400 shadow-md' 
                      : 'bg-[#0F140E] text-slate-300 border-slate-900 hover:text-slate-100'
                  }`}
                >
                  🪶 ريشة طائر خفيفة
                </button>
              </div>
            </div>

            {/* ارتفاع السقوط */}
            <div>
              <div className="flex justify-between items-center text-xs mb-1.5">
                <span className="text-slate-300">ارتفاع عمود الإطلاق (أمتار):</span>
                <span className="text-emerald-400 font-mono font-black bg-[#0D110C] px-2 py-0.5 rounded border border-emerald-900/30">{height} م</span>
              </div>
              <input
                type="range" min="10" max="50" step="5" value={height} disabled={isFalling}
                onChange={(e) => setHeight(parseInt(e.target.value))}
                className="w-full accent-emerald-500 h-1 bg-[#0D110C] rounded cursor-pointer disabled:opacity-30"
              />
            </div>

            <div className="pt-1">
              <button
                type="button"
                onClick={handleRun}
                disabled={isFalling}
                className="w-full bg-gradient-to-b from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-slate-950 text-xs font-black py-2.5 rounded-xl transition-all shadow-md active:scale-[0.99] flex items-center justify-center gap-1.5"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>تحرير وإطلاق الجسم الفعلي 🚀</span>
              </button>
            </div>
          </div>

          {/* لوحة المؤشرات الرقمية الفورية */}
          <div className="bg-[#0F140E] p-3 rounded-xl border border-[#4A6741]/10 text-xs text-slate-300">
            <span className="text-[10px] text-slate-400 font-bold block mb-1.5 flex items-center gap-1 justify-end">
              <Layers className="w-3.5 h-3.5 text-amber-500" /> البوابات الضوئية والمؤقت الإلكتروني:
            </span>
            <div className="grid grid-cols-2 gap-y-1.5 text-left font-mono text-[11px] border-t border-slate-900 pt-1.5">
              <span className="text-slate-500 text-right font-sans">زمن الهبوط المقاس:</span>
              <span className="text-amber-400 font-black">
                {isFalling ? "⏱️ جاري الحساب..." : measuredTime !== null ? `${measuredTime} s` : '0.000 s'}
              </span>
              <span className="text-slate-500 text-right font-sans">التسارع التجريبي ($g$):</span>
              <span className="text-emerald-400 font-black">{calculatedG !== null ? `${calculatedG} m/s²` : '---'}</span>
            </div>
          </div>
        </div>

        {/* اللوحة اليسرى: مسرح عمود السقوط الحر الرأسي المبني بالـ SVG المتكامل والثابت الأبعاد 100% */}
        <div className="lg:col-span-7 bg-[#0D110C] p-4 rounded-xl border border-[#4A6741]/20 flex flex-col justify-between gap-4 shadow-inner relative overflow-hidden min-h-[360px]">
          
          <div className="relative w-full h-64 bg-gradient-to-b from-[#040604] via-[#091107] to-[#121911] rounded-xl border border-[#212B1E] overflow-hidden flex items-center justify-center shadow-2xl">
            
            <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 240 240" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* حامل الطاولة المعملية السفلي */}
              <rect x="20" y="215" width="200" height="15" fill="#334155" opacity="0.6" rx="2" />
              <line x1="20" y1="215" x2="220" y2="215" stroke="#475569" strokeWidth="2" />

              {/* خطوط القياس الجانبية الممثلة للبوابات الضوئية (Photogates) */}
              <g stroke="#475569" strokeWidth="1" strokeDasharray="2,2" opacity="0.5">
                <line x1="30" y1="45" x2="95" y2="45" /><text x="35" y="40" fill="#64748B" fontSize="6">البوابة العليا (0م)</text>
                <line x1="30" y1="120" x2="95" y2="120" /><text x="35" y="115" fill="#64748B" fontSize="6">البوابة الوسطى</text>
                <line x1="30" y1="195" x2="95" y2="195" /><text x="35" y="190" fill="#64748B" fontSize="6">البوابة السفلى</text>
              </g>

              {/* أشعة الليزر الحمراء التابعة للبوابات الإلكترونية */}
              <line x1="96" y1="45" x2="144" y2="45" stroke="#ef4444" strokeWidth="1" strokeDasharray="3,3" opacity="0.6" />
              <line x1="96" y1="195" x2="144" y2="195" stroke="#ef4444" strokeWidth="1" strokeDasharray="3,3" opacity="0.6" />

              {/* أنبوب الإطلاق الزجاجي الرأسي المتكامل الشفاف */}
              <rect x="95" y="25" width="50" height="185" fill="#38BDF8" fillOpacity="0.04" stroke="#475569" strokeWidth="2" rx="4" />
              
              {/* صمام تفريغ الهواء العلوي */}
              <rect x="115" y="15" width="10" height="10" fill="#64748B" />
              <circle cx="120" cy="15" r="4" fill="#475569" />
            </svg>

            {/* الأجسام الساقطة والتحريكات الحركية العائمة فوق الـ SVG المستقر */}
            <div 
              className="absolute transition-all duration-75 ease-linear flex items-center justify-center select-none z-10 font-mono text-2xl filter drop-shadow-[0_4px_6px_rgba(0,0,0,0.6)]"
              style={{
                top: `${14 + fallProgress * 64}%`,
                left: '50%',
                transform: 'translateX(-50%)',
                // تمايل جانبي خفيف للريشة في وسط الهواء لمحاكاة الحقيقة الوثائقية
                marginRight: environment === 'air' && object === 'feather' && isFalling ? `${Math.sin(fallProgress * 20) * 12}px` : '0px'
              }}
            >
              {object === 'steel' ? "🌑" : "🪶"}
            </div>

            {/* لوحة بيان حالة الضغط الجوي الداخلي للأنبوب */}
            <div className="absolute top-4 left-4 bg-[#050704] border border-[#4A6741]/20 px-2 py-0.5 rounded text-[8px] font-bold font-sans">
              {environment === 'vacuum' ? (
                <span className="text-sky-400 animate-pulse">🌌 الضغط الداخلي: 0.0 Atm (فراغ)</span>
              ) : (
                <span className="text-amber-400">💨 الضغط الداخلي: 1.0 Atm (هواء)</span>
              )}
            </div>
          </div>

          {/* نص التعليق والتحليل العلمي المستخلص من كتاب نقلة للمناهج الالكترونية مباشرة */}
          <div className="w-full bg-[#111610] p-2.5 rounded-xl border border-[#4A6741]/10 text-center text-xs shadow-md font-semibold text-amber-300 leading-normal">
            {environment === 'vacuum' ? (
              "💡 برهان ص ٢٤: في الفراغ التام، تسقط الريشة والكرة معاً بنفس السرعة والزمن؛ لأن الجاذبية تؤثر بالتساوي على جميع الأجسام عند انعدام مقاومة جزيئات الهواء."
            ) : (
              object === 'steel' 
                ? "💡 برهان ص ٢٤: الكرة الفولاذية المصمتة ذات كتلة ثقيلة وحجم انسيابي، فتتغلب بسهولة على مقاومة الهواء الضئيلة وتهبط بتسارع يقترب من الجاذبية الحرة."
                : "💡 برهان ص ٢٤: ريشة الطائر خفيفة الوزن وعريضة السطح، فتتساوى قوة مقاومة الهواء الصاعدة مع وزنها سريعاً، وتهبط بسرعة حدية بطيئة وثابتة كفيلم وثائقي!"
            )}
          </div>

          {/* جدول سجل بيانات التجارب والملاحظات ص ٢٦ */}
          <div className="w-full pt-1 border-t border-[#4A6741]/20/80">
            <span className="text-[10px] text-slate-400 font-bold block mb-1.5 flex items-center gap-1 justify-end">
              <Database className="w-3 h-3 text-emerald-400" /> كراسة رصد نتائج السقوط الحر (ص ٢٦)
            </span>
            <div className="max-h-20 overflow-y-auto text-[8px] font-mono border border-slate-900 rounded-lg bg-[#0D110C] p-1 shadow-inner">
              <div className="grid grid-cols-5 text-slate-500 pb-0.5 border-b border-slate-900 font-bold text-center">
                <span>الجسم</span>
                <span>الوسط</span>
                <span>الارتفاع</span>
                <span>الزمن المقاس</span>
                <span>g الناتجة</span>
              </div>
              {dataLog.length === 0 ? (
                <div className="text-center py-2 text-slate-600 font-sans font-medium text-[9px]">لم يتم تدوين قراءات بعد. أطلق الأجسام لتسجيل تباين السقوط بكراسة العلوم.</div>
              ) : (
                dataLog.map(log => (
                  <div key={log.id} className="grid grid-cols-5 text-center text-slate-300 py-1 border-b border-slate-900/30 items-center font-sans font-semibold">
                    <span className="text-amber-400 text-[9px]">{log.obj}</span>
                    <span className="text-slate-300 text-[9px]">{log.env}</span>
                    <span className="text-slate-400 font-mono text-[9px]">{log.h} م</span>
                    <span className="text-sky-400 font-mono text-[9px] font-black">{log.t} ث</span>
                    <span className="text-emerald-400 font-mono text-[9px] font-bold">{log.g}</span>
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