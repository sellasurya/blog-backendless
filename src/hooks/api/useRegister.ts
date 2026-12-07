import { axiosInstance } from "@/lib/axios";
import type { RegisterSchema } from "@/schemas/auth";
import { useMutation } from "@tanstack/react-query";

function useRegister() {
    
    return useMutation({
        mutationFn: async (value: RegisterSchema) => {
            await axiosInstance.post("/users/register", {
            name: value.name,
            email: value.email,
            password: value.password,
          });
        },
        onSuccess: () => {
           alert("register succes!"); 
        },
        onError: () => {
            alert("register failed");
        }
    });
}
export default useRegister;