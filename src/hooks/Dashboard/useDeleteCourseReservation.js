
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteCourseReservation } from "../../Api/CourseReserveApi";

const useDeleteCourseReservation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteCourseReservation,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["myCourseReservations"],
      });
    },
  });
};

export default useDeleteCourseReservation;
