import { useMutation } from "@tanstack/react-query";
import {
  addCourseLike,
  addCourseDisLike,
  deleteCourseLike,
} from "../../Api/courseDetails";
import { ThumbsUp, ThumbsDown } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";

const CourseInformation = ({ courseId, data }) => {
  const reaction = data?.userIsLiked
    ? "like"
    : data?.userIsDissLike
      ? "dislike"
      : null;

  const queryClient = useQueryClient();

  const likeMutation = useMutation({
    mutationFn: () => addCourseLike(courseId),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["courseDetail", courseId],
      });
    },
  });
  const dislikeMutation = useMutation({
    mutationFn: () => addCourseDisLike(courseId),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["courseDetail", courseId],
      });
    },
  });

  const deleteLikeMutation = useMutation({
    mutationFn: () => deleteCourseLike(data?.userLikeId),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["courseDetail", courseId],
      });
    },
  });

  const handleReaction = (type) => {
    if (type === "like") {
      if (reaction === "like") {
        deleteLikeMutation.mutate();
      } else {
        likeMutation.mutate();
      }
    } else {
      dislikeMutation.mutate();
    }
  };

  return (
    <div dir="rtl" className="flex">
      <div className="flex gap-2">
        <div className="px-3 py-2 text-gray-900 rounded-full border border-gray-400">
          HTML
        </div>
        <div className="px-3 py-2 text-gray-900 rounded-full border border-gray-400">
          فرانت اند
        </div>
        <div className="px-3 py-2 text-gray-900 rounded-full border border-gray-400">
          W3C
        </div>
      </div>

      <div className="mr-auto flex gap-2">
        <button
          disabled={likeMutation.isPending || dislikeMutation.isPending}
          type="button"
          onClick={() => handleReaction("dislike")}
          className={`px-3 flex gap-2 items-center rounded-full transition-colors duration-200 ${
            reaction === "dislike"
              ? "bg-[#008C78] text-white"
              : "bg-gray-300 text-gray-950"
          }`}
        >
          {data?.dissLikeCount ?? 0}{" "}
          <ThumbsDown
            fill={reaction === "dislike" ? "white" : "none"}
            color={reaction === "dislike" ? "white" : "black"}
          />
        </button>

        <button
          disabled={likeMutation.isPending || dislikeMutation.isPending}
          type="button"
          onClick={() => handleReaction("like")}
          className={`px-3 flex gap-2 items-center rounded-full transition-colors duration-200 ${
            reaction === "like"
              ? "bg-[#008C78] text-white"
              : "bg-gray-300 text-gray-950"
          }`}
        >
          {data?.likeCount ?? 0}
          <ThumbsUp
            fill={reaction === "like" ? "white" : "none"}
            color={reaction === "dislike" ? "white" : "black"}
          />
        </button>
      </div>
    </div>
  );
};

export default CourseInformation;
