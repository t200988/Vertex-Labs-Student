
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addFavoriteNews } from "../../Api/NewsFavoriteApi";
import { toast } from "sonner";

export const useAddFavoriteNews = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: addFavoriteNews,

    onSuccess: (response) => {
      if (response.success) {
        queryClient.invalidateQueries({
          queryKey: ["myFavoriteNews"],
        });
        toast.success("خبر به علاقه‌مندی‌های شما اضافه شد ❤️");
      }
    },
    onError: () => {
  toast.error("افزودن خبر به علاقه‌مندی‌ها ناموفق بود!");
},
  });
};
