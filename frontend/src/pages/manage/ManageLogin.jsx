import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { manageLogin } from "../../api/manageAuth.js";
import { useManageAuth } from "../../context/ManageAuthContext.jsx";

export default function ManageLogin() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const { login, isAuthenticated } = useManageAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/manage/dashboard", { replace: true });
    }
  }, [isAuthenticated, navigate]);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const { token } = await manageLogin(password);
      login(token);
      navigate("/manage/dashboard");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-sm mx-auto px-6 py-24">
      <h1 className="font-display text-3xl italic text-center mb-8">Manage Access</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          autoFocus
          className="w-full rounded-full border border-ink/20 px-5 py-3 font-body focus:outline-none focus:ring-2 focus:ring-terracotta/40"
        />
        {error && <p className="text-terracotta text-sm text-center">{error}</p>}
        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-full bg-terracotta text-white py-3 font-body uppercase tracking-wider text-sm disabled:opacity-60"
        >
          {loading ? "Checking..." : "Enter"}
        </button>
      </form>
    </div>
  );
}
