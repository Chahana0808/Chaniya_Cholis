import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-blush/30 via-cream/40 to-ivory">
      <div className="max-w-6xl mx-auto px-6 pt-16 pb-20 text-center">
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="uppercase tracking-[0.35em] text-xs text-terracotta mb-4"
        >
          Navratri Collection
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-display text-5xl sm:text-6xl italic text-ink mb-5"
        >
          Chaniya Cholis, chosen with care
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-body text-ink/70 max-w-xl mx-auto"
        >
          A small, handpicked collection — every piece photographed in detail so you can
          browse from home and reach out when something catches your eye.
        </motion.p>
      </div>

      {/* Signature arch shape, echoing a mandap silhouette — the one
          recurring motif used sparingly across the site. */}
      <svg
        className="absolute -bottom-1 left-0 w-full text-ivory"
        viewBox="0 0 1200 80"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0,80 L0,40 Q600,-20 1200,40 L1200,80 Z" fill="currentColor" />
      </svg>
    </section>
  );
}
