// Early UI preference bootstrap. Kept in the external file so JavaScript is never rendered as page text.
try {
  const d = document.documentElement;
  const l = localStorage.getItem('arMd.lang');
  const th = localStorage.getItem('arMd.theme');
  if (l === 'en') {
    d.lang = 'en';
    d.dir = 'ltr';
  }
  if (th === 'dark' || (!th && matchMedia('(prefers-color-scheme: dark)').matches)) {
    d.setAttribute('data-theme', 'dark');
  }
} catch (_) {
  /* Storage may be disabled; keep the default preferences. */
}
