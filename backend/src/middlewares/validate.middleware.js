import { fail } from "../utils/apiResponse.js";

export function validateBody(schema) {
  return (req, res, next) => {
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      const errors = parsed.error.flatten().fieldErrors;
      return fail(res, 400, "Validation failed", errors);
    }
    req.body = parsed.data;
    return next();
  };
}