import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import accessRoutes from "./routes/access.js";
import productRoutes from "./routes/products.js";
import manageRoutes from "./routes/manage.js";
import { errorHandler } from "./middleware/errorHandler.js";

dotenv.config();

const app = express();

// Allow the deployed frontend (and local dev) to call this API
const allowedOrigins = (process.env.CLIENT_ORIGIN || "")
  .split(",")
  .map((o) => o.trim().replace(/\/+$/, ""))
  .filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      if (!origin) return callback(null, true);
      if (allowedOrigins.length === 0) return callback(null, true);
      return callback(null, allowedOrigins.includes(origin));
    },
  })
);

app.use(express.json());

app.get("/api/health", (req, res) => res.json({ status: "ok" }));

app.use("/api/access", accessRoutes);
app.use("/api/products", productRoutes);
app.use("/api/manage", manageRoutes);

// Must be last — catches errors from any route above
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
});
