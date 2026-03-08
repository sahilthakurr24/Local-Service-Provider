import express from "express";
import { getCategories, getCategory } from "../controller/getCategories.js";
import { getServices } from "../controller/getServices.js";

const router = express.Router();

router.get("/categories", getCategories);
router.get("/category/:category", getCategory);
router.get("/:category", getServices)

export default router;