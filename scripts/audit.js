// Run in the rendered page (browser devtools or a browser tool's JS execution). Returns a JSON string.
// Usage: eval(await (await fetch('/path/to/audit.js')).text())  or paste the file body.
(() => {
  const parse = c => { const m = c.match(/rgba?\(([^)]+)\)/); if (!m) return null; const p = m[1].split(/[ ,\/]+/).filter(Boolean).map(Number); return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 }; };
  const lum = ({ r, g, b }) => { const f = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
  // Background images and gradients are ignored; compositing uses background colors only, so pages with text over images need a manual worst-case check.
  const bgOf = el => { const layers = []; for (let e = el; e; e = e.parentElement) { const c = parse(getComputedStyle(e).backgroundColor); if (c && c.a > 0) { layers.push(c); if (c.a >= 1) break; } } let base = { r: 255, g: 255, b: 255 }; for (const l of layers.reverse()) base = { r: l.r * l.a + base.r * (1 - l.a), g: l.g * l.a + base.g * (1 - l.a), b: l.b * l.a + base.b * (1 - l.a) }; return base; };
  const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
  const visible = el => { const cs = getComputedStyle(el); if (cs.visibility === 'hidden' || cs.display === 'none') return false; const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
  const count = (map, k) => { map[k] = (map[k] || 0) + 1; };

  const contrastFails = []; let checked = 0; let bodyText = null;
  const fonts = {}, sizes = {}, radii = {}, borders = {}, shadows = {};
  document.querySelectorAll('body *').forEach(el => {
    if (!visible(el)) return;
    const cs = getComputedStyle(el);
    if (cs.borderTopLeftRadius !== '0px') count(radii, cs.borderTopLeftRadius);
    ['Top', 'Right', 'Bottom', 'Left'].forEach(s => { if (cs['border' + s + 'Style'] !== 'none' && cs['border' + s + 'Width'] !== '0px') count(borders, cs['border' + s + 'Width']); });
    if (cs.boxShadow !== 'none') count(shadows, cs.boxShadow);
    const hasText = [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim());
    if (!hasText) return;
    count(fonts, cs.fontFamily.split(',')[0].trim().replace(/"/g, ''));
    count(sizes, cs.fontSize);
    let fg = parse(cs.color); if (!fg) return; const bg = bgOf(el);
    if (fg.a < 1) fg = { r: fg.r * fg.a + bg.r * (1 - fg.a), g: fg.g * fg.a + bg.g * (1 - fg.a), b: fg.b * fg.a + bg.b * (1 - fg.a) };
    const size = parseFloat(cs.fontSize), bold = parseInt(cs.fontWeight) >= 700;
    const large = size >= 24 || (size >= 18.66 && bold);
    const cr = ratio(fg, bg); checked++;
    if (cr < (large ? 3 : 4.5)) contrastFails.push({ text: el.textContent.trim().slice(0, 40), ratio: +cr.toFixed(2), size });
    if (!bodyText && el.matches('main p, article p') && el.textContent.trim().length > 60) bodyText = { text: el.textContent.trim().slice(0, 40), ratio: +cr.toFixed(2) };
  });

  const smallTargets = [];
  document.querySelectorAll('a,button,input,select,textarea,[role=button],summary').forEach(el => {
    if (!visible(el)) return;
    if (el.tagName === 'A' && getComputedStyle(el).display === 'inline' && el.closest('p,li,dd,td')) return;
    // A checkbox or radio wrapped in its label is hit through the whole label, so the label is the target.
    const wrap = (el.type === 'checkbox' || el.type === 'radio') && el.closest('label');
    const r = (wrap || el).getBoundingClientRect();
    if (r.height < 44 || r.width < 44) smallTargets.push({ text: (el.textContent || el.name || el.type || '').trim().slice(0, 30), w: Math.round(r.width), h: Math.round(r.height) });
  });

  const controls = [...document.querySelectorAll('input,select,textarea')].filter(c => visible(c) && !['checkbox', 'radio', 'hidden'].includes(c.type));
  const rowMisaligned = [];
  for (let i = 0; i < controls.length; i++) for (let j = i + 1; j < controls.length; j++) {
    const a = controls[i], b = controls[j];
    let p = a.parentElement; while (p && !p.contains(b)) p = p.parentElement;
    if (!p || p === a || p === b) continue;
    const wa = [...p.children].find(c => c.contains(a)), wb = [...p.children].find(c => c.contains(b));
    if (!wa || !wb || wa === wb) continue;
    const ra = wa.getBoundingClientRect(), rb = wb.getBoundingClientRect();
    const sideBySide = ra.right <= rb.left + 1 && Math.min(ra.bottom, rb.bottom) > Math.max(ra.top, rb.top);
    if (!sideBySide) continue;
    const ta = a.getBoundingClientRect().top, tb = b.getBoundingClientRect().top;
    if (Math.abs(ta - tb) > 2) rowMisaligned.push({ a: a.id || a.name || a.type, b: b.id || b.name || b.type, topDiffPx: Math.round(Math.abs(ta - tb)) });
  }
  const unlabeled =[...document.querySelectorAll('input,textarea,select')].filter(i => i.type !== 'hidden' && visible(i) && !(i.id && document.querySelector(`label[for="${i.id}"]`)) && !i.closest('label') && !i.getAttribute('aria-label') && !i.getAttribute('aria-labelledby')).map(i => i.name || i.id || i.type);
  const deadLinks = [...document.querySelectorAll('a')].filter(a => { const h = a.getAttribute('href'); return !h || h === '#'; }).map(a => a.textContent.trim().slice(0, 30));
  const emoji = (document.body.innerText.match(/\p{Extended_Pictographic}/gu) || []).filter(e => e !== '©' && e !== '®' && e !== '™').length;

  return JSON.stringify({
    url: location.pathname,
    theme: matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light',
    viewport: innerWidth, horizontalOverflow: document.documentElement.scrollWidth - innerWidth,
    contrast: { checked, fails: contrastFails.length, failures: contrastFails.slice(0, 10), bodyText },
    smallTargets: { count: smallTargets.length, items: smallTargets.slice(0, 10) },
    unlabeledInputs: unlabeled, rowMisaligned, deadLinks, emoji,
    inventory: { fonts, fontSizes: sizes, radii, borderWidths: borders, shadows }
  });
})()
