import { Router } from "express";
import { healthCheck } from "../controllers/healthcheck.controllers.js";
let router = Router();
router.route("/").get(healthCheck);

export default router;
