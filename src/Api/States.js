import api from "./axios";
export const getStats = async () => {
    const response = await api.get(
        "/Home/LandingReport"

    )
    return response.data;
}