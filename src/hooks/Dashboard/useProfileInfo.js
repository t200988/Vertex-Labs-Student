
import { useQuery } from "@tanstack/react-query";
import getProfileInfo from "../../Api/ProfileApi";

const useProfileInfo = () => {
  return useQuery({
    queryKey: ["profileInfo"],
    queryFn: getProfileInfo,
  });
};

export default useProfileInfo;
