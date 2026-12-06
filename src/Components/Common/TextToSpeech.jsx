import { useEffect, useRef, useState } from "react";
import { generateSpeech } from "../../geminiTTS";

const TextToSpeech = ({ text }) => {
  const audioRef = useRef(null);
  const audioUrlRef = useRef("");

  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [rate, setRate] = useState(1);
  const [tone, setTone] = useState(
  "با لحنی رسمی، آموزشی و واضح صحبت کن."
);
  const [error, setError] = useState("");

  // توقف و پاک‌سازی صدای قبلی هنگام تغییر متن
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }

    if (audioUrlRef.current) {
      URL.revokeObjectURL(audioUrlRef.current);
      audioUrlRef.current = "";
    }

    setIsPlaying(false);
    setIsPaused(false);
    setError("");

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }

      if (audioUrlRef.current) {
        URL.revokeObjectURL(audioUrlRef.current);
        audioUrlRef.current = "";
      }
    };
  }, [text]);

  // شروع خواندن
  const handlePlay = async () => {
    if (!text?.trim() || isLoading) return;

    try {
      setError("");

      // اگر صدا قبلاً تولید شده، دوباره از همان استفاده کن
      if (audioUrlRef.current) {
        audioRef.current.currentTime = 0;
        audioRef.current.playbackRate = rate;
        await audioRef.current.play();
        return;
      }

      setIsLoading(true);

      const blob = await generateSpeech(text, tone);
      const url = URL.createObjectURL(blob);

      audioUrlRef.current = url;
      audioRef.current.src = url;
      audioRef.current.playbackRate = rate;

      await audioRef.current.play();
    } catch (err) {
      console.error("TTS Error:", err);
      setError(err.message || "خطا در تولید صدا");
      setIsPlaying(false);
      setIsPaused(false);
    } finally {
      setIsLoading(false);
    }
  };

  // مکث
  const handlePause = () => {
    audioRef.current?.pause();
  };

  // ادامه
  const handleResume = async () => {
    try {
      await audioRef.current?.play();
    } catch (err) {
      console.error(err);
    }
  };

  // توقف
  const handleStop = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }

    setIsPlaying(false);
    setIsPaused(false);
  };

  // تغییر سرعت پخش
  const handleRateChange = (e) => {
    const newRate = Number(e.target.value);
    setRate(newRate);

    if (audioRef.current) {
      audioRef.current.playbackRate = newRate;
    }
  };

return (
  <div className="flex flex-wrap items-center gap-2.5" dir="rtl">
    <audio
      ref={audioRef}
      onPlay={() => {
        setIsPlaying(true);
        setIsPaused(false);
      }}
      onPause={() => {
        setIsPaused(true);
      }}
      onEnded={() => {
        setIsPlaying(false);
        setIsPaused(false);
      }}
    />

    {!isPlaying ? (
      <button
        onClick={handlePlay}
        disabled={isLoading}
        className="flex items-center gap-2 rounded-xl bg-[#008C78] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#007565] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isLoading ? (
          <>
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
            در حال تولید صدا...
          </>
        ) : (
          <>
            <span>▶</span>
            خواندن متن
          </>
        )}
      </button>
    ) : (
      <>
        {isPaused ? (
          <button
            onClick={handleResume}
            className="rounded-xl bg-[#008C78] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#007565]"
          >
            ▶ ادامه
          </button>
        ) : (
          <button
            onClick={handlePause}
            className="rounded-xl bg-[#008C78] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#007565]"
          >
            ⏸ مکث
          </button>
        )}

        <button
          onClick={handleStop}
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-medium text-red-600 transition hover:bg-red-100"
        >
          ⏹ توقف
        </button>
      </>
    )}

    <select
      value={tone}
      onChange={(e) => {
        setTone(e.target.value);
        setError("");

        if (audioRef.current) {
          audioRef.current.pause();
          audioRef.current.removeAttribute("src");
        }

        if (audioUrlRef.current) {
          URL.revokeObjectURL(audioUrlRef.current);
          audioUrlRef.current = "";
        }

        setIsPlaying(false);
        setIsPaused(false);
      }}
      className="cursor-pointer rounded-xl border border-[#DCEDE7] bg-white px-3 py-2.5 text-sm text-[#444] outline-none transition focus:border-[#008C78] focus:ring-2 focus:ring-[#008C78]/10"
    >
      <option value="با لحنی رسمی، آموزشی و واضح صحبت کن.">آموزشی و رسمی</option>
      <option value="با لحنی دوستانه، صمیمی و طبیعی صحبت کن.">دوستانه و صمیمی</option>
      <option value="با لحنی پرانرژی، باانگیزه و جذاب صحبت کن.">پرانرژی</option>
      <option value="با لحنی آرام، شمرده و ملایم صحبت کن.">آرام و شمرده</option>
    </select>

    <select
      value={rate}
      onChange={handleRateChange}
      className="cursor-pointer rounded-xl border border-[#DCEDE7] bg-white px-3 py-2.5 text-sm text-[#444] outline-none transition focus:border-[#008C78] focus:ring-2 focus:ring-[#008C78]/10"
    >
      <option value="0.75">سرعت ۰.۷۵×</option>
      <option value="1">سرعت عادی</option>
      <option value="1.25">سرعت ۱.۲۵×</option>
      <option value="1.5">سرعت ۱.۵×</option>
    </select>

    {error && (
      <p className="w-full rounded-xl bg-red-50 px-3 py-2 text-xs text-red-600">
        {error}
      </p>
    )}
  </div>
);};

export default TextToSpeech;
