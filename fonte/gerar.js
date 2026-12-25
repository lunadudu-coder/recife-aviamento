// Gera as artes em ../artes a partir de arte.html
const path = require('path');
const { chromium } = require('playwright');

const formatos = { google: [1200, 900], feed: [1080, 1350], story: [1080, 1920] };

(async () => {
  const b = await chromium.launch();
  await Promise.all(Object.entries(formatos).map(async ([nome, [width, height]]) => {
    const p = await b.newPage({ viewport: { width, height } });
    await p.goto('file://' + path.join(__dirname, 'arte.html') + '?f=' + nome);
    await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: path.join(__dirname, '..', 'artes', `31-12-${nome}.png`) });
  }));
  await b.close();
})();
