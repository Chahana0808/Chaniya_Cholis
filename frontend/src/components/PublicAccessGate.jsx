import { useState } from "react";
import { usePublicAccess } from "../context/PublicAccessContext.jsx";

export default function PublicAccessGate() {
  const { unlockSite } = usePublicAccess();
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      await unlockSite(password);
    } catch (err) {
      setError(err.message || "Access denied");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(180,141,78,0.18),_transparent_32%),linear-gradient(180deg,_#fbf6ef_0%,_#f5ecdf_100%)] px-6 py-12 flex items-center justify-center">
      <div className="w-full max-w-md rounded-[2rem] border border-gold/20 bg-white/80 backdrop-blur-sm shadow-card p-8">
        <p className="text-xs uppercase tracking-[0.35em] text-terracotta/80 mb-3">Private Preview</p>
        <h1 className="font-display text-4xl text-ink mb-3">Enter access code</h1>
        <p className="font-body text-ink/70 mb-6">
          This catalogue is shared privately. Enter the code you received with the link to continue.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Access code"
            className="w-full rounded-xl border border-ink/15 bg-white px-4 py-3 font-body focus:outline-none focus:ring-2 focus:ring-terracotta/40"
            required
          />

          {error && <p className="text-sm text-terracotta">{error}</p>}

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-full bg-terracotta text-white px-6 py-3 font-body text-sm uppercase tracking-wider disabled:opacity-60"
          >
            {submitting ? "Checking..." : "Open catalogue"}
          </button>
        </form>
      </div>
    </div>
  );
}