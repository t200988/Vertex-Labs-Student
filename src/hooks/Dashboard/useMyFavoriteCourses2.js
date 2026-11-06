import { useQuery } from "@tanstack/react-query";
import getFavoriteCourses from "../../Api/FavoriteCoursesApi";

const useFavoriteCourses2 = () => {
  return useQuery({
    queryKey: ["favoriteCourses"],
    queryFn: getFavoriteCourses,
  });
};

export default useFavoriteCourses2;