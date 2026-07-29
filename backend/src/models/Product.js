import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    itemCode: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    title: {
      type: String,
      trim: true,
      default: "",
    },
    description: {
      type: String,
      default: "",
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    color: {
      type: String,
      trim: true,
      default: "",
    },
    style: {
      type: String,
      trim: true,
      default: "",
    },
    fabric: {
      type: String,
      trim: true,
      default: "",
    },
    status: {
      type: String,
      enum: ["available", "booked", "sold"],
      default: "available",
    },
    images: {
      type: [String], // Cloudinary URLs only — never raw files
      validate: {
        validator: (arr) => arr.length > 0,
        message: "At least one image is required",
      },
    },
  },
  {
    timestamps: true, // adds createdAt and updatedAt automatically
  }
);

// Indexes to make filtering fast even as the catalogue grows
productSchema.index({ color: 1 });
productSchema.index({ style: 1 });
productSchema.index({ status: 1 });
productSchema.index({ price: 1 });

const Product = mongoose.model("Product", productSchema);

export default Product;
