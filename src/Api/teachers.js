import axios from "./axios";
export const getTeachers = async () => {
    const response = await axios.get(
        "/Home/GetTeachers"
    )
    return response.data;
}