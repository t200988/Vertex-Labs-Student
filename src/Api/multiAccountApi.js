
import api from "./axios";

export const getMyAccounts = async () => {
    const response = await api.get("/v2/multiAccount/myAccounts");
    return response.data;
};

export const addAccount = async (accountData) => {
    const response = await api.post(
        "/v2/multiAccount/addAccount",
        accountData
    );
    return response.data;
};

export const activeAccount = async (id) => {
    const response = await api.patch(
        `/v2/multiAccount/activeAccount/${id}`
    );
    return response.data;
};

export const removeAccount = async (id) => {
    const response = await api.patch(
        `/v2/multiAccount/removeAccount/${id}`
    );
    return response.data;
};
