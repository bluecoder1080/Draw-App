// routes/auth.routes.js

const express = require("express");

const router = express.Router();

const validate = require("../middlewares/validate");

const {
  signupSchema,
  signinSchema,
} = require("../validations/auth.validation");

const {
  signup,
  signin,
} = require("../controllers/auth.controller");

router.post(
  "/signup",
  validate(signupSchema),
  signup
);

router.post(
  "/signin",
  validate(signinSchema),
  signin
);

module.exports = router;