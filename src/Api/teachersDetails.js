import axios from "./axios";

export const getTeacherDetails = async (teacherId) => {
  const response = await axios.get(
    "/Home/GetTeacherDetails",
    {
      params: {
        TeacherId: teacherId,
      },
    },
  );

  return response.data;
};