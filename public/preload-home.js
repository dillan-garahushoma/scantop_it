// Discover campaign art while the application chunks load, only on the homepage.
if (window.location.pathname === '/') {
  const preload = document.createElement('link');
  preload.rel = 'preload';
  preload.as = 'image';
  preload.href = window.matchMedia('(max-width:760px)').matches
    ? '/assets/signal/hardware-small.webp'
    : '/assets/signal/hardware.webp';
  preload.fetchPriority = 'high';
  document.head.appendChild(preload);
}
