import express from "express";
import { userBookings } from "../controller/booking.controller.js";


const router = express.Router();

router.get("get-bookings", userBookings)


export default router;