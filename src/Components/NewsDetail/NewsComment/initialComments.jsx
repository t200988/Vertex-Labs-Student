import { useState } from "react";
import CommentItem from "./CommentItem";

const initialComments = [
  {
    id: 1,
    name: "ادوارد جانسون",
    avatar: "/images/avatar1.png",
    date: "۱۴ خرداد ۱۴۰۴",
    title: "دوره بسیار عالی",
    text: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و طراحی گرافیک است.",
    likes: 200,
    dislikes: 200,
    replies: 0,
  },
  {
    id: 2,
    name: "دیوید",
    avatar: "/images/avatar2.png",
    date: "۱۴ خرداد ۱۴۰۴",
    title: "دوره بسیار عالی",
    text: "محتوای دوره خیلی خوب بود و مطالب به شکل ساده توضیح داده شده بودند.",
    likes: 200,
    dislikes: 200,
    replies: 0,
  },
];

const Comments = () => {
  const [comments, setComments] = useState(initialComments);
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() || !text.trim()) return;

    const newComment = {
      id: Date.now(),
      name: "کاربر جدید",
      avatar: "/images/default-avatar.png",
      date: new Date().toLocaleDateString("fa-IR"),
      title,
      text,
      likes: 0,
      dislikes: 0,
      replies: 0,
    };

    setComments((prev) => [newComment, ...prev]);
    setTitle("");
    setText("");
  };

  return (
    <section
      className="w-full min-w-0 rounded-3xl bg-white p-[clamp(16px,3vw,32px)]"
      dir="rtl"
    >
      {/* عنوان بخش */}
      <div className="mb-8 flex items-center gap-3">
        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gray-100 text-xs">
          {comments.length}
        </span>

        <h2 className="text-[clamp(16px,1.8vw,20px)] font-bold">همه‌ی نظرات</h2>
      </div>

      {/* فرم ثبت دیدگاه */}
      <form onSubmit={handleSubmit} className="mb-10">
        <label className="mb-4 block text-sm font-bold">عنوان دیدگاه</label>

        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="عنوان دیدگاه خود را بنویسید"
          className="mb-6 w-full rounded-full bg-gray-100 px-5 py-4 text-[clamp(12px,1.2vw,14px)] outline-none focus:ring-1 focus:ring-teal-600"
        />

        <label className="mb-4 block text-sm font-bold">متن دیدگاه</label>

        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="متن دیدگاه خود را بنویسید"
          rows={5}
          className="w-full resize-y rounded-2xl bg-gray-100 px-5 py-4 text-[clamp(12px,1.2vw,14px)] leading-7 outline-none focus:ring-1 focus:ring-teal-600"
        />

        <button
          type="submit"
          className="mt-4 rounded-lg bg-teal-600 px-[clamp(16px,2vw,24px)] py-2 text-sm text-white transition hover:bg-teal-700"
        >
          ثبت دیدگاه
        </button>
      </form>

      {/* فهرست دیدگاه‌ها */}
      <div className="w-full min-w-0">
        {comments.map((comment) => (
          <CommentItem key={comment.id} comment={comment} />
        ))}
      </div>
    </section>
  );
};

export default Comments;
