export default function LoadingSpinner() {
  return (
    <div className="flex justify-center py-24" role="status" aria-label="Loading">
      <div className="w-8 h-8 rounded-full border-2 border-terracotta/30 border-t-terracotta animate-spin" />
    </div>
  );
}
