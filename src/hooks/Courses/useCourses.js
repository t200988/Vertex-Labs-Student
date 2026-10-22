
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
  query,
  startDate,
  endDate,
],

queryFn: () =>
  getCourses(pageNumber, rowsOfPage, query, startDate, endDate),
  });
};

export default useCourses;
