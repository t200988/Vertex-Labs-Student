import { useQuery } from "@tanstack/react-query";
import { getMyNewsComments } from "../../Api/newsComments";

export const useMyNewsComments = () => {
  return useQuery({
    queryKey: ["myNewsComments"],
    queryFn: getMyNewsComments,
    staleTime: 60000,
  });
};