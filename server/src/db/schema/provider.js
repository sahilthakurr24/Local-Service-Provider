import {
  pgTable,
  uuid,
  text,
  boolean,
  timestamp,
  pgEnum,
  integer
} from "drizzle-orm/pg-core";
import { users } from "./user.js";

export const skillsEnum = pgEnum("skills", [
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

export const providers = pgTable("providers", {
  id: uuid("id")
    .primaryKey()
    .references(() => users.id, { onDelete: "cascade" }),
  name : text().notNull(),
  experience: text("experience"),
  isAvailable: boolean("is_available").default(false),
  city: text("city").notNull(),
  area: text("area").notNull(),
  skills: skillsEnum("skills").array(),
  rating: integer("rating").default(0),
  createdAt: timestamp("created_at").defaultNow(),
});
