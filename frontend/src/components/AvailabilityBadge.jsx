const styles = {
  available: "bg-sage/25 text-sage border-sage/40",
  booked: "bg-gold/20 text-gold border-gold/40",
  sold: "bg-ink/10 text-ink/60 border-ink/20",
};

const labels = {
  available: "Available",
  booked: "Booked",
  sold: "Sold",
};

export default function AvailabilityBadge({ status }) {
  return (
    <span
      className={`inline-block px-3 py-1 rounded-full text-xs uppercase tracking-wider border ${styles[status]}`}
    >
      {labels[status]}
    </span>
  );
}
