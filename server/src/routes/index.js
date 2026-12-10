import { Router } from "express";
import healthRoutes from "../modules/health/health.routes.js";
import getAbout from "../modules/about/about.routes.js"

const router = Router();

router.use("/health", healthRoutes);
router.use("/about", getAbout);

export default router;