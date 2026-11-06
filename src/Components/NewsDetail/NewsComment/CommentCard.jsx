import { Avatar, Card } from "@heroui/react";
import { ThumbsUp, ThumbsDown, Reply } from "lucide-react";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  addCourseCommentLike,
  addCourseCommentDislike,
  deleteCourseCommentLike,
} from "../../../Api/courseComments";
import {
  getNewsReplyComments,
  addNewsReplyComment,
} from "../../../Api/newsComments";
import { useFormik } from "formik";
import * as Yup from "yup";

const replyValidationSchema = Yup.object({
  replyTitle: Yup.string().trim().required("وارد کردن عنوان پاسخ الزامی است"),

  replyText: Yup.string().trim().required("وارد کردن متن پاسخ الزامی است"),
});
const CommentCard = ({
  newsId,
  courseId,
  commentId,
  name,
  date,
  title,
  text,
  likeCount,
  dislikeCount,
  isLiked,
  isDisliked,
}) => {
  const queryClient = useQueryClient();

  const [showReply, setShowReply] = useState(false);

  const replyMutation = useMutation({
    mutationFn: (replyData) => {
      console.log("Sending News Reply:", replyData);
      return addNewsReplyComment(replyData);
    },

    onSuccess: (data) => {
      console.log("News Reply Success:", data);
      toast.success("پاسخ شما با موفقیت ثبت شد.");
      queryClient.invalidateQueries({
        queryKey: ["newsReplyComments", commentId],
      });

      queryClient.invalidateQueries({
        queryKey: ["newsComments", newsId],
      });
    },

    onError: (error) => {
      toast.error(
        error?.response?.data?.message || "ثبت پاسخ با مشکل مواجه شد.",
      );
    },
  });

  const formik = useFormik({
    initialValues: {
      replyTitle: "",
      replyText: "",
    },

    validationSchema: replyValidationSchema,

    onSubmit: async (values, { resetForm }) => {
      try {
        await replyMutation.mutateAsync({
          newsId,
          userIpAddress: "127.0.0.1",
          title: values.replyTitle.trim(),
          describe: values.replyText.trim(),
          userId: Number(localStorage.getItem("id")),
          parentId: commentId,
        });

        resetForm();
        setShowReply(false);
      } catch (error) {
        // بلزبللابلا
      }
    },
  });

  const likeMutation = useMutation({
    mutationFn: () => addCourseCommentLike(commentId),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["courseComments", courseId],
      });
    },
  });

  const deleteLikeMutation = useMutation({
    mutationFn: () => deleteCourseCommentLike(commentId),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["courseComments", courseId],
      });
    },
  });
  const handleLike = () => {
    if (isLiked) {
      deleteLikeMutation.mutate();
    } else {
      likeMutation.mutate();
    }
  };

  const dislikeMutation = useMutation({
    mutationFn: () => addCourseCommentDislike(commentId),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["courseComments", courseId],
      });
    },
  });

  const {
    data: repliesData,
    isPending: repliesLoading,
    isError: repliesError,
  } = useQuery({
    queryKey: ["newsReplyComments", commentId],
    queryFn: () => getNewsReplyComments(commentId),
    enabled: !!commentId,
    staleTime: 60000,
  });

  return (
    <Card className="w-full border border-gray-200 shadow-none">
      <Card.Content>
        <div dir="rtl" className="flex items-start gap-4 p-3">
          <Avatar name="علی محمدی" size="md" className="shrink-0" />

          <div className="flex-1">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-[#353535]">{name}</h3>

              <span className="text-sm text-gray-400">{date}</span>
            </div>
            {title && (
              <h4 className="mt-3 font-semibold text-[#008C78]">{title}</h4>
            )}
            <p className="mt-4 text-sm leading-7 text-gray-600">{text}</p>
            <div className="mt-5 flex items-center gap-5">
              <button
                onClick={handleLike}
                disabled={
                  likeMutation.isPending ||
                  deleteLikeMutation.isPending ||
                  dislikeMutation.isPending
                }
                className={`flex items-center gap-2 transition-colors ${
                  isLiked ? "text-[#008C78]" : "text-gray-500"
                }`}
              >
                <ThumbsUp size={20} fill={isLiked ? "#008C78" : "none"} />
                <span>{likeCount}</span>
              </button>

              <button
                onClick={() => dislikeMutation.mutate()}
                disabled={likeMutation.isPending || dislikeMutation.isPending}
                className={`flex items-center gap-2 transition-colors ${
                  isDisliked ? "text-[#cc0808]" : "text-gray-500"
                }`}
              >
                <ThumbsDown size={20} fill={isDisliked ? "#cc0808" : "none"} />
                <span>{dislikeCount}</span>
              </button>
              {showReply && (
                <form onSubmit={formik.handleSubmit} className="mt-5">
                  <input
                    type="text"
                    name="replyTitle"
                    value={formik.values.replyTitle}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    placeholder="عنوان پاسخ خود را بنویسید..."
                    className={`mb-1 w-full rounded-xl border bg-[#f0f1f3] p-4 outline-none ${
                      formik.touched.replyTitle && formik.errors.replyTitle
                        ? "border-red-500"
                        : "border-gray-200 focus:border-[#008C78]"
                    }`}
                  />
                  {formik.touched.replyTitle && formik.errors.replyTitle && (
                    <p className="mb-3 text-sm text-red-500">
                      {formik.errors.replyTitle}
                    </p>
                  )}
                  <textarea
                    name="replyText"
                    value={formik.values.replyText}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    placeholder="پاسخ خود را بنویسید..."
                    rows={3}
                    className={`w-full rounded-xl border bg-[#f0f1f3] p-4 outline-none ${
                      formik.touched.replyText && formik.errors.replyText
                        ? "border-red-500"
                        : "border-gray-200 focus:border-[#008C78]"
                    }`}
                  />
                  {formik.touched.replyText && formik.errors.replyText && (
                    <p className="mt-1 text-sm text-red-500">
                      {formik.errors.replyText}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={replyMutation.isPending || formik.isSubmitting}
                    className="mt-3 rounded-xl bg-[#008C78] px-6 py-2 text-white disabled:opacity-50"
                  >
                    {replyMutation.isPending ? "در حال ثبت..." : "ثبت پاسخ"}
                  </button>
                </form>
              )}
              {repliesData?.length > 0 && (
                <div className="mt-5 space-y-3 border-r-2 border-[#008C78] pr-4">
                  {repliesData.map((reply) => (
                    <div key={reply.id} className="rounded-xl bg-[#f0f1f3] p-4">
                      <h4 className="mb-2 font-semibold text-[#008C78]">
                        {reply.title}
                      </h4>

                      <p className="text-sm leading-7 text-gray-700">
                        {reply.describe}
                      </p>
                    </div>
                  ))}
                </div>
              )}
              <button
                type="button"
                onClick={() => setShowReply(!showReply)}
                className="flex items-center gap-2 text-[#008C78]"
              >
                <Reply size={18} />
                <span>پاسخ</span>
              </button>
            </div>
          </div>
        </div>
      </Card.Content>
    </Card>
  );
};

export default CommentCard;
