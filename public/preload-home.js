// Discover campaign art while the application chunks load, only on the homepage.
if (window.location.pathname === '/') {
  const preload = document.createElement('link');
  preload.rel = 'preload';
  preload.as = 'image';
  preload.href = window.matchMedia('(max-aspect-ratio: 4/5)').matches
    ? '/assets/hero/fibre-light-portrait.webp'
    : '/assets/hero/fibre-light.webp';
  preload.fetchPriority = 'high';
  document.head.appendChild(preload);
}
