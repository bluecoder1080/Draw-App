// validations/auth.validation.js

const { z } = require("zod");

const signupSchema = z.object({
  body: z.object({
    name: z
      .string()
      .min(3, "Name should be at least 3 characters"),

    email: z
      .string()
      .email("Invalid Email"),

    password: z
      .string()
      .min(6, "Password must be at least 6 characters")
      .regex(/[A-Z]/, "Must contain uppercase")
      .regex(/[a-z]/, "Must contain lowercase")
      .regex(/[0-9]/, "Must contain number")
      .regex(/[@$!%*?&#]/, "Must contain special character"),
  }),
});

const signinSchema = z.object({
  body: z.object({
    email: z.string().email(),

    password: z.string().min(6),
  }),
});

module.exports = {
  signupSchema,
  signinSchema,
};