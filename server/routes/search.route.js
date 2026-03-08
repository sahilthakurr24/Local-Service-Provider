import express from "express";
import { searchServices } from "../controller/searchService.js";

const router = express.Router();
router.get("/", searchServices);
export default router;
