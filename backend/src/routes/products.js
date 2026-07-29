import express from "express";
import {
  getProducts,
  getProductById,
  getFilterOptions,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../controllers/productController.js";
import { requireAuth } from "../middleware/auth.js";
import { requirePublicAccess } from "../middleware/publicAccess.js";
import { upload } from "../middleware/upload.js";

const router = express.Router();

// --- Public routes (used by the customer-facing site) ---
router.get("/filters", requirePublicAccess, getFilterOptions);
router.get("/", requirePublicAccess, getProducts);
router.get("/:id", requirePublicAccess, getProductById);

// --- Protected routes (used only by /manage) ---
router.post("/", requireAuth, upload.array("images", 10), createProduct);
router.put("/:id", requireAuth, upload.array("images", 10), updateProduct);
router.delete("/:id", requireAuth, deleteProduct);

export default router;
