import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addCourseComment } from "../../Api/courseComments";

const useAddCourseComment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: addCourseComment,

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["courseComments", variables.courseId],
      });
    },
  });
};

export default useAddCourseComment;
