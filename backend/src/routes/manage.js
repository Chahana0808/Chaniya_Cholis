import express from "express";
import { login } from "../middleware/auth.js";

const router = express.Router();

// POST /api/manage/login — the only "auth" endpoint in the whole app.
// Takes the shared password, returns a signed token on success.
router.post("/login", login);

export default router;
