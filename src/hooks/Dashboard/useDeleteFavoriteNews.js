import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteFavoriteNews } from "../../Api/NewsFavoriteApi";
import { toast } from "sonner";

export const useDeleteFavoriteNews = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteFavoriteNews,

    onSuccess: (response) => {
      if (response.success) {
       

        toast.success("خبر از علاقه‌مندی‌های شما حذف شد");
      } else {
        toast.error("حذف خبر از علاقه‌مندی‌ها ناموفق بود!");
      }
    },

    onError: () => {
      toast.error("حذف خبر از علاقه‌مندی‌ها ناموفق بود!");
    },
    onSettled: () => {
      queryClient.invalidateQueries({
      queryKey: ["myFavoriteNews"],
    });
},
  });
};