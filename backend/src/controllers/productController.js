import Product from "../models/Product.js";
import cloudinary from "../config/cloudinary.js";

// GET /api/products
// Public listing — supports combinable filters via query params, e.g.
// /api/products?minPrice=60&maxPrice=85&sort=priceAsc
// Sold items are excluded by default unless explicitly requested.
export async function getProducts(req, res, next) {
  try {
    const { color, style, minPrice, maxPrice, availability, sort } = req.query;
    const filter = {};
    let sortOrder = { createdAt: -1 };

    if (color) filter.color = color;
    if (style) filter.style = style;

    if (availability === "all") {
      // used by the /manage dashboard — no status filter at all
    } else if (availability) {
      filter.status = availability;
    } else {
      filter.status = { $ne: "sold" }; // public default: hide sold items
    }

    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    if (sort === "priceAsc") {
      sortOrder = { price: 1, createdAt: -1 };
    } else if (sort === "priceDesc") {
      sortOrder = { price: -1, createdAt: -1 };
    }

    const products = await Product.find(filter).sort(sortOrder);
    res.json(products);
  } catch (err) {
    next(err);
  }
}

// GET /api/products/:id
export async function getProductById(req, res, next) {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  } catch (err) {
    next(err);
  }
}

// GET /api/products/filters
// Returns the distinct filter values currently in the catalogue, so the
// frontend filter panel always reflects real data (no hardcoded lists).
export async function getFilterOptions(req, res, next) {
  try {
    const [colors, styles] = await Promise.all([
      Product.distinct("color", { status: { $ne: "sold" } }),
      Product.distinct("style", { status: { $ne: "sold" } }),
    ]);
    res.json({ colors, styles });
  } catch (err) {
    next(err);
  }
}

// POST /api/products (manage only)
// Expects multipart/form-data: product fields + up to 10 "images" files.
export async function createProduct(req, res, next) {
  try {
    const uploadedUrls = await uploadImagesToCloudinary(req.files);
    const manualUrls = parseImageUrls(req.body.imageUrls);
    const imageUrls = [...manualUrls, ...uploadedUrls];

    if (imageUrls.length === 0) {
      return res.status(400).json({ message: "Please upload at least one image or provide Cloudinary image URLs" });
    }

    const product = await Product.create({
      ...req.body,
      images: imageUrls,
    });

    res.status(201).json(product);
  } catch (err) {
    next(err);
  }
}

// PUT /api/products/:id (manage only)
// Supports updating fields and/or adding new images in the same request.
export async function updateProduct(req, res, next) {
  try {
    const updates = { ...req.body };
    const manualUrls = parseImageUrls(req.body.imageUrls);
    delete updates.imageUrls;

    if (req.files && req.files.length > 0) {
      const newUrls = await uploadImagesToCloudinary(req.files);
      const existing = await Product.findById(req.params.id);
      updates.images = [...(existing?.images || []), ...manualUrls, ...newUrls];
    } else if (manualUrls.length > 0) {
      const existing = await Product.findById(req.params.id);
      updates.images = [...(existing?.images || []), ...manualUrls];
    }

    const product = await Product.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });

    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  } catch (err) {
    next(err);
  }
}

// DELETE /api/products/:id (manage only)
// Prefer marking as "sold" from the frontend — this endpoint exists for
// genuine mistakes (e.g. a product added by accident).
export async function deleteProduct(req, res, next) {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json({ message: "Product deleted" });
  } catch (err) {
    next(err);
  }
}

// Helper: uploads an array of in-memory files to Cloudinary and returns URLs.
async function uploadImagesToCloudinary(files = []) {
  const uploads = files.map(
    (file) =>
      new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { folder: "chaniya-cholis", quality: "auto", fetch_format: "auto" },
          (error, result) => {
            if (error) reject(error);
            else resolve(result.secure_url);
          }
        );
        stream.end(file.buffer);
      })
  );

  return Promise.all(uploads);
}

function parseImageUrls(rawValue) {
  if (!rawValue) return [];

  return String(rawValue)
    .split(/\r?\n|,/) // supports newline or comma-separated input
    .map((url) => url.trim())
    .filter(Boolean);
}
