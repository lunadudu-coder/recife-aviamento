// Gera as artes em ../artes a partir dos arquivos .html
const path = require('path');
const { chromium } = require('playwright');

const tam = { google: [1200, 900], feed: [1080, 1350], story: [1080, 1920] };
const artes = [
  ['arte.html', '31-12', ['google', 'feed', 'story']],
  ['perucas-foto.html', 'perucas-foto', ['feed', 'story']],
];

(async () => {
  const b = await chromium.launch();
  await Promise.all(artes.flatMap(([html, prefixo, fs]) => fs.map((f) => [html, prefixo, f])).map(async ([html, prefixo, nome]) => {
    const [width, height] = tam[nome];
    const p = await b.newPage({ viewport: { width, height } });
    await p.goto('file://' + path.join(__dirname, html) + '?f=' + nome);
    await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: path.join(__dirname, '..', 'artes', `${prefixo}-${nome}.png`) });
  }));
  await b.close();
})();
