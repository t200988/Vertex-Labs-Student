import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addFavoriteCourse } from "../../Api/CourseFavoriteApi";
import { toast } from "sonner";

export const useAddFavoriteCourse = () => {
  const queryClient = useQueryClient();
  const queryKey = ["myFavoriteCourses"];

  return useMutation({
    mutationFn: addFavoriteCourse,

    onMutate: async (courseId) => {
      await queryClient.cancelQueries({ queryKey });

      const previousFavorites = queryClient.getQueryData(queryKey) ?? [];

      const alreadyExists = previousFavorites.some(
        (item) => item.courseId === courseId,
      );

      if (!alreadyExists) {
        queryClient.setQueryData(queryKey, [
          ...previousFavorites,
          {
            id: `temp-${courseId}`,
            courseId,
          },
        ]);
      }

      return { previousFavorites };
    },

    onSuccess: (response, courseId, context) => {
      if (response.success) {
        toast.success("دوره به علاقه‌مندی‌های شما اضافه شد ❤️");
      } else {
        queryClient.setQueryData(queryKey, context.previousFavorites);
        toast.error("افزودن دوره به علاقه‌مندی‌ها ناموفق بود!");
      }
    },

    onError: (error, courseId, context) => {
      if (context?.previousFavorites) {
        queryClient.setQueryData(queryKey, context.previousFavorites);
      }

      toast.error("افزودن دوره به علاقه‌مندی‌ها ناموفق بود!");
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey });
    },
  });
};