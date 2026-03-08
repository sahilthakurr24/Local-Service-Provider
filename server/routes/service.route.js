import express from "express";
import {
  cancelService,
  createServiceReq,
  getMyServices,
  getServiceById,
} from "../controller/serviceRequest.controller.js";

const router = express.Router();

router.post("/create-service", createServiceReq);
router.get("/get-my-services", getMyServices);
router.get("/get-service/:id", getServiceById);
router.patch("/cancel-service/:id", cancelService);

export default router;
