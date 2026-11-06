import CommentForm from "./CourseComment/CommentForm";
import CommentCard from "./CourseComment/CommentCard";
import { useQuery } from "@tanstack/react-query";
import { getCourseComments } from "../../Api/courseComments";
import useAddCourseComment from "../../hooks/Dashboard/useAddCourseComment";
import { useState } from "react";

const CourseCommentsSkeleton = () => {
  return (
    <section dir="rtl" className="w-full rounded-2xl bg-white p-6">
      {/* عنوان بخش */}
      <div className="mb-6 h-6 w-32 rounded-md skeleton-shimmer" />

      {/* فرم ثبت نظر */}
      <div className="mb-6 space-y-4">
        <div className="h-5 w-28 rounded-md skeleton-shimmer" />
        <div className="h-12 w-full rounded-xl skeleton-shimmer" />
        <div className="h-32 w-full rounded-xl skeleton-shimmer" />
        <div className="h-12 w-32 rounded-xl skeleton-shimmer" />
      </div>

      {/* کارت‌های نظرات */}
      {[1, 2, 3].map((item) => (
        <div key={item} className="mb-5 rounded-xl border border-gray-100 p-5">
          <div className="mb-4 flex items-center gap-3">
            <div className="h-12 w-12 rounded-full skeleton-shimmer" />
            <div className="space-y-2">
              <div className="h-4 w-24 rounded-md skeleton-shimmer" />
              <div className="h-3 w-20 rounded-md skeleton-shimmer" />
            </div>
          </div>

          <div className="mb-3 h-5 w-40 rounded-md skeleton-shimmer" />

          <div className="space-y-2">
            <div className="h-3 w-full rounded-md skeleton-shimmer" />
            <div className="h-3 w-4/5 rounded-md skeleton-shimmer" />
          </div>
        </div>
      ))}
    </section>
  );
};
const CourseReviews = ({ courseId }) => {
  const addCommentMutation = useAddCourseComment();

  const handleAddComment = async (commentData) => {
    return await addCommentMutation.mutateAsync({
      courseId,
      title: commentData.title,
      describe: commentData.describe,
    });
  };
  const [visibleComments, setVisibleComments] = useState(3);
  const { data, isPending, isError, refetch, isFetching } = useQuery({
    queryKey: ["courseComments", courseId],
    queryFn: () => getCourseComments(courseId),
    enabled: !!courseId,
    staleTime: 60000,
  });

  if (isPending) return <CourseCommentsSkeleton />;

  if (isError) {
    return (
      <section
        dir="rtl"
        className="flex w-full flex-col items-center gap-3 rounded-2xl bg-white p-8 text-center"
      >
        <h3 className="text-lg font-bold text-red-500">
          دریافت نظرات با مشکل مواجه شد!
        </h3>

        <p className="text-sm text-gray-500">
          لطفاً اتصال اینترنت خود را بررسی کنید.
        </p>

        <button
          onClick={() => refetch()}
          disabled={isFetching}
          className="rounded-xl bg-[#008C78] px-6 py-3 text-white disabled:opacity-50"
        >
          {isFetching ? "در حال تلاش..." : "تلاش مجدد"}
        </button>
      </section>
    );
  }

  const comments = Array.isArray(data) ? data : [];
  const displayedComments = comments.slice(0, visibleComments);

  console.log("Course Comments Data:", data);
  console.log("Current Course ID:", courseId);
  console.log("Comments from API:", data);

  return (
    <section dir="rtl" className="w-full rounded-2xl bg-white p-6">
      <h2 className="mb-6 text-lg font-bold text-[#1E1E1E]">همه‌ی نظرات</h2>

      <h2 className="mb-6 text-lg font-bold text-subtitle text-[#1E1E1E]">
        عنوان دیدگاه
      </h2>

      <CommentForm
        onAddComment={handleAddComment}
        isLoading={addCommentMutation.isPending}
      />

      <div className="mt-8">
        {comments.length === 0 ? (
          <p className="py-6 text-center text-gray-500">
            هنوز نظری ثبت نشده است
          </p>
        ) : (
          displayedComments.map((item) => {
            console.log("Comment Item:", item);

            return (
              <CommentCard
                key={item.id}
                courseId={courseId}
                commentId={item.id}
                name={item.author}
                date={item.insertDate}
                title={item.title}
                text={item.describe}
                likeCount={item.likeCount}
                dislikeCount={item.disslikeCount}
                isLiked={item.currentUserIsLike}
                isDisliked={item.currentUserIsDissLike}
              />
            );
          })
        )}
        {comments.length > 3 && (
          <div className="mt-6 flex justify-center gap-3">
            {visibleComments < comments.length && (
              <button
                type="button"
                onClick={() => setVisibleComments((prev) => prev + 3)}
                className="rounded-xl cursor-pointer border border-[#008C78] px-8 py-3 text-sm font-semibold text-[#008C78] transition hover:bg-[#008C78] hover:text-white"
              >
                نمایش بیشتر
              </button>
            )}

            {visibleComments > 3 && (
              <button
                type="button"
                onClick={() => setVisibleComments(3)}
                className="rounded-xl cursor-pointer border border-gray-300 px-8 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-100"
              >
                نمایش کمتر
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default CourseReviews;
