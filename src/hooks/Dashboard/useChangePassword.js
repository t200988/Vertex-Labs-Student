import { useMutation } from "@tanstack/react-query";
import {changePassword} from "../../Api/ChangePasswordApi";

const useChangePassword = () => {
  return useMutation({
    mutationFn: changePassword,
  });
};

export default useChangePassword;