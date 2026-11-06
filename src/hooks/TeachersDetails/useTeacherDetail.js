import { useQuery } from "@tanstack/react-query";
import { getTeacherDetails } from "../../Api/teachersDetails";

const useTeacherDetail = (teacherId) => {
  return useQuery({
    queryKey: ["teacherDetail", teacherId],
    queryFn: () => getTeacherDetails(teacherId),
    enabled: Boolean(teacherId),
    staleTime: 60000,
  });
};

export default useTeacherDetail;