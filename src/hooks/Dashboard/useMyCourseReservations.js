
import { useQuery } from "@tanstack/react-query";
import { getMyCourseReservations } from "../../Api/CourseReserveApi";

const useMyCourseReservations = () => {
  return useQuery({
    queryKey: ["myCourseReservations"],
    queryFn: getMyCourseReservations,
  });
};

export default useMyCourseReservations;
