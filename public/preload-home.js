// Discover campaign art while the application chunks load, only on the homepage.
if (window.location.pathname === '/') {
  const preload = document.createElement('link');
  preload.rel = 'preload';
  preload.as = 'image';
  preload.href = window.matchMedia('(max-width:760px)').matches
    ? '/assets/orbit/laptop-small.webp'
    : '/assets/orbit/laptop.webp';
  preload.fetchPriority = 'high';
  document.head.appendChild(preload);
}
