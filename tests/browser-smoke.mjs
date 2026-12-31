/**
 * Browser regression for the note-preview trust boundary and core entry paths.
 * Run with an isolated browser profile; the test never reads user browser data.
 * npm install --no-save --ignore-scripts playwright-core@1.66.1
 * BROWSER_PATH=/path/to/chrome node tests/browser-smoke.mjs
 */
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { dirname, join, resolve, sep, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../docs');
const mime = { '.html':'text/html', '.js':'text/javascript', '.css':'text/css', '.json':'application/json', '.png':'image/png', '.svg':'image/svg+xml' };
const server = createServer(async (req, res) => {
  try {
    const route = new URL(req.url, 'http://localhost').pathname;
    const file = resolve(root, decodeURIComponent(route.slice(1) || 'index.html'));
    if (!file.startsWith(root + sep)) { res.writeHead(403).end(); return; }
    const body = await readFile(file);
    res.writeHead(200, { 'Content-Type': mime[extname(file)] || 'application/octet-stream' }).end(body);
  } catch { res.writeHead(404).end(); }
});
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
let browser;
try {
  const origin = 'http://127.0.0.1:' + server.address().port;
  browser = await chromium.launch({ executablePath: process.env.BROWSER_PATH || undefined, headless:true });
  for (const [width,height] of [[1440,900],[390,844]]) {
    const context = await browser.newContext({ viewport: {width,height}, serviceWorkers:'block' });
    await context.route('**/*', r => r.request().url().startsWith(origin) ? r.continue() : r.abort());
    const page = await context.newPage();
    await page.goto(origin + '/');
    await page.locator('#study-start').waitFor();
    assert.equal(await page.locator('a[href*="releases/download/v1.0.0"]').count(), 0);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
    await page.locator('.map-core').click();
    assert(page.url().includes('#catalog'));
    await page.locator('#search-input').fill('Binary Search');
    await page.locator('.topic-row').first().click();
    await page.locator('#edit-note').click();
    const note = '# Local regression\n\n<strong data-test="raw">literal tag</strong>\n\n**Bold**\n\n[Allowed](https://example.com)\n\n[Unlinked](ftp://example.com)\n\n- [x] Checked';
    await page.locator('#note-field').fill(note);
    await page.locator('#preview-note').click();
    const preview = page.locator('#note-preview');
    assert((await preview.innerText()).includes('<strong data-test="raw">literal tag</strong>'));
    assert.equal(await preview.locator('strong[data-test]').count(),0);
    assert.equal(await preview.locator('a[href^="ftp:"]').count(),0);
    assert.equal(await preview.locator('a[href^="https://example.com"]').count(),1);
    assert.equal(await preview.locator('input[type=checkbox][disabled]').count(),1);
    await context.close();
  }
  console.log('Browser smoke: topic navigation, viewport, safe note preview, and retired binary links passed.');
} finally {
  await browser?.close();
  server.close();
}
