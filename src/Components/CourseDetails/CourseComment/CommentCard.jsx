import { Avatar, Card } from "@heroui/react";
import { ThumbsUp, ThumbsDown, Reply } from "lucide-react";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import {
  addCourseCommentLike,
  addCourseCommentDislike,
  deleteCourseCommentLike,
  addCourseReplyComment,
  getCourseReplyComments,
} from "../../../Api/courseComments";
const CommentCard = ({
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

  const [replyTitle, setReplyTitle] = useState("");
  const [showReply, setShowReply] = useState(false);
  const [replyText, setReplyText] = useState("");

  const replyMutation = useMutation({
    mutationFn: (replyData) => {
      console.log("Sending reply:", replyData);
      return addCourseReplyComment(replyData);
    },

    onSuccess: (data) => {
      console.log("Reply success:", data);

      setReplyTitle("");
      setReplyText("");
      setShowReply(false);

      queryClient.invalidateQueries({
        queryKey: ["courseReplyComments", courseId, commentId],
      });
    },

    onError: (error) => {
      console.log("Reply error:", error);
      console.log("Response:", error.response?.data);
      console.log("Status:", error.response?.status);
    },
  });
  console.log("Mutation status:", replyMutation.status);
  console.log("Mutation error:", replyMutation.error);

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
    // isPending: repliesLoading,
    // isError: repliesError,
  } = useQuery({
    queryKey: ["courseReplyComments", courseId, commentId],
    queryFn: () => getCourseReplyComments(courseId, commentId),
    enabled: !!courseId && !!commentId,
    staleTime: 60000,
  });

  const handleSubmitReply = () => {
    console.log("Submit clicked");
    console.log("CommentId:", commentId);
    console.log("CourseId:", courseId);
    console.log("Title:", replyTitle);
    console.log("Describe:", replyText);

    if (!replyTitle.trim() || !replyText.trim()) {
      console.log("Inputs are empty");
      return;
    }

    replyMutation.mutate({
      commentId,
      courseId,
      title: replyTitle.trim(),
      describe: replyText.trim(),
    });
  };
  console.log("Course Replies Data:", repliesData);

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
                <div className="mt-5">
                  <input
                    type="text"
                    value={replyTitle}
                    onChange={(e) => setReplyTitle(e.target.value)}
                    placeholder="عنوان پاسخ خود را بنویسید..."
                    className="mb-3 w-full rounded-xl border border-gray-200 bg-[#f0f1f3] p-4 outline-none focus:border-[#008C78]"
                  />
                  <textarea
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    placeholder="پاسخ خود را بنویسید..."
                    rows={3}
                    className="w-full rounded-xl border border-gray-200 bg-[#f0f1f3] p-4 outline-none focus:border-[#008C78]"
                  />

                  <button
                    type="button"
                    onClick={handleSubmitReply}
                    className="mt-3 rounded-xl bg-[#008C78] px-6 py-2 text-white"
                  >
                    ثبت پاسخ
                  </button>
                </div>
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
