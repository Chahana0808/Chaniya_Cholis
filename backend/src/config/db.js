import mongoose from "mongoose";

// Connects to MongoDB Atlas using the URI from environment variables.
// Called once when the server starts.
export async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("MongoDB connected");
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    // No point running the server without a database — fail fast.
    process.exit(1);
  }
}
