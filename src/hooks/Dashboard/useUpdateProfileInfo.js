
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateProfileInfo } from "../../Api/ProfileApi";

const useUpdateProfileInfo = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateProfileInfo,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["profileInfo"],
      });
    },
  });
};

export default useUpdateProfileInfo;
