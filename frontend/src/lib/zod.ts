import z from "zod"
export const ZRegister = z.object({
  name: z.string().min(4, "Name must be 4 in length"),
  email: z.email().min(4, "Email must be 4 in length").max(25),
  password: z.string().min(6, "Password must be 8 Charecter long").max(25),
})
// export const
export const ZLogin = z.object({
  email: z.email().min(4, "Email must be 4 in length").max(25),
  password: z.string().min(6, "Password must be 8 Charecter long").max(25),
})
