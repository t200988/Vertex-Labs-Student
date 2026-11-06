import Axios from "./axios";

export const changePassword = async ({ oldPassword, newPassword }) => {
  const response = await Axios.post("/SharePanel/ChangePassword", {
    oldPassword,
    newPassword,
  });

  return response.data;
};