import ProductCard from "./ProductCard.jsx";

export default function ProductGrid({ products }) {
  if (products.length === 0) {
    return (
      <div className="text-center py-20 font-body text-ink/60">
        <p className="font-display text-2xl mb-2">No cholis match these filters</p>
        <p>Try widening your price range or clearing a filter.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-5 gap-y-10">
      {products.map((product) => (
        <ProductCard key={product._id} product={product} />
      ))}
    </div>
  );
}
