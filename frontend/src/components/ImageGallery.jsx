import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

function Shimmer() {
  return (
    <div className="absolute inset-0 bg-cream animate-pulse" />
  );
}

export default function ImageGallery({ images, alt }) {
  const [active, setActive] = useState(0);
  const [loaded, setLoaded] = useState(false);

  function handleSelect(i) {
    if (i !== active) {
      setLoaded(false);
      setActive(i);
    }
  }

  return (
    <div>
      <div className="rounded-2xl overflow-hidden shadow-soft bg-cream aspect-[3/4] mb-4 relative">
        {!loaded && <Shimmer />}
        <AnimatePresence mode="wait">
          <motion.img
            key={images[active]}
            src={images[active]}
            alt={`${alt} — image ${active + 1}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: loaded ? 1 : 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onLoad={() => setLoaded(true)}
            className="w-full h-full object-cover"
          />
        </AnimatePresence>
      </div>

      {images.length > 1 && (
        <div className="flex gap-3 overflow-x-auto pb-1">
          {images.map((img, i) => (
            <button
              key={img}
              onClick={() => handleSelect(i)}
              aria-label={`View image ${i + 1}`}
              className={`shrink-0 w-20 h-24 rounded-xl overflow-hidden border-2 transition-all ${
                i === active
                  ? "border-terracotta scale-105 shadow-card"
                  : "border-transparent opacity-60 hover:opacity-100 hover:scale-105"
              }`}
            >
              <img src={img} alt="" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
