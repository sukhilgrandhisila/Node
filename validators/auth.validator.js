const { z } = require("zod");

const signupSchema = z.object({
  body: z.object({
    email: z.string().email(),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(/[A-Z]/, "Must contain uppercase letter")
      .regex(/[0-9]/, "Must contain a number"),
  })
});


const loginSchema = z.object({
  body: z.object({
    email: z.string().email("Invalid email"),
    password: z.string().min(6)
  })
});

module.exports = {
  signupSchema,
  loginSchema
};
