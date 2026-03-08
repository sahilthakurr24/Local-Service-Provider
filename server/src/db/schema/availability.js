import { pgTable, uuid, timestamp } from "drizzle-orm/pg-core";
import { providers } from "./provider.js";

export const availability = pgTable("availability", {
  id: uuid("id").primaryKey(),

  providerId: uuid("provider_id")
    .notNull()
    .references(() => providers.id, { onDelete: "cascade" }),

  startTime: timestamp("start_time").notNull(),
  endTime: timestamp("end_time").notNull(),
});