import api from "./axios";

export const getTeacherDetails = async (teacherId) => {
  const response = await api.get(
    "/Home/GetTeacherDetails",
    {
      params: {
        TeacherId: teacherId,
      },
    },
  );

  return response.data;
};