// PDF da seleção: monta no navegador um PDF só com os creators escolhidos.
(() => {
const VK = window.VK, P = window.VKP || {}, T = window.VKT || {};
const tr = s => (window.vkTr ? window.vkTr(s) : s);
let libP = null;
const loadLib = () => libP || (libP = new Promise((ok, no) => {
  if (window.jspdf) return ok();
  const s = document.createElement('script'); s.src = 'pdf/jspdf.umd.min.js'; s.onload = ok; s.onerror = no; document.head.appendChild(s);
}));
const b64 = buf => { let s = ''; const a = new Uint8Array(buf); for (let i = 0; i < a.length; i += 0x8000) s += String.fromCharCode.apply(null, a.subarray(i, i + 0x8000)); return btoa(s); };
const font = async (doc, file, name, style) => { const r = await fetch('pdf/' + file); doc.addFileToVFS(file, b64(await r.arrayBuffer())); doc.addFont(file, name, style); };
const img = (src, w, h, fmt) => new Promise(ok => {
  const im = new Image(); im.onload = () => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d');
    const r = Math.max(w / im.naturalWidth, h / im.naturalHeight), dw = im.naturalWidth * r, dh = im.naturalHeight * r;
    x.drawImage(im, (w - dw) / 2, (h - dh) / 2, dw, dh); ok(c.toDataURL(fmt === 'PNG' ? 'image/png' : 'image/jpeg', .86)); };
  im.onerror = () => ok(null); im.src = src; });
const num = n => { const f = VK.fmt(n); return document.documentElement.lang === 'en' ? f[0].replace(',', '.') + (f[1] === 'mi' ? 'M' : 'K') : f[0] + ' ' + f[1]; };

window.vkSelPDF = async handles => {
  await loadLib();
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
  await Promise.all([font(doc, 'serif.ttf', 'Serif', 'normal'), font(doc, 'serif-i.ttf', 'Serif', 'italic'), font(doc, 'pop300.ttf', 'Pop', 'light'), font(doc, 'pop400.ttf', 'Pop', 'normal'), font(doc, 'pop800.ttf', 'Pop', 'bold')]);
  const W = 297, H = 210, DARK = [23, 22, 21], BE = [235, 229, 216], AU = [240, 177, 88], INK = [20, 19, 18], MUTE = [122, 115, 104];
  const rosto = await img('img/rosto.png', 128, 128, 'PNG');
  const logo = (x, y, sz) => { doc.setFont('Pop', 'bold'); doc.setFontSize(sz); doc.setTextColor(...BE); doc.text('V', x, y);
    const vw = doc.getTextWidth('V'), o = sz * .3528 * .82; if (rosto) doc.addImage(rosto, 'PNG', x + vw + .3, y - o * .86, o, o); doc.text('LKE', x + vw + o + .6, y); };
  const cs = handles.map(h => VK.cast.find(c => c.h === h)).filter(Boolean);
  const en = document.documentElement.lang === 'en';
  const date = new Date().toLocaleDateString(en ? 'en-US' : 'pt-BR', { month: 'long', year: 'numeric' });
  // capa
  doc.setFillColor(...DARK); doc.rect(0, 0, W, H, 'F'); logo(24, 30, 26);
  doc.setFont('Pop', 'light'); doc.setFontSize(8); doc.setTextColor(189, 181, 166); doc.setCharSpace(1.4);
  doc.text(tr('SELEÇÃO DO CASTING').toUpperCase(), 24, 112); doc.setCharSpace(0);
  doc.setFont('Serif', 'normal'); doc.setFontSize(54); doc.setTextColor(...BE); doc.text(tr('Sua seleção'), 24, 134);
  doc.setFont('Serif', 'italic'); doc.setTextColor(...AU); doc.text(tr('na Volke.'), 24, 154);
  doc.setFont('Pop', 'light'); doc.setFontSize(11); doc.setTextColor(207, 200, 186);
  doc.text(cs.map(c => c.n).join(', '), 24, 168, { maxWidth: 200 });
  doc.setFontSize(8); doc.setTextColor(138, 131, 120); doc.text(date, 24, 192);
  // páginas de creators, 4 por página
  const pages = []; for (let i = 0; i < cs.length; i += 4) pages.push(cs.slice(i, i + 4));
  const cw = (W - 32 - 21) / 4, ch = cw * 1.25;
  for (let p = 0; p < pages.length; p++) {
    doc.addPage(); doc.setFillColor(...BE); doc.rect(0, 0, W, H, 'F');
    doc.setFont('Pop', 'normal'); doc.setFontSize(7); doc.setTextColor(...MUTE); doc.setCharSpace(1.2);
    doc.text(tr('SELEÇÃO DO CASTING').toUpperCase() + ' · VOLKE', 16, 16); doc.setCharSpace(0); doc.text(String(p + 1).padStart(2, '0') + ' / ' + String(pages.length).padStart(2, '0'), W - 16, 16, { align: 'right' });
    doc.setDrawColor(200, 193, 180); doc.setLineWidth(.2); doc.line(16, 20, W - 16, 20);
    for (let k = 0; k < pages[p].length; k++) {
      const c = pages[p][k], d = P[c.h] || {}, x = 16 + k * (cw + 7); let y = 26;
      const im = await img('img/c/' + c.h + '.webp', 480, 600, 'JPEG'); if (im) doc.addImage(im, 'JPEG', x, y, cw, ch);
      y += ch + 8; doc.setFont('Serif', 'normal'); doc.setFontSize(17); doc.setTextColor(...INK); doc.text(c.n, x, y);
      y += 4.5; doc.setFont('Pop', 'light'); doc.setFontSize(7.5); doc.setTextColor(...MUTE); doc.text('@' + c.h, x, y);
      y += 5; doc.setFontSize(6); doc.setCharSpace(.6); doc.text(c.t.map(t => tr(t).toUpperCase()).join(' · '), x, y, { maxWidth: cw }); doc.setCharSpace(0);
      y += 5; doc.setFont('Pop', 'light'); doc.setFontSize(7.2); doc.setTextColor(58, 55, 51);
      doc.text(doc.splitTextToSize(tr(d.b || ''), cw).slice(0, 8), x, y, { lineHeightFactor: 1.45 });
      const yb = 166; doc.setDrawColor(200, 193, 180); doc.line(x, yb - 7, x + cw, yb - 7);
      const nets = [['Instagram', c.f], c.v ? ['TikTok', c.v] : null].filter(Boolean);
      nets.forEach((n, j) => { const xx = x + j * 24; doc.setFont('Serif', 'normal'); doc.setFontSize(15); doc.setTextColor(...INK); doc.text(num(n[1]), xx, yb);
        doc.setFont('Pop', 'light'); doc.setFontSize(6.5); doc.setTextColor(...MUTE); doc.text(n[0], xx, yb + 4); });
    }
  }
  // contato
  doc.addPage(); doc.setFillColor(...DARK); doc.rect(0, 0, W, H, 'F'); logo(24, 30, 26);
  doc.setFont('Pop', 'light'); doc.setFontSize(8); doc.setTextColor(189, 181, 166); doc.setCharSpace(1.4); doc.text(tr('Contato').toUpperCase(), 24, 104); doc.setCharSpace(0);
  doc.setFont('Serif', 'normal'); doc.setFontSize(44); doc.setTextColor(...BE); doc.text(tr('Vamos conversar sobre'), 24, 124);
  doc.setFont('Serif', 'italic'); doc.setTextColor(...AU); doc.text(tr('essa seleção?'), 24, 141);
  doc.setFont('Pop', 'light'); doc.setFontSize(12); doc.setTextColor(...BE); doc.text(['Rafa · Coordenação comercial', '+55 31 97303-7067', 'contato@volkes.co'], 24, 160, { lineHeightFactor: 1.6 });
  doc.setFontSize(7); doc.setTextColor(138, 131, 120); doc.text(tr('Seguidores de Instagram e TikTok conforme o casting de dezembro de 2026.'), 24, 196);
  return doc;
};
})();
