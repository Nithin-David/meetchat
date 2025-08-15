import { useQuery } from "@tanstack/react-query";
import { getAuthUser } from "../lib/api";


export const useAuthUser = () => {
    const authUser = useQuery({
      queryKey: ["authUser"],
      queryFn: getAuthUser,
      retry: false, // Do not retry on failure
    });

    return {authUser: authUser.data?.user, isLoading: authUser.isLoading}
}