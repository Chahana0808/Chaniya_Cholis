const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export async function manageLogin(password) {
  const res = await fetch(`${BASE_URL}/manage/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ password }),
  });
  if (!res.ok) throw new Error((await res.json()).message || "Login failed");
  return res.json(); // { token }
}
