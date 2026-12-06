import { useQueries } from "@tanstack/react-query";
import { getCourseDetail } from "../../Api/courseDetails";

const useCompareCourses = (courseIds) => {
  return useQueries({
    queries: courseIds.map((courseId) => ({
      queryKey: ["courseDetail", courseId],
      queryFn: () => getCourseDetail(courseId),
      enabled: Boolean(courseId),
      staleTime: 60000,
    })),
  });
};

export default useCompareCourses;