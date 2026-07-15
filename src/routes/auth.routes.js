import { Router } from "express";
import {
  registerUser,
  login,
  logout,
  getCurrentUser,
  verifyEmail,
  resendEmailverification,
  refreshAccessToken,
  forgotPasswordRequest,
  resetForgotPassword,
  changeCurrentPassword,
} from "../controllers/auth.controllers.js";
import validator from "../middlewares/validator.middleware.js";
import {
  userRegisterValidator,
  userLoginValidator,
  userForgotPasswordValidator,
  userChangeCurrentValidator,
  userResetForgotPassword,
} from "../validators/index.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";
let router = Router();

router
  .route("/register")
  .post(userRegisterValidator(), validator, registerUser);
router.route("/login").post(userLoginValidator(), validator, login);

router.route("/verify-email/:token").get(verifyEmail);
router.route("/refresh-token").post(refreshAccessToken);
router
  .route("/forgot-password")
  .post(userForgotPasswordValidator(), validator, forgotPasswordRequest);
router
  .route("/reset-password/:token")
  .post(userForgotPasswordValidator(), validator, resetForgotPassword);

// secure routes
router.route("/logout").post(verifyJWT, logout);
router.route("/current-user").post(verifyJWT, getCurrentUser);
router
  .route("/change-password")
  .post(
    verifyJWT,
    userChangeCurrentValidator(),
    validator,
    changeCurrentPassword,
  );
router
  .route("/resend-email-verification")
  .post(verifyJWT, resendEmailverification);

export default router;
