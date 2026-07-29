import { BASE_URL } from "./baseUrl.js";

const REQUEST_TIMEOUT_MS = 12000;

function fetchWithTimeout(url, options = {}, timeoutMs = REQUEST_TIMEOUT_MS) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  return fetch(url, { ...options, signal: controller.signal }).finally(() => {
    clearTimeout(timeoutId);
  });
}

export async function fetchPublicAccessStatus() {
  const res = await fetchWithTimeout(`${BASE_URL}/access/status`);
  if (!res.ok) throw new Error("Failed to load site access status");
  return res.json();
}

export async function verifyPublicAccess(password) {
  const res = await fetchWithTimeout(`${BASE_URL}/access/verify`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ password }),
  });

  if (!res.ok) throw new Error((await res.json()).message || "Access denied");
  return res.json();
}