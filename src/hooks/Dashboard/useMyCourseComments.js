import { useQuery } from "@tanstack/react-query";
import { getMyCourseComments } from "../../Api/MyCourseCommentsApi";

export const useMyCourseComments = () => {
  return useQuery({
    queryKey: ["myCourseComments"],
    queryFn: getMyCourseComments,
    staleTime: 60000,
  });
};