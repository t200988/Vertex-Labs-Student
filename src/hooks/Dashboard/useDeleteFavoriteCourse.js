
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteFavoriteCourse } from "../../Api/CourseFavoriteApi";
import { toast } from "sonner";

export const useDeleteFavoriteCourse = () => {
  const queryClient = useQueryClient();
  const queryKey = ["myFavoriteCourses"];

  return useMutation({
    mutationFn: deleteFavoriteCourse,

    onMutate: async (favoriteId) => {
  console.log("ID sent to mutation:", favoriteId);

  await queryClient.cancelQueries({ queryKey });

  const previousFavorites = queryClient.getQueryData(queryKey);

  console.log("Previous favorites:", previousFavorites);

  queryClient.setQueryData(queryKey, (oldFavorites) => {
    console.log("Old favorites:", oldFavorites);

    if (!Array.isArray(oldFavorites)) return oldFavorites;

    return oldFavorites.filter(
      (favorite) => favorite.id !== favoriteId,
    );
  });

  return { previousFavorites };
},

    onSuccess: (response, favoriteId, context) => {
      console.log("Delete response:", response);
      if (response?.success) {
        toast.success("دوره از علاقه‌مندی‌های شما حذف شد");
      } else {
        if (context?.previousFavorites !== undefined) {
          queryClient.setQueryData(
            queryKey,
            context.previousFavorites,
          );
        }

        toast.error("حذف دوره از علاقه‌مندی‌ها ناموفق بود!");
      }
    },

    onError: (error, favoriteId, context) => {
      if (context?.previousFavorites !== undefined) {
        queryClient.setQueryData(
          queryKey,
          context.previousFavorites,
        );
      }

      toast.error("حذف دوره از علاقه‌مندی‌ها ناموفق بود!");
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey });
    },
  });
};
