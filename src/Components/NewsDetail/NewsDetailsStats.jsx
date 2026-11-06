import { ThumbsUp, ThumbsDown } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import {
  addNewsLike,
  addNewsDisLike,
  deleteNewsLike,
} from "../../Api/NewsDetailApi";

const NewsInformation = ({ state1, state2, state3, newsId, data }) => {
  const queryClient = useQueryClient();

  const reaction = data?.currentUserIsLike
    ? "like"
    : data?.currentUserIsDissLike
      ? "dislike"
      : null;

  const likeMutation = useMutation({
    mutationFn: () => addNewsLike(newsId),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["newsDetail", newsId],
      });
    },
  });

  const dislikeMutation = useMutation({
    mutationFn: () => addNewsDisLike(newsId),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["newsDetail", newsId],
      });
    },
  });

  const deleteLikeMutation = useMutation({
    mutationFn: () => deleteNewsLike(data?.likeId),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["newsDetail", newsId],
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

  const isPending =
    likeMutation.isPending ||
    dislikeMutation.isPending ||
    deleteLikeMutation.isPending;

  return (
    <div dir="rtl" className="flex w-full items-center justify-between">
      <div className="flex gap-2">
        <div className="px-3 py-2 text-gray-900 rounded-full border border-gray-400">
          {state1}
        </div>
        <div className="px-3 py-2 text-gray-900 rounded-full">{state2}</div>
        <div className="px-3 py-2 text-gray-900 rounded-full">{state3}</div>
      </div>

      <div className="mr-auto flex gap-2">
        <button
          disabled={isPending}
          type="button"
          onClick={() => handleReaction("dislike")}
          className={`min-w-18 cursor-pointer px-3 py-2 flex gap-2 items-center rounded-full transition-colors duration-200 ${
            reaction === "dislike"
              ? "bg-[#008C78] text-white"
              : "bg-gray-300 text-gray-950"
          }`}
        >
          {data?.currentDissLikeCount ?? 0}
          <ThumbsDown
            fill={reaction === "dislike" ? "white" : "none"}
            color={reaction === "dislike" ? "white" : "black"}
          />
        </button>

        <button
          disabled={isPending}
          type="button"
          onClick={() => handleReaction("like")}
          className={`min-w-18 cursor-pointer px-3 py-2 flex gap-2 items-center rounded-full transition-colors duration-200 ${
            reaction === "like"
              ? "bg-[#008C78] text-white"
              : "bg-gray-300 text-gray-950"
          }`}
        >
          {data?.currentLikeCount ?? 0}
          <ThumbsUp
            fill={reaction === "like" ? "white" : "none"}
            color={reaction === "like" ? "white" : "black"}
          />
        </button>
      </div>
    </div>
  );
};

export default NewsInformation;
