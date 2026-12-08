import { Tooltip } from "@heroui/react";
import { useState } from "react";
import TextToSpeech from "../Common/TextToSpeech";
import generateCourseInsight from "../../geminiCourseInsight";

const CourseDescribtion = ({ discribtion, title }) => {
  const [isAIOpen, setIsAIOpen] = useState(false);
  const [aiContent, setAiContent] = useState("");
  const [isAILoading, setIsAILoading] = useState(false);
  const [aiError, setAiError] = useState("");
  const [summary, setSummary] = useState("");
  const [isSummaryLoading, setIsSummaryLoading] = useState(false);
  const [summaryError, setSummaryError] = useState("");
  const handleGenerateAI = async () => {
    setIsAILoading(true);
    setAiError("");
    setAiContent("");

    try {
      const result = await generateCourseInsight(title, readableText);
      setAiContent(result);
    } catch (error) {
      console.error("AI Generation Error:", error);
      setAiError(error.message || "دریافت اطلاعات با خطا مواجه شد.");
    } finally {
      setIsAILoading(false);
    }
  };

  const handleGenerateSummary = async () => {
    if (!readableText.trim() || isSummaryLoading) return;

    setIsSummaryLoading(true);
    setSummaryError("");
    setSummary("");

    try {
      const response = await fetch("/api/course-summary", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title,
          description: readableText,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "خطا در خلاصه‌سازی متن");
      }

      setSummary(data.content);
    } catch (error) {
      console.error("Summary Error:", error);
      setSummaryError(error.message || "خلاصه‌سازی با خطا مواجه شد.");
    } finally {
      setIsSummaryLoading(false);
    }
  };

  const paragraphs = discribtion.filter((block) => block.type === "paragraph");

  // تبدیل تمام پاراگراف‌ها به یک متن واحد
  const readableText = paragraphs.map((block) => block.data.text).join(". ");

  return (
    <div className="flex flex-col gap-2 text-[#1E1E1E]">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <h1 className="font-bold text-[18px]">توضیحات</h1>

        <div className="flex items-center gap-3 flex-wrap">
          <button
            onClick={() => {
              setIsAIOpen(true);
              handleGenerateAI();
            }}
            className="flex items-center gap-2 rounded-xl bg-[#008C78] px-4 py-2 text-sm font-medium text-white transition-all hover:bg-[#007565] hover:shadow-md"
          >
            <span className="text-base transition-transform duration-300 group-hover:rotate-12 group-hover:scale-125">
              ✨
            </span>
            بیشتر بشناسش
          </button>

          <button
            onClick={handleGenerateSummary}
            disabled={isSummaryLoading}
            className="flex items-center gap-2 rounded-xl border border-[#008C78] bg-white px-4 py-2 text-sm font-medium text-[#008C78] transition-all hover:bg-[#E9F7F3] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSummaryLoading ? (
              <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-[#008C78]/30 border-t-[#008C78]" />
                در حال خلاصه‌سازی...
              </>
            ) : (
              <>
                <span>📝</span>
                خلاصه‌سازی هوشمند
              </>
            )}
          </button>

          <TextToSpeech text={readableText} />
        </div>
      </div>

      {paragraphs.map((block) => (
        <Tooltip key={block.id} content={block.data.text} delay={300}>
          <p className="text-subtitle text-[#848484] font-normal leading-8 cursor-pointer">
            {block.data.text}
          </p>
        </Tooltip>
      ))}
      {(summary || isSummaryLoading || summaryError) && (
        <div
          className="mt-4 rounded-2xl border border-[#DCEDE7] bg-gradient-to-br from-[#F8FCFA] to-[#EFF8F5] p-5"
          dir="rtl"
        >
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h3 className="flex items-center gap-2 font-bold text-[#006F61]">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#DDF3EC]">
                📝
              </span>
              خلاصه هوشمند دوره
            </h3>

            {summary && (
              <button
                onClick={() => navigator.clipboard.writeText(summary)}
                className="rounded-lg border border-[#DCEDE7] bg-white px-3 py-2 text-xs font-medium text-[#008C78] transition hover:bg-[#E9F7F3]"
              >
                📋 کپی خلاصه
              </button>
            )}
          </div>

          {isSummaryLoading ? (
            <div className="flex flex-col items-center gap-3 py-8">
              <div className="h-9 w-9 animate-spin rounded-full border-4 border-[#D1EAE5] border-t-[#008C78]" />
              <p className="text-sm text-[#848484]">
                هوش مصنوعی در حال خلاصه‌سازی مطالب است...
              </p>
            </div>
          ) : summaryError ? (
            <div className="flex flex-col items-center gap-3 py-5">
              <p className="text-sm text-red-500">{summaryError}</p>

              <button
                onClick={handleGenerateSummary}
                className="rounded-xl bg-[#008C78] px-4 py-2 text-sm text-white transition hover:bg-[#007565]"
              >
                تلاش مجدد
              </button>
            </div>
          ) : (
            <div className="whitespace-pre-line text-sm leading-9 text-[#555]">
              {summary}
            </div>
          )}
        </div>
      )}
      {isAIOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
          onClick={() => setIsAIOpen(false)}
        >
          <div
            className="relative w-full max-w-2xl overflow-hidden rounded-[24px] border border-white/60 bg-white p-5 shadow-[0_25px_80px_rgba(0,50,45,0.22)] sm:p-7"
            onClick={(e) => e.stopPropagation()}
            dir="rtl"
          >
            {/* Header */}
            {/* Header */}
            <div className="relative mb-6 overflow-hidden rounded-2xl bg-gradient-to-l from-[#006F61] via-[#008C78] to-[#00A58D] p-5 text-white">
              <div className="absolute -left-8 -top-10 h-32 w-32 rounded-full bg-white/10" />
              <div className="absolute -bottom-12 right-20 h-32 w-32 rounded-full bg-white/10" />

              <div className="relative flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 text-2xl shadow-inner backdrop-blur-sm">
                    ✨
                  </div>

                  <div>
                    <h2 className="text-lg font-bold">بیشتر بشناسش</h2>

                    <p className="mt-1 text-xs text-white/80">
                      کشف دنیای {title} با کمک هوش مصنوعی
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setIsAIOpen(false)}
                  className="rounded-xl bg-white/10 p-2.5 text-white transition-all duration-200 hover:rotate-90 hover:bg-white/20"
                  aria-label="بستن پنجره"
                >
                  ✕
                </button>
              </div>

              <div className="relative mt-5 flex items-center gap-2 text-xs text-white/80">
                <span className="h-1.5 w-1.5 rounded-full bg-[#A8FFE9]" />
                <span>دستیار هوشمند آموزشی آکادمی بحر</span>
              </div>
            </div>
            {/* AI Content */}
            {/* AI Content */}
            <div className="min-h-[250px] max-h-[60vh] overflow-y-auto rounded-2xl border border-[#E2F1ED] bg-gradient-to-br from-[#F8FCFA] to-[#EFF8F5] p-5 sm:p-6">
              <h3 className="mb-4 flex items-center gap-2 text-lg font-extrabold text-[#006F61] sm:text-xl">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#DDF3EC] text-base">
                  ✨
                </span>
                با {title} بیشتر آشنا شو!
              </h3>
              {!isAILoading && !aiError && aiContent && (
                <div className="mb-5 flex justify-start border-b border-[#DCEDE7] pb-4">
                  <TextToSpeech text={aiContent} />
                </div>
              )}

              {isAILoading ? (
                <div className="flex flex-col items-center justify-center gap-4 py-12">
                  <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#D1EAE5] border-t-[#008C78]" />

                  <p className="text-sm text-[#848484]">
                    هوش مصنوعی در حال آماده‌کردن مطالب جذاب برای شماست...
                  </p>
                </div>
              ) : aiError ? (
                <div className="flex flex-col items-center gap-4 py-8">
                  <p className="text-sm text-red-500">{aiError}</p>

                  <button
                    onClick={handleGenerateAI}
                    className="rounded-xl bg-[#008C78] px-5 py-2 text-sm text-white transition hover:bg-[#007565]"
                  >
                    تلاش مجدد
                  </button>
                </div>
              ) : (
                <div className="whitespace-pre-line text-sm leading-9 text-[#555]">
                  {aiContent}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CourseDescribtion;
