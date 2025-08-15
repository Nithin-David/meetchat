import { useMutation, useQueryClient } from '@tanstack/react-query';
import { updateOnboard } from '../lib/api';
import toast from 'react-hot-toast';

const useOnboard = () => {
const queryClient = useQueryClient();

 const { mutate, isPending} = useMutation({
   mutationFn: updateOnboard,
   onSuccess: () => {
     queryClient.invalidateQueries({ queryKey: ["authUser"] });
   },
   onError: (error) => {
     console.log(error);
     toast.error(error.response.data.message);
   },
 });

 return {isPending, onboardMutation: mutate}
}

export default useOnboard