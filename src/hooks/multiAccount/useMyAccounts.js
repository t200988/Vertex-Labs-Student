
import { useQuery } from "@tanstack/react-query";
import { getMyAccounts } from "../../Api/multiAccountApi";

const useMyAccounts = () => {
    return useQuery({
        queryKey: ["multiAccounts"],
        queryFn: getMyAccounts,
        staleTime: 60000,
    });
};

export default useMyAccounts;
