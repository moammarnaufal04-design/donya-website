// Runs before the first paint: marks the page so entrances start hidden, with a timer that shows everything anyway.
(function (d) {
  var c = d.documentElement.classList;
  c.add('m-enter', 'mo-js');
  setTimeout(function () { c.add('m-enter-done'); }, 700);
  setTimeout(function () { c.add('mo-safe'); }, 2500);
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) c.add('fade-ready');
})(document);
