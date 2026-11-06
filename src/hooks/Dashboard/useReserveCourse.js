
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { reserveCourse } from "../../Api/CourseReserveApi";

const useReserveCourse = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: reserveCourse,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["myCourseReservations"],
      });
    },
  });
};

export default useReserveCourse;
