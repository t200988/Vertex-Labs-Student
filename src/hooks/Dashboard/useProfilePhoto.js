import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  addProfileImage,
  selectProfileImage,
  deleteProfileImage,
} from "../../Api/ProfileApi";

export const useAddProfileImage = () => {
  return useMutation({
    mutationFn: addProfileImage,
  });
};

export const useSelectProfileImage = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: selectProfileImage,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["profileInfo"],
      });
    },
  });
};

export const useDeleteProfileImage = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteProfileImage,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["profileInfo"],
      });
    },
  });
};