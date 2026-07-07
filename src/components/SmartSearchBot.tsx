import React, { useState, useRef, useEffect } from 'react';
import { Unit } from '../types';
import * as Icons from 'lucide-react';

interface SmartSearchBotProps {
  units: Unit[];
  onNavigate: (unitId: number, tab: 'lessons' | 'labs' | 'quizzes') => void;
}

interface Message {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: Date;
  searchResult?: {
    unitId: number;
    unitTitle: string;
    lessonTitle?: string;
    matchedContent?: string;
    quizQuestion?: string;
    quizAnswer?: string;
    quizExplanation?: string;
  };
}

// Arabic Text Normalizer for high precision offline search
const normalizeArabic = (text: string): string => {
  if (!text) return '';
  return text
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/[\u064B-\u0652]/g, '') // Remove Arabic diacritics (Harakat)
    .replace(/[^\u0621-\u064A0-9\s]/g, '') // Keep only Arabic letters and numbers
    .trim()
    .toLowerCase();
};

export const SmartSearchBot: React.FC<SmartSearchBotProps> = ({ units, onNavigate }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isSpeechSupported, setIsSpeechSupported] = useState(false);
  const recognitionRef = useRef<any>(null);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      sender: 'bot',
      text: 'أهلاً بك في نقلة للمناهج الالكترونية! 🧠🔬\n\nأنا المساعد الذكي غير المكلف والنشط محلياً بالكامل لمساعدتك في استذكار المنهج الدراسي مجاناً وبأعلى سرعة!\n\n🎤 يمكنك الآن استخدام ميزة البحث الصوتي عبر الضغط على أيقونة الميكروفون المضافة أدناه والتحدث باللغة العربية الفصحى مباشرة!\n\nاكتب لي أي سؤال أو موضوع يدور ببالك (مثلاً: "ما هو الشغل؟"، "مكونات الذرة"، "خصائص الأسماك"، "البلاستيدات الخضراء"، "أسباب التصحر") وسأقوم بالبحث والتحليل في كامل ثنايا كتاب العلوم وتقديم الشرح الشافي والأسئلة التدريبية الخاصة به فوراً!',
      timestamp: new Date()
    }
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize Speech Recognition API
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SpeechAPI = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechAPI) {
        setIsSpeechSupported(true);
        const rec = new SpeechAPI();
        rec.continuous = false;
        rec.lang = 'ar-SA'; // Arabic (Saudi Arabia) as default high quality Arabic engine
        rec.interimResults = false;
        
        rec.onstart = () => {
          setIsListening(true);
        };

        rec.onresult = (event: any) => {
          const transcript = event.results[0][0].transcript;
          if (transcript) {
            setInputValue(transcript);
            // Wait for a brief moment then perform the search automatically
            setTimeout(() => {
              handleSearch(transcript);
            }, 600);
          }
        };

        rec.onerror = (event: any) => {
          console.warn("Speech recognition error:", event.error);
          setIsListening(false);
        };

        rec.onend = () => {
          setIsListening(false);
        };

        recognitionRef.current = rec;
      }
    }
  }, []);

  const toggleListening = () => {
    if (!recognitionRef.current) return;
    if (isListening) {
      recognitionRef.current.stop();
    } else {
      try {
        recognitionRef.current.start();
      } catch (e) {
        console.error("Failed to start speech recognition", e);
      }
    }
  };

  // Auto scroll to bottom of chat
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  // Handle Search Heuristics
  const handleSearch = (queryText: string) => {
    if (!queryText.trim()) return;

    // Add user message
    const userMsgId = Date.now().toString();
    const newUserMessage: Message = {
      id: userMsgId,
      sender: 'user',
      text: queryText,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, newUserMessage]);
    setInputValue('');

    // Perform smart matching logic (Heuristic AI function)
    setTimeout(() => {
      const normalizedQuery = normalizeArabic(queryText);
      const stopWords = ['ما', 'هو', 'هي', 'في', 'من', 'على', 'عن', 'كيف', 'لماذا', 'ماذا', 'التي', 'الذي', 'ان', 'هل', 'او', 'و', 'ب', 'ك', 'ل', 'مع', 'هذا', 'هذه', 'اين'];
      const keywords = normalizedQuery
        .split(/\s+/)
        .filter(k => k.length > 1 && !stopWords.includes(k));

      if (keywords.length === 0 && normalizedQuery.length > 0) {
        // If query is short or only stop words, use the whole normalized query
        keywords.push(normalizedQuery);
      }

      let bestMatchScore = 0;
      let bestMatchResult: NonNullable<Message['searchResult']> | null = null;

      // 1. Search in Lessons Content
      for (const unit of units) {
        for (const lesson of unit.lessons) {
          // Score lesson title match
          const normalizedLessonTitle = normalizeArabic(lesson.title);
          let titleMatchCount = 0;
          keywords.forEach(kw => {
            if (normalizedLessonTitle.includes(kw)) titleMatchCount += 15;
          });

          // Score each paragraph in the lesson content
          lesson.content.forEach((paragraph) => {
            const normalizedParagraph = normalizeArabic(paragraph);
            let paragraphScore = titleMatchCount;

            keywords.forEach(kw => {
              if (normalizedParagraph.includes(kw)) {
                paragraphScore += 10;
                // Extra bonus for exact word matches rather than sub-strings
                const wordRegex = new RegExp(`\\b${kw}\\b|\\s${kw}\\s|^${kw}\\s|\\s${kw}$`, 'g');
                if (wordRegex.test(normalizedParagraph)) {
                  paragraphScore += 12;
                }
              }
            });

            // Extra score if the entire query is matched as a phrase
            if (normalizedParagraph.includes(normalizedQuery)) {
              paragraphScore += 45;
            }

            if (paragraphScore > bestMatchScore && paragraphScore > 8) {
              bestMatchScore = paragraphScore;
              bestMatchResult = {
                unitId: unit.id,
                unitTitle: unit.title,
                lessonTitle: lesson.title,
                matchedContent: paragraph
              };
            }
          });
        }
      }

      // 2. Search in Quizzes (Questions and Explanations)
      for (const unit of units) {
        for (const quiz of unit.quizzes) {
          const normalizedQuestion = normalizeArabic(quiz.question);
          const normalizedExplanation = normalizeArabic(quiz.explanation);
          let quizScore = 0;

          keywords.forEach(kw => {
            if (normalizedQuestion.includes(kw)) quizScore += 12;
            if (normalizedExplanation.includes(kw)) quizScore += 8;
          });

          if (normalizedQuestion.includes(normalizedQuery)) {
            quizScore += 40;
          }

          if (quizScore > bestMatchScore && quizScore > 10) {
            bestMatchScore = quizScore;
            bestMatchResult = {
              unitId: unit.id,
              unitTitle: unit.title,
              quizQuestion: quiz.question,
              quizAnswer: quiz.correctAnswer,
              quizExplanation: quiz.explanation
            };
          }
        }
      }

      // Formulate the response based on search results
      let responseText = '';
      if (bestMatchResult) {
        if (bestMatchResult.matchedContent) {
          responseText = `لقد تصفحت كتاب العلوم وبحثت في **«${bestMatchResult.unitTitle}»**، وتحديداً في درس **«${bestMatchResult.lessonTitle}»**، وإليك المادة العلمية الشافية المتطابقة مع سؤالك:\n\n💬 "${bestMatchResult.matchedContent}"`;
        } else if (bestMatchResult.quizQuestion) {
          responseText = `وجدت لك سؤالاً تقييمياً ممتازاً حول هذا الاستفسار في **«${bestMatchResult.unitTitle}»** لمساعدتك على التدرب وفهم الفكرة بشكل تفاعلي:\n\n❓ **السؤال التقييمي:** ${bestMatchResult.quizQuestion}\n\n✅ **الإجابة النموذجية الصحيحة:** ${bestMatchResult.quizAnswer}\n\n💡 **الشرح والتوضيح العلمي:** ${bestMatchResult.quizExplanation}`;
        }
      } else {
        // Fallback random helper suggestions
        const suggestions = [
          'الشغل يحسب من المعادلة: الشغل = القوة × المسافة.',
          'تتكون نواة الذرة من بروتونات موجبة الشحنة ونيوترونات متعادلة كهربائياً.',
          'الأسماك حيوانات فقارية متغيرة درجة الحرارة وتتنفس بواسطة الخياشيم.',
          'البلاستيدات الخضراء تحتوي على الكلوروفيل الذي يمتص طاقة ضوء الشمس لعملية البناء الضوئي.',
          'التصحر هو تدهور الأراضي في المناطق الجافة وشبه الجافة نتيجة التغير المناخي والنشاط البشري الجائر.'
        ];
        const randomSuggestion = suggestions[Math.floor(Math.random() * suggestions.length)];

        responseText = `عذراً! لم أعثر على فقرة تطابق هذا الاستفسار تماماً في كتاب العلوم المقرر للثاني المتوسط.\n\n💡 **هل تعلم؟**\n${randomSuggestion}\n\nيمكنك تجربة كتابة كلمات مفتاحية واضحة ومباشرة مثل: **الشغل، الروافع، البكرة، الذرة، دالتون، رذرفورد، النواة، الفقاريات، الأسماك، البناء الضوئي، البلاستيدات، البيئة، التصحر** لحصولك على معلومات تفصيلية!`;
      }

      const botMsgId = (Date.now() + 1).toString();
      const newBotMessage: Message = {
        id: botMsgId,
        sender: 'bot',
        text: responseText,
        timestamp: new Date(),
        searchResult: bestMatchResult || undefined
      };

      setMessages(prev => [...prev, newBotMessage]);
    }, 450);
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSearch(inputValue);
    }
  };

  // Popular Quick Suggestion Chips
  const suggestionChips = [
    'ما هو الشغل؟',
    'مكونات الذرة',
    'أنواع الروافع',
    'البناء الضوئي',
    'أسباب التصحر',
    'طائفة الأسماك'
  ];

  return (
    <div className="relative" id="smart-search-bot-container">
      {/* 1. Sticky Floating Toggle Icon (Bottom Left, styled and highlighted) */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-6 left-6 z-50 p-4 rounded-full shadow-2xl transition-all duration-300 transform hover:scale-110 active:scale-95 flex items-center justify-center gap-2 ${
          isOpen 
            ? 'bg-natural-brown text-white' 
            : 'bg-[#D4A373] hover:bg-[#C39362] text-white animate-bounce-subtle'
        }`}
        title="مساعد نقلة للمناهج الالكترونية الذكي للعلوم"
        id="bot-toggle-btn"
      >
        {isOpen ? (
          <Icons.X className="h-6 w-6" />
        ) : (
          <>
            <Icons.Bot className="h-6 w-6" />
            <span className="text-xs font-bold pr-1 pl-1 hidden sm:inline-block">اسأل المساعد الذكي 🧠</span>
          </>
        )}
      </button>

      {/* 2. Floating Assistant Chat Window */}
      {isOpen && (
        <div 
          className="fixed bottom-24 left-6 z-50 w-[90vw] sm:w-[420px] h-[550px] bg-white border-2 border-[#D4A373]/30 rounded-3xl shadow-2xl flex flex-col overflow-hidden animate-slide-up"
          dir="rtl"
        >
          {/* Chat Header */}
          <div className="bg-natural-green text-white p-4 flex items-center justify-between shadow-md">
            <div className="flex items-center gap-2.5 text-right">
              <div className="p-2 bg-white/10 rounded-xl">
                <Icons.Sparkles className="h-5 w-5 text-natural-yellow animate-pulse" />
              </div>
              <div>
                <h4 className="text-sm font-bold tracking-wide">باحث نقلة للمناهج الالكترونية الذكي 🧠🔬</h4>
                <p className="text-[10px] text-[#FEFAE0]/80">مساعد فوري محلي ومجاني للبحث في العلوم</p>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="p-1 hover:bg-white/10 rounded-lg transition"
            >
              <Icons.X className="h-5 w-5 text-white" />
            </button>
          </div>

          {/* Chat Message History Stream */}
          <div className="flex-grow p-4 overflow-y-auto bg-[#FAFAF5] space-y-4 text-right">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col max-w-[85%] ${
                  msg.sender === 'user' ? 'mr-auto ml-0 items-end' : 'ml-auto mr-0 items-start'
                }`}
              >
                <div
                  className={`rounded-2xl p-3 text-xs leading-relaxed whitespace-pre-wrap ${
                    msg.sender === 'user'
                      ? 'bg-natural-green text-white rounded-br-none shadow-sm'
                      : 'bg-white text-natural-text border border-natural-border rounded-bl-none shadow-sm'
                  }`}
                >
                  {msg.text}

                  {/* Navigation and interactive actions inside matched results */}
                  {msg.sender === 'bot' && msg.searchResult && (
                    <div className="mt-3.5 pt-2.5 border-t border-natural-border/60 flex flex-wrap gap-2">
                      <button
                        onClick={() => {
                          if (msg.searchResult) {
                            onNavigate(msg.searchResult.unitId, 'lessons');
                            setIsOpen(false);
                          }
                        }}
                        className="bg-natural-green-pale hover:bg-[#E9EDC9] text-natural-green border border-natural-border px-2 py-1.5 rounded-lg text-[10px] font-bold transition flex items-center gap-1"
                      >
                        <Icons.BookOpen className="h-3 w-3" />
                        <span>فتح هذا الدرس ودراسته 📖</span>
                      </button>
                      <button
                        onClick={() => {
                          if (msg.searchResult) {
                            onNavigate(msg.searchResult.unitId, 'quizzes');
                            setIsOpen(false);
                          }
                        }}
                        className="bg-natural-yellow/40 hover:bg-natural-yellow text-natural-brown border border-natural-border/60 px-2 py-1.5 rounded-lg text-[10px] font-bold transition flex items-center gap-1"
                      >
                        <Icons.Award className="h-3 w-3" />
                        <span>حل اختبار الوحدة 📝</span>
                      </button>
                    </div>
                  )}
                </div>
                <span className="text-[9px] text-natural-muted mt-1 font-mono px-1">
                  {msg.timestamp.toLocaleTimeString('ar-SD', { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick suggestions area */}
          <div className="bg-white px-3 py-2 border-t border-natural-border/50">
            <p className="text-[10px] text-natural-muted font-bold mb-1.5 text-right">💡 اضغط للبحث الفوري عن مواضيع رئيسية:</p>
            <div className="flex flex-wrap gap-1.5 justify-end">
              {suggestionChips.map((chip, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSearch(chip)}
                  className="bg-natural-green-pale hover:bg-natural-green-light hover:text-natural-green text-natural-text text-[10px] font-medium px-2.5 py-1 rounded-full border border-natural-border/60 transition"
                >
                  {chip}
                </button>
              ))}
            </div>
          </div>

          {/* Chat Inputs */}
          <div className="p-3 bg-white border-t border-natural-border flex gap-2 items-center">
            <button
              onClick={() => handleSearch(inputValue)}
              className="p-2.5 bg-[#D4A373] hover:bg-[#C39362] text-white rounded-xl transition shadow-md shrink-0 cursor-pointer"
              title="إرسال السؤال"
            >
              <Icons.Send className="h-4 w-4 transform rotate-180" />
            </button>
            <div className="relative flex-1 flex items-center">
              <input
                type="text"
                value={isListening ? "جاري الاستماع... تحدّث الآن 🎙️" : inputValue}
                disabled={isListening}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="اسألني عن أي موضوع في العلوم..."
                className={`w-full text-xs bg-[#FAFAF5] border border-natural-border rounded-xl pr-10 pl-3 py-2.5 focus:outline-none focus:border-[#D4A373] focus:ring-1 focus:ring-[#D4A373] text-right transition-all duration-300 ${
                  isListening ? 'text-emerald-600 font-extrabold animate-pulse bg-emerald-50/50 border-emerald-300' : ''
                }`}
                dir="rtl"
              />
              {isSpeechSupported && (
                <button
                  type="button"
                  onClick={toggleListening}
                  className={`absolute right-2 p-1.5 rounded-lg transition-all duration-300 active:scale-95 cursor-pointer ${
                    isListening 
                      ? 'bg-rose-100 text-rose-600 animate-bounce' 
                      : 'text-natural-muted hover:text-natural-green hover:bg-natural-green-pale/50'
                  }`}
                  title={isListening ? 'إيقاف التسجيل الصوتي' : 'البحث بالصوت (تحدث الآن)'}
                >
                  <Icons.Mic className={`h-4 w-4 ${isListening ? 'stroke-[2.5px]' : ''}`} />
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
