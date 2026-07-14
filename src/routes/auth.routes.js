import { Router } from "express";
import {
  registerUser,
  login,
  logout,
} from "../controllers/auth.controllers.js";
import validator from "../middlewares/validator.middleware.js";
import {
  userRegisterValidator,
  userLoginValidator,
} from "../validators/index.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";
let router = Router();
router
  .route("/register")
  .post(userRegisterValidator(), validator, registerUser);
router.route("/login").post(userLoginValidator(), validator, login);
router.route("/logout").post(verifyJWT, logout);

export default router;
