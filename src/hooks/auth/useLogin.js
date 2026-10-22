
import { useMutation } from "@tanstack/react-query";
import api from "../../api/axios";

function loginUser(userData) {
  return api.post("/Sign/Login", userData);
}

function useLogin() {
  return useMutation({
    mutationFn: loginUser,
  });
}

export default useLogin;
