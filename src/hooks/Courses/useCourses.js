
import { useQuery } from "@tanstack/react-query";
import getCourses from "../../Api/courseApi";

const useCourses = (
  pageNumber,
  rowsOfPage,
  query = "",
  startDate = "",
  endDate = ""
) => {
  return useQuery({
  queryKey: [
  "courses",
  pageNumber,
  rowsOfPage,
  query.trim(),
  startDate,
  endDate,
],

queryFn: () =>
 getCourses(pageNumber, rowsOfPage, query.trim(), startDate, endDate)
  });
};

export default useCourses;
