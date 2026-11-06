
import { useMutation } from "@tanstack/react-query";
import api from "../../Api/axios";

function registerUser(userData) {
  return api.post("/Sign/Register", userData);
}

function useRegister() {
  return useMutation({
    mutationFn: registerUser,
  });
}

export default useRegister;
