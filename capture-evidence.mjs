import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const htmlPath = path.join(root, 'index.html');
const html = fs.readFileSync(htmlPath);
const server = http.createServer((req, res) => {
  if (req.url === '/' || req.url === '/index.html') {
    res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
    res.end(html);
    return;
  }
  res.writeHead(404);
  res.end('Not found');
});

await new Promise(resolve => server.listen(4173, '127.0.0.1', resolve));
let browser;
try {
  browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1600, height: 1000 }, deviceScaleFactor: 1 });
  await page.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForFunction(() => typeof window.Chart !== 'undefined', { timeout: 30000 });
  await page.locator('#fState').selectOption('TX');
  await page.waitForTimeout(500);

  const actual = {
    sales: (await page.locator('#kSales').innerText()).trim(),
    revenue: (await page.locator('#kRevenue').innerText()).trim(),
    delivered: (await page.locator('#kDelivered').innerText()).trim(),
    pending: (await page.locator('#kPending').innerText()).trim(),
    cancelled: (await page.locator('#kCancelled').innerText()).trim(),
    transit: (await page.locator('#kTransit').innerText()).trim()
  };
  if (actual.sales !== '14' || !actual.revenue.includes('2,023,401') || actual.delivered !== '4' || actual.pending !== '6' || actual.cancelled !== '0' || actual.transit !== '4') {
    throw new Error(`KPIs inesperados com filtro Texas: ${JSON.stringify(actual)}`);
  }

  const outDir = path.join(root, 'evidence');
  fs.mkdirSync(outDir, { recursive: true });
  const outPath = path.join(outDir, 'dashboard-filtro-texas.png');
  await page.screenshot({ path: outPath, fullPage: true });
  console.log(`Evidência salva em ${outPath}`);
  console.log(`KPIs validados: ${JSON.stringify(actual)}`);
} finally {
  if (browser) await browser.close();
  server.close();
}
