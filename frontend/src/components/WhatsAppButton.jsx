// Replace with your actual WhatsApp business number (with country code, no + or spaces).
const WHATSAPP_NUMBER = "911234567890";

export default function WhatsAppButton({ product }) {
  const message = encodeURIComponent(
    `Hi! I'm interested in "${product.title}" (Item code: ${product.itemCode}). Is it still available?`
  );
  const link = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;

  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center justify-center gap-2 rounded-full bg-sage text-white px-8 py-3 font-body text-sm uppercase tracking-wider shadow-card hover:bg-sage/90 transition-colors"
    >
      Ask on WhatsApp
    </a>
  );
}
