
import { useQuery } from "@tanstack/react-query";
import { getMyFavoriteNews } from "../../Api/NewsFavoriteApi";

export const useMyFavoriteNews = () => {
  return useQuery({
    queryKey: ["myFavoriteNews"],
    queryFn: getMyFavoriteNews,
    staleTime: 60000,
  });
};
