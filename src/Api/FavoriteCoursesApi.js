// for Dashboard 
import api from "./axios";

const getFavoriteCourses = async () => {
  const response = await api.get("/SharePanel/GetMyFavoriteCourses");
  return response.data;
};

export default getFavoriteCourses;