import { signinSchemaValidation } from "../schemaValidation/signin.schema.validation.js";
import { supabaseAdmin } from "../supabase/supabaseClient.js";

export async function signIn(req, res) {
  try {
    const result = signinSchemaValidation.safeParse(req.body);
    if (!result.success) {
      const issues = result.error.issues ?? result.error.errors ?? [];
      return res.status(404).json({
        success: false,
        message: "Validation error",
        errors: issues.map((err) => {
          return {
            field: err.path?.[0] ?? "unknown",
            message: err.message,
          };
        }),
      });
    }

    const { email, password } = result.data;

    const { data,  error} = await supabaseAdmin.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      return res.status(404).json({ success: false, message: error.message,});
    }
    return res
      .status(200)
      .json({ success: true, message: "Signin successfully", data : data.session  });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
}
