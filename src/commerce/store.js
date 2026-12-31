// Supabase publishable key. All authorisation is enforced in Postgres.
export const base =
  import.meta.env.VITE_SUPABASE_URL ||
  "https://vwihfdlbpuawkrwrgxnn.supabase.co";
const apikey =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  "sb_publishable_D0mVIZ6ZA5Yp4IXgECX4sw_FR8dDahK";
export async function post(
  path,
  body,
  token,
  signal = AbortSignal.timeout(22000),
  method = "POST",
) {
  const file = body instanceof Blob;
  const headers = {
    apikey,
    "Content-Type": file ? body.type : "application/json",
  };
  if (token) headers.Authorization = "Bearer " + token;
  const response = await fetch(base + path, {
    method,
    headers,
    body: file ? body : JSON.stringify(body),
    signal,
  });
  const data = await response.json().catch(() => null);
  if (!response.ok) {
    if (response.status === 401 && token)
      throw Error(
        "Your sign-in has expired. Sign out and request a fresh link.",
      );
    if (data?.code === "23505")
      throw Error(
        "That SKU, product address or payment reference is already used.",
      );
    if (data?.code === "23514")
      throw Error("Check required fields, prices and stock totals.");
    throw Error(
      data?.msg || data?.message || data?.error || "Please retry the request.",
    );
  }
  return data;
}
export const request = (op, payload, key) =>
  post("/functions/v1/store", { op, payload, key });
export const money = (n, c) =>
  c +
  " " +
  (n / 100).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
export let PRODUCTS = [];
let ids = new Map(),
  slugs = new Map(),
  pending,
  fresh = 0;
export const getProduct = (id) => ids.get(id);
export const getProductBySlug = (slug) => slugs.get(slug);
export function loadProducts() {
  if (Date.now() < fresh) return Promise.resolve();
  return (pending ??= post(
    "/rest/v1/rpc/scantop_catalogue",
    {},
    null,
    AbortSignal.timeout(12000),
  )
    .then((rows) => {
      if (!Array.isArray(rows))
        throw Error("Catalogue unavailable. Please refresh.");
      PRODUCTS = rows;
      ids = new Map(rows.map((p) => [p.id, p]));
      slugs = new Map(rows.map((p) => [p.slug, p]));
      fresh = Date.now() + 30000;
    })
    .finally(() => {
      pending = null;
    }));
}
export function loadForRoute({ location }) {
  let saved = false;
  try {
    saved = ["scantop-quote-v1", "scantop-quote-v2", "scantop-cart"].some(
      (k) => JSON.parse(localStorage.getItem(k) || "null")?.items?.length,
    );
  } catch {}
  if (/^\/products(\/|$)/.test(location.pathname)) return loadProducts();
  // A catalogue outage must not prevent access to support, contact or saved requests.
  if (saved)
    return loadProducts().catch(() => {
      console.warn("Catalogue unavailable. Showing saved descriptions.");
    });
}
