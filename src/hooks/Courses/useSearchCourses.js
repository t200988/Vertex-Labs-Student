import { useQuery } from "@tanstack/react-query";
import getCourses from "../../Api/courseApi";

const useSearchCourses = (search) => {
  return useQuery({
    queryKey: ["searchCourses", search],
    queryFn: () => getCourses(1, 20, search),
    enabled: search.trim().length > 0,
    staleTime: 60000,

    select: (data) => {
      const courses = data?.courseFilterDtos ?? [];
      const searchText = search.trim().toLowerCase();

      return {
        ...data,
        courseFilterDtos: courses.filter((course) =>
          course.title?.toLowerCase().includes(searchText),
        ),
      };
    },
  });
};

export default useSearchCourses;