import api from "./axios";

export const getMyCourseComments = async () => {
  const response = await api.get(
    "/SharePanel/GetMyCoursesComments"
  );

  return response.data.myCommentsDtos ?? [];
};