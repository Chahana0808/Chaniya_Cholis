const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export async function fetchPublicAccessStatus() {
  const res = await fetch(`${BASE_URL}/access/status`);
  if (!res.ok) throw new Error("Failed to load site access status");
  return res.json();
}

export async function verifyPublicAccess(password) {
  const res = await fetch(`${BASE_URL}/access/verify`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ password }),
  });

  if (!res.ok) throw new Error((await res.json()).message || "Access denied");
  return res.json();
}