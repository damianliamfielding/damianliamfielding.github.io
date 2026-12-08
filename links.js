// Externe Links (target="_blank") absichern: Manche Browser-Erweiterungen blockieren
// den Klick darauf. Dann öffnen wir den Link selbst, notfalls im selben Tab.
window.addEventListener('click', function (e) {
  var a = e.target.closest && e.target.closest('a[target="_blank"]');
  if (!a || !e.defaultPrevented || e.button !== 0) return;
  var w = window.open(a.href, '_blank');
  if (w) { w.opener = null; } else { location.href = a.href; }
});
