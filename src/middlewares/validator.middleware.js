import { validationResult } from "express-validator";
import { ApiError } from "../utils/api_error.js";

export const validator = (req, res, next) => {
  const errors = validationResult(req);
  if (errors.isEmpty()) {
    return next();
  }
  const extractedErrors = [];
  errors.array().map((err) => extractedErrors.push({ [err.path]: err.msg }));
  return next(new ApiError(422, "Validation Failed", extractedErrors));
};
export default validator;
