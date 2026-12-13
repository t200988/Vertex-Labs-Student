
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addAccount } from "../../Api/multiAccountApi";

const useAddAccount = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: addAccount,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["multiAccounts"],
            });
        },
    });
};

export default useAddAccount;
