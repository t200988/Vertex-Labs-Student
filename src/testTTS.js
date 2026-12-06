
import { generateSpeech } from "./geminiTTS";

const test = async () => {
  try {
    const audioBlob = await generateSpeech(
      "سلام! به پنل دانشجویی ورتکس لبز خوش آمدید. امروز می‌خواهیم یک متن فارسی را با هوش مصنوعی به صدا تبدیل کنیم."
    );

    const audioUrl = URL.createObjectURL(audioBlob);

    const audio = new Audio(audioUrl);
    await audio.play();

    console.log("Gemini TTS successful!");
  } catch (error) {
    console.error("TTS Error:", error);
  }
};

test();
