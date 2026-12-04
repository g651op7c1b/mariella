/* ── YOUR DETAILS ─────────────────────────────────────────────────
   Fill these in once; they appear in the footer of every page and on the legal page.
   Italian law (art. 35 DPR 633/1972) requires the Partita IVA on the homepage
   of a site connected to a VAT-registered activity.
──────────────────────────────────────────────────────────────────── */
const SITE = {
  name:    'Maria Britze',
  alias:   'Mariella Maria Brittel',
  city:    'Guiglia (MO), Italy',
  address: '',   // street address, e.g. 'Via Roma 1, 41052 Guiglia (MO), Italy'
  email:   '',   // e.g. 'hello@mariabritze.com'
  vat:     ''    // Partita IVA, e.g. 'IT01234567890'
};

/* footer: fills <footer class="site-footer" id="site-footer"></footer> on each page */
{
  const year = new Date().getFullYear();
  const f = document.getElementById('site-footer');
  if (f) {
    const parts = [`© ${year} ${SITE.name}`];
    if (SITE.vat) parts.push(`P.IVA ${SITE.vat}`);
    f.textContent = '';
    for (const p of parts) { const s = document.createElement('span'); s.textContent = p; f.appendChild(s); }
    const a = document.createElement('a'); a.href = 'legal.html'; a.textContent = 'Copyright & Privacy';
    f.appendChild(a);
  }
  // legal page: fill <span data-site="email"> etc.
  for (const el of document.querySelectorAll('[data-site]')) {
    const v = SITE[el.dataset.site];
    if (v) { el.textContent = v; el.classList.remove('todo'); }
    else el.classList.add('todo');
    if (el.dataset.site === 'email' && v && el.tagName === 'A') el.href = 'mailto:' + v;
  }
}
