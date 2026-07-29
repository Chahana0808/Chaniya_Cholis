import { useEffect, useState } from "react";
import Hero from "../components/Hero.jsx";
import FilterPanel from "../components/FilterPanel.jsx";
import ProductGrid from "../components/ProductGrid.jsx";
import LoadingSpinner from "../components/LoadingSpinner.jsx";
import { fetchProducts } from "../api/products.js";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [filters, setFilters] = useState({
    minPrice: "",
    maxPrice: "",
    availability: "",
    sort: "newest",
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Products re-fetch any time a filter changes — no page reload,
  // just a new request with the combined query params.
  useEffect(() => {
    setLoading(true);
    fetchProducts(filters)
      .then((data) => {
        setProducts(data);
        setError(null);
      })
      .catch(() => setError("Couldn't load products. Please try again shortly."))
      .finally(() => setLoading(false));
  }, [filters]);

  return (
    <div>
      <Hero />
      <div className="max-w-6xl mx-auto px-6 py-14">
        <FilterPanel filters={filters} setFilters={setFilters} />
        {loading ? (
          <LoadingSpinner />
        ) : error ? (
          <p className="text-center text-terracotta py-16">{error}</p>
        ) : (
          <ProductGrid products={products} />
        )}
      </div>
    </div>
  );
}
