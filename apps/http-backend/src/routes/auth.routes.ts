import express, { type Router } from "express";
import validate from "../middlewares/validate.js";
import { signinSchema, signupSchema } from "../validations/auth.validation.js";
import { signin, signup } from "../controllers/auth.controller.js";

const router: Router = express.Router();

router.post("/signup", validate(signupSchema), signup);
router.post("/signin", validate(signinSchema), signin);

export default router;
