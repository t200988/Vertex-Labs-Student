import TextToSpeech from "../Common/TextToSpeech";
const NewsDetailsInfo = ({ news }) => {
  let content = { blocks: [] };
  let plainText = "";

  try {
    const parsed = JSON.parse(news?.describe || "");

    if (Array.isArray(parsed?.blocks)) {
      content = parsed;
    } else {
      plainText = news?.describe || "";
    }
  } catch {
    plainText = news?.describe || "";
  }

  const readableText = plainText
  ? plainText
  : content.blocks
      .filter((block) =>
        ["header", "paragraph", "list", "quote"].includes(block.type)
      )
      .map((block) => {
        if (block.type === "list") {
          return block.data.items
            ?.map((item) =>
              typeof item === "string" ? item : item.content
            )
            .join(". ");
        }

        return block.data.text;
      })
      .filter(Boolean)
      .join(". ");

  return (
    <div className="w-full min-w-0">
      {readableText && (
  <div className="mb-5">
    <TextToSpeech text={readableText} />
  </div>
)}
      {/* نمایش متن ساده */}
      {plainText && (
        <p className="mt-5 whitespace-pre-line text-[clamp(13px,1.2vw,15px)] leading-8 text-[#757474]">
          {plainText}
        </p>
      )}

      {/* نمایش پیام در صورت نبود محتوا */}
      {content.blocks.length === 0 && !plainText && (
        <p className="mt-5 text-center text-gray-500">
          محتوایی برای این خبر ثبت نشده است.
        </p>
      )}

      {/* نمایش محتوای Editor.js */}
      {content.blocks.map((block) => (
        <div key={block.id}>
          {block.type === "header" && (
            <h2 className="mt-8 text-[clamp(18px,2vw,24px)] font-bold leading-relaxed text-[#1E1E1E]">
              {block.data.text}
            </h2>
          )}

          {block.type === "paragraph" && (
            <p className="mt-5 text-[clamp(13px,1.2vw,15px)] leading-8 text-[#757474]">
              {block.data.text}
            </p>
          )}

          {block.type === "list" && (
            <ul className="mt-5 list-disc space-y-3 pr-6 text-[clamp(13px,1.2vw,15px)] leading-8 text-[#757474]">
              {block.data.items?.map((item, index) => (
                <li key={index}>
                  {typeof item === "string" ? item : item.content}
                </li>
              ))}
            </ul>
          )}

          {block.type === "quote" && (
            <blockquote className="mt-6 border-r-4 border-gray-300 pr-4">
              <p className="text-[clamp(13px,1.2vw,15px)] leading-8 text-[#555]">
                {block.data.text}
              </p>

              {block.data.caption && (
                <span className="mt-3 block text-sm text-gray-500">
                  {block.data.caption}
                </span>
              )}
            </blockquote>
          )}
        </div>
      ))}
    </div>
  );
};

export default NewsDetailsInfo;
