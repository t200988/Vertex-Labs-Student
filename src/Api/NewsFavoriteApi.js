
import api from "./axios";


export const addFavoriteNews = async (newsId) => {
  const response = await api.post(
    "/News/AddFavoriteNews",
    undefined,
    {
      params: { NewsId: newsId },
    }
  );

  return response.data;
};


export const deleteFavoriteNews = async (favoriteId) => {
  const response = await api.delete(
    "/News/DeleteFavoriteNews",
    {
      data: {
        deleteEntityId: favoriteId,
      },
    }
  );

  return response.data;
};

export const getMyFavoriteNews = async () => {
  const response = await api.get(
    "/SharePanel/GetMyFavoriteNews"
  );

  return response.data.myFavoriteNews ?? [];
};
