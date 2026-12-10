import { Router } from "express";
import { getHealth, testCrash, testKnownError } from "./health.controller.js";

const router = Router();

router.get("/", getHealth);
router.get("/known-error", testKnownError);
router.get("/crash", testCrash);

export default router;