import api from "./axios";

export const getStudentPayments = async (courseId) => {
  const response = await api.get(
    "/CoursePayment/StudentUserPayList",
    {
      params: courseId ? { CourseId: courseId } : {},
    }
  );

  return response.data;
};