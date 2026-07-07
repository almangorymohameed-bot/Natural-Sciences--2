import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini SDK with telemetry User-Agent
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

// API Route to Generate Dynamic Questions
app.post("/api/generate-questions", async (req, res) => {
  try {
    const { unitTitle, lessons, excludedQuestions } = req.body;

    if (!unitTitle || !lessons) {
      return res.status(400).json({ error: "معطيات الوحدة أو الدروس مفقودة." });
    }

    // Prepare lessons context for prompt
    const lessonsContext = lessons.map((l: any) => ({
      title: l.title,
      content: l.content.slice(0, 4) // Keep context concise
    }));

    const prompt = `أنت خبير وموجه تربوي أول لمادة العلوم الطبيعية في المنهج السوداني الجديد للمرحلة المتوسطة.
بناءً على المادة الدراسية المرفقة لوحدة «${unitTitle}»، قم بتوليد 5 أسئلة تقييمية تفاعلية متنوعة وممتازة.
الأسئلة يجب أن تتوزع على الأنواع التالية: اختيار من متعدد (multiple_choice)، صح أو خطأ (true_false)، أكمل الفراغ (fill_blank).

المادة الدراسية للوحدة:
${JSON.stringify(lessonsContext, null, 2)}

🚨 هام جداً لمنع التكرار نهائياً:
يجب أن تكون الأسئلة مبتكرة وجديدة تماماً. يمنع منعاً باتاً تكرار أي سؤال من الأسئلة التالية أو إعادة صياغته أو تغطيته لنفس الفكرة المباشرة:
${(excludedQuestions || []).map((q: string) => `- ${q}`).join('\n')}

شروط ومعايير التوليد:
1. عدم التكرار نهائياً: ابتكر أسئلة تغطي تفاصيل فرعية ومعلومات متباينة في كتاب العلوم لم يتم تكرارها أعلاه.
2. تحديد مكان الدرس: لكل سؤال، حدد اسم الدرس بدقة وموقعه في حقل 'lessonLocation' بالصيغة التالية: 'الوحدة: [اسم الوحدة] - الدرس: [اسم الدرس]'.
3. اللغة والهوية: صغ الأسئلة والخيارات والحلول باللغة العربية الفصحى الأنيقة والمناسبة لطلاب الصف الثاني متوسط السوداني ( نقلة للمناهج الالكترونية).
4. أرجع النتيجة بصيغة JSON مطابقة للمخطط الهيكلي المطلوب تماماً.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "أنت منشئ أسئلة علوم ذكي ملتزم بالدقة العلمية ومنهج نقلة للمناهج الالكترونية السوداني الجديد، وتنتج دائماً مخرجات بصيغة JSON صالحة ونظيفة بدون علامات تفريغ ترميزية.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            questions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  type: { type: Type.STRING, description: "Must be 'multiple_choice' or 'true_false' or 'fill_blank'" },
                  question: { type: Type.STRING, description: "The question text in Arabic" },
                  options: { 
                    type: Type.ARRAY, 
                    items: { type: Type.STRING },
                    description: "Array of 4 options in Arabic. Required only if type is 'multiple_choice'." 
                  },
                  correctAnswer: { type: Type.STRING, description: "The correct answer. For true_false must be 'صح' or 'خطأ'. For multiple_choice must match one option exactly. For fill_blank must be the correct term." },
                  explanation: { type: Type.STRING, description: "Detailed scientific explanation in Arabic explaining why this answer is correct." },
                  lessonLocation: { type: Type.STRING, description: "The descriptive title and location of the lesson covering this concept." }
                },
                required: ["id", "type", "question", "correctAnswer", "explanation", "lessonLocation"]
              }
            }
          },
          required: ["questions"]
        }
      }
    });

    const jsonText = response.text?.trim() || "{}";
    const data = JSON.parse(jsonText);
    res.json(data);
  } catch (error: any) {
    console.error("Error generating questions:", error);
    res.status(500).json({ error: error.message || "فشل في توليد الأسئلة الذكية." });
  }
});

// Serve static assets and Vite server
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
