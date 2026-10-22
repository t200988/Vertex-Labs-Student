
import Axios from "./axios";

export const getNewsById = async (id) => {
  const response = await Axios.get(`/News/${id}`);
  return response.data;
};
