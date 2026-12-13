import api from "./axios";
export const getTeachers = async () => {
    const response = await api.get(
        "/Home/GetTeachers"
    )
    return response.data;
}