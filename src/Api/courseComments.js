
import api from "./axios";

// دریافت کامنت‌های یک دوره
export const getCourseComments = async (courseId) => {
  const response = await api.get(
    `/Course/GetCourseCommnets/${courseId}`
  );

  return response.data;
};

// دریافت پاسخ‌های یک کامنت
export const getCourseReplyComments = async (courseId, commentId) => {
  const response = await api.get(
    `/Course/GetCourseReplyCommnets/${courseId}/${commentId}`
  );

  return response.data;
};

// ثبت کامنت جدید
export const addCourseComment = async ({
  courseId,
  title,
  describe,
}) => {
  const formData = new FormData();

  formData.append("CourseId", courseId);
  formData.append("Title", title);
  formData.append("Describe", describe);

  const response = await api.post(
    "/Course/AddCommentCourse",
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return response.data;
};

// ثبت لایک
export const addCourseCommentLike = async (commentId) => {
  const response = await api.post(
    `/Course/AddCourseCommentLike?CourseCommandId=${commentId}`
  );

  return response.data;
};

// ثبت دیسلایک
export const addCourseCommentDislike = async (commentId) => {
  const response = await api.post(
    `/Course/AddCourseCommentDissLike?CourseCommandId=${commentId}`
  );

  return response.data;
};

export const deleteCourseCommentLike = async (commentId) => {
  const response = await api.delete(
    `/Course/DeleteCourseCommentLike`,
    {
      params: {
        CourseCommandId: commentId,
      },
    }
  );

  return response.data;
};

export const addCourseReplyComment = async ({
  commentId,
  courseId,
  title,
  describe,
}) => {
  const formData = new FormData();

  formData.append("CommentId", commentId);
  formData.append("CourseId", courseId);
  formData.append("Title", title);
  formData.append("Describe", describe);

  const response = await api.post(
    "/Course/AddReplyCourseComment",
    formData
  );

  return response.data;
};

export const deleteCourseComment = async (commentId) => {
  const response = await api.delete(
    "/Course/DeleteCourseComment",
    {
      params: {
        CourseCommandId: commentId,
      },
    }
  );

  return response.data;
};