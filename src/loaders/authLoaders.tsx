import { UseAuth } from "@/stores/useAuth"
import { redirect } from "react-router";

export const autLoader = () => {
    const { user } = UseAuth.getState();

    if(!user) {
        return redirect("/login")
    }
    return{};
}