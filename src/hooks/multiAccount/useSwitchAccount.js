
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { activeAccount } from "../../Api/multiAccountApi";

const useSwitchAccount = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: activeAccount,
        onSuccess: (response) => {
            if (response.success && response.token) {
                localStorage.setItem("token", response.token);
                queryClient.clear();
                window.location.reload();
            }
        },
    });
};

export default useSwitchAccount;
