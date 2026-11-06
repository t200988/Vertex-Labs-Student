
import api from "./axios";

export const getMyCourseReservations = async () => {
  const response = await api.get("/SharePanel/GetMyCoursesReserve");
  return response.data;
};

export const reserveCourse = async (courseId) => {
  const response = await api.post("/CourseReserve/ReserveAdd", {
    courseId: courseId,
  });

  return response.data;
};

export const deleteCourseReservation = async (id) => {
  const response = await api.delete("/CourseReserve", {
    data: { id },
  });

  return response.data;
};
