
import { useQuery } from "@tanstack/react-query";
import { getSecurityInfo } from "../../Api/SecuritySettingsApi";

const useSecurityInfo = () => {
  return useQuery({
    queryKey: ["securityInfo"],
    queryFn: getSecurityInfo,
  });
};

export default useSecurityInfo;
