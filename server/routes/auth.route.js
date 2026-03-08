import express from "express";
import { providerDetail, signUp } from "../controller/signup.controller.js";
import { signIn } from "../controller/signin.controller.js";

const router = express.Router();

router.post("/sign-up", signUp);
router.post("/sign-in", signIn);
router.post("/provider-details/:id", providerDetail);



export default router;
