
// import { useState } from "react";
// import { generateSpeech } from "./geminiTTS";

// const GeminiTTSTest = () => {
//   const [loading, setLoading] = useState(false);
//   const [audioUrl, setAudioUrl] = useState("");
//   const [error, setError] = useState("");

//   const handleGenerate = async () => {
//     try {
//       setLoading(true);
//       setError("");

//       const blob = await generateSpeech(
//         "سلام! به پنل دانشجویی ورتکس لبز خوش آمدید. این اولین آزمایش تبدیل متن فارسی به گفتار با هوش مصنوعی جمینای است."
//       );

//       const url = URL.createObjectURL(blob);

//       if (audioUrl) {
//         URL.revokeObjectURL(audioUrl);
//       }

//       setAudioUrl(url);
//     } catch (err) {
//       console.error(err);
//       setError(err.message || "خطا در تولید صدا");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="p-8 flex flex-col gap-5" dir="rtl">
//       <h1 className="text-xl font-bold">
//         تست Gemini Text To Speech
//       </h1>

//       <button
//         onClick={handleGenerate}
//         disabled={loading}
//         className="bg-[#008C78] text-white rounded-lg px-5 py-3 w-fit disabled:opacity-50"
//       >
//         {loading ? "در حال تولید صدا..." : "تولید صدای فارسی"}
//       </button>

//       {error && (
//         <p className="text-red-500">{error}</p>
//       )}

//       {audioUrl && (
//         <audio controls src={audioUrl} />
//       )}
//     </div>
//   );
// };

// export default GeminiTTSTest;
