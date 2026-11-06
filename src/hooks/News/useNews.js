import { useQuery } from "@tanstack/react-query";
import { getNews } from "../../Api/news";

const useNews = () => {
  return useQuery({
    queryKey: ["news"],
    queryFn: getNews,
    staleTime: 60000,
  });
};

export default useNews;