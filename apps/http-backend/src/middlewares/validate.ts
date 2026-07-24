import type { NextFunction, Request, Response } from "express";
import { z, type ZodTypeAny } from "zod";

const validate = (schema: ZodTypeAny) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse({
      body: req.body,
    });

    if (!result.success) {
      return res.status(400).json({
        success: false,
        errors: result.error.flatten(),
      });
    }

    const parsedBody = result.data as { body: unknown };
    req.body = parsedBody.body;

    next();
  };
};

export default validate;
