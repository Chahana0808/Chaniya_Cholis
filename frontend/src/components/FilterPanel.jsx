const PRICE_RANGES = [
  { label: "Any price", min: "", max: "" },
  { label: "Under $60", min: "", max: "59.99" },
  { label: "$60 - $84", min: "60", max: "84.99" },
  { label: "$85 - $109", min: "85", max: "109.99" },
  { label: "$110 - $134", min: "110", max: "134.99" },
  { label: "$135 - $150", min: "135", max: "150" },
];

const SORT_OPTIONS = [
  { label: "Newest first", value: "newest" },
  { label: "Price: Low to High", value: "priceAsc" },
  { label: "Price: High to Low", value: "priceDesc" },
];

export default function FilterPanel({ filters, setFilters }) {
  function update(key, value) {
    setFilters((prev) => ({ ...prev, [key]: value }));
  }

  function handlePriceChange(e) {
    const range = PRICE_RANGES.find((option) => option.label === e.target.value) || PRICE_RANGES[0];
    setFilters((prev) => ({ ...prev, minPrice: range.min, maxPrice: range.max }));
  }

  function clearAll() {
    setFilters({ minPrice: "", maxPrice: "", availability: "", sort: "priceAsc" });
  }

  const selectedPriceLabel =
    PRICE_RANGES.find((range) => range.min === filters.minPrice && range.max === filters.maxPrice)?.label ||
    PRICE_RANGES[0].label;

  return (
    <div className="flex flex-wrap items-center gap-3 mb-10">
      <select
        value={selectedPriceLabel}
        onChange={handlePriceChange}
        className="rounded-full border border-ink/20 bg-white/70 px-4 py-2 text-sm font-body focus:outline-none focus:ring-2 focus:ring-terracotta/40"
      >
        {PRICE_RANGES.map((r) => (
          <option key={r.label} value={r.label}>{r.label}</option>
        ))}
      </select>

      <select
        value={filters.sort}
        onChange={(e) => update("sort", e.target.value)}
        className="rounded-full border border-ink/20 bg-white/70 px-4 py-2 text-sm font-body focus:outline-none focus:ring-2 focus:ring-terracotta/40"
      >
        {SORT_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>{option.label}</option>
        ))}
      </select>

      <select
        value={filters.availability}
        onChange={(e) => update("availability", e.target.value)}
        className="rounded-full border border-ink/20 bg-white/70 px-4 py-2 text-sm font-body focus:outline-none focus:ring-2 focus:ring-terracotta/40"
      >
        <option value="">Available &amp; Booked</option>
        <option value="available">Available only</option>
        <option value="booked">Booked only</option>
      </select>

      {(filters.minPrice || filters.maxPrice || filters.availability || filters.sort !== "priceAsc") && (
        <button
          onClick={clearAll}
          className="text-sm text-terracotta underline underline-offset-2 hover:text-ink transition-colors"
        >
          Clear filters
        </button>
      )}
    </div>
  );
}
