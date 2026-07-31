import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import ImageGallery from "../components/ImageGallery.jsx";
import AvailabilityBadge from "../components/AvailabilityBadge.jsx";
import LoadingSpinner from "../components/LoadingSpinner.jsx";
import { fetchProductById } from "../api/products.js";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchProductById(id)
      .then(setProduct)
      .catch(() => setError("This product couldn't be found."));
  }, [id]);

  if (error) {
    return (
      <div className="max-w-6xl mx-auto px-6 py-24 text-center">
        <p className="font-display text-2xl mb-4">{error}</p>
        <Link to="/" className="text-terracotta underline">Back to the collection</Link>
      </div>
    );
  }

  if (!product) return <LoadingSpinner />;

  const displayName = product.title || product.itemCode || "Untitled product";

  const specs = [
    { label: "Colour", value: product.color },
    { label: "Style", value: product.style },
    { label: "Fabric", value: product.fabric },
    { label: "Item code", value: product.itemCode },
  ].filter((spec) => spec.value);

  return (
    <div className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-2 gap-12">
      <ImageGallery images={product.images} alt={displayName} />

      <div>
        <div className="mb-3"><AvailabilityBadge status={product.status} /></div>
        <h1 className="font-display text-4xl text-ink mb-2">{displayName}</h1>
        <p className="font-body text-2xl text-terracotta mb-6">
          ${product.price.toLocaleString("en-US")}
        </p>

        {product.description && (
          <p className="font-body text-ink/80 leading-relaxed mb-8">{product.description}</p>
        )}

        {specs.length > 0 && (
          <dl className="grid grid-cols-2 gap-y-4 gap-x-6 mb-10 border-t border-ink/10 pt-6">
            {specs.map((s) => (
              <div key={s.label}>
                <dt className="text-xs uppercase tracking-wider text-ink/50">{s.label}</dt>
                <dd className="font-body text-ink">{s.value}</dd>
              </div>
            ))}
          </dl>
        )}

        {product.status !== "sold" ? (
          <a
            href="mailto:homerootshub@gmail.com"
            className="inline-block rounded-full bg-terracotta text-white px-10 py-3 font-body text-sm uppercase tracking-wider shadow-card hover:bg-terracotta/90 transition-colors"
          >
            Enquire About This Piece
          </a>
        ) : (
          <p className="text-ink/60 italic">This piece has been sold, but similar styles may be available — feel free to reach out.</p>
        )}
      </div>
    </div>
  );
}
