import { useQuery } from "@tanstack/react-query";
import { getNewsDetail } from "../../Api/NewsDetailApi";

const useNewsDetail = (newsId) => {
  return useQuery({
    queryKey: ["newsDetail", newsId],
    queryFn: () => getNewsDetail(newsId),
    enabled: Boolean(newsId),
    staleTime: 60000,
  });
};

export default useNewsDetail;