import { z } from "zod";

const providerSkills = [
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
];


export const serviceRequestValidation = z.object({
  skill: z.enum(providerSkills),

  description: z
    .string()
    .min(10, "Description must be at least 10 characters")
    .max(1000, "Description too long"),

  city: z
    .string()
    .min(2, "City is required")
    .max(100),

  address: z
    .string()
    .min(5, "Address is required")
    .max(500),
    area: z
    .string()
    .min(5, "area is required")
    .max(500),

  preferredDate: z
    .string()
    .datetime()
    .refine((date) => new Date(date) > new Date(), {
      message: "Preferred date must be in the future",
    }),
});