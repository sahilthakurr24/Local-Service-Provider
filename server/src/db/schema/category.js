import { pgTable, uuid, text, boolean, timestamp } from "drizzle-orm/pg-core";

export const categories = pgTable("categories", {
  id: uuid("id").primaryKey().defaultRandom(),

  name: text("name").notNull(),

  slug: text("slug").notNull().unique(),

  description: text("description"),

  image_url: text("image_url").notNull(),

  created_at: timestamp("created_at").defaultNow(),
});
