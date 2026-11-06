import { useQuery } from "@tanstack/react-query";
import { getStudentPayments } from "../../Api/CoursePaymentApi";

export const useStudentPayments = (courseId) => {
  return useQuery({
    queryKey: ["studentPayments", courseId],
    queryFn: () => getStudentPayments(courseId),
    staleTime: 60000,
  });
};