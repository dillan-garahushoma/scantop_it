export function siteOrigin(raw) {
  if (!raw?.trim()) return '';
  const url = new URL(raw.trim());
  if (url.protocol !== 'https:' || url.username || url.password || url.pathname !== '/' || url.search || url.hash) throw new Error('VITE_SITE_ORIGIN must be an HTTPS origin without a path, query or credentials.');
  return url.origin;
}
