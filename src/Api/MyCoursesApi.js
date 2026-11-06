
import api from "./axios";

const getMyCourses = async (pageNumber = 1, rowsOfPage = 10, search = "") => {
    const response = await api.get("/SharePanel/GetMyCourses", {
    params: {
      PageNumber: pageNumber,
      RowsOfPage: rowsOfPage,
      SortingCol: "LastUpdate",
      SortType: "DESC",
      Query: search,
    },
  });

  return response.data;
};

export default getMyCourses;
