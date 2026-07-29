// Catches errors from any route/controller and returns a consistent shape.
// Keeps controllers clean — they just throw or call next(err).
export function errorHandler(err, req, res, next) {
  console.error(err);

  if (err.name === "ValidationError") {
    return res.status(400).json({ message: err.message });
  }

  if (err.code === 11000) {
    return res.status(409).json({ message: "Item code already exists" });
  }

  res.status(err.status || 500).json({
    message: err.message || "Something went wrong on the server",
  });
}
