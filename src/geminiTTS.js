export const generateSpeech = async (text, tone) => {
  if (!text?.trim()) {
    throw new Error("متنی برای تبدیل به صدا وجود ندارد.");
  }

  const response = await fetch("/api/tts", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      text: text.trim(),
      tone,
    }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.details || error.error || "خطا در تولید صدا");
  }

  return await response.blob();
};