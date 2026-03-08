import { supabaseAdmin } from "../../supabase/supabaseClient.js";

export async function authVerify(req, res, next) {
  const token = req.headers.authorization?.replace("Bearer ", "");
  const { data, error } = await supabaseAdmin.auth.getUser(token);

  if (error) {
    return res.status(401).json({ message: error.message });
  }

  req.user = data.user;
  next();
}
