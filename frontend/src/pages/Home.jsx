import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Hero from "../components/Hero.jsx";
import FilterPanel from "../components/FilterPanel.jsx";
import ProductGrid from "../components/ProductGrid.jsx";
import LoadingSpinner from "../components/LoadingSpinner.jsx";
import { fetchProducts } from "../api/products.js";

export default function Home() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [slowLoad, setSlowLoad] = useState(false);
  const [error, setError] = useState(null);

  // Filters are URL-driven so they survive navigation.
  const filters = {
    minPrice: searchParams.get("minPrice") || "",
    maxPrice: searchParams.get("maxPrice") || "",
    availability: searchParams.get("availability") || "",
    sort: searchParams.get("sort") || "priceAsc",
  };

  function setFilters(updater) {
    const next = typeof updater === "function" ? updater(filters) : updater;
    const params = new URLSearchParams();
    if (next.minPrice) params.set("minPrice", next.minPrice);
    if (next.maxPrice) params.set("maxPrice", next.maxPrice);
    if (next.availability) params.set("availability", next.availability);
    // "priceAsc" is the default, no need to clutter the URL with it
    if (next.sort && next.sort !== "priceAsc") params.set("sort", next.sort);
    setSearchParams(params, { replace: true });
  }

  useEffect(() => {
    setLoading(true);
    fetchProducts(filters)
      .then((data) => {
        setProducts(data);
        setError(null);
      })
      .catch(() => setError("Couldn't load products. Please try again shortly."))
      .finally(() => setLoading(false));
  }, [searchParams]);

  // Show a hint message if the server takes longer than usual (cold start).
  useEffect(() => {
    if (!loading) { setSlowLoad(false); return; }
    const timer = setTimeout(() => setSlowLoad(true), 4000);
    return () => clearTimeout(timer);
  }, [loading]);

  return (
    <div>
      <Hero />
      <div className="max-w-6xl mx-auto px-6 py-14">
        <FilterPanel filters={filters} setFilters={setFilters} />
        {loading ? (
          <div className="flex flex-col items-center gap-3 py-24">
            <LoadingSpinner />
            {slowLoad && (
              <p className="text-sm text-ink/50 text-center max-w-xs">
                First visit? The server is warming up — should be ready in a moment.
              </p>
            )}
          </div>
        ) : error ? (
          <p className="text-center text-terracotta py-16">{error}</p>
        ) : (
          <ProductGrid products={products} />
        )}
      </div>
    </div>
  );
}
