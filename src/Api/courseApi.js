
import api from "./axios";

const getCourses = async (
  pageNumber,
  rowsOfPage,
  query = "",
  startDate = "",
  endDate = ""
) => {
  const response = await api.get("http://87.107.2.216:3001/Home/GetCoursesWithPagination", {
    params: {
     PageNumber: pageNumber,
     RowsOfPage: rowsOfPage,
     Query: query.trim() || undefined,
     StartDate: startDate || undefined,
     EndDate: endDate || undefined,
     
},
  });

  return response.data;
};

export default getCourses;
