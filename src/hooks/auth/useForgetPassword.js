
import { useMutation } from "@tanstack/react-query";
import api from "../../Api/axios";

function forgetPassword(userData) {
  return api.post("/Sign/ForgetPassword", userData);
}

function useForgetPassword() {
  return useMutation({
    mutationFn: forgetPassword,
  });
}

export default useForgetPassword;
