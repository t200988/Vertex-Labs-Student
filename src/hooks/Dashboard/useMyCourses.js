import { useQuery } from "@tanstack/react-query";
import getMyCourses from "../../Api/MyCoursesApi";

const useMyCourses = (pageNumber = 1, rowsOfPage = 10, search = "") => {
  return useQuery({
    queryKey: ["myCourses", pageNumber, rowsOfPage, search],
    queryFn: () => getMyCourses(pageNumber, rowsOfPage, search),
  });
};

export default useMyCourses;
