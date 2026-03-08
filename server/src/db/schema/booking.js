import { pgTable, uuid, text, timestamp } from "drizzle-orm/pg-core";
import { users } from "./user.js";
import { serviceRequests } from "./servicesReq.js";


export const bookings = pgTable("bookings", {
  id: uuid("id").defaultRandom().primaryKey(),

  customerId: uuid("customer_id")
    .notNull()
    .references(() => users?.id, { onDelete: "cascade" }),

  providerId: uuid("provider_id").references(() => users.id, {
    onDelete: "set null",
  }),

  serviceId: uuid("service_id").references(() => serviceRequests.id, {
    onDelete: "set null",
  }),

  address: text("address"),

  scheduledAt: timestamp("scheduled_at").defaultNow(),

  createdAt: timestamp("created_at").defaultNow(),
});
