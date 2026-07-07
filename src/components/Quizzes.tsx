import React, { useState } from 'react';
import { Unit } from '../types';
import { ChevronLeft, Check, X, Award, RotateCcw, ArrowRight, Sparkles, Loader2 } from 'lucide-react';

interface QuizzesProps {
  unit: Unit;
  onBack: () => void;
  onSaveScore: (unitId: number, score: number) => void;
}

// Arabic text normalizer for high-precision lesson location lookup
const normalizeArabic = (text: string): string => {
  if (!text) return '';
  return text
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/[\u064B-\u0652]/g, '') // Remove Harakat
    .replace(/[^\u0621-\u064A0-9\s]/g, '') // Keep Arabic letters, digits, and spaces
    .trim()
    .toLowerCase();
};

// Fallback algorithm to locate lesson containing the question
const findLessonLocation = (questionText: string, unit: Unit): string => {
  const normQ = normalizeArabic(questionText);
  let bestLesson = unit.lessons[0]?.title || 'درس عام بالوحدة';
  let bestScore = 0;

  for (const lesson of unit.lessons) {
    const normTitle = normalizeArabic(lesson.title);
    let score = 0;

    // Direct title keyword overlap
    const titleWords = normTitle.split(/\s+/).filter(w => w.length > 2);
    titleWords.forEach(w => {
      if (normQ.includes(w)) score += 20;
    });

    // Content context matching
    lesson.content.forEach(paragraph => {
      const normP = normalizeArabic(paragraph);
      const qWords = normQ.split(/\s+/).filter(w => w.length > 2);
      qWords.forEach(qw => {
        if (normP.includes(qw)) score += 2;
      });
    });

    if (score > bestScore) {
      bestScore = score;
      bestLesson = lesson.title;
    }
  }

  return `الوحدة: ${unit.title} ➔ الدرس: ${bestLesson}`;
};

export const Quizzes: React.FC<QuizzesProps> = ({ unit, onBack, onSaveScore }) => {
  const [questions, setQuestions] = useState<any[]>(() => unit.quizzes);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0); // number of correct answers
  const [isCompleted, setIsCompleted] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationError, setGenerationError] = useState('');
  
  // Track all questions presented so far to guarantee zero duplication across rounds
  const [seenQuestions, setSeenQuestions] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(`seen_questions_unit_${unit.id}`);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error(e);
    }
    return unit.quizzes.map(q => q.question);
  });

  const currentQuestion = questions[currentIndex];

  const handleSelectOption = (option: string) => {
    if (isAnswered) return;
    setSelectedAnswer(option);
  };

  const handleSubmitAnswer = () => {
    if (!selectedAnswer || isAnswered) return;

    // Clean comparison for fill-in-the-blanks or multiple choice
    const isCorrect = normalizeArabic(selectedAnswer) === normalizeArabic(currentQuestion.correctAnswer) ||
      selectedAnswer.trim() === currentQuestion.correctAnswer.trim();

    if (isCorrect) {
      setScore((prev) => prev + 1);
    }
    setIsAnswered(true);
  };

  const handleNextQuestion = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedAnswer(null);
      setIsAnswered(false);
    } else {
      setIsCompleted(true);
      const finalPercentage = Math.round((score / questions.length) * 100);
      onSaveScore(unit.id, finalPercentage);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setIsAnswered(false);
    setScore(0);
    setIsCompleted(false);
  };

  // AI-powered Dynamic Question Generator (guarantees absolutely zero repetition)
  const handleGenerateQuestions = async () => {
    setIsGenerating(true);
    setGenerationError('');
    try {
      // Collect all seen/existing questions to prevent any repetition
      const excluded = Array.from(new Set([
        ...unit.quizzes.map(q => q.question),
        ...seenQuestions,
        ...questions.map(q => q.question)
      ]));

      const response = await fetch('/api/generate-questions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          unitId: unit.id,
          unitTitle: unit.title,
          lessons: unit.lessons,
          excludedQuestions: excluded
        })
      });

      if (!response.ok) {
        throw new Error('تعذر على خادم الذكاء الاصطناعي توليد الأسئلة حالياً. يرجى إعادة المحاولة.');
      }

      const data = await response.json();
      if (data && data.questions && data.questions.length > 0) {
        setQuestions(data.questions);
        
        // Save to seen questions log
        const newQuestionTexts = data.questions.map((q: any) => q.question);
        setSeenQuestions(prev => {
          const updated = Array.from(new Set([...prev, ...newQuestionTexts]));
          try {
            localStorage.setItem(`seen_questions_unit_${unit.id}`, JSON.stringify(updated));
          } catch (e) {
            console.error(e);
          }
          return updated;
        });

        // Start the newly generated quiz round
        setCurrentIndex(0);
        setSelectedAnswer(null);
        setIsAnswered(false);
        setScore(0);
        setIsCompleted(false);
      } else {
        throw new Error('لم يتم استلام أسئلة صالحة، يرجى المحاولة مرة أخرى.');
      }
    } catch (err: any) {
      console.error(err);
      setGenerationError(err.message || 'فشل توليد أسئلة جديدة بالذكاء الاصطناعي.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 animate-fade-in text-right" id="quiz-container">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <button
          onClick={onBack}
          className="flex items-center justify-center gap-1.5 text-natural-text hover:text-natural-green text-sm font-bold bg-white px-4 py-2 border border-natural-border rounded-2xl shadow-sm transition"
          id="quiz-back-btn"
        >
          <ChevronLeft className="h-4 w-4 rotate-180" />
          <span>العودة للرئيسية</span>
        </button>

        <div className="flex flex-wrap items-center gap-2 justify-center sm:justify-end">
          <button
            onClick={handleGenerateQuestions}
            disabled={isGenerating}
            className="flex items-center gap-1.5 text-xs font-bold text-white bg-natural-brown hover:bg-natural-brown/95 px-4 py-2 rounded-2xl shadow-sm transition disabled:opacity-75"
            id="ai-generate-quiz-btn"
          >
            {isGenerating ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>جاري صياغة اختبار فريد...</span>
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4" />
                <span>توليد أسئلة ذكاء اصطناعي جديدة ✨</span>
              </>
            )}
          </button>

          <span className="text-xs bg-natural-yellow text-natural-brown font-bold px-3 py-2 rounded-full select-none">
            📝 اختبار تقييم الفهم
          </span>
        </div>
      </div>

      {generationError && (
        <div className="bg-red-50 text-red-900 border border-red-200 p-4 rounded-2xl text-xs font-bold mb-6 flex items-center gap-2">
          <span>⚠️ {generationError}</span>
        </div>
      )}

      {/* Quiz Card */}
      <div className="bg-white border border-natural-border rounded-3xl p-6 sm:p-10 shadow-sm relative overflow-hidden">
        
        {/* Top visual accents */}
        <div className="absolute top-0 left-0 right-0 h-2 bg-[#4A6741]"></div>

        {!isCompleted ? (
          <div>
            {/* Progress indicators */}
            <div className="flex justify-between items-center mb-6 text-xs text-natural-muted font-bold font-mono">
              <span>السؤال {currentIndex + 1} من {questions.length}</span>
              <span>معدل النجاح المطلوب: ٥٠٪</span>
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-natural-green-pale h-1.5 rounded-full overflow-hidden mb-8">
              <div
                className="bg-natural-green h-full transition-all duration-300"
                style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
              ></div>
            </div>

            {/* Question Text */}
            <h4 className="text-lg sm:text-xl font-bold text-natural-text mb-8 leading-relaxed">
              {currentQuestion.question}
            </h4>

            {/* Question Options */}
            {currentQuestion.type === 'multiple_choice' && currentQuestion.options && (
              <div className="space-y-3 mb-8">
                {currentQuestion.options.map((option, idx) => {
                  const isSelected = selectedAnswer === option;
                  const isCorrectAnswer = option === currentQuestion.correctAnswer;
                  
                  let optionStyle = 'border-natural-border hover:bg-natural-green-pale text-natural-text';
                  if (isSelected && !isAnswered) {
                    optionStyle = 'border-natural-green bg-natural-green-pale text-natural-green ring-1 ring-natural-green';
                  } else if (isAnswered) {
                    if (isCorrectAnswer) {
                      optionStyle = 'border-natural-green bg-natural-green-light text-natural-green font-bold';
                    } else if (isSelected) {
                      optionStyle = 'border-red-500 bg-red-50 text-red-900';
                    } else {
                      optionStyle = 'border-natural-border/40 text-natural-muted/60 opacity-60';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => handleSelectOption(option)}
                      disabled={isAnswered}
                      className={`w-full text-right p-4 rounded-2xl border text-sm font-semibold transition-all duration-150 flex items-center justify-between gap-3 ${optionStyle}`}
                      id={`option-btn-${idx}`}
                    >
                      <span>{option}</span>
                      <div className="flex items-center gap-1.5">
                        {isAnswered && isCorrectAnswer && <Check className="h-4 w-4 text-natural-green" />}
                        {isAnswered && isSelected && !isCorrectAnswer && <X className="h-4 w-4 text-red-600" />}
                        <span className="text-[10px] font-mono text-natural-khaki">[{idx + 1}]</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}

            {/* True / False Questions Options */}
            {currentQuestion.type === 'true_false' && (
              <div className="grid grid-cols-2 gap-4 mb-8">
                {['صح', 'خطأ'].map((option, idx) => {
                  const isSelected = selectedAnswer === option;
                  const isCorrectAnswer = option === currentQuestion.correctAnswer;

                  let optionStyle = 'border-natural-border hover:bg-natural-green-pale text-natural-text';
                  if (isSelected && !isAnswered) {
                    optionStyle = 'border-natural-green bg-natural-green-pale text-natural-green ring-1 ring-natural-green';
                  } else if (isAnswered) {
                    if (isCorrectAnswer) {
                      optionStyle = 'border-natural-green bg-natural-green-light text-natural-green font-bold';
                    } else if (isSelected) {
                      optionStyle = 'border-red-500 bg-red-50 text-red-900';
                    } else {
                      optionStyle = 'border-natural-border/40 text-natural-muted/60 opacity-60';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => handleSelectOption(option)}
                      disabled={isAnswered}
                      className={`py-6 rounded-2xl border text-center text-sm font-bold transition-all duration-150 flex flex-col items-center justify-center gap-2 ${optionStyle}`}
                      id={`tf-btn-${idx}`}
                    >
                      <span className="text-xl">{option === 'صح' ? '👍' : '👎'}</span>
                      <span>{option}</span>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Fill-in-the-blanks */}
            {currentQuestion.type === 'fill_blank' && (
              <div className="space-y-4 mb-8">
                <p className="text-xs text-natural-muted font-semibold mb-2">أكمل الفراغ بكتابة الكلمة المناسبة تماماً كما وردت بالنص (مثال: الاستدلال، النيوترون، النتح، التحلل):</p>
                <input
                  type="text"
                  placeholder="اكتب الإجابة هنا..."
                  value={selectedAnswer || ''}
                  onChange={(e) => setSelectedAnswer(e.target.value)}
                  disabled={isAnswered}
                  className="w-full bg-natural-green-pale border border-natural-border p-4 rounded-2xl text-natural-text text-sm font-bold focus:outline-none focus:ring-1 focus:ring-natural-green focus:bg-white text-right"
                  autoFocus
                  dir="rtl"
                />

                {isAnswered && (
                  <div className="bg-natural-green-pale p-3 rounded-2xl border border-natural-border/60 text-xs">
                    <span className="text-natural-muted">الإجابة المعتمدة بالكتاب: </span>
                    <span className="text-natural-green font-bold">{currentQuestion.correctAnswer}</span>
                  </div>
                )}
              </div>
            )}

            {/* Answer Correctness & Correction Feedback Alerts with Lesson Locations */}
            {isAnswered && (
              <div className="space-y-4 mb-8 animate-fade-in text-right">
                {/* 1. Correct vs. Incorrect Correction Panel */}
                <div className={`p-4 rounded-2xl text-xs font-bold flex items-center gap-2 border ${
                  (normalizeArabic(selectedAnswer || '') === normalizeArabic(currentQuestion.correctAnswer) || selectedAnswer?.trim() === currentQuestion.correctAnswer.trim())
                    ? 'bg-emerald-50 text-emerald-800 border-emerald-200' 
                    : 'bg-rose-50 text-rose-800 border-rose-200'
                }`}>
                  {(normalizeArabic(selectedAnswer || '') === normalizeArabic(currentQuestion.correctAnswer) || selectedAnswer?.trim() === currentQuestion.correctAnswer.trim()) ? (
                    <>
                      <Check className="h-5 w-5 text-emerald-600 shrink-0" />
                      <span>إجابة صحيحة وممتازة! أحسنت. 🌟</span>
                    </>
                  ) : (
                    <>
                      <X className="h-5 w-5 text-rose-600 shrink-0" />
                      <div>
                        <span className="block text-red-900">إجابة غير دقيقة.</span>
                        <span className="block mt-1.5 text-emerald-800">
                          ✅ الإجابة الصحيحة والنموذجية هي: <strong className="underline decoration-wavy text-emerald-950 text-sm">{currentQuestion.correctAnswer}</strong>
                        </span>
                      </div>
                    </>
                  )}
                </div>

                {/* 2. Lesson Location Description Panel */}
                <div className="bg-amber-50/85 border border-amber-200 rounded-2xl p-4 text-xs text-amber-900 flex items-start gap-2.5">
                  <span className="text-base shrink-0">📍</span>
                  <div>
                    <strong className="block mb-1 text-amber-950">مكان هذه المعلومة في المقرر الدراسي:</strong>
                    <span className="font-bold text-amber-900">
                      {currentQuestion.lessonLocation || findLessonLocation(currentQuestion.question, unit)}
                    </span>
                  </div>
                </div>

                {/* 3. Scientific Explanations block */}
                <div className="bg-natural-green-pale border border-natural-border/85 rounded-2xl p-4 sm:p-5 text-xs text-natural-text leading-relaxed">
                  <span className="text-xs text-natural-brown font-bold block mb-1.5">🔬 شرح وتوضيح معطيات الدرس:</span>
                  <p className="leading-relaxed">{currentQuestion.explanation}</p>
                </div>
              </div>
            )}

            {/* Action buttons */}
            <div className="flex justify-end select-none">
              {!isAnswered ? (
                <button
                  onClick={handleSubmitAnswer}
                  disabled={!selectedAnswer}
                  className="bg-natural-green hover:bg-natural-green/95 text-white font-bold py-3.5 px-8 rounded-2xl text-xs transition disabled:opacity-40 shadow-sm"
                  id="quiz-submit-btn"
                >
                  تأكيد الإجابة والتحقق ✓
                </button>
              ) : (
                <button
                  onClick={handleNextQuestion}
                  className="bg-natural-brown hover:bg-natural-brown/95 text-white font-bold py-3.5 px-8 rounded-2xl text-xs transition flex items-center gap-1 shadow-sm"
                  id="quiz-next-btn"
                >
                  <span>{currentIndex < questions.length - 1 ? 'الانتقال للسؤال التالي' : 'عرض النتيجة النهائية'}</span>
                  <ArrowRight className="h-4 w-4 rotate-180" />
                </button>
              )}
            </div>
          </div>
        ) : (
          /* Quiz Complete / Results Screen */
          <div className="text-center py-6">
            <span className="text-5xl block mb-4">🏆</span>
            <h4 className="text-2xl font-black text-natural-text mb-2">أحسنت في اختبار العلوم!</h4>
            <p className="text-xs text-natural-muted mb-8">لقد أكملت اختبار {unit.title} بنجاح.</p>

            {/* Score circle */}
            <div className="relative w-36 h-36 mx-auto mb-8 flex items-center justify-center bg-natural-green-pale rounded-full border-4 border-natural-green shadow-sm">
              <div className="text-center">
                <span className="text-3xl font-black text-natural-green font-mono">
                  {Math.round((score / questions.length) * 100)}%
                </span>
                <span className="text-[10px] text-natural-muted font-bold block mt-0.5">
                  أجبت صح: {score} / {questions.length}
                </span>
              </div>
            </div>

            {/* Message depending on score */}
            <div className="max-w-md mx-auto bg-natural-yellow border border-natural-border p-4 sm:p-5 rounded-2xl text-xs text-natural-muted leading-relaxed mb-8">
              {score === questions.length ? (
                <span className="text-natural-green font-bold text-sm block mb-1">🎉 درجة كاملة متميزة!</span>
              ) : score >= questions.length / 2 ? (
                <span className="text-natural-green font-bold text-sm block mb-1">👍 ممتاز جداً، تفوق ملموس!</span>
              ) : (
                <span className="text-natural-brown font-bold text-sm block mb-1">💪 لا تيأس، ثابر وواصل الاجتهاد!</span>
              )}

              {score === questions.length && "لقد فزت بالدرجة الكاملة بامتياز منقطع النظير! وحصلت بجدارة على الوسام الأكاديمي الرفيع لهذه الوحدة مضافاً لملفك الشخصي!"}
              {score >= questions.length / 2 && score < questions.length && "لقد اجتزت الاختبار بنجاح باهر ومستوى رائع جداً، ننصحك بإعادة المحاولة لاحقاً للحصول على الدرجة الكاملة ١٠٠٪ والوسام الذهبي."}
              {score < questions.length / 2 && "مستوى مقبول، ولكن يمكنك تحسينه بالتأكيد! ننصحك بالرجوع لقراءة شروحات الدرس بعناية وتأمل الرسوم التوضيحية والصور، ثم محاولة الاختبار مجدداً وسوف تحقق الامتياز."}
            </div>

            {/* Footer Buttons */}
            <div className="flex flex-col sm:flex-row justify-center gap-3 select-none">
              <button
                onClick={handleRestart}
                className="bg-natural-green-pale hover:bg-natural-green-light text-natural-text font-bold py-3 px-6 rounded-2xl text-xs transition flex items-center justify-center gap-1 border border-natural-border"
                id="quiz-retry-btn"
              >
                <RotateCcw className="h-4 w-4" />
                <span>إعادة المحاولة 🔄</span>
              </button>
              <button
                onClick={handleGenerateQuestions}
                disabled={isGenerating}
                className="bg-natural-yellow hover:bg-natural-yellow/85 text-natural-brown font-bold py-3 px-6 rounded-2xl text-xs transition flex items-center justify-center gap-1 border border-natural-border/60"
                id="quiz-generate-again-btn"
              >
                <Sparkles className="h-4 w-4" />
                <span>توليد اختبار ذكي جديد ✨</span>
              </button>
              <button
                onClick={onBack}
                className="bg-natural-green hover:bg-natural-green/95 text-white font-bold py-3 px-6 rounded-2xl text-xs transition shadow-sm"
                id="quiz-finish-btn"
              >
                حفظ النتيجة والعودة للرئيسية ✓
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

