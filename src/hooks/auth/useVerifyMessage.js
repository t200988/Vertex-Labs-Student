
import { useMutation } from "@tanstack/react-query";
import api from "../../Api/axios";

function verifyMessage(userData) {
  return api.post("/Sign/VerifyMessage", userData);
}

function useVerifyMessage() {
  return useMutation({
    mutationFn: verifyMessage,
  });
}

export default useVerifyMessage;
