import { useEffect, useState } from "react";
import ProductForm from "./ProductForm.jsx";
import LoadingSpinner from "../../components/LoadingSpinner.jsx";
import AvailabilityBadge from "../../components/AvailabilityBadge.jsx";
import { useManageAuth } from "../../context/ManageAuthContext.jsx";
import {
  fetchProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../../api/products.js";

export default function ManageDashboard() {
  const { token, logout } = useManageAuth();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingProduct, setEditingProduct] = useState(null); // null = not editing, "new" = adding
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  function loadProducts() {
    setLoading(true);
    // "all" tells the API to skip its default sold-hiding filter, so the
    // dashboard shows every product regardless of status.
    fetchProducts({ availability: "all" })
      .then(setProducts)
      .finally(() => setLoading(false));
  }

  useEffect(loadProducts, []);

  async function handleCreate(formData) {
    setSaving(true);
    setError(null);
    try {
      await createProduct(formData, token);
      setEditingProduct(null);
      loadProducts();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleUpdate(formData) {
    setSaving(true);
    setError(null);
    try {
      await updateProduct(editingProduct._id, formData, token);
      setEditingProduct(null);
      loadProducts();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id) {
    try {
      await deleteProduct(id, token);
      setConfirmDeleteId(null);
      loadProducts();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-display text-3xl italic">Manage Products</h1>
        <button onClick={logout} className="text-sm text-ink/60 underline">Log out</button>
      </div>

      {error && <p className="text-terracotta mb-4">{error}</p>}

      {editingProduct === "new" && (
        <div className="mb-10">
          <ProductForm onSubmit={handleCreate} onCancel={() => setEditingProduct(null)} saving={saving} />
        </div>
      )}

      {editingProduct && editingProduct !== "new" && (
        <div className="mb-10">
          <ProductForm
            product={editingProduct}
            onSubmit={handleUpdate}
            onCancel={() => setEditingProduct(null)}
            saving={saving}
          />
        </div>
      )}

      {!editingProduct && (
        <button
          onClick={() => setEditingProduct("new")}
          className="mb-8 rounded-full bg-terracotta text-white px-6 py-2 font-body text-sm uppercase tracking-wider"
        >
          + Add product
        </button>
      )}

      {loading ? (
        <LoadingSpinner />
      ) : (
        <div className="space-y-3">
          {products.map((p) => (
            
            <div
              key={p._id}
              className="flex items-center gap-4 bg-white/70 rounded-xl p-3 shadow-card"
            >
              <img src={p.images[0]} alt={p.title || p.itemCode || "Untitled product"} className="w-14 h-16 object-cover rounded-lg" />
              <div className="flex-1">
                <p className="font-body font-medium">{p.title || p.itemCode || "Untitled product"}</p>
                <p className="text-xs text-ink/50">{p.itemCode} · ${p.price.toLocaleString("en-US")}</p>
              </div>
              <AvailabilityBadge status={p.status} />
              <button
                onClick={() => setEditingProduct(p)}
                className="text-sm text-terracotta underline"
              >
                Edit
              </button>
              {confirmDeleteId === p._id ? (
                <span className="text-sm">
                  Sure?{" "}
                  <button onClick={() => handleDelete(p._id)} className="text-terracotta underline mr-2">Yes</button>
                  <button onClick={() => setConfirmDeleteId(null)} className="underline">No</button>
                </span>
              ) : (
                <button
                  onClick={() => setConfirmDeleteId(p._id)}
                  className="text-sm text-ink/50 underline"
                >
                  Delete
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
