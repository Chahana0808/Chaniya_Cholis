function normalizeBaseUrl(raw) {
  const value = (raw || "").trim();

  if (!value) {
    return "http://localhost:5000/api";
  }

  const withoutTrailingSlash = value.replace(/\/+$/, "");
  return withoutTrailingSlash.endsWith("/api")
    ? withoutTrailingSlash
    : `${withoutTrailingSlash}/api`;
}

export const BASE_URL = normalizeBaseUrl(import.meta.env.VITE_API_URL);
