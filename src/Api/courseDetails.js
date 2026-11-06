import axios from "./axios";

export const getCourseDetail = async (courseId) => {
  const response = await axios.get("/Home/GetCourseDetails", {
    params: {
      CourseId: courseId,
    },
  });

  return response.data;
};

export const addCourseLike = async (courseId) => {
  const response = await axios.post(
    "/Course/AddCourseLike",
    "",
    {
      params: {
        CourseId: courseId,
      },
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
    }
  );

  return response.data;
};

export const addCourseDisLike = async (courseId) => {
  const response = await axios.post("/Course/AddCourseDissLike",  "", {
    params: {
      CourseId: courseId,
    },
          headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
  });

  return response.data;
};

export const deleteCourseLike = async (courseLikeId) => {
  const formData = new FormData();

  formData.append("CourseLikeId", courseLikeId);

  const response = await axios.delete("/Course/DeleteCourseLike", {
    data: formData,
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data;
};