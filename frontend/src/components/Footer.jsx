export default function Footer() {
  return (
    <footer className="mt-24 border-t border-ink/10 bg-cream/60">
      <div className="max-w-6xl mx-auto px-6 py-10 text-center">
        <div className="thread-divider mb-4">
          <span className="text-xs uppercase tracking-[0.3em]">Handpicked for Navratri</span>
        </div>
        <p className="font-body text-sm text-ink/70">
          © {new Date().getFullYear()} Grace and Glow Ethnics. Made with care for every Navratri.
        </p>
      </div>
    </footer>
  );
}
