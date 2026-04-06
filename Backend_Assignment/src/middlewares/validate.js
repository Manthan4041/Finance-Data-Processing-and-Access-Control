import { ZodError } from "zod";

export const validate = (schema) => (req, _res, next) => {
  try {
    req.validated = schema.parse({
      body: req.body,
      query: req.query,
      params: req.params
    });
    next();
  } catch (error) {
    if (error instanceof ZodError) {
      return next({
        statusCode: 400,
        message: "Validation failed",
        details: error.issues
      });
    }
    return next(error);
  }
};
