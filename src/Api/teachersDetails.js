import axios from "axios";

export const getTeacherDetails = async (teacherId) => {
  const response = await axios.get(
    "http://87.107.2.216:3001/Home/GetTeacherDetails",
    {
      params: {
        TeacherId: teacherId,
      },
    },
  );

  return response.data;
};