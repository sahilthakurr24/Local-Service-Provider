import { pgTable, uuid, text, timestamp, pgEnum } from "drizzle-orm/pg-core";

export const ueserRoleEnum = pgEnum("user_role", [
  "customer",
  "provider",
  "admin",
]);

export const users = pgTable("users", {
  id: uuid("id").primaryKey(),
  email: text("email").notNull().unique(),
  role: ueserRoleEnum("role").notNull().default("customer"),
  name: text("name"),
  profile_url: text("profile_url"),
  createdAt: timestamp("created_at").defaultNow(),
});
