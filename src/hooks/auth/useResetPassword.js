
import { useMutation } from "@tanstack/react-query";
import api from "../../Api/axios";

const resetPassword = (userData) => {
  return api.post("/Sign/Reset", userData);
};

const useResetPassword = () => {
  return useMutation({
    mutationFn: resetPassword,
  });
};

export default useResetPassword;
