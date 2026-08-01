const config = {
  available: { pill: "bg-green-600", dot: "bg-green-300 animate-pulse", label: "Available" },
  booked:    { pill: "bg-amber-500",  dot: "bg-amber-200",             label: "Booked" },
  sold:      { pill: "bg-red-600",    dot: "bg-red-300",               label: "Sold" },
};

export default function AvailabilityBadge({ status }) {
  const { pill, dot, label } = config[status] ?? config.available;
  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-white shadow-md ${pill}`}>
      <span className={`w-2 h-2 rounded-full flex-shrink-0 ${dot}`} />
      {label}
    </span>
  );
}
