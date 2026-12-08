import { axiosInstance } from "@/lib/axios";
import type { LoginSchema } from "@/schemas/auth";
import { UseAuth } from "@/stores/useAuth";
import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { useNavigate } from "react-router";

function useLogin() {

    const { login } = UseAuth();

     const navigate = useNavigate();


    return useMutation ({
        mutationFn: async(value: LoginSchema) => {
            return await axiosInstance.post("users/login", {
             login: value.email,
             password: value.password,
           });
        },
        onSuccess: (response) => {
            login({
             name: response.data.name,
             email: response.data.email,
             objectId: response.data.objectId,
             userToken: response.data["user-token"],
           });
     
           toast.success("Login succes");

           navigate("/");
        },
        onError: () => {
            toast.error("Login failed")
        }
    })
}
export default useLogin;