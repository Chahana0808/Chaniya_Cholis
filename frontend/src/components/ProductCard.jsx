import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import AvailabilityBadge from "./AvailabilityBadge.jsx";

export default function ProductCard({ product }) {
  const displayName =
    product.itemCode && product.title
      ? `${product.itemCode}_${product.title}`
      : product.title || product.itemCode || "Untitled product";

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="group"
    >
      <Link to={`/product/${product._id}`} className="block">
        <div className="rounded-2xl overflow-hidden shadow-card bg-white/60 aspect-[3/4] relative">
          <img
            src={product.images[0]}
            alt={displayName}
            loading="lazy"
            className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${
              product.status === "sold" ? "brightness-75" : ""
            }`}
          />
          <div className="absolute top-3 right-3">
            <AvailabilityBadge status={product.status} />
          </div>
        </div>
        <div className="pt-3 px-1 flex items-baseline justify-between">
          <h3 className="font-display text-lg text-ink truncate">{displayName}</h3>
          <span className="font-body text-terracotta font-medium whitespace-nowrap ml-2">
            ${product.price.toLocaleString("en-US")}
          </span>
        </div>
      </Link>
    </motion.div>
  );
}
