
import api from "./axios";



export const addFavoriteCourse = async (courseId) => {
    console.log("Course ID:", courseId);
  const response = await api.post(
    "/Course/AddCourseFavorite",
    {
      courseId: courseId,
    }
  );

  return response.data;
};



export const deleteFavoriteCourse = async (favoriteId) => {
  console.log("Deleting favorite ID:", favoriteId);

  try {
    const response = await api.delete("/Course/DeleteCourseFavorite", {
      data: {
        deleteEntityId: favoriteId,
      },
          headers: {
      "Content-Type": "application/json",
    },
      timeout: 30000,
    });

    console.log("Delete response:", response.data);
    return response.data;
  } catch (error) {
    console.log("Delete error:", {
      message: error.message,
      code: error.code,
      status: error.response?.status,
      data: error.response?.data,
    });

    throw error;
  }
};

export const getMyFavoriteCourses = async () => {
  const response = await api.get("/SharePanel/GetMyFavoriteCourses");

return response.data.favoriteCourseDto ?? [];
};
