// Run in the rendered page (browser devtools or a browser tool's JS execution). Returns a JSON string.
// Usage: eval(await (await fetch('/path/to/audit.js')).text())  or paste the file body.
// Both themes in one call: set window.__auditThemes = ['light', 'dark'] first; the script sets data-theme on <html> for each, measures with transitions switched off, then restores it.
(() => {
  const audit = () => {
  const parse = c => { const s = c.match(/color\(srgb ([^)]+)\)/); if (s) { const q = s[1].split(/[ \/]+/).filter(Boolean).map(Number); return { r: q[0] * 255, g: q[1] * 255, b: q[2] * 255, a: q.length > 3 ? q[3] : 1 }; } const m = c.match(/rgba?\(([^)]+)\)/); if (!m) return null; const p = m[1].split(/[ ,\/]+/).filter(Boolean).map(Number); return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 }; };
  const lum = ({ r, g, b }) => { const f = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
  // Background images and gradients are ignored; compositing uses background colors only, so pages with text over images need a manual worst-case check.
  const bgOf = el => { const layers = []; for (let e = el; e; e = e.parentElement) { const c = parse(getComputedStyle(e).backgroundColor); if (c && c.a > 0) { layers.push(c); if (c.a >= 1) break; } } let base = { r: 255, g: 255, b: 255 }; for (const l of layers.reverse()) base = { r: l.r * l.a + base.r * (1 - l.a), g: l.g * l.a + base.g * (1 - l.a), b: l.b * l.a + base.b * (1 - l.a) }; return base; };
  const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
  const visible = el => { const cs = getComputedStyle(el); if (cs.visibility === 'hidden' || cs.display === 'none') return false; const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
  const count = (map, k) => { map[k] = (map[k] || 0) + 1; };

  const contrastFails = []; const bands = { below4_5: 0, from4_5to7: 0, atLeast7: 0 }; let checked = 0; let bodyText = null;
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
    const cr = ratio(fg, bg); checked++; if (cr < 4.5) bands.below4_5++; else if (cr < 7) bands.from4_5to7++; else bands.atLeast7++;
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
    // A stretched link (its ::after covers the row or card) is hit through that whole box, so the pseudo-element is the target.
    const pseudo = el.tagName === 'A' ? getComputedStyle(el, '::after') : null;
    const stretched = pseudo && pseudo.content !== 'none' && pseudo.position === 'absolute' ? { w: parseFloat(pseudo.width), h: parseFloat(pseudo.height) } : null;
    const w = stretched && stretched.w > r.width ? stretched.w : r.width, h = stretched && stretched.h > r.height ? stretched.h : r.height;
    if (h < 44 || w < 44) smallTargets.push({ text: (el.textContent || el.name || el.type || '').trim().slice(0, 30), w: Math.round(w), h: Math.round(h) });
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


  const nearGrid = v => Math.abs(v / 4 - Math.round(v / 4)) < 0.02;
  const offGridMap = {}, weights = {}, fillHues = {}, textHues = {}, fillColors = {};
  let fillElements = 0, textElements = 0;
  const hslOf = c => {
    const r = c.r / 255, g = c.g / 255, b = c.b / 255, max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2;
    if (max === min) return { h: 0, s: 0, l };
    const d = max - min, s2 = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    let h = max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
    return { h: Math.round(h * 60), s: s2, l };
  };
  const chromatic = c => { const x = hslOf(c); return x.s >= 0.4 && x.l > 0.08 && x.l < 0.97 ? x : null; };
  document.querySelectorAll('body *').forEach(el => {
    if (!visible(el)) return;
    const cs = getComputedStyle(el);
    ['paddingTop', 'paddingBottom', 'paddingLeft', 'paddingRight', 'marginTop', 'marginBottom', 'rowGap', 'columnGap'].forEach(prop => {
      if (cs[prop] === 'normal' || cs[prop] === 'auto') return;
      const v = parseFloat(cs[prop]);
      if (v > 2 && !nearGrid(v)) offGridMap[v + 'px'] = (offGridMap[v + 'px'] || 0) + 1;
    });
    const bg = parse(cs.backgroundColor);
    if (bg && bg.a >= 0.5) {
      const x = chromatic(bg);
      if (x) { fillElements++; const k = 'hue' + Math.round(x.h / 30) * 30; fillHues[k] = (fillHues[k] || 0) + 1; fillColors[cs.backgroundColor] = (fillColors[cs.backgroundColor] || 0) + 1; }
    }
    const hasOwnText = [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim());
    if (hasOwnText) {
      weights[cs.fontWeight] = (weights[cs.fontWeight] || 0) + 1;
      const fg = parse(cs.color);
      const x = fg && chromatic(fg);
      if (x) { textElements++; const k = 'hue' + Math.round(x.h / 30) * 30; textHues[k] = (textHues[k] || 0) + 1; }
    }
  });
  const inputsSmallText = [...document.querySelectorAll('input,select,textarea')].filter(i => visible(i) && !['checkbox', 'radio', 'hidden'].includes(i.type) && parseFloat(getComputedStyle(i).fontSize) < 16).map(i => i.name || i.id || i.type);
  const headingLeading = [...document.querySelectorAll('h1,h2,h3')].filter(visible).slice(0, 6).map(h => { const cs = getComputedStyle(h), size = parseFloat(cs.fontSize), lh = cs.lineHeight === 'normal' ? 1.2 * size : parseFloat(cs.lineHeight); return { tag: h.tagName, size, ratio: +(lh / size).toFixed(2) }; });
  const bodyP = document.querySelector('main p, p');
  const bodyLeading = bodyP ? +(parseFloat(getComputedStyle(bodyP).lineHeight) / parseFloat(getComputedStyle(bodyP).fontSize)).toFixed(2) : null;
  const disabledWithoutReason = [...document.querySelectorAll('button[disabled],input[disabled],select[disabled],textarea[disabled],[aria-disabled=true]')].filter(e => visible(e) && !e.getAttribute('aria-describedby') && !e.getAttribute('title')).map(e => (e.textContent || e.name || e.type || '').trim().slice(0, 30));

  const placeholderLowContrast = [...document.querySelectorAll('input[placeholder],textarea[placeholder]')].filter(visible).map(i => { const ph = parse(getComputedStyle(i, '::placeholder').color); return ph ? { name: i.name || i.id || i.type, ratio: +ratio({ r: ph.r, g: ph.g, b: ph.b }, bgOf(i)).toFixed(2) } : null; }).filter(x => x && x.ratio < 4.5);
  const justified = [...document.querySelectorAll('p,li,dd')].filter(e => visible(e) && getComputedStyle(e).textAlign === 'justify').length;
  const alphaTextColors = [...document.querySelectorAll('body *')].filter(e => { if (!visible(e) || ![...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())) return false; const c = parse(getComputedStyle(e).color); return c && c.a < 1; }).length;
  const defaultFontNames = ['system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Helvetica', 'Arial', 'sans-serif', 'ui-monospace', 'Menlo', 'Consolas', 'monospace', 'ui-sans-serif', 'serif'];
  const onlyDefaultFonts = Object.keys(fonts).every(f => defaultFontNames.includes(f));
  const floating = el => { for (let n = el; n && n !== document.body; n = n.parentElement) { const s = getComputedStyle(n); if (['absolute', 'fixed', 'sticky'].includes(s.position) || (s.position === 'relative' && s.zIndex !== 'auto') || n.tagName === 'DIALOG') return true; } return false; };
  const shadowedStatic = [...document.querySelectorAll('body *')].filter(e => visible(e) && getComputedStyle(e).boxShadow !== 'none' && !floating(e)).slice(0, 10).map(e => (e.tagName + '.' + String(e.className).split(' ')[0]).toLowerCase());
  const shadowIssues = { singleLayer: Object.keys(shadows).filter(sh => sh.split('rgb').length - 1 < 2).length, pureBlack: Object.keys(shadows).filter(sh => sh.includes('rgba(0, 0, 0')).length };
  const isNumberCell = t => { const x = t.replace('Rp', '').replace(/[ .,%+-]/g, ''); return x.length > 0 && [...x].every(ch => ch >= '0' && ch <= '9'); };
  const tableCells = [...document.querySelectorAll('td')].filter(visible);
  const numberCells = tableCells.filter(td => isNumberCell(td.textContent.trim()));
  const tableNumbersNotRight = numberCells.filter(td => !['right', 'end'].includes(getComputedStyle(td).textAlign)).length;
  const tableNumbersNotTabular = numberCells.filter(td => !getComputedStyle(td).fontVariantNumeric.includes('tabular-nums')).length;
  const tableEmptyCells = tableCells.filter(td => td.textContent.trim() === '' && !td.querySelector('img,svg,input,button')).length;
  const tableZebra = [...document.querySelectorAll('table')].some(t => { const rows = [...t.querySelectorAll('tbody tr')].filter(visible); if (rows.length < 4) return false; const bgs = rows.map(r => getComputedStyle(r).backgroundColor); return bgs.every((b, i) => i < 2 || b === bgs[i - 2]) && bgs[0] !== bgs[1]; });
  const toRgb = value => { const p = document.createElement('span'); p.style.color = value; document.body.appendChild(p); const c = getComputedStyle(p).color; p.remove(); return c; };
  const tokenNames = {};
  const rootStyle = getComputedStyle(document.documentElement);
  const collectTokens = rules => { for (const rule of rules) { if (rule.style) for (const n of rule.style) if (n.startsWith('--') && !(n in tokenNames)) tokenNames[n] = true; if (rule.cssRules) collectTokens(rule.cssRules); } };
  for (const sheet of document.styleSheets) { try { collectTokens(sheet.cssRules); } catch (e) { } }
  const colorOfToken = {};
  Object.keys(tokenNames).forEach(n => { const v = rootStyle.getPropertyValue(n).trim(); if (!v || !CSS.supports('color', v)) return; const c = toRgb(`var(${n})`); (colorOfToken[c] = colorOfToken[c] || []).push(n); });
  const accentName = ['--cta', '--accent', '--primary', '--brand'].find(n => rootStyle.getPropertyValue(n).trim());
  const accentColor = accentName ? toRgb(`var(${accentName})`) : null;

  const pageBgColor = (() => { const b = parse(getComputedStyle(document.body).backgroundColor), h = parse(getComputedStyle(document.documentElement).backgroundColor); const c = b && b.a > 0 ? getComputedStyle(document.body).backgroundColor : h && h.a > 0 ? getComputedStyle(document.documentElement).backgroundColor : 'rgb(255, 255, 255)'; return c; })();
  const pageArea = Math.max(1, document.documentElement.scrollWidth * document.documentElement.scrollHeight);
  const painted = new Map();
  document.querySelectorAll('body *').forEach(el => { if (!visible(el)) return; const c = getComputedStyle(el).backgroundColor, p = parse(c); if (!p || p.a < 0.5) return; const r = el.getBoundingClientRect(); if (r.width * r.height >= 1) painted.set(el, [c, r.width * r.height]); });
  const areaByColor = {};
  painted.forEach(([c, a], el) => { let inner = 0; painted.forEach(([, a2], f) => { if (f !== el && el.contains(f) && (f.parentElement === el || !painted.has(f.parentElement))) inner += a2; }); areaByColor[c] = (areaByColor[c] || 0) + Math.max(0, a - inner); });
  const paintedTotal = Object.values(areaByColor).reduce((x, y) => x + y, 0);
  areaByColor[pageBgColor] = (areaByColor[pageBgColor] || 0) + Math.max(0, pageArea - paintedTotal);
  const areas = Object.entries(areaByColor).map(([color, a]) => ({ color, token: (colorOfToken[color] || []).join(' '), pct: +(100 * a / pageArea).toFixed(1) })).filter(x => x.pct >= 1 || x.color === accentColor).sort((x, y) => y.pct - x.pct);
  const accentPct = accentColor ? +(100 * (areaByColor[accentColor] || 0) / pageArea).toFixed(1) : null;
  const accent = accentColor ? {
    token: accentName, color: accentColor, areaPct: accentPct,
    fillElements: [...document.querySelectorAll('body *')].filter(e => visible(e) && getComputedStyle(e).backgroundColor === accentColor).length,
    textElements: [...document.querySelectorAll('body *')].filter(e => visible(e) && getComputedStyle(e).color === accentColor && [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())).length
  } : null;
  const labOf = c => { const p = parse(c); if (!p) return { C: 0, h: 0 }; const f = v => { v /= 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; const r = f(p.r), g = f(p.g), bl = f(p.b); const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * bl), m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * bl), s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * bl); const a = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, b2 = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s; return { C: Math.hypot(a, b2), h: (Math.atan2(b2, a) * 180 / Math.PI + 360) % 360 }; };
  const pctOf = a => +(100 * a / pageArea).toFixed(1);
  const painters = Object.entries(areaByColor).map(([color, a]) => ({ color, token: (colorOfToken[color] || []).join(' '), pct: pctOf(a), ...labOf(color) })).filter(x => x.pct >= 0.5).sort((x, y) => y.pct - x.pct);
  const hueGroups = [];
  painters.filter(x => x.C >= 0.03).forEach(x => { const g = hueGroups.find(h => Math.min(Math.abs(h.hue - x.h), 360 - Math.abs(h.hue - x.h)) <= 25); if (g) { g.pct = +(g.pct + x.pct).toFixed(1); g.colors.push(x.color); } else hueGroups.push({ hue: Math.round(x.h), pct: x.pct, colors: [x.color] }); });
  const palette = { neutralPct: +painters.filter(x => x.C < 0.03).reduce((s, x) => s + x.pct, 0).toFixed(1), chromaticPct: +painters.filter(x => x.C >= 0.03).reduce((s, x) => s + x.pct, 0).toFixed(1), colors: painters.slice(0, 12).map(x => ({ color: x.color, token: x.token, pct: x.pct, hue: Math.round(x.h), chroma: +x.C.toFixed(3) })), hueFamilies: hueGroups.length, hueGroups: hueGroups.sort((x, y) => y.pct - x.pct), withinLimit: hueGroups.length <= 6 };

  const cornerSupport = CSS.supports('corner-shape', 'squircle');
  const roundedEls = [...document.querySelectorAll('body *')].filter(e => visible(e) && parseFloat(getComputedStyle(e).borderTopLeftRadius) > 0 && (r => parseFloat(getComputedStyle(e).borderTopLeftRadius) < Math.min(r.width, r.height) / 2 - 1)(e.getBoundingClientRect()));
  const corners = { supported: cornerSupport, withRadius: roundedEls.length, notSquircle: cornerSupport ? roundedEls.filter(e => !/^(squircle|superellipse\(2\))$/.test(getComputedStyle(e).cornerShape)).length : null };
  const focusables = [...document.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]):not([type=hidden]),select:not([disabled]),textarea:not([disabled])')].filter(visible).slice(0, 6);
  const previouslyFocused = document.activeElement;
  const focusRing = { checked: focusables.length, measured: 0, none: [], lowContrast: [], note: '' };
  const measureFocus = el => { const cs = getComputedStyle(el); const name = (el.textContent || el.name || el.type || el.tagName).trim().slice(0, 30); focusRing.measured++; const hasOutline = cs.outlineStyle !== 'none' && parseFloat(cs.outlineWidth) >= 2; if (!hasOutline && cs.boxShadow === 'none') { focusRing.none.push(name); return; } if (hasOutline) { const oc = parse(cs.outlineColor); if (oc) { const cr = ratio(oc, bgOf(el.parentElement || el)); if (cr < 3) focusRing.lowContrast.push({ name, ratio: +cr.toFixed(2) }); } } };
  if (previouslyFocused && previouslyFocused !== document.body && previouslyFocused.matches(':focus-visible')) measureFocus(previouslyFocused);
  focusables.forEach(el => { el.focus(); if (el.matches(':focus-visible')) measureFocus(el); });
  if (!focusRing.measured) focusRing.note = 'script focus did not match :focus-visible; press Tab in the browser tool, then run the audit again so the focused control is measured';
  if (previouslyFocused && previouslyFocused.focus && previouslyFocused !== document.body) previouslyFocused.focus(); else if (document.activeElement && document.activeElement.blur) document.activeElement.blur();

  return {
    url: location.pathname,
    theme: document.documentElement.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'),
    viewport: innerWidth, horizontalOverflow: ['clip', 'hidden'].includes(getComputedStyle(document.documentElement).overflowX) ? 0 : document.documentElement.scrollWidth - innerWidth, rootClipsX: ['clip', 'hidden'].includes(getComputedStyle(document.documentElement).overflowX) ? document.documentElement.scrollWidth - innerWidth : null,
    contrast: { checked, bands, fails: contrastFails.length, failures: contrastFails.slice(0, 10), bodyText },
    smallTargets: { count: smallTargets.length, items: smallTargets.slice(0, 10) },
    unlabeledInputs: unlabeled, rowMisaligned, deadLinks, emoji,
    type: { distinctSizes: Object.keys(sizes).length, distinctWeights: Object.keys(weights).length, weights, headingLeading, bodyLeading, headingLeadingTooLoose: headingLeading.filter(h => h.ratio > 1.3).length },
    spacing: { offGridCount: Object.keys(offGridMap).length, offGrid: offGridMap },
    chromatic: { fillElements, textElements, total: fillElements + textElements, fillHues, textHues, fillColors },
    accent, areas, palette, corners, focusRing,
    shadowLevels: Object.keys(shadows).length, shadowedStatic,
    inputsSmallText, disabledWithoutReason,
    placeholderLowContrast, justified, alphaTextColors, onlyDefaultFonts, shadowIssues,
    tables: { cells: tableCells.length, tableNumbersNotRight, tableNumbersNotTabular, tableEmptyCells, tableZebra },
    inventory: { fonts, fontSizes: sizes, radii, borderWidths: borders, shadows }
  };
  };
  const run = () => { const s = document.createElement('style'); s.textContent = '*,*::before,*::after{transition:none!important;animation:none!important}'; document.head.appendChild(s); try { return audit(); } finally { s.remove(); } };
  const themes = window.__auditThemes;
  if (!Array.isArray(themes) || !themes.length) return JSON.stringify(run());
  const original = document.documentElement.dataset.theme, results = {};
  themes.forEach(t => { document.documentElement.dataset.theme = t; results[t] = run(); });
  if (original === undefined) delete document.documentElement.dataset.theme; else document.documentElement.dataset.theme = original;
  return JSON.stringify(results);
})()
