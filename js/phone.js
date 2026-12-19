// Phones and portrait screens: the order steps are plain photographs, not a pinned scroll. Must load before assets/system.js.
if (matchMedia('(max-width: 639px), (max-width: 1279px) and (orientation: portrait)').matches) {
  document.querySelectorAll('[data-moment="photo-chapters"]').forEach(function (s) { s.removeAttribute('data-moment'); });
}
