// Reusable fetch wrapper (slide 17) and authenticated fetch (slide 22).
export async function apiFetch(url, options = {}) {
  const res = await fetch(url, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...options.headers },
  });
  if (!res.ok) {
    const body = await res.text();
    throw new Error(`HTTP ${res.status}: ${body}`);
  }
  if (res.status === 204) return null;   // No Content: nothing to parse
  return res.json();
}

let authToken = null;                    // kept in memory only, never hardcoded
export const setToken = (t) => { authToken = t; };
export const authHeaders = () => (authToken ? { Authorization: `Bearer ${authToken}` } : {});
export const authFetch = (url, options = {}) =>
  apiFetch(url, { ...options, headers: { ...options.headers, ...authHeaders() } });
