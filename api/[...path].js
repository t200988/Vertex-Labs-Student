
import { GoogleGenAI } from "@google/genai";
import { Buffer } from "node:buffer";
import process from "node:process";

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    httpOptions: {
        apiVersion: "v1beta",
    },
});

const BACKEND_URL = "http://87.107.2.216:3001";

const getPath = (req) => {
    const requestedPath = req.query?.path;

    if (Array.isArray(requestedPath)) {
        return `/api/${requestedPath.join("/")}`;
    }

    if (typeof requestedPath === "string") {
        return `/api/${requestedPath}`;
    }

    return new URL(req.url, "http://localhost").pathname;
};

const proxyRequest = async (req, res, path) => {
    const requestUrl = new URL(req.url, "http://localhost");

    const backendPath = path.replace(/^\/api(?=\/|$)/, "") || "/";

    const backendUrl = `${BACKEND_URL}${backendPath}${requestUrl.search}`;

    const headers = new Headers();

    Object.entries(req.headers).forEach(([key, value]) => {
        if (
            ![
                "host",
                "connection",
                "content-length",
                "transfer-encoding",
                "accept-encoding",
            ].includes(key.toLowerCase())
        ) {
            if (Array.isArray(value)) {
                value.forEach((item) => headers.append(key, item));
            } else if (value) {
                headers.set(key, value);
            }
        }
    });

    let requestBody;

    if (!["GET", "HEAD"].includes(req.method)) {
        if (Buffer.isBuffer(req.body)) {
            requestBody = req.body;
        } else if (typeof req.body === "string") {
            requestBody = req.body;
        } else if (req.body && typeof req.body === "object") {
            requestBody = JSON.stringify(req.body);

            if (!headers.has("content-type")) {
                headers.set("Content-Type", "application/json");
            }
        }
    }

    const response = await fetch(backendUrl, {
        method: req.method,
        headers,
        body: requestBody,
        redirect: "manual",
    });

    response.headers.forEach((value, key) => {
        if (
            ![
                "transfer-encoding",
                "connection",
                "keep-alive",
            ].includes(key.toLowerCase())
        ) {
            res.setHeader(key, value);
        }
    });

    const responseData = Buffer.from(
        await response.arrayBuffer()
    );

    return res.status(response.status).send(responseData);
};

export default async function handler(req, res) {
    const path = getPath(req);

    try {
        const body = req.body || {};

        // 1. تبدیل متن به صدا
        if (path === "/api/tts") {
            if (req.method !== "POST") {
                return res.status(405).json({
                    error: "Method not allowed",
                });
            }

            const { text, tone } = body;

            if (!text?.trim()) {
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

            const audioBuffer = Buffer.concat([
                wavHeader,
                pcmBuffer,
            ]);

            res.setHeader("Content-Type", "audio/wav");

            return res.status(200).send(audioBuffer);
        }

        // 2. تحلیل هوشمند دوره
        if (path === "/api/course-insight") {
            if (req.method !== "POST") {
                return res.status(405).json({
                    error: "Method not allowed",
                });
            }

            const { title, description } = body;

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

            return res.status(200).json({
                content: response.text,
            });
        }

        // 3. خلاصه‌سازی دوره
        if (path === "/api/course-summary") {
            if (req.method !== "POST") {
                return res.status(405).json({
                    error: "Method not allowed",
                });
            }

            const { title, description } = body;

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

            return res.status(200).json({
                content: response.text,
            });
        }

        // 4. مقایسه دوره‌ها
        if (path === "/api/compare-courses") {
            if (req.method !== "POST") {
                return res.status(405).json({
                    error: "Method not allowed",
                });
            }

            const { courses } = body;

            if (
                !Array.isArray(courses) ||
                courses.length < 2 ||
                courses.length > 4
            ) {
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
            `;

            const response = await ai.models.generateContent({
                model: "gemini-3.5-flash-lite",
                contents: prompt,
            });

            return res.status(200).json({
                content: response.text,
            });
        }

        // 5. انتقال سایر درخواست‌ها به Backend
        return await proxyRequest(req, res, path);

    } catch (error) {
        console.error("API Error:", error);

        return res.status(502).json({
            error: "خطا در ارتباط با سرویس API",
            message: process.env.NODE_ENV === "development"
                ? error.message
                : undefined,
        });
    }
}
