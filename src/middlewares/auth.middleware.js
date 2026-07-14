import { User } from "../models/user.models.js";
import { ApiError } from "../utils/api_error.js";
import { asyncHandler } from "../utils/async-handler.js";
import jwt from "jsonwebtoken";

export const verifyJWT = asyncHandler(async (req, res, next) => {
  // STEP 1: Extract the token
  // The token can come from two places:
  //   a) Cookies — set during login via res.cookie("accessToken", ...)
  //   b) Authorization header — "Bearer <token>" (used by mobile apps, Postman, etc.)
  const token =
    req.cookies?.accessToken ||
    req.header("Authorization")?.replace("Bearer ", "");

  // STEP 2: If no token found, the user is not logged in
  if (!token) {
    throw new ApiError(401, "Unauthorized - No token provided");
  }

  // STEP 3: Verify & decode the token
  // jwt.verify() does two things:
  //   - Checks if the token was signed with our secret (not tampered)
  //   - Checks if the token has expired
  // If either fails, it throws an error which our catch block handles
  let decodedToken;
  try {
    decodedToken = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
  } catch (error) {
    throw new ApiError(401, "Unauthorized - Invalid or expired token");
  }

  // STEP 4: Find the user in DB using the _id from the decoded token
  // We exclude sensitive fields so they don't leak into req.user
  const user = await User.findById(decodedToken._id).select(
    "-password -refreshToken -emailVerificationToken -emailVerificationExpiry",
  );

  // STEP 5: If user no longer exists (deleted account, etc.)
  if (!user) {
    throw new ApiError(401, "Unauthorized - User not found");
  }

  // STEP 6: Attach user to the request object
  // Now any controller after this middleware can access req.user
  req.user = user;

  // STEP 7: Pass control to the next middleware/controller
  next();
});
