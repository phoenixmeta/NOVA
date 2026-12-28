const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require(process.env.NOVA_PLAYWRIGHT_MODULE || 'playwright');
const origin = process.env.NOVA_TEST_ORIGIN || 'http://127.0.0.1:3311';
const screenshotDir = process.env.NOVA_SCREENSHOTS_DIR;
const widths = [320, 390, 768, 1024, 1280, 1440, 1920];
const results = [];

(async () => {
  const browser = await chromium.launch({executablePath: process.env.NOVA_CHROMIUM || '/usr/bin/chromium', args: ['--no-sandbox', '--disable-dev-shm-usage']});
  try {
    for (const locale of ['zh', 'en']) for (const width of widths) {
      const page = await browser.newPage({viewport: {width, height: 900}, deviceScaleFactor: 1, ignoreHTTPSErrors: process.env.NOVA_TEST_IGNORE_HTTPS_ERRORS === '1'});
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      const response = await page.goto(`${origin}/${locale}`, {waitUntil: 'load', timeout: 45000});
      assert.equal(response.status(), 200, `${locale} ${width}: homepage status`);
      await page.locator('[data-testid="home-education-support"]').waitFor();
      const v = await page.evaluate(() => {
        const card = document.querySelector('[data-testid="home-education-support"]');
        const title = card.querySelector('h3');
        const eyebrow = card.querySelector('p');
        const parent = card.parentElement;
        const rect = e => {const r=e.getBoundingClientRect(); return {width:r.width,height:r.height,left:r.left,right:r.right};};
        return {viewport:innerWidth, documentWidth:document.documentElement.scrollWidth, card:rect(card), title:rect(title), eyebrow:rect(eyebrow), parent:rect(parent), lineHeight:parseFloat(getComputedStyle(title).lineHeight), footer:!!document.querySelector('footer')};
      });
      assert.ok(v.card.width >= v.parent.width - 2, `${locale} ${width}: feature must span parent grid`);
      assert.ok(v.title.width >= Math.min(170, width * 0.48), `${locale} ${width}: title must not collapse`);
      assert.ok(v.eyebrow.width >= Math.min(170, width * 0.48), `${locale} ${width}: eyebrow must not collapse`);
      assert.ok(v.title.height <= v.lineHeight * 6 + 2, `${locale} ${width}: excessive title wrapping`);
      assert.ok(v.card.height < 600, `${locale} ${width}: feature height is abnormally large`);
      assert.ok(v.card.left >= -1 && v.card.right <= width + 1, `${locale} ${width}: card overflows viewport`);
      assert.ok(v.documentWidth <= width + 1, `${locale} ${width}: page has horizontal overflow`);
      assert.ok(v.footer, `${locale} ${width}: footer missing`);
      assert.deepEqual(errors, [], `${locale} ${width}: client runtime errors`);
      if (screenshotDir) {
        fs.mkdirSync(screenshotDir, {recursive:true});
        // Load lazy imagery before a full-page review capture, as scrolling a
        // real page would. This does not change the delivered application.
        await page.evaluate(() => { for (const image of document.images) image.loading = 'eager'; });
        await page.waitForFunction(() => [...document.images].every(image => image.complete), null, {timeout:15000}).catch(() => {});
        await page.screenshot({path:path.join(screenshotDir, `${locale}-${width}-after.jpg`), fullPage:true, type:'jpeg', quality:25});
      }
      results.push({locale,width,...v});
      await page.close();
    }
    console.log(JSON.stringify({result:'PASS', cases:results},null,2));
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
