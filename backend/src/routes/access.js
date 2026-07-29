import express from "express";
import { getPublicAccessStatus, verifyPublicAccess } from "../middleware/publicAccess.js";

const router = express.Router();

router.get("/status", getPublicAccessStatus);
router.post("/verify", verifyPublicAccess);

export default router;