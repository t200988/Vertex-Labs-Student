
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { editSecurity } from "../../Api/SecuritySettingsApi";

const useEditSecurity = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: editSecurity,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["securityInfo"],
      });
    },
  });
};

export default useEditSecurity;
