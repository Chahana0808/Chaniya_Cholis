import { useState } from "react";

const emptyProduct = {
  itemCode: "",
  title: "",
  description: "",
  price: "",
  color: "",
  style: "",
  fabric: "",
  status: "available",
};

// Used for both "Add product" (product=null) and "Edit product" (product set).
// Returns a FormData object via onSubmit so the parent can attach the auth token.
export default function ProductForm({ product, onSubmit, onCancel, saving }) {
  const [fields, setFields] = useState(
    product
      ? {
          itemCode: product.itemCode,
          title: product.title,
          description: product.description || "",
          price: product.price,
          color: product.color,
          style: product.style,
          fabric: product.fabric,
          status: product.status,
        }
      : emptyProduct
  );
  const [files, setFiles] = useState([]);
  const [imageUrls, setImageUrls] = useState("");
  const [formError, setFormError] = useState(null);

  function update(key, value) {
    setFields((prev) => ({ ...prev, [key]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    const hasFiles = files.length > 0;
    const hasUrls = imageUrls.trim().length > 0;

    if (!product && !hasFiles && !hasUrls) {
      setFormError("Please upload at least one image or paste Cloudinary URL(s).");
      return;
    }

    setFormError(null);
    const formData = new FormData();
    Object.entries(fields).forEach(([key, value]) => formData.append(key, value));
    files.forEach((file) => formData.append("images", file));
    if (hasUrls) formData.append("imageUrls", imageUrls);
    onSubmit(formData);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 bg-white/70 rounded-2xl p-6 shadow-card">
      <div className="grid sm:grid-cols-2 gap-4">
        <Field label="Item code" value={fields.itemCode} onChange={(v) => update("itemCode", v)} required disabled={!!product} />
        <Field label="Title" value={fields.title} onChange={(v) => update("title", v)} />
        <Field label="Price ($)" type="number" value={fields.price} onChange={(v) => update("price", v)} required />
        <Field label="Colour" value={fields.color} onChange={(v) => update("color", v)} />
        <Field label="Style" value={fields.style} onChange={(v) => update("style", v)} />
        <Field label="Fabric" value={fields.fabric} onChange={(v) => update("fabric", v)} />
      </div>

      <div>
        <label className="text-xs uppercase tracking-wider text-ink/50">Description</label>
        <textarea
          value={fields.description}
          onChange={(e) => update("description", e.target.value)}
          rows={3}
          className="w-full mt-1 rounded-xl border border-ink/20 px-4 py-2 font-body focus:outline-none focus:ring-2 focus:ring-terracotta/40"
        />
      </div>

      <div>
        <label className="text-xs uppercase tracking-wider text-ink/50">Availability</label>
        <select
          value={fields.status}
          onChange={(e) => update("status", e.target.value)}
          className="w-full mt-1 rounded-xl border border-ink/20 px-4 py-2 font-body"
        >
          <option value="available">Available</option>
          <option value="booked">Booked</option>
          <option value="sold">Sold</option>
        </select>
      </div>

      <div>
        <label className="text-xs uppercase tracking-wider text-ink/50">
          {product ? "Add more images (optional)" : "Images"}
        </label>
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp"
          multiple
          onChange={(e) => setFiles(Array.from(e.target.files))}
          className="w-full mt-1 font-body text-sm"
        />
        {!product && files.length === 0 && (
          <p className="text-xs text-ink/50 mt-1">At least one image is required.</p>
        )}
      </div>

      <div>
        <label className="text-xs uppercase tracking-wider text-ink/50">
          Cloudinary image URL(s) (optional)
        </label>
        <textarea
          value={imageUrls}
          onChange={(e) => setImageUrls(e.target.value)}
          rows={3}
          placeholder="Paste one URL per line, or comma-separated URLs"
          className="w-full mt-1 rounded-xl border border-ink/20 px-4 py-2 font-body focus:outline-none focus:ring-2 focus:ring-terracotta/40"
        />
      </div>

      {formError && <p className="text-terracotta text-sm">{formError}</p>}

      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          disabled={saving}
          className="rounded-full bg-terracotta text-white px-6 py-2 font-body text-sm uppercase tracking-wider disabled:opacity-60"
        >
          {saving ? "Saving..." : product ? "Save changes" : "Add product"}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="rounded-full border border-ink/20 px-6 py-2 font-body text-sm uppercase tracking-wider"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

function Field({ label, value, onChange, type = "text", required, disabled }) {
  return (
    <div>
      <label className="text-xs uppercase tracking-wider text-ink/50">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        disabled={disabled}
        className="w-full mt-1 rounded-xl border border-ink/20 px-4 py-2 font-body focus:outline-none focus:ring-2 focus:ring-terracotta/40 disabled:bg-ink/5"
      />
    </div>
  );
}
