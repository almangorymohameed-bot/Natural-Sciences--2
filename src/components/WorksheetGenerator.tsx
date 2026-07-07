import React, { useState, useEffect, useMemo } from 'react';
import { 
  FileText, 
  Settings, 
  Layers, 
  Printer, 
  CheckCircle, 
  RotateCcw, 
  Eye, 
  Sparkles, 
  Check, 
  X, 
  Unlock, 
  Star,
  FileCheck,
  Award,
  BookOpen
} from 'lucide-react';
import { Unit, Lesson } from '../types';

interface WorksheetGeneratorProps {
  units: Unit[];
  favoriteLessons: string[];
  studentName: string;
  onBack: () => void;
}

// Interface for worksheet question
interface GeneratedQuestion {
  id: string;
  type: 'true_false' | 'fill_blank' | 'matching' | 'diagram' | 'multiple_choice';
  question: string;
  unitTitle: string;
  lessonTitle?: string;
  options?: string[];
  correctAnswer: string;
  matchingPairs?: { left: string; right: string; correctIndex?: number }[];
  diagramId?: 'atom' | 'leaf' | 'lever' | 'pyramid';
  diagramUrl?: string;
  diagramLabels?: { id: string; label: string; x: number; y: number; correct: string }[];
  hint?: string;
}

// Question Bank for all Units
const QUESTION_BANK: GeneratedQuestion[] = [
  // ==========================================
  // UNIT 1: طبيعة العلم (طبيعة العلم والبحث)
  // ==========================================
  {
    id: 'q-u1-1',
    type: 'true_false',
    question: 'تبدأ عملية التعلم عادة بالملاحظة وطرح الأسئلة الاستقصائية.',
    unitTitle: 'الوحدة الأولى: طبيعة العلم',
    correctAnswer: 'true'
  },
  {
    id: 'q-u1-2',
    type: 'true_false',
    question: 'الإجابات والتفسيرات التي يقدمها العلم هي إجابات قطعية ومؤكدة مائة بالمائة ولا يمكن تعديلها.',
    unitTitle: 'الوحدة الأولى: طبيعة العلم',
    correctAnswer: 'false',
    hint: 'العلم يقدم تفسيرات محتملة وقابلة للتغيير والتحديث بظهور أدلة جديدة.'
  },
  {
    id: 'q-u1-3',
    type: 'true_false',
    question: 'يمكن للعلم والتقنية الأكاديمية أن يتقدما بالاعتماد على الحظ والتفكير الإبداعي معاً.',
    unitTitle: 'الوحدة الأولى: طبيعة العلم',
    correctAnswer: 'true'
  },
  {
    id: 'q-u1-4',
    type: 'fill_blank',
    question: 'الفرضية هي عبارة عن ________ لجواب أو تفسير منطقي محتمل يعتمد على معرفتك وملاحظتك.',
    unitTitle: 'الوحدة الأولى: طبيعة العلم',
    correctAnswer: 'تخمين'
  },
  {
    id: 'q-u1-5',
    type: 'fill_blank',
    question: 'النظرية العلمية هي أفضل ________ الممكنة للأنماط الملاحظة في العالم الطبيعي والمتوفرة حالياً.',
    unitTitle: 'الوحدة الأولى: طبيعة العلم',
    correctAnswer: 'التفسيرات'
  },
  {
    id: 'q-u1-6',
    type: 'multiple_choice',
    question: 'يسمى الوصف الدقيق لنمط أو سلوك متكرر وملاحظ في الطبيعة بـ:',
    unitTitle: 'الوحدة الأولى: طبيعة العلم',
    options: ['القانون العلمي', 'النظرية العلمية', 'الفرضية المقترحة'],
    correctAnswer: 'القانون العلمي'
  },
  {
    id: 'q-u1-7',
    type: 'multiple_choice',
    question: 'ماذا تفعل إذا كانت نتائج تجاربك العملية المستمرة لا تدعم الفرضية التي وضعتها؟',
    unitTitle: 'الوحدة الأولى: طبيعة العلم',
    options: ['أعيد التجربة مئة مرة حتى تنجح', 'أقوم بتغيير الفرضية لتلائم النتائج', 'أتجاهل النتائج وأتمسك بفرضيتي القديمة'],
    correctAnswer: 'أقوم بتغيير الفرضية لتلائم النتائج'
  },
  {
    id: 'q-u1-8',
    type: 'multiple_choice',
    question: 'استخدام طاقة الشمس لتوليد الكهرباء وتشغيل المزارع يصنف تحت مجال:',
    unitTitle: 'الوحدة الأولى: طبيعة العلم',
    options: ['التقنية والتكنولوجيا', 'العلوم الطبيعية البحتة', 'الطب الوقائي'],
    correctAnswer: 'التقنية والتكنولوجيا'
  },
  {
    id: 'q-u1-9',
    type: 'multiple_choice',
    question: 'توجد طرق علمية مختلفة للتحقيق والاستقصاء، إلا أن معظم هذه التحقيقات الأكاديمية تتبع:',
    unitTitle: 'الوحدة الأولى: طبيعة العلم',
    options: ['نمطاً عاماً متدرجاً (الخطوات الست)', 'العشوائية البحتة دون تخطيط', 'الفلسفة النظرية دون تجربة'],
    correctAnswer: 'نمطاً عاماً متدرجاً (الخطوات الست)'
  },
  {
    id: 'q-u1-10',
    type: 'matching',
    question: 'قم بمزاوجة مهارات العلم والخطوات العلمية بالمفهوم المناسب لها:',
    unitTitle: 'الوحدة الأولى: طبيعة العلم',
    matchingPairs: [
      { left: 'الملاحظة', right: 'استخدام الحواس الخمس لجمع المعلومات والبيانات من الطبيعة' },
      { left: 'الاستدلال', right: 'التوصل لاستنتاجات منطقية بناءً على الملاحظات المسبقة والمعرفة' },
      { left: 'التنبؤ', right: 'توقع أحداث مستقبلية بناءً على الأنماط السابقة المألوفة' },
      { left: 'التصميم التجريبي', right: 'إجراء تجربة عادلة بمتغيرات محددة لاختبار فرضية معينة' }
    ],
    correctAnswer: ''
  },

  // ==========================================
  // UNIT 2: الشغل والآلات البسيطة
  // ==========================================
  {
    id: 'q-u2-1',
    type: 'true_false',
    question: 'المفك والمطرقة ومقص الأسلاك هي أمثلة شائعة على الآلات البسيطة.',
    unitTitle: 'الوحدة الثانية: الشغل والآلات البسيطة',
    correctAnswer: 'true'
  },
  {
    id: 'q-u2-2',
    type: 'true_false',
    question: 'يتم بذل شغل ميكانيكي حقيقي ومكتمل عند سكون الأجسام وتأثرها بالقوة دون حراك.',
    unitTitle: 'الوحدة الثانية: الشغل والآلات البسيطة',
    correctAnswer: 'false',
    hint: 'الشغل يتطلب حدوث حركة وإزاحة للجسم في اتجاه القوة المبذولة (الشغل = القوة × المسافة).'
  },
  {
    id: 'q-u2-3',
    type: 'true_false',
    question: 'عربة اليد (الدرداقة) والكسارة هي روافع من النوع الثاني حيث يقع الحمل في المنتصف.',
    unitTitle: 'الوحدة الثانية: الشغل والآلات البسيطة',
    correctAnswer: 'true'
  },
  {
    id: 'q-u2-4',
    type: 'true_false',
    question: 'الآلة البسيطة هي جهاز يعمل على زيادة قيمة الشغل المبذول وجعل العمل أكثر صعوبة.',
    unitTitle: 'الوحدة الثانية: الشغل والآلات البسيطة',
    correctAnswer: 'false',
    hint: 'الآلة تجعل العمل أسهل عن طريق تغيير قيمة القوة أو اتجاهها أو مسافتها، لكنها لا تزيد الشغل.'
  },
  {
    id: 'q-u2-5',
    type: 'fill_blank',
    question: 'كلما زادت القوة المبذولة على جسم لإزاحته مسافة معينة، ________ الشغل الميكانيكي المنجز.',
    unitTitle: 'الوحدة الثانية: الشغل والآلات البسيطة',
    correctAnswer: 'زاد'
  },
  {
    id: 'q-u2-6',
    type: 'fill_blank',
    question: 'يتسبب الاحتكاك بين أسطح الآلة في ضياع جزء من الشغل وتحوله إلى طاقة ________ غير مفيدة.',
    unitTitle: 'الوحدة الثانية: الشغل والآلات البسيطة',
    correctAnswer: 'حرارية'
  },
  {
    id: 'q-u2-7',
    type: 'fill_blank',
    question: 'الفائدة الميكانيكية للعجلة والمحور تكون دائماً ________ من الواحد الصحيح لتوفير القوة.',
    unitTitle: 'الوحدة الثانية: الشغل والآلات البسيطة',
    correctAnswer: 'أكبر'
  },
  {
    id: 'q-u2-8',
    type: 'multiple_choice',
    question: 'أي من العبارات التالية يعد خاطئاً وغير صحيح بخصوص وظيفة استخدام الآلات البسيطة في حياتنا؟',
    unitTitle: 'الوحدة الثانية: الشغل والآلات البسيطة',
    options: ['الآلة تسهل القيام بالعمل والمهام اليومية', 'الآلة تزيد من كمية الشغل المنجز والمخرجات الكلية', 'الآلة تغير اتجاه القوة الميكانيكية المبذولة'],
    correctAnswer: 'الآلة تزيد من كمية الشغل المنجز والمخرجات الكلية'
  },
  {
    id: 'q-u2-9',
    type: 'multiple_choice',
    question: 'البكرة الثابتة البسيطة تعمل أساساً على:',
    unitTitle: 'الوحدة الثانية: الشغل والآلات البسيطة',
    options: ['تقليل القوة اللازمة للرفع للنصف', 'تغيير اتجاه القوة المبذولة لتسهيل الرفع لأسفل', 'زيادة مسافة الحركة الميكانيكية للضعف'],
    correctAnswer: 'تغيير اتجاه القوة المبذولة لتسهيل الرفع لأسفل'
  },
  {
    id: 'q-u2-10',
    type: 'multiple_choice',
    question: 'عند استخدام السطح المائل لرفع خزان مياه ثقيل مقارنة برفعه عمودياً للأعلى، فإننا:',
    unitTitle: 'الوحدة الثانية: الشغل والآلات البسيطة',
    options: ['نحتاج إلى قوة أقل ولكن على مسافة أطول', 'نحتاج إلى قوة أكبر لقطع المسافة سريعاً', 'نبذل شغلاً أقل بكثير من الرفع الرأسي'],
    correctAnswer: 'نحتاج إلى قوة أقل ولكن على مسافة أطول'
  },
  {
    id: 'q-u2-11',
    type: 'multiple_choice',
    question: 'ما مقدار الشغل المنجز إذا قمت بدفع صندوق كتب مسافة ٥ أمتار بقوة أفقية مقدارها ٢٠ نيوتن؟',
    unitTitle: 'الوحدة الثانية: الشغل والآلات البسيطة',
    options: ['٤ جول (٥ / ٢٠)', '١٠٠ جول (٢٠ × ٥)', '٢٥ جول (٢٠ + ٥)'],
    correctAnswer: '١٠٠ جول (٢٠ × ٥)'
  },
  {
    id: 'q-u2-12',
    type: 'matching',
    question: 'طابق الآلة البسيطة بالمثال العملي والشائع لها في البيئة السودانية:',
    unitTitle: 'الوحدة الثانية: الشغل والآلات البسيطة',
    matchingPairs: [
      { left: 'الرافعة', right: 'الدرداقة (عربة اليد) لرفع الأثقال والمخلفات بجهد قليل' },
      { left: 'الأسفين', right: 'الفؤوس والسكاكين الحادة المستخدمة في قطع الأخشاب واللحوم' },
      { left: 'البرغي (اللولب)', right: 'مفتاح الصنبور أو غطاء الزجاجة الدوار لربط القطع بإحكام' },
      { left: 'العجلة والمحور', right: 'مقبض الباب الدوار وعجلة القيادة لتوفير عزم تدويري' }
    ],
    correctAnswer: ''
  },
  {
    id: 'q-u2-diagram',
    type: 'diagram',
    question: 'إيضاح مكونات الرسمة: حدد الأجزاء الأساسية المكونة للرافعة المبسطة الظاهرة بالرسمة أدناه:',
    unitTitle: 'الوحدة الثانية: الشغل والآلات البسيطة',
    diagramId: 'lever',
    correctAnswer: 'نقطة الارتكاز,القوة المبذولة,المقاومة (الحمل)',
    diagramLabels: [
      { id: 'l1', label: 'أ', x: 20, y: 40, correct: 'القوة المبذولة' },
      { id: 'l2', label: 'ب', x: 50, y: 80, correct: 'نقطة الارتكاز' },
      { id: 'l3', label: 'ج', x: 80, y: 40, correct: 'المقاومة (الحمل)' }
    ]
  },

  // ==========================================
  // UNIT 3: تركيب المادة
  // ==========================================
  {
    id: 'q-u3-1',
    type: 'true_false',
    question: 'تتكون النواة في مركز الذرة وتتركز فيها معظم كتلة الذرة الإجمالية.',
    unitTitle: 'الوحدة الثالثة: تركيب المادة',
    correctAnswer: 'true'
  },
  {
    id: 'q-u3-2',
    type: 'true_false',
    question: 'الإلكترونات هي جسيمات ثقيلة للغاية وموجبة الشحنة وتوجد داخل نواة الذرة.',
    unitTitle: 'الوحدة الثالثة: تركيب المادة',
    correctAnswer: 'false',
    hint: 'الإلكترونات سالبة الشحنة ولها كتلة ضئيلة جداً وتدور حول النواة في مدارات معينة.'
  },
  {
    id: 'q-u3-3',
    type: 'true_false',
    question: 'الأيون السالب (الأنيلين) يتكون عندما تفقد الذرة المتعادلة إلكتروناً أو أكثر.',
    unitTitle: 'الوحدة الثالثة: تركيب المادة',
    correctAnswer: 'false',
    hint: 'الأيون السالب يتكون عند كسب الذرة لإلكترونات إضافية، بينما الفقد يعطي أيوناً موجباً.'
  },
  {
    id: 'q-u3-4',
    type: 'fill_blank',
    question: 'كلمة ذرة (Atom) في الأصل الإغريقي القديم تعني الشيء المجهري غير القابل ________ والجزأنة.',
    unitTitle: 'الوحدة الثالثة: تركيب المادة',
    correctAnswer: 'للانقسام'
  },
  {
    id: 'q-u3-5',
    type: 'fill_blank',
    question: 'تحمل النواة شحنة ________ بسبب وجود البروتونات الموجبة والنيوترونات المتعادلة بداخلها.',
    unitTitle: 'الوحدة الثالثة: تركيب المادة',
    correctAnswer: 'موجبة'
  },
  {
    id: 'q-u3-6',
    type: 'fill_blank',
    question: 'تسمى العناصر الكيميائية التي يكتمل مدارها الخارجي بـ ٨ إلكترونات ولا تتفاعل بسهولة بالغازات ________',
    unitTitle: 'الوحدة الثالثة: تركيب المادة',
    correctAnswer: 'النبيلة'
  },
  {
    id: 'q-u3-7',
    type: 'multiple_choice',
    question: 'الجسيم المتعادل كهربائياً والذي يوجد داخل النواة هو:',
    unitTitle: 'الوحدة الثالثة: تركيب المادة',
    options: ['البروتون', 'النيوترون', 'الإلكترون'],
    correctAnswer: 'النيوترون'
  },
  {
    id: 'q-u3-8',
    type: 'multiple_choice',
    question: 'عندما تفقد ذرة الصوديوم المتعادلة إلكتروناً واحداً من مدارها الأخير، فإنها تتحول إلى:',
    unitTitle: 'الوحدة الثالثة: تركيب المادة',
    options: ['أيون موجب (كاتيون)', 'أيون سالب (أنيون)', 'غاز خامل ومستقر'],
    correctAnswer: 'أيون موجب (كاتيون)'
  },
  {
    id: 'q-u3-9',
    type: 'multiple_choice',
    question: 'الغاز الخامل الوحيد الذي يمتلك إلكترونين فقط في مداره الأخير والوحيد للاستقرار هو غاز:',
    unitTitle: 'الوحدة الثالثة: تركيب المادة',
    options: ['الأرجون', 'النيون', 'الهيليوم'],
    correctAnswer: 'الهيليوم'
  },
  {
    id: 'q-u3-10',
    type: 'matching',
    question: 'صل الجسيمات دون الذرية بخصائص شحنتها وموقعها الدقيق بالذرة:',
    unitTitle: 'الوحدة الثالثة: تركيب المادة',
    matchingPairs: [
      { left: 'البروتون', right: 'شحنته موجبة، كتلته كبيرة ويوجد داخل النواة المركزية' },
      { left: 'النيوترون', right: 'شحنته متعادلة (صفر)، يوجد داخل النواة ويسهم في استقرارها' },
      { left: 'الإلكترون', right: 'شحنته سالبة، كتلته مهملة ويدور في سحابة حول النواة' },
      { left: 'الروابط الكيميائية', right: 'قوى الجذب التساهمية أو الأيونية التي تجمع الذرات معاً' }
    ],
    correctAnswer: ''
  },
  {
    id: 'q-u3-diagram',
    type: 'diagram',
    question: 'إيضاح مكونات الرسمة: تعرّف على أجزاء ومكونات الذرة الموضحة في الرسمة الهيكلية التفاعلية التالية:',
    unitTitle: 'الوحدة الثالثة: تركيب المادة',
    diagramId: 'atom',
    correctAnswer: 'بروتون,نيوترون,إلكترون,نواة',
    diagramLabels: [
      { id: 'a1', label: '١', x: 25, y: 25, correct: 'إلكترون' },
      { id: 'a2', label: '٢', x: 48, y: 44, correct: 'بروتون' },
      { id: 'a3', label: '٣', x: 54, y: 56, correct: 'نيوترون' },
      { id: 'a4', label: '٤', x: 50, y: 35, correct: 'نواة' }
    ]
  },

  // ==========================================
  // UNIT 4: الحيوانات الفقارية
  // ==========================================
  {
    id: 'q-u4-1',
    type: 'true_false',
    question: 'تتميز جميع الحيوانات الفقارية بوجود حبل شوكي محاط بعمود فقاري عظمي أو غضروفي داعم للنمو.',
    unitTitle: 'الوحدة الرابعة: الحيوانات الفقارية',
    correctAnswer: 'true'
  },
  {
    id: 'q-u4-2',
    type: 'true_false',
    question: 'تمتلك أسماك القرش هيكلاً عظمياً صلباً ومثانة عوم غشائية تمكنها من الطفو بسهولة.',
    unitTitle: 'الوحدة الرابعة: الحيوانات الفقارية',
    correctAnswer: 'false',
    hint: 'القرش من الأسماك الغضروفية (هيكل مرن) ويفتقر لمثانة عوم، لذا يسبح باستمرار لئلا يغرق.'
  },
  {
    id: 'q-u4-3',
    type: 'true_false',
    question: 'البرمائيات كالضفادع تتنفس في مرحلة البلوغ بالرئتين وعبر جلدها الرطب الذي يتوجب بقاؤه رطباً.',
    unitTitle: 'الوحدة الرابعة: الحيوانات الفقارية',
    correctAnswer: 'true'
  },
  {
    id: 'q-u4-4',
    type: 'true_false',
    question: 'تعتبر الزواحف من الكائنات ذات درجة الحرارة الثابتة (ذات الدم الحار) التي لا تتأثر بحرارة الجو.',
    unitTitle: 'الوحدة الرابعة: الحيوانات الفقارية',
    correctAnswer: 'false',
    hint: 'الزواحف كائنات متغيرة درجة الحرارة (دم بارد)، وتعتمد على سلوك التشمس والظل لتنظيم حرارتها.'
  },
  {
    id: 'q-u4-5',
    type: 'fill_blank',
    question: 'تتميز الزواحف بجلد جاف ومغطى بـ ________ قرنية سميكة تحميها من الجفاف وفقدان المياه.',
    unitTitle: 'الوحدة الرابعة: الحيوانات الفقارية',
    correctAnswer: 'حراشف'
  },
  {
    id: 'q-u4-6',
    type: 'fill_blank',
    question: 'طائفة الثدييات ترعى صغارها وتغذيها باللبن المفرز من الغدد ________ الفائقة.',
    unitTitle: 'الوحدة الرابعة: الحيوانات الفقارية',
    correctAnswer: 'اللبنية'
  },
  {
    id: 'q-u4-7',
    type: 'multiple_choice',
    question: 'أي مما يلي يصف بدقة التكيف الهيكلي الذي يساعد الطيور على هندسة الطيران وتخفيف الوزن؟',
    unitTitle: 'الوحدة الرابعة: الحيوانات الفقارية',
    options: ['عظام مجوفة وخفيفة تحتوي على أكياس هوائية', 'جهاز هضمي طويل للغاية لتخزين الأكل', 'حراشف قرنية سميكة تغطي الأطراف'],
    correctAnswer: 'عظام مجوفة وخفيفة تحتوي على أكياس هوائية'
  },
  {
    id: 'q-u4-8',
    type: 'multiple_choice',
    question: 'تبدأ البرمائيات (الضفدع) حياتها في الماء كيرقة مائية تسمى بـ ________ وتتنفس بالخياشيم.',
    unitTitle: 'الوحدة الرابعة: الحيوانات الفقارية',
    options: ['الحورية الطائرة', 'أبي ذنيبة', 'الشرنقة المغلقة'],
    correctAnswer: 'أبي ذنيبة'
  },
  {
    id: 'q-u4-9',
    type: 'matching',
    question: 'زاوج طوائف الحيوانات الفقارية بالنموذج المحلي المناسب لها بالبيئة السودانية:',
    unitTitle: 'الوحدة الرابعة: الحيوانات الفقارية',
    matchingPairs: [
      { left: 'الأسماك العظمية', right: 'سمك البلطي النيلي الذي يسبح بمساعدة مثانة العوم' },
      { left: 'الزواحف', right: 'التمساح والورل النيلي اللذان يتشمسّان على ضفاف الأنهار صباحاً' },
      { left: 'البرمائيات', right: 'الضفدع الرقطاء الشائعة في الترع والبرك والمزارع الرطبة' },
      { left: 'الثدييات', right: 'الغزال وجِمال الكبابيش الناتجة عن ولادة ورعاية وإرضاع حقيقي' }
    ],
    correctAnswer: ''
  },

  // ==========================================
  // UNIT 5: البناء الضوئي والنقل في النبات
  // ==========================================
  {
    id: 'q-u5-1',
    type: 'true_false',
    question: 'نسيج الخشب في النبات هو النسيج المسؤول عن نقل الماء والأملاح المعدنية من الجذور للأوراق.',
    unitTitle: 'الوحدة الخامسة: البناء الضوئي والنقل في النبات',
    correctAnswer: 'true'
  },
  {
    id: 'q-u5-2',
    type: 'true_false',
    question: 'اللحاء هو وعاء نباتي دقيق يقوم بنقل الغذاء المصنع (السكريات) من الجذور إلى الأوراق للأعلى فقط.',
    unitTitle: 'الوحدة الخامسة: البناء الضوئي والنقل في النبات',
    correctAnswer: 'false',
    hint: 'اللحاء ينقل الغذاء المصنع بالأوراق إلى جميع أجزاء النبات بالاتجاهين (لأعلى ولأسفل) للتغذية.'
  },
  {
    id: 'q-u5-3',
    type: 'true_false',
    question: 'تقوم الثغور بتبادل الغازات والتخلص من الماء الزائد عبر عملية النتح في الأوراق البرية.',
    unitTitle: 'الوحدة الخامسة: البناء الضوئي والنقل في النبات',
    correctAnswer: 'true'
  },
  {
    id: 'q-u5-4',
    type: 'fill_blank',
    question: 'معادلة التمثيل الضوئي: ثاني أكسيد الكربون + ماء [بوجود الكلوروفيل والضوء] = ________ + أكسجين.',
    unitTitle: 'الوحدة الخامسة: البناء الضوئي والنقل في النبات',
    correctAnswer: 'جلوكوز'
  },
  {
    id: 'q-u5-5',
    type: 'fill_blank',
    question: 'تتحور أوراق نبات الصبار الصحراوي إلى ________ صلبة لتقليل مساحة السطح ومنع فقد الماء بالنتح.',
    unitTitle: 'الوحدة الخامسة: البناء الضوئي والنقل في النبات',
    correctAnswer: 'أشواك'
  },
  {
    id: 'q-u5-6',
    type: 'multiple_choice',
    question: 'تتلف وتموت إنزيمات عملية البناء الضوئي في النباتات وتتوقف تماماً عند تعرضها لدرجة حرارة:',
    unitTitle: 'الوحدة الخامسة: البناء الضوئي والنقل في النبات',
    options: ['معتدلة (٢٥ مئوية)', 'باردة جداً (٥ مئوية)', 'شديدة الارتفاع والحرارة (أعلى من ٤٥ مئوية)'],
    correctAnswer: 'شديدة الارتفاع والحرارة (أعلى من ٤٥ مئوية)'
  },
  {
    id: 'q-u5-7',
    type: 'multiple_choice',
    question: 'ما هي الوظيفة الأساسية للطبقة الشمعية (الكيوتيكل) التي تغطي أسطح أوراق النبات البري؟',
    unitTitle: 'الوحدة الخامسة: البناء الضوئي والنقل في النبات',
    options: ['حماية الأوراق من الجفاف والتبخر المفرط للماء', 'امتصاص الضوء وصناعة السكر بداخلها', 'تسهيل خروج غاز الأكسجين النقي نهاراً'],
    correctAnswer: 'حماية الأوراق من الجفاف والتبخر المفرط للماء'
  },
  {
    id: 'q-u5-diagram',
    type: 'diagram',
    question: 'إيضاح مكونات الرسمة: اكتب البيانات الصحيحة المعبرة عن تشريح الورقة الخضراء وعملية تبادل الغازات:',
    unitTitle: 'الوحدة الخامسة: البناء الضوئي والنقل في النبات',
    diagramId: 'leaf',
    correctAnswer: 'طبقة شمعية (كيوتيكل),خلايا حارسة,ثغر,بلاستيدة خضراء',
    diagramLabels: [
      { id: 'b1', label: 'أ', x: 50, y: 15, correct: 'طبقة شمعية (كيوتيكل)' },
      { id: 'b2', label: 'ب', x: 20, y: 50, correct: 'بلاستيدة خضراء' },
      { id: 'b3', label: 'ج', x: 45, y: 85, correct: 'ثغر' },
      { id: 'b4', label: 'د', x: 65, y: 80, correct: 'خلايا حارسة' }
    ]
  },

  // ==========================================
  // UNIT 6: البيئة
  // ==========================================
  {
    id: 'q-u6-1',
    type: 'true_false',
    question: 'يتكون النظام البيئي من تفاعل العوامل الحية (المجتمع الحيوي) مع العوامل غير الحية في بقعة محددة.',
    unitTitle: 'الوحدة السادسة: البيئة',
    correctAnswer: 'true'
  },
  {
    id: 'q-u6-2',
    type: 'true_false',
    question: 'تنتقل الطاقة بنسبة ١٠٠٪ كاملة من مستوى غذائي إلى آخر في هرم الطاقة دون حدوث أي فقد.',
    unitTitle: 'الوحدة السادسة: البيئة',
    correctAnswer: 'false',
    hint: 'تنتقل ١٠٪ فقط من الطاقة للمستوى الأعلى، بينما يفقد الباقي كحرارة مبعثرة وتدفق أيضي.'
  },
  {
    id: 'q-u6-3',
    type: 'true_false',
    question: 'المحللات كالفطريات والبكتيريا هي حجر الأساس في تدوير العناصر وتخليص الأرض من الجثث الميتة.',
    unitTitle: 'الوحدة السادسة: البيئة',
    correctAnswer: 'true'
  },
  {
    id: 'q-u6-4',
    type: 'fill_blank',
    question: 'الرعي الجائر وتدمير الغطاء الشجري الطبيعي يسهم في حدوث زحف الرمال ومشكلة ________ الخطيرة.',
    unitTitle: 'الوحدة السادسة: البيئة',
    correctAnswer: 'التصحر'
  },
  {
    id: 'q-u6-5',
    type: 'multiple_choice',
    question: 'تعتبر النباتات الخضراء في أي نظام بيئي بمثابة كائنات:',
    unitTitle: 'الوحدة السادسة: البيئة',
    options: ['مستهلكة أولية تتغذى على الفطريات', 'منتجة أولية تصنع غذائها ذاتياً بالبناء الضوئي', 'محللة تفكك بقايا المواد العضوية بالتربة'],
    correctAnswer: 'منتجة أولية تصنع غذائها ذاتياً بالبناء الضوئي'
  },
  {
    id: 'q-u6-diagram',
    type: 'diagram',
    question: 'إيضاح مكونات الرسمة: أكمل مسميات مستويات هرم الطاقة وتوزيع الكائنات الحية فيه بالترتيب المنهجي:',
    unitTitle: 'الوحدة السادسة: البيئة',
    diagramId: 'pyramid',
    correctAnswer: 'منتجات,مستهلكات أولية,مستهلكات ثانوية,المحللات',
    diagramLabels: [
      { id: 'p1', label: '١', x: 50, y: 75, correct: 'منتجات' },
      { id: 'p2', label: '٢', x: 50, y: 50, correct: 'مستهلكات أولية' },
      { id: 'p3', label: '٣', x: 50, y: 25, correct: 'مستهلكات ثانوية' },
      { id: 'p4', label: '٤', x: 15, y: 50, correct: 'المحللات' }
    ]
  }
];

export const WorksheetGenerator: React.FC<WorksheetGeneratorProps> = ({ units, favoriteLessons, studentName, onBack }) => {
  // Config States
  const [sourceScope, setSourceScope] = useState<'all' | 'unit' | 'lesson' | 'favorites' | 'official_exam'>('all');
  const [selectedUnitId, setSelectedUnitId] = useState<number>(1);
  const [selectedLessonId, setSelectedLessonId] = useState<string>('1-1');
  const [selectedTypes, setSelectedTypes] = useState<string[]>(['true_false', 'fill_blank', 'matching', 'diagram', 'multiple_choice']);
  const [totalPagesCount, setTotalPagesCount] = useState<number>(2); // Maximum 20 pages
  const [showWatermark, setShowWatermark] = useState<boolean>(true);
  
  // Security Password state
  const [isPasswordUnlocked, setIsPasswordUnlocked] = useState<boolean>(false);
  const [passwordInput, setPasswordInput] = useState<string>('');
  const [passwordError, setPasswordError] = useState<string>('');
  
  // Quiz Interaction State
  const [interactiveMode, setInteractiveMode] = useState<boolean>(false);
  const [studentAnswers, setStudentAnswers] = useState<{ [qId: string]: any }>({});
  const [isGraded, setIsGraded] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [showExplanations, setShowExplanations] = useState<boolean>(false);

  // Storing generated questions for the current session
  const [generatedQuestions, setGeneratedQuestions] = useState<GeneratedQuestion[]>([]);

  // Get current active unit and lessons for scope selection
  const activeUnitObj = useMemo(() => units.find(u => u.id === selectedUnitId), [units, selectedUnitId]);
  const activeLessons = useMemo(() => activeUnitObj?.lessons || [], [activeUnitObj]);

  // Sync lesson select if unit changes
  useEffect(() => {
    if (activeLessons.length > 0) {
      setSelectedLessonId(activeLessons[0].id);
    }
  }, [selectedUnitId, activeLessons]);

  // Handle password submission to unlock watermark
  const handleUnlockPassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput === '20302060') {
      setIsPasswordUnlocked(true);
      setShowWatermark(false);
      setPasswordError('');
      alert('تم التحقق بنجاح! تم إزالة العلامة المائية "نقلة للمناهج الإلكترونية" من أوراق العمل بنجاح ومستعدة للطباعة.');
    } else {
      setPasswordError('الرمز الذي أدخلته غير صحيح. يرجى إدخال رمز المعلم المخفي المكون من 8 أرقام.');
    }
  };

  // Toggle selected question types
  const handleToggleType = (type: string) => {
    if (selectedTypes.includes(type)) {
      if (selectedTypes.length > 1) {
        setSelectedTypes(selectedTypes.filter(t => t !== type));
      }
    } else {
      setSelectedTypes([...selectedTypes, type]);
    }
  };

  // Generate Questions based on filters
  const generateWorksheet = () => {
    let filtered: GeneratedQuestion[] = [];

    if (sourceScope === 'official_exam') {
      // Return a set mimicking the actual official exam provided by the user!
      // Filter out specifically the exam questions
      const examIds = [
        'q-u1-1', 'q-u2-1', 'q-u2-3', 'q-u1-2', 'q-u2-2', 'q-u1-3', 'q-u2-4', 
        'q-u2-5', 'q-u2-6', 'q-u1-5', 'q-u1-4', 'q-u2-7', 'q-u1-9', 'q-u2-8', 
        'q-u2-9', 'q-u2-10', 'q-u2-11', 'q-u2-diagram', 'q-u3-diagram'
      ];
      filtered = QUESTION_BANK.filter(q => examIds.includes(q.id));
    } else if (sourceScope === 'favorites') {
      // Favorite lessons
      if (favoriteLessons.length === 0) {
        alert('المفضلة فارغة! يرجى الانتقال إلى تصفح الدروس وتفضيل بعضها بوضع النجمة الصفراء عليها أولاً.');
        return;
      }
      filtered = QUESTION_BANK.filter(q => {
        // Try matching unitTitle or simple mapping, let's look up if the lesson is in our favorites
        // In this implementation, we map favorite lessons IDs (like '1-1', '5-1') to the question's unit titles and details
        // To be absolutely precise: let's match questions belonging to units of favorite lessons or specific keywords
        return favoriteLessons.some(favId => {
          const unitNum = favId.split('-')[0];
          return q.unitTitle.includes(`الوحدة ${getArabicUnitNum(parseInt(unitNum))}`);
        });
      });
    } else if (sourceScope === 'unit') {
      // Filter by selected unit title
      const unitTitleArabic = `الوحدة ${getArabicUnitNum(selectedUnitId)}`;
      filtered = QUESTION_BANK.filter(q => q.unitTitle.includes(unitTitleArabic));
    } else if (sourceScope === 'lesson') {
      // Filter by lesson's unit
      const unitTitleArabic = `الوحدة ${getArabicUnitNum(selectedUnitId)}`;
      filtered = QUESTION_BANK.filter(q => q.unitTitle.includes(unitTitleArabic));
    } else {
      // Full curriculum
      filtered = [...QUESTION_BANK];
    }

    // Filter by selected question types
    filtered = filtered.filter(q => selectedTypes.includes(q.type));

    // If we have no questions found, alert
    if (filtered.length === 0) {
      alert('لم يتم العثور على أسئلة تطابق الإعدادات المحددة. يرجى اختيار خيارات أوسع.');
      return;
    }

    // Shuffle questions slightly for variety
    const shuffled = [...filtered].sort(() => 0.5 - Math.random());

    // Based on the selected totalPagesCount (1 to 20), we determine how many questions to display
    // Let's say we have ~5-6 questions per A4 page to keep spacing elegant, readable, and print-ready
    const questionsPerPage = 6;
    const targetCount = Math.min(shuffled.length, totalPagesCount * questionsPerPage);
    
    // Select the questions
    const selectedQuestions = shuffled.slice(0, targetCount);
    
    // Reset interaction states
    setStudentAnswers({});
    setIsGraded(false);
    setShowExplanations(false);
    
    setGeneratedQuestions(selectedQuestions);
  };

  // Helper helper to get Arabic word for numbers
  function getArabicUnitNum(num: number): string {
    const map: { [key: number]: string } = {
      1: 'الأولى',
      2: 'الثانية',
      3: 'الثالثة',
      4: 'الرابعة',
      5: 'الخامسة',
      6: 'السادسة'
    };
    return map[num] || 'الأولى';
  }

  // Trigger initial generation
  useEffect(() => {
    generateWorksheet();
  }, [sourceScope, selectedUnitId, selectedTypes, totalPagesCount]);

  // Handle student answers submission and self-correction
  const handleGradeWorksheet = () => {
    let correctCount = 0;
    let totalScorable = 0;

    generatedQuestions.forEach((q) => {
      if (q.type === 'true_false' || q.type === 'fill_blank' || q.type === 'multiple_choice') {
        totalScorable++;
        const studentAns = String(studentAnswers[q.id] || '').trim().toLowerCase();
        const correctAns = String(q.correctAnswer).trim().toLowerCase();
        
        if (studentAns === correctAns) {
          correctCount++;
        }
      } else if (q.type === 'diagram' && q.diagramLabels) {
        q.diagramLabels.forEach((label) => {
          totalScorable++;
          const ansKey = `${q.id}-${label.id}`;
          const studentAns = String(studentAnswers[ansKey] || '').trim();
          if (studentAns === label.correct) {
            correctCount++;
          }
        });
      } else if (q.type === 'matching' && q.matchingPairs) {
        q.matchingPairs.forEach((pair, idx) => {
          totalScorable++;
          const ansKey = `${q.id}-${idx}`;
          const studentAnsIdx = studentAnswers[ansKey];
          if (studentAnsIdx !== undefined && q.matchingPairs) {
            // Find if student matched with the correct counterpart
            const matchedRightText = q.matchingPairs[studentAnsIdx]?.right;
            if (matchedRightText === pair.right) {
              correctCount++;
            }
          }
        });
      }
    });

    const scorePct = totalScorable > 0 ? Math.round((correctCount / totalScorable) * 100) : 100;
    setScore(scorePct);
    setIsGraded(true);
    setShowExplanations(true);
  };

  // Reset interactive answers
  const handleResetAnswers = () => {
    setStudentAnswers({});
    setIsGraded(false);
    setShowExplanations(false);
  };

  // Group questions into A4 pages (A4 page contains roughly 5-6 questions depending on content size)
  const paginatedQuestions = useMemo(() => {
    const pages: GeneratedQuestion[][] = [];
    let currentPage: GeneratedQuestion[] = [];
    let currentWeight = 0;

    generatedQuestions.forEach((q) => {
      // Matching and diagrams occupy more space, so they are heavier
      const weight = q.type === 'diagram' ? 2.5 : q.type === 'matching' ? 2 : 1;
      
      if (currentWeight + weight > 6 || currentPage.length >= 6) {
        pages.push(currentPage);
        currentPage = [q];
        currentWeight = weight;
      } else {
        currentPage.push(q);
        currentWeight += weight;
      }
    });

    if (currentPage.length > 0) {
      pages.push(currentPage);
    }

    // Slice to match requested totalPagesCount
    return pages.slice(0, totalPagesCount);
  }, [generatedQuestions, totalPagesCount]);

  // Open the browser print dialog
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-right animate-fade-in" id="worksheet-generator-main">
      
      {/* Printable Custom Style Block (Only triggers in print mode) */}
      <style>{`
        @media print {
          body {
            background-color: white !important;
            color: black !important;
            font-size: 12pt !important;
          }
          header, footer, nav, aside, button, .no-print, #navbar, #floating-bot {
            display: none !important;
          }
          .print-container {
            width: 100% !important;
            margin: 0 !important;
            padding: 0 !important;
            box-shadow: none !important;
            border: none !important;
          }
          .a4-page {
            width: 210mm !important;
            height: 297mm !important;
            padding: 20mm !important;
            margin: 0 auto !important;
            page-break-after: always !important;
            box-shadow: none !important;
            border: none !important;
            position: relative !important;
            background: white !important;
            display: flex !important;
            flex-direction: column !important;
            justify-content: space-between !important;
            box-sizing: border-box !important;
          }
          .questions-container {
            display: flex !important;
            flex-direction: column !important;
            justify-content: flex-start !important;
            gap: 1.5rem !important;
            flex-grow: 1 !important;
          }
          .question-block {
            page-break-inside: avoid !important;
          }
          .watermark {
            display: block !important;
            position: absolute !important;
            top: 50% !important;
            left: 50% !important;
            transform: translate(-50%, -50%) rotate(-45deg) !important;
            font-size: 40pt !important;
            color: rgba(0, 0, 0, 0.05) !important;
            white-space: nowrap !important;
            pointer-events: none !important;
            z-index: 0 !important;
          }
        }
      `}</style>

      {/* Header Panel */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-natural-border pb-4 mb-6 no-print">
        <div>
          <button
            onClick={onBack}
            className="text-xs font-bold text-natural-muted hover:text-natural-green flex items-center gap-1 transition mb-2"
          >
            <span>🔙 العودة للرئيسية</span>
          </button>
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-gradient-to-br from-[#FEFAE0] to-[#E9EDC9] rounded-2xl text-natural-brown shadow-xs">
              <FileCheck className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-2xl font-black text-natural-green">
                مولّد أوراق العمل والامتحانات الذكي
              </h2>
              <p className="text-xs text-natural-muted mt-0.5">
                صمم أوراق عمل امتحانية مطابقة لـ A4 تفاعلياً، قابلة للحل الذاتي المباشر أو الطباعة بنقلة للمناهج الالكترونية.
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setInteractiveMode(!interactiveMode)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 border ${
              interactiveMode 
                ? 'bg-[#E9EDC9] text-natural-green border-natural-green' 
                : 'bg-white text-natural-muted hover:bg-natural-green-pale border-natural-border'
            }`}
          >
            <Eye className="h-4 w-4" />
            <span>{interactiveMode ? 'تنشيط وضع الطباعة الورقية' : 'تنشيط الحل التفاعلي بالموقع'}</span>
          </button>

          <button
            onClick={handlePrint}
            className="bg-natural-green hover:bg-natural-green/90 text-white font-bold text-xs px-4 py-2 rounded-xl shadow-xs transition flex items-center gap-1.5"
          >
            <Printer className="h-4 w-4" />
            <span>طباعة أوراق العمل (A4)</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
        
        {/* RIGHT COLUMN: Configuration Sidebar (no-print) */}
        <div className="lg:col-span-1 bg-white border border-natural-border p-5 rounded-3xl shadow-sm space-y-5 no-print">
          
          <div className="flex items-center gap-1.5 border-b border-natural-border pb-2 text-natural-muted">
            <Settings className="h-4 w-4" />
            <h3 className="text-xs font-extrabold uppercase tracking-wider">إعدادات صياغة الورقة</h3>
          </div>

          {/* 1. Selection Scope */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-natural-text block">١. اختيار نطاق الأسئلة:</label>
            <div className="space-y-1.5">
              {[
                { id: 'all', label: 'كامل المنهج الدراسي', icon: '📖' },
                { id: 'official_exam', label: 'الامتحان السوداني الرسمي (الملحق)', icon: '📝' },
                { id: 'favorites', label: 'الدروس المفضلة فقط', icon: '⭐' },
                { id: 'unit', label: 'حسب الوحدة الدراسية', icon: '📂' },
                { id: 'lesson', label: 'حسب درس محدد', icon: '📄' }
              ].map((scope) => (
                <button
                  key={scope.id}
                  onClick={() => setSourceScope(scope.id as any)}
                  className={`w-full text-right p-2.5 rounded-xl text-xs font-bold border transition flex items-center gap-2 ${
                    sourceScope === scope.id 
                      ? 'bg-natural-green-pale border-natural-green text-natural-green shadow-xs' 
                      : 'bg-[#FAFAF5]/60 hover:bg-natural-green-pale/40 border-transparent text-natural-text'
                  }`}
                >
                  <span className="text-sm">{scope.icon}</span>
                  <span className="flex-1">{scope.label}</span>
                  {sourceScope === scope.id && <Check className="h-3 w-3 text-natural-green" />}
                </button>
              ))}
            </div>
          </div>

          {/* Conditionally Show Unit and Lesson Selector */}
          {(sourceScope === 'unit' || sourceScope === 'lesson') && (
            <div className="space-y-3 bg-[#FAFAF5] p-3 rounded-2xl border border-natural-border/60 animate-fade-in">
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-natural-muted">اختر الوحدة الدراسية:</label>
                <select
                  value={selectedUnitId}
                  onChange={(e) => setSelectedUnitId(parseInt(e.target.value))}
                  className="w-full text-xs p-2 bg-white border border-natural-border rounded-lg focus:ring-1 focus:ring-natural-green focus:outline-none"
                >
                  {units.map((u) => (
                    <option key={u.id} value={u.id}>{u.title}</option>
                  ))}
                </select>
              </div>

              {sourceScope === 'lesson' && activeLessons.length > 0 && (
                <div className="space-y-1 animate-fade-in">
                  <label className="text-[11px] font-bold text-natural-muted">اختر الدرس المعين:</label>
                  <select
                    value={selectedLessonId}
                    onChange={(e) => setSelectedLessonId(e.target.value)}
                    className="w-full text-xs p-2 bg-white border border-natural-border rounded-lg focus:ring-1 focus:ring-natural-green focus:outline-none"
                  >
                    {activeLessons.map((l) => (
                      <option key={l.id} value={l.id}>{l.title}</option>
                    ))}
                  </select>
                </div>
              )}
            </div>
          )}

          {/* 2. Choose Question Types */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-natural-text block">٢. أنماط الأسئلة المطلوبة:</label>
            <div className="grid grid-cols-1 gap-1.5">
              {[
                { id: 'true_false', label: 'أسئلة الصواب والخطأ (صح / خطأ)', icon: '✔️' },
                { id: 'fill_blank', label: 'أكمل الفراغات بالكلمة المناسبة', icon: '✏️' },
                { id: 'matching', label: 'أسئلة المزاوجة (وصل الكلمات)', icon: '🔄' },
                { id: 'diagram', label: 'إيضاح وتسمية مكونات الرسمة', icon: '🎨' },
                { id: 'multiple_choice', label: 'ضع دائرة حول الإجابة الصحيحة', icon: '⭕' }
              ].map((type) => {
                const isSelected = selectedTypes.includes(type.id);
                return (
                  <button
                    key={type.id}
                    onClick={() => handleToggleType(type.id)}
                    className={`text-right p-2.5 rounded-xl text-[11px] font-bold border transition flex items-center gap-2 ${
                      isSelected 
                        ? 'bg-white border-natural-green text-natural-green shadow-xs' 
                        : 'bg-[#FAFAF5]/60 hover:bg-natural-green-pale/40 border-transparent text-natural-muted'
                    }`}
                  >
                    <span className={`h-4 w-4 rounded-md border flex items-center justify-center text-[10px] ${
                      isSelected ? 'bg-natural-green text-white border-natural-green' : 'border-natural-border bg-white'
                    }`}>
                      {isSelected && '✓'}
                    </span>
                    <span className="flex-1">{type.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Total Sheets Count */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs">
              <label className="font-bold text-natural-text">٣. عدد أوراق العمل الكلي:</label>
              <span className="bg-natural-green-pale text-natural-green px-2 py-0.5 rounded-md font-mono font-bold">
                {totalPagesCount} {totalPagesCount === 1 ? 'ورقة' : 'أوراق'}
              </span>
            </div>
            <input
              type="range"
              min="1"
              max="20"
              value={totalPagesCount}
              onChange={(e) => setTotalPagesCount(parseInt(e.target.value))}
              className="w-full accent-natural-green cursor-pointer"
            />
            <p className="text-[10px] text-natural-muted leading-relaxed select-none">
              يتيح لك تحديد عدد صفحات التصدير حتى ٢٠ ورقة A4 مطبوعة للطلاب بالفصل.
            </p>
          </div>

          {/* 4. Watermark & Protection Controls */}
          <div className="border-t border-natural-border pt-4 space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-natural-text">العلامة المائية للأوراق:</label>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                showWatermark ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'
              }`}>
                {showWatermark ? 'مفعلة (نقلة المناهج)' : 'تمت الإزالة'}
              </span>
            </div>

            {/* Hidden Unlock Watermark Form */}
            {!isPasswordUnlocked ? (
              <form onSubmit={handleUnlockPassword} className="space-y-2 bg-amber-50/50 p-3 rounded-2xl border border-amber-200">
                <span className="text-[10px] font-bold text-amber-800 block">🔒 إزالة العلامة المائية (رمز المعلم):</span>
                <div className="flex gap-1.5">
                  <input
                    type="password"
                    value={passwordInput}
                    onChange={(e) => {
                      setPasswordInput(e.target.value);
                      setPasswordError('');
                    }}
                    placeholder="أدخل رمز الدخول السري"
                    className="flex-1 text-xs px-2.5 py-1.5 bg-white border border-natural-border rounded-lg focus:outline-none focus:ring-1 focus:ring-natural-green text-center font-mono"
                  />
                  <button
                    type="submit"
                    className="bg-amber-600 hover:bg-amber-700 text-white px-2.5 py-1.5 rounded-lg text-xs font-bold transition flex items-center justify-center"
                    title="التحقق من كلمة المرور"
                  >
                    <Unlock className="h-3.5 w-3.5" />
                  </button>
                </div>
                {passwordError && (
                  <p className="text-[9px] font-bold text-red-600 leading-snug">{passwordError}</p>
                )}
              </form>
            ) : (
              <div className="p-3 bg-emerald-50 border border-emerald-100 rounded-2xl text-center text-xs text-emerald-800 font-bold flex items-center justify-center gap-1.5">
                <CheckCircle className="h-4 w-4 text-emerald-600" />
                <span>تم إزالة القفل وحذف العلامة بنجاح!</span>
              </div>
            )}
          </div>

          <div className="bg-[#E9EDC9]/20 p-3 rounded-2xl border border-[#E9EDC9] text-center">
            <span className="text-[11px] font-bold text-natural-green block mb-1">💡 ميزة فريدة للمفكرة</span>
            <p className="text-[10px] text-natural-muted leading-relaxed">
              تفضيل الدروس من تبويب الشرح يتيح لك صياغة أوراق تتبع وتقييم مخصصة لأولئك الدروس فقط!
            </p>
          </div>

        </div>

        {/* LEFT COLUMN: LIVE A4 SHEET WORKSPACE (Interactive or print ready) */}
        <div className="lg:col-span-3 space-y-6 print-container" id="worksheet-workspace">
          
          {/* Interactive Scoring Overlay (Only shown in Interactive Solving mode and graded) */}
          {interactiveMode && isGraded && (
            <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border-2 border-emerald-500/20 rounded-3xl p-5 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4 animate-fade-in text-right no-print">
              <div className="flex items-center gap-3">
                <div className="h-14 w-14 rounded-2xl bg-emerald-500 text-white flex items-center justify-center text-2xl shadow-sm select-none">
                  🏆
                </div>
                <div>
                  <h4 className="text-base font-black text-emerald-900">
                    تم تصحيح ورقة العمل تفاعلياً بنجاح!
                  </h4>
                  <p className="text-xs text-slate-500 leading-relaxed mt-0.5">
                    الدرجة الإجمالية المحرزة: <span className="font-mono font-bold text-emerald-600 text-sm">{score}%</span> • {
                      score >= 80 ? 'أحسنت ، مستوى استيعاب خارق!' :
                      score >= 50 ? 'عمل رائع، ننصحك بمراجعة الإجابات الخاطئة لتقوية مهاراتك!' :
                      'لا تقلق ، أعد التجربة وراجع كتيب الشروحات واستعن بركن المعلم.'
                    }
                  </p>
                </div>
              </div>

              <div className="flex gap-2 shrink-0">
                <button
                  onClick={handleResetAnswers}
                  className="bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs px-4 py-2.5 rounded-xl border border-slate-200 transition flex items-center gap-1 cursor-pointer"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>إعادة المحاولة تفاعلياً</span>
                </button>
              </div>
            </div>
          )}

          {/* Interactive Controls Bar (no-print) */}
          {interactiveMode && (
            <div className="bg-[#FEFAE0]/40 border border-[#E9EDC9] p-4 rounded-3xl flex flex-wrap items-center justify-between gap-4 no-print">
              <div className="flex items-center gap-2 text-natural-brown text-xs font-bold">
                <span className="animate-pulse">🟢</span>
                <span>وضع حل الأسئلة تفاعلياً نشط الآن:</span>
                <span className="text-natural-muted font-normal">(يمكنك الإجابة والتحقق من النتيجة فورا)</span>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={handleResetAnswers}
                  className="bg-white hover:bg-natural-green-pale border border-natural-border text-natural-muted font-bold text-xs px-3 py-1.5 rounded-lg transition"
                >
                  تصفير الأجوبة
                </button>
                <button
                  onClick={handleGradeWorksheet}
                  className="bg-natural-green hover:bg-natural-green/90 text-white font-bold text-xs px-4 py-1.5 rounded-lg shadow-sm transition flex items-center gap-1"
                >
                  <CheckCircle className="h-4 w-4" />
                  <span>تصحيح الإجابات ورصد العلامة</span>
                </button>
              </div>
            </div>
          )}

          {/* The Actual A4 Paper Sheets Container */}
          <div className="space-y-10">
            {paginatedQuestions.map((pageQuestions, pageIdx) => (
              <div 
                key={pageIdx}
                className="a4-page bg-white text-natural-text border border-natural-border rounded-lg shadow-xl mx-auto relative overflow-hidden select-none flex flex-col justify-between"
                style={{
                  width: '210mm',
                  height: '297mm',
                  padding: '16mm 20mm',
                  boxSizing: 'border-box',
                }}
              >
                
                {/* Diagonal Watermark Saying: "نقلة للمناهج الإلكترونية" */}
                {showWatermark && (
                  <div className="watermark absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0 opacity-10">
                    <span className="text-5xl md:text-6xl font-black text-slate-800 tracking-widest uppercase rotate-[-35deg] whitespace-nowrap block">
                      نقلة للمناهج الإلكترونية
                    </span>
                  </div>
                )}

                {/* A4 Header Section - Styled like Sudanese Ministry of Education Official Exam paper */}
                <div className="border-b-2 border-double border-slate-900 pb-4 mb-6 relative z-10 text-xs">
                  <div className="grid grid-cols-3 items-center justify-between text-center leading-relaxed font-bold">
                    <div className="text-right space-y-1">
                      <p>جمهورية السودان</p>
                      <p>وزارة التربية والتعليم الاتحادية</p>
                      <p>المركز القومي للمناهج (نقلة للمناهج الالكترونية)</p>
                    </div>
                    <div className="flex flex-col items-center">
                      <div className="h-11 w-11 rounded-full border border-slate-400 bg-slate-50 flex items-center justify-center text-lg shadow-xs select-none mb-1">
                        🔬
                      </div>
                      <p className="text-[10px] text-slate-500">مِنصة العُلوم الإِلكْترونية</p>
                    </div>
                    <div className="text-left space-y-1">
                      <p>المادة: اختبار العلوم الطبيعية</p>
                      <p>الصف: الثاني المتوسط</p>
                      <p className="text-natural-muted">الصفحة: {pageIdx + 1} من {paginatedQuestions.length}</p>
                    </div>
                  </div>

                  {/* Student Credentials Row */}
                  <div className="grid grid-cols-3 gap-4 border border-slate-300 rounded-xl p-2.5 mt-4 text-[10px] bg-[#FAFAF5]/40 leading-none">
                    <div className="text-right">
                      <strong>اسم التلميذ(ة):</strong> <span className="border-b border-slate-400 pr-1 pl-4 font-bold">{interactiveMode ? studentName : '..........................................................'}</span>
                    </div>
                    <div className="text-center">
                      <strong>المدرسة:</strong> <span className="border-b border-slate-400 pr-1 pl-4">......................................</span>
                    </div>
                    <div className="text-left">
                      <strong>الدرجة الكلية:</strong> <span className="border border-slate-400 px-3 py-1 font-mono rounded bg-white text-xs">{isGraded ? `${score} / ١٠٠` : '      / ١٠٠'}</span>
                    </div>
                  </div>
                </div>

                {/* Questions Container */}
                <div className="questions-container flex-grow flex flex-col justify-start gap-y-6 py-2.5 relative z-10">
                  {pageQuestions.map((q) => {
                    const questionNumber = generatedQuestions.findIndex(gq => gq.id === q.id) + 1;
                    
                    return (
                      <div key={q.id} className="question-block space-y-3 border-b border-dashed border-slate-200 pb-4 last:border-0" id={`q-render-${q.id}`}>
                        
                        {/* Question Title & Score Allocation */}
                        <div className="flex items-start justify-between gap-4">
                          <h4 className="text-xs sm:text-sm font-extrabold text-slate-900 leading-snug flex gap-1.5">
                            <span className="bg-slate-900 text-white rounded-lg h-5 w-5 flex items-center justify-center shrink-0 font-mono font-black text-[10px]">
                              {questionNumber}
                            </span>
                            <span>{q.question}</span>
                          </h4>
                          <span className="text-[9px] font-bold text-slate-400 shrink-0 select-none bg-slate-100 border border-slate-200 px-2 py-0.5 rounded">
                            {q.type === 'diagram' ? '١٥ درجة' : q.type === 'matching' ? '١٠ درجات' : '٥ درجات'}
                          </span>
                        </div>

                        {/* Rendering by Question Type */}
                        
                        {/* TYPE 1: True / False */}
                        {q.type === 'true_false' && (
                          <div className="flex items-center gap-6 pr-6">
                            {interactiveMode ? (
                              <div className="flex items-center gap-4 text-xs font-bold">
                                <label className={`flex items-center gap-2 px-4 py-2 rounded-xl border transition cursor-pointer ${
                                  studentAnswers[q.id] === 'true' 
                                    ? 'bg-emerald-50 border-emerald-400 text-emerald-800' 
                                    : 'bg-white border-slate-200 hover:bg-slate-50'
                                }`}>
                                  <input 
                                    type="radio" 
                                    name={q.id} 
                                    checked={studentAnswers[q.id] === 'true'}
                                    onChange={() => setStudentAnswers({ ...studentAnswers, [q.id]: 'true' })}
                                    className="accent-emerald-600 h-4 w-4"
                                    disabled={isGraded}
                                  />
                                  <span>عبارة صحيحة (✔️)</span>
                                </label>

                                <label className={`flex items-center gap-2 px-4 py-2 rounded-xl border transition cursor-pointer ${
                                  studentAnswers[q.id] === 'false' 
                                    ? 'bg-red-50 border-red-400 text-red-800' 
                                    : 'bg-white border-slate-200 hover:bg-slate-50'
                                }`}>
                                  <input 
                                    type="radio" 
                                    name={q.id} 
                                    checked={studentAnswers[q.id] === 'false'}
                                    onChange={() => setStudentAnswers({ ...studentAnswers, [q.id]: 'false' })}
                                    className="accent-red-600 h-4 w-4"
                                    disabled={isGraded}
                                  />
                                  <span>عبارة خاطئة (❌)</span>
                                </label>
                              </div>
                            ) : (
                              <div className="flex gap-8 text-[11px] font-bold text-slate-400">
                                <span>(   ) عبارة صحيحة</span>
                                <span>(   ) عبارة خاطئة</span>
                              </div>
                            )}

                            {/* Self-Correction Check indicator */}
                            {isGraded && (
                              <div className="flex items-center gap-1 text-[11px] font-bold">
                                {studentAnswers[q.id] === q.correctAnswer ? (
                                  <span className="text-emerald-600 flex items-center gap-1 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">✔️ إجابة صحيحة!</span>
                                ) : (
                                  <span className="text-red-600 flex items-center gap-1 bg-red-50 px-2 py-0.5 rounded border border-red-200">❌ خاطئ! الصواب: {q.correctAnswer === 'true' ? 'صح' : 'خطأ'}</span>
                                )}
                              </div>
                            )}
                          </div>
                        )}

                        {/* TYPE 2: Fill in the blank */}
                        {q.type === 'fill_blank' && (
                          <div className="pr-6 space-y-2">
                            {interactiveMode ? (
                              <div className="flex items-center gap-3">
                                <span className="text-xs font-bold text-slate-500">اكتب إجابتك بالفراغ:</span>
                                <input
                                  type="text"
                                  value={studentAnswers[q.id] || ''}
                                  onChange={(e) => setStudentAnswers({ ...studentAnswers, [q.id]: e.target.value })}
                                  placeholder="اكتب الكلمة الصحيحة هنا"
                                  className="text-xs px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg max-w-[200px] text-center focus:outline-none focus:ring-1 focus:ring-natural-green font-bold text-slate-800"
                                  disabled={isGraded}
                                />
                              </div>
                            ) : (
                              <p className="text-[10px] text-slate-400 leading-none">
                                الإجابة: ..........................................................................
                              </p>
                            )}

                            {/* Self-Correction Check indicator */}
                            {isGraded && (
                              <div className="text-[11px] font-bold flex items-center gap-2">
                                {String(studentAnswers[q.id] || '').trim().toLowerCase() === q.correctAnswer.toLowerCase() ? (
                                  <span className="text-emerald-600 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded flex items-center gap-1">✔️ صح!</span>
                                ) : (
                                  <span className="text-red-600 bg-red-50 border border-red-200 px-2 py-0.5 rounded flex items-center gap-1">❌ خاطئ! الصواب هو: "{q.correctAnswer}"</span>
                                )}
                              </div>
                            )}
                          </div>
                        )}

                        {/* TYPE 3: Multiple Choice */}
                        {q.type === 'multiple_choice' && (
                          <div className="pr-6 space-y-2.5">
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                              {q.options?.map((option, optIdx) => {
                                const letters = ['أ', 'ب', 'ج'];
                                const isSelected = studentAnswers[q.id] === option;
                                
                                return (
                                  <label 
                                    key={optIdx}
                                    className={`flex items-center gap-2.5 p-2 rounded-xl border text-xs font-medium cursor-pointer transition ${
                                      interactiveMode 
                                        ? isSelected 
                                          ? 'bg-slate-50 border-slate-900 text-slate-900 font-bold' 
                                          : 'bg-white border-slate-200 hover:bg-slate-50 text-slate-700'
                                        : 'bg-white border-slate-200 text-slate-700'
                                    }`}
                                  >
                                    {interactiveMode && (
                                      <input 
                                        type="radio" 
                                        name={q.id} 
                                        checked={isSelected}
                                        onChange={() => setStudentAnswers({ ...studentAnswers, [q.id]: option })}
                                        className="accent-slate-900 h-3.5 w-3.5"
                                        disabled={isGraded}
                                      />
                                    )}
                                    <span className="h-5 w-5 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-[10px] font-mono shrink-0 select-none">
                                      {letters[optIdx]}
                                    </span>
                                    <span>{option}</span>
                                  </label>
                                );
                              })}
                            </div>

                            {/* Self-Correction Check indicator */}
                            {isGraded && (
                              <div className="text-[11px] font-bold flex items-center gap-2 pt-1">
                                {studentAnswers[q.id] === q.correctAnswer ? (
                                  <span className="text-emerald-600 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded">✔️ إجابة صحيحة ومطابقة!</span>
                                ) : (
                                  <span className="text-red-600 bg-red-50 border border-red-200 px-2 py-0.5 rounded">❌ خاطئ! الخيار الصحيح هو: "{q.correctAnswer}"</span>
                                )}
                              </div>
                            )}
                          </div>
                        )}

                        {/* TYPE 4: Matching Pairs */}
                        {q.type === 'matching' && q.matchingPairs && (
                          <div className="pr-6 space-y-3">
                            <p className="text-[10px] text-slate-400 font-bold select-none leading-none mb-1">
                              ⚠️ قم باختيار التوصيل الصحيح لكل مصطلح من القائمة المقابلة:
                            </p>

                            <div className="space-y-2 max-w-xl bg-slate-50/50 p-3.5 border border-slate-200 rounded-2xl">
                              {q.matchingPairs.map((pair, pIdx) => {
                                const ansKey = `${q.id}-${pIdx}`;
                                const selectedIdx = studentAnswers[ansKey];
                                
                                return (
                                  <div key={pIdx} className="grid grid-cols-12 gap-3 items-center text-xs">
                                    <div className="col-span-4 bg-white border border-slate-300 p-2 rounded-xl font-bold text-slate-800 text-center select-none shadow-xs">
                                      {pair.left}
                                    </div>
                                    <div className="col-span-2 text-center text-slate-400 font-mono text-[10px]">
                                      {interactiveMode ? '⚡ يطابق 👈' : '......................'}
                                    </div>
                                    
                                    {/* Right side selector */}
                                    <div className="col-span-6">
                                      {interactiveMode ? (
                                        <select
                                          value={selectedIdx !== undefined ? selectedIdx : ''}
                                          onChange={(e) => setStudentAnswers({
                                            ...studentAnswers,
                                            [ansKey]: e.target.value === '' ? undefined : parseInt(e.target.value)
                                          })}
                                          className="w-full text-xs p-2 bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-1 focus:ring-natural-green font-medium"
                                          disabled={isGraded}
                                        >
                                          <option value="">-- اختر التعريف المناسب --</option>
                                          {q.matchingPairs?.map((rightPair, rightIdx) => (
                                            <option key={rightIdx} value={rightIdx}>{rightPair.right}</option>
                                          ))}
                                        </select>
                                      ) : (
                                        <div className="border-b border-dotted border-slate-400 h-6 flex items-center justify-start text-[10px] text-slate-400">
                                          ( اكتب تعريف المصطلح المقابل هنا )
                                        </div>
                                      )}
                                    </div>

                                    {/* Grading Check indicator */}
                                    {isGraded && (
                                      <div className="col-span-12 text-[10px] font-bold text-right pt-0.5 border-t border-slate-100 mt-1">
                                        {selectedIdx !== undefined && q.matchingPairs[selectedIdx]?.right === pair.right ? (
                                          <span className="text-emerald-600">✔️ توصيل صحيح لـ ({pair.left})</span>
                                        ) : (
                                          <span className="text-red-600">❌ خطأ في ({pair.left})! التوصيل الصحيح هو: "{pair.right}"</span>
                                        )}
                                      </div>
                                    )}
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        )}

                        {/* TYPE 5: Diagram component labeling */}
                        {q.type === 'diagram' && q.diagramLabels && (
                          <div className="pr-6 space-y-4">
                            <p className="text-[10px] text-slate-400 font-bold select-none leading-none">
                              ⚠️ قم بوضع مسميات المكونات المشار إليها بـ (الحروف / الأرقام) على الرسمة:
                            </p>

                            <div className="flex flex-col md:flex-row items-center justify-center gap-8 bg-slate-50/80 p-5 border border-slate-200 rounded-2xl relative">
                              
                              {/* Standard Interactive Diagram SVG renderers */}
                              <div className="relative w-full max-w-sm h-48 border border-slate-200 rounded-xl overflow-hidden bg-white shadow-inner shrink-0 flex items-center justify-center">
                                
                                {/* DIAGRAM TYPE 1: Atom structure */}
                                {q.diagramId === 'atom' && (
                                  <svg viewBox="0 0 100 100" className="w-40 h-40">
                                    <circle cx="50" cy="50" r="10" className="fill-[#FEFAE0] stroke-slate-400 stroke-1" />
                                    <circle cx="50" cy="50" r="28" className="fill-none stroke-dashed stroke-slate-300 stroke-1" />
                                    <circle cx="50" cy="50" r="42" className="fill-none stroke-dashed stroke-slate-300 stroke-1" />
                                    
                                    {/* Nucleus Protons & Neutrons */}
                                    <circle cx="48" cy="46" r="3" className="fill-red-500" />
                                    <circle cx="52" cy="48" r="3" className="fill-blue-500" />
                                    <circle cx="49" cy="52" r="3" className="fill-red-500" />
                                    <circle cx="53" cy="51" r="3" className="fill-blue-500" />

                                    {/* Electrons orbiting */}
                                    <circle cx="25" cy="25" r="2" className="fill-slate-800 animate-pulse" />
                                    <circle cx="78" cy="78" r="2" className="fill-slate-800 animate-pulse" />
                                    <circle cx="50" cy="8" r="2" className="fill-slate-800 animate-pulse" />
                                  </svg>
                                )}

                                {/* DIAGRAM TYPE 2: Leaf Anatomy */}
                                {q.diagramId === 'leaf' && (
                                  <svg viewBox="0 0 100 100" className="w-40 h-40">
                                    {/* Cuticle upper layer */}
                                    <rect x="10" y="10" width="80" height="5" className="fill-sky-100 stroke-slate-400 stroke-0.5" />
                                    {/* Epidermis upper */}
                                    <rect x="10" y="15" width="80" height="10" className="fill-emerald-100 stroke-slate-400 stroke-0.5" />
                                    {/* Mesophyll palisade layer */}
                                    <rect x="10" y="25" width="20" height="30" className="fill-[#E9EDC9] stroke-slate-400 stroke-0.5" />
                                    <rect x="30" y="25" width="20" height="30" className="fill-[#E9EDC9] stroke-slate-400 stroke-0.5" />
                                    <rect x="50" y="25" width="20" height="30" className="fill-[#E9EDC9] stroke-slate-400 stroke-0.5" />
                                    <rect x="70" y="25" width="20" height="30" className="fill-[#E9EDC9] stroke-slate-400 stroke-0.5" />
                                    {/* Chloroplast spots */}
                                    <circle cx="20" cy="35" r="2" className="fill-emerald-600" />
                                    <circle cx="40" cy="45" r="2" className="fill-emerald-600" />
                                    <circle cx="60" cy="35" r="2" className="fill-emerald-600" />
                                    <circle cx="80" cy="40" r="2" className="fill-emerald-600" />
                                    
                                    {/* Lower epidermis */}
                                    <rect x="10" y="70" width="80" height="10" className="fill-emerald-500/10 stroke-slate-400 stroke-0.5" />
                                    {/* Stomata (Thgur) and Guard cells */}
                                    <circle cx="45" cy="75" r="4" className="fill-none stroke-emerald-700 stroke-1" />
                                    <circle cx="55" cy="75" r="4" className="fill-none stroke-emerald-700 stroke-1" />
                                    <line x1="50" y1="71" x2="50" y2="79" className="stroke-slate-500 stroke-1" />
                                  </svg>
                                )}

                                {/* DIAGRAM TYPE 3: Lever structure */}
                                {q.diagramId === 'lever' && (
                                  <svg viewBox="0 0 100 100" className="w-40 h-40">
                                    {/* Lever bar */}
                                    <line x1="15" y1="50" x2="85" y2="50" className="stroke-slate-700 stroke-4" />
                                    {/* Fulcrum (Nuktat al-Irtikaz) */}
                                    <polygon points="50,50 42,70 58,70" className="fill-[#D4A373] stroke-slate-600 stroke-1" />
                                    {/* Load (Mukawama) */}
                                    <rect x="70" y="30" width="15" height="20" className="fill-slate-300 stroke-slate-500 stroke-1" />
                                    <text x="77" y="42" className="text-[6px] fill-slate-700 text-center font-bold" dir="ltr">M</text>
                                    {/* Effort force vector */}
                                    <line x1="20" y1="20" x2="20" y2="48" className="stroke-red-500 stroke-2 marker-end" />
                                    <polygon points="20,48 17,42 23,42" className="fill-red-500" />
                                  </svg>
                                )}

                                {/* DIAGRAM TYPE 4: Energy pyramid */}
                                {q.diagramId === 'pyramid' && (
                                  <svg viewBox="0 0 100 100" className="w-40 h-40">
                                    {/* Trophic pyramid tiers */}
                                    <polygon points="50,10 20,80 80,80" className="fill-none stroke-slate-700 stroke-1" />
                                    <line x1="33" y1="40" x2="67" y2="40" className="stroke-slate-500 stroke-1" />
                                    <line x1="23" y1="65" x2="77" y2="65" className="stroke-slate-500 stroke-1" />
                                    {/* Decomposers rail */}
                                    <rect x="5" y="30" width="10" height="40" className="fill-stone-100 stroke-stone-400 stroke-1 rounded" />
                                  </svg>
                                )}

                                {/* Hotspot labels overlay */}
                                {q.diagramLabels.map((label) => (
                                  <div
                                    key={label.id}
                                    className="absolute h-6 w-6 rounded-full bg-slate-900 text-white font-mono font-bold text-[10px] flex items-center justify-center border-2 border-white shadow-md cursor-help"
                                    style={{
                                      top: `${label.y}%`,
                                      left: `${label.x}%`,
                                      transform: 'translate(-50%, -50%)'
                                    }}
                                    title={`المكون رقم ${label.label}`}
                                  >
                                    {label.label}
                                  </div>
                                ))}

                              </div>

                              {/* Labels naming bank */}
                              <div className="flex-grow space-y-2.5 w-full">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                                  {q.diagramLabels.map((label) => {
                                    const ansKey = `${q.id}-${label.id}`;
                                    const selectedVal = studentAnswers[ansKey] || '';
                                    
                                    return (
                                      <div key={label.id} className="flex items-center gap-2 bg-white border border-slate-200 p-2 rounded-xl shadow-xs">
                                        <span className="bg-slate-100 font-mono font-bold text-[10px] h-5 w-5 rounded-lg flex items-center justify-center shrink-0 border border-slate-200">
                                          {label.label}
                                        </span>
                                        <span className="text-[11px] font-bold text-slate-500 shrink-0">المسمى:</span>
                                        
                                        {interactiveMode ? (
                                          <select
                                            value={selectedVal}
                                            onChange={(e) => setStudentAnswers({ ...studentAnswers, [ansKey]: e.target.value })}
                                            className="flex-grow text-xs p-1.5 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-natural-green font-bold text-slate-800"
                                            disabled={isGraded}
                                          >
                                            <option value="">-- اختر المسمى --</option>
                                            {q.correctAnswer.split(',').map((opt, oIdx) => (
                                              <option key={oIdx} value={opt}>{opt}</option>
                                            ))}
                                          </select>
                                        ) : (
                                          <div className="flex-grow border-b border-dotted border-slate-400 h-6 text-slate-400 text-[10px] flex items-center">
                                            ..........................................................
                                          </div>
                                        )}

                                        {/* Grading indicator */}
                                        {isGraded && (
                                          <div className="shrink-0">
                                            {selectedVal === label.correct ? (
                                              <span className="text-emerald-600 text-[10px] font-bold bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-100">✔️</span>
                                            ) : (
                                              <span className="text-red-600 text-[10px] font-bold bg-red-50 px-1.5 py-0.5 rounded border border-red-100" title={`الصواب هو: ${label.correct}`}>❌</span>
                                            )}
                                          </div>
                                        )}
                                      </div>
                                    );
                                  })}
                                </div>
                              </div>

                            </div>
                          </div>
                        )}

                        {/* Hint box displayed when showExplanations is active */}
                        {showExplanations && q.hint && (
                          <div className="mt-2 pr-6 animate-fade-in no-print">
                            <div className="bg-amber-50 border border-amber-200 p-2.5 rounded-xl text-[10px] sm:text-xs text-amber-900 leading-relaxed font-medium">
                              <strong>💡 تفسير علمي داعم:</strong> {q.hint}
                            </div>
                          </div>
                        )}

                      </div>
                    );
                  })}
                </div>

                {/* Footer seal lines for signature on real printed papers */}
                <div className="border-t border-slate-300 pt-3 mt-3 flex justify-between text-[9px] text-slate-400 select-none">
                  <p>تم سحب هذه الورقة آلياً عبر منصة نقلة للمناهج الالكترونية السودانية</p>
                  <p>توقيع معلم المادة: .......................................</p>
                </div>

              </div>
            ))}
          </div>

        </div>

      </div>

    </div>
  );
};
