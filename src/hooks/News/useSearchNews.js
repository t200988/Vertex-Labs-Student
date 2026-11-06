import { useQuery } from "@tanstack/react-query";
import { getNews } from "../../Api/news";

const useSearchNews = (search) => {
  return useQuery({
    queryKey: ["searchNews" , search],
    queryFn: getNews,
    staleTime: 60000,
    select: (data) => {
      const news = data?.news ?? [];
      const searchText = search.trim().toLowerCase();

      if (!searchText) return [];

      return news.filter((item) =>
        item.title?.toLowerCase().includes(searchText),
      );
    },
  });
};

export default useSearchNews;