import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function ImageGallery({ images, alt }) {
  const [active, setActive] = useState(0);

  return (
    <div>
      <div className="rounded-2xl overflow-hidden shadow-soft bg-white/60 aspect-[3/4] mb-4">
        <AnimatePresence mode="wait">
          <motion.img
            key={images[active]}
            src={images[active]}
            alt={`${alt} — image ${active + 1}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="w-full h-full object-cover"
          />
        </AnimatePresence>
      </div>

      {images.length > 1 && (
        <div className="flex gap-3 overflow-x-auto pb-1">
          {images.map((img, i) => (
            <button
              key={img}
              onClick={() => setActive(i)}
              aria-label={`View image ${i + 1}`}
              className={`shrink-0 w-16 h-20 rounded-lg overflow-hidden border-2 transition-colors ${
                i === active ? "border-terracotta" : "border-transparent opacity-70 hover:opacity-100"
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
