
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { setGlobalDispatcher, ProxyAgent } from "undici";

dotenv.config({ path: ".env.local" });

setGlobalDispatcher(
  new ProxyAgent("http://127.0.0.1:8080")
);

const app = express();

app.use(cors());
app.use(express.json());

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    apiVersion: "v1beta",
  },
});

app.get("/", (req, res) => {
  res.send("Gemini TTS Server is running!");
});

app.post("/api/tts", async (req, res) => {
  try {
    const { text, tone } = req.body;

    if (!text || !text.trim()) {
      return res.status(400).json({
        error: "متنی برای تبدیل به صدا ارسال نشده است.",
      });
    }

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-preview-tts",
contents: [
  {
    parts: [
      {
        text: `Read the following text aloud. ${tone || "Use a clear, formal, educational tone."} Do not read these instructions aloud. Text: ${text.trim()}`,
      },
    ],
  },
],
config: {
  responseModalities: ["AUDIO"],
  speechConfig: {
    voiceConfig: {
      prebuiltVoiceConfig: {
        voiceName: "Kore",
      },
    },
  },
},
    });

    const audioPart = response.candidates?.[0]?.content?.parts?.find(
      (part) => part.inlineData?.data
    );

    if (!audioPart) {
      throw new Error("صدایی از Gemini دریافت نشد.");
    }

    const pcmBuffer = Buffer.from(
      audioPart.inlineData.data,
      "base64"
    );

    const sampleRate = 24000;
    const wavHeader = Buffer.alloc(44);

    wavHeader.write("RIFF", 0);
    wavHeader.writeUInt32LE(36 + pcmBuffer.length, 4);
    wavHeader.write("WAVE", 8);
    wavHeader.write("fmt ", 12);
    wavHeader.writeUInt32LE(16, 16);
    wavHeader.writeUInt16LE(1, 20);
    wavHeader.writeUInt16LE(1, 22);
    wavHeader.writeUInt32LE(sampleRate, 24);
    wavHeader.writeUInt32LE(sampleRate * 2, 28);
    wavHeader.writeUInt16LE(2, 32);
    wavHeader.writeUInt16LE(16, 34);
    wavHeader.write("data", 36);
    wavHeader.writeUInt32LE(pcmBuffer.length, 40);

    const audioBuffer = Buffer.concat([wavHeader, pcmBuffer]);

    res.set("Content-Type", "audio/wav");
    res.send(audioBuffer);

  } catch (error) {
    console.error("Gemini TTS Error:", error);

    res.status(500).json({
      error: "خطا در تولید صدا توسط Gemini",
      details: error.message,
    });
  }
});

const PORT = 3001;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

app.post("/api/course-insight", async (req, res) => {
  try {
    const { title, description } = req.body;

    if (!title) {
      return res.status(400).json({
        error: "عنوان دوره ارسال نشده است.",
      });
    }

    const prompt = `
      درباره موضوع "${title}" یک توضیح آموزشی جذاب و کاربردی به زبان فارسی بنویس.

      توضیحات فعلی دوره:
      ${description || "توضیحی ثبت نشده است."}

      پاسخ باید شامل این موارد باشد:
      ۱. معرفی ساده موضوع
      ۲. کاربردهای واقعی آن
      ۳. اهمیت یادگیری آن
      ۴. پیشنهاد یک مسیر شروع برای یادگیری

      پاسخ را با تیترهای مشخص و زبان روان بنویس.
    `;

    const response = await ai.models.generateContent({
     model: "gemini-3.5-flash-lite",
      contents: prompt,
    });

    res.json({
      content: response.text,
    });
  } catch (error) {
    console.error("Course Insight Error:", error);

    res.status(500).json({
      error: "خطا در دریافت توضیحات از هوش مصنوعی",
    });
  }
});

app.post("/api/course-summary", async (req, res) => {
  try {
    const { title, description } = req.body;

    if (!description?.trim()) {
      return res.status(400).json({
        error: "متنی برای خلاصه‌سازی ارسال نشده است.",
      });
    }

    const prompt = `
      متن زیر مربوط به دوره آموزشی "${title}" است.

      لطفاً آن را به زبان فارسی خلاصه کن.

      دستورالعمل:
      ۱. نکات اصلی و مهم را حفظ کن.
      ۲. مطالب تکراری و توضیحات غیرضروری را حذف کن.
      ۳. از تیترهای کوتاه و مرتب استفاده کن.
      ۴. متن ساده، روان و قابل فهم باشد.
      ۵. مفهوم اصلی مطالب تغییر نکند.
      ۶. از اضافه کردن اطلاعات خارج از متن خودداری کن.
      ۷. خلاصه نه بیش از حد کوتاه باشد و نه طولانی.

      متن دوره:
      ${description}
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: prompt,
    });

    res.json({
      content: response.text,
    });
  } catch (error) {
    console.error("Course Summary Error:", error);

    res.status(500).json({
      error: "خطا در خلاصه‌سازی متن دوره",
    });
  }
});

app.post("/api/compare-courses", async (req, res) => {
  try {
    const { courses } = req.body;

    if (!Array.isArray(courses) || courses.length < 2 || courses.length > 4) {
      return res.status(400).json({
        error: "برای مقایسه باید بین ۲ تا ۴ دوره ارسال شود.",
      });
    }

    const prompt = `
      تو یک مشاور آموزشی هستی و باید دوره‌های زیر را با هم مقایسه کنی.

      اطلاعات دوره‌ها:
      ${JSON.stringify(courses, null, 2)}

      قوانین مهم:
      ۱. فقط از اطلاعات ارسال‌شده استفاده کن.
      ۲. هیچ اطلاعاتی درباره دوره‌ها، مدرس یا سرفصل‌ها اختراع نکن.
      ۳. امتیاز، تعداد دانشجو، سطح و وضعیت را دقیقاً بر اساس داده‌ها تحلیل کن.
      ۴. نقاط قوت و ضعف هر دوره را فقط از روی توضیحات محتوایی آن بررسی کن.
      ۵. تفاوت محتوای دوره‌ها را مشخص کن.
      ۶. اگر اطلاعات کافی برای نتیجه‌گیری وجود ندارد، صریحاً اعلام کن.
      ۷. مدت زمان دوره‌ها در اطلاعات ارسالی وجود ندارد؛ درباره آن‌ها حدس نزن.
      ۸. بین اطلاعات قطعی و تحلیل کیفی خودت تفاوت قائل شو.

      پاسخ را به زبان فارسی و با ساختار زیر بنویس:

      ## بررسی کلی دوره‌ها
      ## نقاط قوت هر دوره
      ## نقاط ضعف یا کمبودهای قابل مشاهده
      ## تفاوت محتوای دوره‌ها
      ## مقایسه سطح و امتیاز و تعداد دانشجویان
      ## پیشنهاد نهایی برای انتخاب

      پیشنهاد نهایی باید با توجه به اطلاعات واقعی دوره‌ها باشد.
      اگر انتخاب یک دوره به هدف یادگیری کاربر وابسته است، این موضوع را توضیح بده.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: prompt,
    });

    res.json({
      content: response.text,
    });

  } catch (error) {
    console.error("Course Comparison Error:", error);

    res.status(500).json({
      error: "خطا در تحلیل و مقایسه دوره‌ها توسط هوش مصنوعی",
    });
  }
});