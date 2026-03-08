import z from "zod";

export const signinSchemaValidation = z.object({
    email : z.string({req_err : "email is required"}).email(),
    password : z.string({req_err : "Password is required"})
})