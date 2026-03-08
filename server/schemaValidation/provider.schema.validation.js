import { z } from "zod";

export const providerSkills = [
  "HOME_CLEANING",
  "DEEP_CLEANING",
  "BATHROOM_CLEANING",
  "PLUMBING",
  "PIPE_REPAIR",
  "WATER_LEAKAGE",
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

export const providerSchemaValidation = z.object({
  name: z.string().min(1, "name must contain atelast 4 chars"),
  experience: z.number({
    required_error: "Experience is required",
  }),

  isAvailable: z
    .boolean({
      required_error: "isAvailable field is required",
    })
    .default(false),

  city: z.string({
    required_error: "City is required",
  }),

  area: z.string({
    required_error: "Area is required",
  }),

  skills: z.array(z.enum(providerSkills)).min(1),
});
