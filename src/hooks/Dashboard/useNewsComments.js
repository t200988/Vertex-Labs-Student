import { useQuery } from "@tanstack/react-query";
import { getNewsComments } from "../../Api/newsComments";

export const useNewsComments = (newsId) => {
  return useQuery({
    queryKey: ["newsComments", newsId],
    queryFn: () => getNewsComments(newsId),
    enabled: !!newsId,
    staleTime: 60000,
  });
};