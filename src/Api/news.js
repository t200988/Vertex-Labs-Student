import api from "./axios";
export const getNews = async () => {
    const response = await api.get("/News");
    return response.data;
}