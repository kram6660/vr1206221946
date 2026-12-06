(() => { const L = ['hook','why','key','cases','rev','gov','howto','end'];
  const only = (new URLSearchParams(location.search).get('only') || '').split(',').filter(Boolean);
  for (const n of L) if (!only.length || only.includes(n)) document.write(`<script src='scenes/${n}.js' onerror='this.remove()'><\/script>`); })();
