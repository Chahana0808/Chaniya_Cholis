export default function About() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <p className="thread-divider mb-6"><span className="text-xs uppercase tracking-[0.3em]">Our Story</span></p>
      <h1 className="font-display text-4xl italic text-center mb-8">About Grace and Glow Ethnics</h1>
      <div className="font-body text-ink/80 leading-relaxed space-y-5">
        <p>
          Grace and Glow Ethnics is a small, personally curated collection of Chaniya Cholis,
          put together for Navratri each year. Every piece is chosen and photographed by hand —
          there's no warehouse, no mass production, just a genuine love for the craft and
          colour of these outfits.
        </p>
        <p>
          Because the collection is limited, availability changes quickly during the
          festival season. If something catches your eye, reach out early — pieces marked
          "Booked" are being held for another customer, and "Sold" pieces are kept on the
          site simply as a record of past collections.
        </p>
        <p>
          We believe browsing for your Navratri outfit should feel unhurried and personal,
          which is why every enquiry is answered directly — no automated checkout, just a
          conversation.
        </p>
      </div>
      <div className="mt-12 text-center">
        <a
          href="mailto:homerootshub@gmail.com"
          className="inline-block rounded-full bg-terracotta text-white px-10 py-3 font-body text-sm uppercase tracking-wider shadow-card hover:bg-terracotta/90 transition-colors"
        >
          Contact Us
        </a>
      </div>
    </div>
  );
}
