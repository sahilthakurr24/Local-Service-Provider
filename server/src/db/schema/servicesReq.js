import {
  pgTable,
  uuid,
  text,
  varchar,
  timestamp,
  pgEnum,
} from "drizzle-orm/pg-core";
import { users } from "./user.js";

export const serviceStatusEnum = pgEnum("service_status", [
  "PENDING",
  "ACCEPTED",
  "COMPLETED",
  "CANCELLED",
]);

export const skillEnum = pgEnum("skill", [
  "HOME_CLEANING",
  "DEEP_CLEANING",
  "BATHROOM_CLEANING",

  "PLUMBING",
  "PIPE_REPAIR",
  "WATER_LEAKAGE",

  "SMART_LOCKS",
  "PAINTING_WATERPROOFING",

  "ELECTRICAL",
  "WIRING",
  "FAN_INSTALLATION",
  "LIGHT_FIXTURE",

  "AC_REPAIR",
  "AC_INSTALLATION",
  "REFRIGERATOR_REPAIR",
  "WASHING_MACHINE_REPAIR",

  "CARPENTRY",
  "FURNITURE_REPAIR",
  "DOOR_INSTALLATION",

  "PAINTING",

  "BEAUTY",
  "HAIRCUT",
  "MAKEUP",
  "SKINCARE",

  "MASSAGE",

  "PEST_CONTROL",

  "MOVING_HELP",
  "PACKING",

  "COMPUTER_REPAIR",
  "MOBILE_REPAIR",
  "NETWORK_SETUP",
]);

export const serviceRequests = pgTable("service_requests", {
  id: uuid("id").defaultRandom().primaryKey(),

  customerId: uuid("customer_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),

  skill: skillEnum("skill").notNull(),

  description: text("description").notNull(),

  city: varchar("city", { length: 100 }).notNull(),

  area: varchar("area", { length: 100 }).notNull(),

  address: text("address").notNull(),

  preferredDate: timestamp("preferred_date", {
    withTimezone: true,
  }).notNull(),

  status: serviceStatusEnum("status").notNull().default("PENDING"),

  createdAt: timestamp("created_at", {
    withTimezone: true,
  })
    .defaultNow()
    .notNull(),

  updatedAt: timestamp("updated_at", {
    withTimezone: true,
  })
    .defaultNow()
    .notNull(),
});
