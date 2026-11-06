
import { useQuery } from "@tanstack/react-query";
import { getMyFavoriteCourses } from "../../Api/CourseFavoriteApi";

export const useMyFavoriteCourses = () => {
  return useQuery({
    queryKey: ["myFavoriteCourses"],
    queryFn: getMyFavoriteCourses,
    staleTime: 60000,
  });
};
