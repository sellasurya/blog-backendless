import useRegister from "@/hooks/api/useRegister";
import { registerSchema, type RegisterSchema } from "@/schemas/auth";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

function Register2() {
  const { mutate, isPending} = useRegister();

  const { register, handleSubmit, formState } = useForm<RegisterSchema>({
    resolver: zodResolver(registerSchema),
  });

  const handleRegister = (value: RegisterSchema) => {
    mutate(value);
  }

  return (
    <div className="flex h-screen items-center justify-center">
      <form
        onSubmit={handleSubmit(handleRegister)}
        className="min-w-xl space-y-4 border border-black p-8"
      >
        <h1 className="text-center text-2xl font-bold">Registe Page</h1>

        <div>
          <label>Name</label>
          <input
            type="text"
            className="w-full border border-black p-2"
            placeholder="Jhon Dhoe"
            {...register("name")}
          />
          {formState.errors.name ? (
            <p className="text-red-500">{formState.errors.name.message}</p>
          ) : null}
        </div>
        <div>
          <label>Email</label>
          <input
            type="email"
            className="w-full border border-black p-2"
            placeholder="Jhon@mail.com"
            {...register("email")}
          />
          {formState.errors.email ? (
            <p className="text-red-500">{formState.errors.email.message}</p>
          ) : null}
        </div>
        <div>
          <label>Password</label>
          <input
            type="password"
            className="w-full border border-black p-2"
            placeholder="Your Password"
            {...register("password")}
          />
          {formState.errors.password ? (
            <p className="text-red-500">{formState.errors.password.message}</p>
          ) : null}
        </div>

        <button
          type="submit"
          className="w-full border border-black py-2 hover:cursor-pointer"
          disabled={isPending}
        >
          {isPending ? "Loading" : "Register"}
        </button>
      </form>
    </div>
  );
}
export default Register2;

// import { z } from "zod";
// import { useForm } from "react-hook-form"
// import { useState } from "react";
// import { AxiosInstance } from "axios";
// import { zodResolver } from "@hookform/resolvers/zod";
// const registerSchema = z.object({
//   name: z.string().min(3, { error: "name must be at least 3 characters" }),
//   email: z.email(),
//   password: z
//     .string()
//     .min(6, { error: "password most be at least 6 character" })
//     .regex(/[A-Z]/, {
//       error: "Password  must contain at least one uppercase letter",
//     })
//     .regex(/[a-z]/, {
//       error: "password must contain at least one lowercase latter",
//     })
//     .regex(/[0-9]/, {
//       error: "Password must contain at least one number",
//     })
//     .regex(/[^a-zA-Z0-9]/, {
//       error: "Pasword must containt at least one spesial character",
//     }),
// });

// type register = z.infer<typeof registerSchema>

// function Register2() {
//     const [isLoading, setLoading] = useState<boolean>(false);

//     const{ register, handleSubmit, formState } = useForm<RegisterShema>({
//         resolver: zodResolver(registerSchema),
//     });

//     const handleRegister = async (values: RegisterSchema) => {

//   return (
//     <div className="flex h-screen items-center justify-center">
//       <div className="min-w-xl space-y-4 border border-black p-8">
//         <h1 className="text-center text-2xl font-bold">Registe Page</h1>

//         <div>
//           <label>Name</label>
//           <input
//             type="text"
//             className="w-full border border-black p-2"
//             placeholder="Jhon Dhoe"
//             {...register("name")}
//           />
//         </div>
//         <div>
//           <label>Email</label>
//           <input
//             type="email"
//             className="w-full border border-black p-2"
//             placeholder="Jhon@mail.com"
//           />
//         </div>
//         <div>
//           <label>Password</label>
//           <input
//             type="password"
//             className="w-full border border-black p-2"
//             placeholder="Your Password"
//           />
//         </div>

//         <button className="w-full border border-black py-2 hover:cursor-pointer">
//           register2
//         </button>
//       </div>
//     </div>
//   );
// }
// export default Register2;
