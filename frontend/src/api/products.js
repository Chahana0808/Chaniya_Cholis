import { BASE_URL } from "./baseUrl.js";

const REQUEST_TIMEOUT_MS = 12000;

function fetchWithTimeout(url, options = {}, timeoutMs = REQUEST_TIMEOUT_MS) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  return fetch(url, { ...options, signal: controller.signal }).finally(() => {
    clearTimeout(timeoutId);
  });
}

function getPublicAccessHeaders() {
  const accessCode = sessionStorage.getItem("siteAccessCode");
  return accessCode ? { "x-site-access-code": accessCode } : {};
}

// Builds a query string from a filters object, skipping empty values.
function buildQuery(filters = {}) {
  const params = new URLSearchParams();
  Object.entries(filters).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      params.append(key, value);
    }
  });
  return params.toString();
}

export async function fetchProducts(filters = {}) {
  const query = buildQuery(filters);
  const res = await fetchWithTimeout(`${BASE_URL}/products${query ? `?${query}` : ""}`, {
    headers: getPublicAccessHeaders(),
  });
  if (!res.ok) throw new Error("Failed to load products");
  return res.json();
}

export async function fetchProductById(id) {
  const res = await fetchWithTimeout(`${BASE_URL}/products/${id}`, {
    headers: getPublicAccessHeaders(),
  });
  if (!res.ok) throw new Error("Product not found");
  return res.json();
}

export async function fetchFilterOptions() {
  const res = await fetchWithTimeout(`${BASE_URL}/products/filters`, {
    headers: getPublicAccessHeaders(),
  });
  if (!res.ok) throw new Error("Failed to load filter options");
  return res.json();
}

export async function createProduct(formData, token) {
  const res = await fetchWithTimeout(`${BASE_URL}/products`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
    body: formData, // FormData — includes files, so no Content-Type header set manually
  });
  if (!res.ok) throw new Error((await res.json()).message || "Failed to create product");
  return res.json();
}

export async function updateProduct(id, formData, token) {
  const res = await fetchWithTimeout(`${BASE_URL}/products/${id}`, {
    method: "PUT",
    headers: { Authorization: `Bearer ${token}` },
    body: formData,
  });
  if (!res.ok) throw new Error((await res.json()).message || "Failed to update product");
  return res.json();
}

export async function deleteProduct(id, token) {
  const res = await fetchWithTimeout(`${BASE_URL}/products/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error((await res.json()).message || "Failed to delete product");
  return res.json();
}
