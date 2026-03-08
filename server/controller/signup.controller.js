import { eq } from "drizzle-orm";
import { signUpSchema } from "../schemaValidation/signup.schema.validation.js";
import { db } from "../src/db/index.js";
import { users } from "../src/db/schema/user.js";
import { supabaseAdmin } from "../supabase/supabaseClient.js";
import { providerSchemaValidation } from "../schemaValidation/provider.schema.validation.js";
import { providers } from "../src/db/schema/provider.js";

export async function signUp(req, res) {
  try {
    const result = signUpSchema.safeParse(req.body);
    if (!result.success) {
      const issues = result.error.issues ?? result.error.errors ?? [];
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: issues.map((err) => ({
          field: err.path?.[0] ?? "unknown",
          message: err.message,
        })),
      });
    }

    const { name, email, role, password } = result.data;

    //singup using supabase auth

    const { data, error } = await supabaseAdmin.auth.signUp({
      email,
      password,
    });

    if (error || !data.user) {
      return res.status(400).json({ success: false, message: error.message });
    }

    // if user already exist
    const existing = await db
      .select()
      .from(users)
      .where(eq(users.email, email))
      .limit(1);
    const alreadyRegistered = existing[0];

    if (alreadyRegistered) {
      return res.status(409).json({ error: "User already exists" });
    }
    //registering the user into the table
    const user = await db
      .insert(users)
      .values({
        id: data?.user?.id,
        name,
        email,
        role,
      })
      .returning();

    //registering to the provider table if role is provider
    if (user[0].role === "provider") {
      return res.status(200).json({
        success: true,
        redirectTo: `signup/onboarding/${data?.user?.id}`,
      });
    }

    return res
      .status(200)
      .json({ success: true, message: "User created successfully" });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

export async function providerDetail(req, res) {
  try {
    const id = req.params.id;
    if (!id) return res.status(400).json({ success: false });
    const result = providerSchemaValidation.safeParse(req.body);
    if (!result.success) {
      const issues = result.error.issues ?? result.error.errors ?? [];
      return res.status(400).json({
        success: false,
        message: "Validation error",
        errors: issues.map((err) => {
          return {
            field: err.path?.[0] ?? "Unknown",
            message: err.message,
          };
        }),
      });
    }

    const { experience, area, city, isAvailable, skills } = result.data;

    await db.insert(providers).values({
      id: id,
      experience,
      skills,
      area,
      city,
      isAvailable,
    });

    return res
      .status(200)
      .json({ success: true, message: "You are a provider now!" });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
}
