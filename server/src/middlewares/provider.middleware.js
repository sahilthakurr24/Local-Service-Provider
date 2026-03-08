import { db } from "../db/index.js";
import { users } from "../db/schema/user.js";
import { eq } from "drizzle-orm";

export async function providerMiddleWare(req, res, next) {
  try {
    const u = req.user;
    if (!u) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const user = await db.query.users.findFirst({
      where: eq(users.id, u.id),
    });
    console.log(user);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    if (user.role !== "provider") {
      return res.status(403).json({
        success: false,
        message: "Only providers allowed",
      });
    }

    next();
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}
