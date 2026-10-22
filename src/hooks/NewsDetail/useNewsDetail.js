
import { useQuery } from "@tanstack/react-query";
import { getNewsById } from "../../Api/NewsDetailApi";

const useNewsDetail = (id) => {
  return useQuery({
    queryKey: ["newsDetail", id],
    queryFn: () => getNewsById(id),
    enabled: Boolean(id),
  });
};

export default useNewsDetail;
