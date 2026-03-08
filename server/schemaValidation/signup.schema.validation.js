import z from "zod";

const userRoleEnum = z.enum(["customer", "provider"]);
export const signUpSchema = z.object({
  name: z
    .string({
      required_error: "Name is required",
      invalid_type_error: "Name must be a string",
    })
    .trim()
    .min(4, "Name should be min of 4 chars")
    .max(50, "Name cant be this long"),
  email: z.string().email("Email format is invalid"),
  password: z
    .string({ required_error: "Password is required" })
    .min(5, "Password should be atleast 5 chars")
    .max(50, "Password cant be this long")
    .trim(),
  role: userRoleEnum.default("customer"),
});
