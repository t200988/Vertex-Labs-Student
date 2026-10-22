import { ThumbsUp, ThumbsDown, MessageCircle } from "lucide-react";

const CommentItem = ({ comment }) => {
  return (
    <div
      className="w-full min-w-0 border-b border-gray-200 py-[clamp(16px,2vw,20px)]"
      dir="rtl"
    >
      {/* اطلاعات کاربر */}
      <div className="flex items-center gap-3">
        <img
          src={comment.avatar}
          alt={comment.name}
          className="h-[clamp(40px,5vw,48px)] w-[clamp(40px,5vw,48px)] shrink-0 rounded-full object-cover"
        />

        <div className="min-w-0">
          <h3 className="text-[clamp(12px,1.2vw,14px)] font-bold text-gray-900">
            {comment.name}
          </h3>

          <p className="mt-1 text-xs text-gray-400">{comment.date}</p>
        </div>
      </div>

      {/* عنوان و متن دیدگاه */}
      <div className="mt-4 min-w-0">
        <h4 className="text-[clamp(13px,1.2vw,14px)] font-medium leading-7 text-gray-800">
          {comment.title}
        </h4>

        <p className="mt-2 break-words text-[clamp(12px,1.2vw,14px)] leading-7 text-gray-500">
          {comment.text}
        </p>
      </div>

      {/* دکمه‌های تعامل */}
      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-3 text-xs text-gray-700">
        <button type="button" className="flex items-center gap-1">
          <span>{comment.dislikes}</span>
          <ThumbsDown size={16} />
        </button>

        <button type="button" className="flex items-center gap-1">
          <span>{comment.likes}</span>
          <ThumbsUp size={16} />
        </button>

        <button type="button" className="flex items-center gap-1">
          <MessageCircle size={16} />
          <span>{comment.replies} پاسخ</span>
        </button>
      </div>
    </div>
  );
};

export default CommentItem;
