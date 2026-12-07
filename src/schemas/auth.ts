import z from "zod";

 export const registerSchema = z.object({
  name: z.string().min(3, { error: "name must be at least 3 characters" }),
  email: z.email(),
  password: z
    .string()
    .min(6, { error: "password most be at least 6 character" })
    .regex(/[A-Z]/, {
      error: "Password  must contain at least one uppercase letter",
    })
    .regex(/[a-z]/, {
      error: "password must contain at least one lowercase latter",
    })
    .regex(/[0-9]/, {
      error: "Password must contain at least one number",
    })
    .regex(/[^a-zA-Z0-9]/, {
      error: "Pasword must containt at least one spesial character",
    }),
});

export const loginSchema = z.object({
  email: z.email(),
  password: z.string().min(1, "password must be at least 1 character"),
});

export type RegisterSchema = z.infer<typeof registerSchema>;
export type LoginSchema = z.infer<typeof loginSchema>;