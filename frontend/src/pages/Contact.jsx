const WHATSAPP_NUMBER = "911234567890"; // same number as WhatsAppButton — update both together
const INSTAGRAM_HANDLE = "@anaya.cholis"; // replace with your real handle
const EMAIL = "hello@example.com"; // replace with your real email

export default function Contact() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-16 text-center">
      <p className="thread-divider mb-6"><span className="text-xs uppercase tracking-[0.3em]">Get in Touch</span></p>
      <h1 className="font-display text-4xl italic mb-6">Contact</h1>
      <p className="font-body text-ink/80 mb-10">
        Have a question about a piece, sizing, or availability? Reach out directly —
        we usually reply within a day.
      </p>

      <div className="flex flex-col items-center gap-4">
        <a
          href={`https://wa.me/${WHATSAPP_NUMBER}`}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full sm:w-auto rounded-full bg-sage text-white px-10 py-3 font-body text-sm uppercase tracking-wider shadow-card hover:bg-sage/90 transition-colors"
        >
          Message on WhatsApp
        </a>
        <a
          href={`mailto:${EMAIL}`}
          className="w-full sm:w-auto rounded-full border border-terracotta text-terracotta px-10 py-3 font-body text-sm uppercase tracking-wider hover:bg-terracotta/10 transition-colors"
        >
          {EMAIL}
        </a>
        <p className="text-ink/60 font-body pt-4">
          Follow along on Instagram: <span className="text-terracotta">{INSTAGRAM_HANDLE}</span>
        </p>
      </div>
    </div>
  );
}
