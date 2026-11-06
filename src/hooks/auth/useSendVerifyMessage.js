
import { useMutation } from "@tanstack/react-query";
import api from "../../Api/axios";

function sendVerifyMessage(userData) {
  return api.post("/Sign/SendVerifyMessage", userData);
}

function useSendVerifyMessage() {
  return useMutation({
    mutationFn: sendVerifyMessage,
  });
}

export default useSendVerifyMessage;
