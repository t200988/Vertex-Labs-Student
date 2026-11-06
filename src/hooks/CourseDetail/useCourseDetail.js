import { useQuery } from "@tanstack/react-query";
import { getCourseDetail } from "../../Api/courseDetails";

const useCourseDetail = (courseId) => {
  return useQuery({
    queryKey: ["courseDetail", courseId],
    queryFn: () => getCourseDetail(courseId),
    enabled: Boolean(courseId),
    staleTime: 60000,
  });
};

export default useCourseDetail; 