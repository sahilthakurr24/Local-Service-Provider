import { pgTable, uuid, text, integer, timestamp } from "drizzle-orm/pg-core";
import { bookings } from "./booking.js";

export const reviews = pgTable("reviews", {
  id: uuid("id").primaryKey(),

  bookingId: uuid("booking_id")
    .notNull()
    .references(() => bookings.id, { onDelete: "cascade" }),

  rating: integer("rating").notNull(), 
  comment: text("comment"),

  createdAt: timestamp("created_at").defaultNow(),
});