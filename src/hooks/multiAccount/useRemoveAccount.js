
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { removeAccount } from "../../Api/multiAccountApi";

const useRemoveAccount = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: removeAccount,

        onSuccess: (response) => {
            if (response?.token) {
                localStorage.setItem("token", response.token);
            }

            queryClient.invalidateQueries({
                queryKey: ["multiAccounts"],
            });
        },
    });
};

export default useRemoveAccount;
