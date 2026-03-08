import { pgTable, uuid, text, pgEnum, timestamp } from "drizzle-orm/pg-core";
import { categories } from "./category.js";

export const services = pgTable("services", {
  id: uuid("id").primaryKey(),
  title: text("title"),
  categoryId: uuid("category_id")
    .notNull()
    .references(() => categories?.id, { onDelete: "cascade" }),

  description: text("description"),
  slug: text("slug").notNull().unique(),
  basePrice: text("base_price"),
  image_url: text("image_url").notNull(),
  created_at: timestamp("created_at").defaultNow(),
});
