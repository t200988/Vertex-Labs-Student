import api from "./axios";

// دریافت کامنت‌های یک دوره
export const getNewsComments = async (newsId) => {
  const response = await api.get("/News/GetNewsComments", {
    params: {
      NewsId: newsId,
    },
  });

  return response.data;
};


// دریافت پاسخ‌های یک کامنت
export const getNewsReplyComments = async (commentId) => {
  const response = await api.get("/News/GetRepliesComments", {
    params: {
      Id: commentId,
    },
  });

  return response.data;
};

// ثبت پاسخ کامنت خبر
export const addNewsReplyComment = async ({
  newsId,
  userIpAddress,
  title,
  describe,
  userId,
  parentId,
}) => {
  const response = await api.post("/News/CreateNewsReplyComment", {
    newsId,
    userIpAddress,
    title,
    describe,
    userId,
    parentId,
  });

  return response.data;
};

// ثبت کامنت جدید
export const addNewsComment = async ({
  newsId,
  userIpAddress,
  title,
  describe,
  userId,
}) => {
  const response = await api.post("/News/CreateNewsComment", {
    newsId,
    userIpAddress,
    title,
    describe,
    userId,
  });

  return response.data;
};

// ثبت لایک
export const addCourseCommentLike = async (CommentId) => {
  const response = await api.post(
    `/News/CommentLike?CourseCommandId=${CommentId}`,
  );

  return response.data;
};

// // ثبت دیسلایک
// export const addCourseCommentDislike = async (commentId) => {
//   const response = await api.post(
//     `/Course/AddCourseCommentDissLike?CourseCommandId=${commentId}`
//   );

//   return response.data;
// };

export const deleteCourseCommentLike = async (commentId) => {
  const response = await api.delete(`/News/DeleteCommentLikeNews`, {
    params: {
      CourseCommandId: commentId,
    },
  });

  return response.data;
};

export const addCourseReplyComment = async ({
  newsId,
  title,
  describe,
  userIpAddress,
  userId,
  parentId,
}) => {
  const formData = new FormData();

  formData.append("NewsId", newsId);
  formData.append("Title", title);
  formData.append("Describe", describe);
  formData.append("UserIpAddress", userIpAddress);
  formData.append("UserId", userId);
  formData.append("ParentId", parentId);

  const response = await api.post("/News/CreateNewsReplyComment", formData);

  return response.data;
};

export const deleteCourseComment = async (commentId) => {
  const response = await api.delete("/Course/DeleteCourseComment", {
    params: {
      CourseCommandId: commentId,
    },
  });

  return response.data;
};

// دریافت دیدگاه‌های خبری کاربر در پنل
export const getMyNewsComments = async () => {
  const response = await api.get("/SharePanel/GetMyNewsComments");

  return response.data.myNewsCommetDtos;
};