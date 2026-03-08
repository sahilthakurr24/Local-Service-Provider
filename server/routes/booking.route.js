import express from "express";
import {
  acceptService,
  availableServices,
  ProviderBookings,
} from "../controller/booking.controller.js";
import { providerMiddleWare } from "../src/middlewares/provider.middleware.js";

const router = express.Router();

router.get("/available-services", providerMiddleWare, availableServices);
router.patch("/accept-service/:id", providerMiddleWare, acceptService);
router.get("/get-bookings", providerMiddleWare, ProviderBookings);

export default router;
