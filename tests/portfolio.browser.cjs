const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const { chromium } = require('playwright');
const root = path.resolve(__dirname, '..');
const output = path.join(root, '.superpowers', 'qa');
fs.mkdirSync(output, { recursive: true });
const types = { '.html': 'text/html', '.js': 'application/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.woff2': 'font/woff2', '.png': 'image/png', '.ico': 'image/x-icon' };
types['.mp4'] = 'video/mp4';
types['.webm'] = 'video/webm';
const server = http.createServer((request, response) => {
  const url = new URL(request.url, 'http://localhost');
  const name = url.pathname === '/' ? 'index.html' : decodeURIComponent(url.pathname.slice(1));
  const file = path.resolve(root, name);
  if ((!name.startsWith('assets/') && !['index.html', 'favicon.ico'].includes(name)) || !file.startsWith(root + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) return response.writeHead(404).end();
  response.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(response);
});
(async () => {
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const browser = await chromium.launch({ headless: true, ...(process.env.PORTFOLIO_BROWSER ? { executablePath: process.env.PORTFOLIO_BROWSER } : {}) });
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
    page.setDefaultTimeout(15000);
    const errors = [];
    const videos = [];
    page.on('request', request => { if (/\.(webm|mp4)$/.test(request.url())) videos.push(request.url()); });
    page.on('pageerror', (error) => errors.push(error.message));
    const url = `http://127.0.0.1:${server.address().port}`;
    await page.goto(url);
    const cards = page.locator('.portfolio-card');
    const dialog = page.locator('#portfolio-dialog');
    const stage = page.locator('.portfolio-image-stage');
    const image = page.locator('#portfolio-image');
    assert.equal(await page.locator('.portfolio-counter, .portfolio-project-counter, .portfolio-scope').count(), 0);
    const selected = () => page.locator('.portfolio-thumbnail').evaluateAll(items => items.findIndex(el => el.getAttribute('aria-pressed') === 'true'));
    const closed = () => page.waitForFunction(() => !document.querySelector('#portfolio-dialog').open);
    async function drag(target) {
      const box = await target.boundingBox();
      const x = box.x + box.width * .6;
      const y = box.y + box.height * .5;
      await page.mouse.move(x, y);
      await page.mouse.down();
      await page.mouse.move(x - 160, y, { steps: 10 });
      await page.mouse.up();
    }
    const ready = () => page.waitForFunction(() => document.querySelector('.portfolio-image-stage').dataset.state === 'ready', null, { timeout: 10000 });
    const titles = ['Euro Indo Lines', 'Fotoya', 'Brewlith', 'Wood Residence', 'Azameat'];
    const sites = ['https://euroindolines.com/', 'https://fotoya.web.id/', 'https://brewlith.com/', 'https://woodresidence.id/', 'https://azameat.brewlith.com/'];
    assert.equal(await cards.count(), titles.length);
    const track = page.locator('.portfolio-projects');
    assert(await track.evaluate((el) => el.scrollWidth > el.clientWidth));
    assert.equal(await page.locator('.portfolio-project-prev').isDisabled(), true);
    await page.locator('.portfolio-project-next').click();
    await page.waitForFunction(() => !document.querySelector('.portfolio-project-prev').disabled);
    assert(await track.evaluate((el) => el.scrollLeft > 0));
    await page.locator('.portfolio-project-prev').click();
    await page.waitForFunction(() => document.querySelector('.portfolio-project-prev').disabled);
    await cards.first().focus();
    await page.keyboard.press('End');
    assert.equal(await cards.last().evaluate((el) => el === document.activeElement), true);
    await page.keyboard.press('Home');
    assert.equal(await cards.first().evaluate((el) => el === document.activeElement), true);
    console.log('PASS: horizontal project track, previous/next boundaries, Home/End keyboard navigation');
    await page.waitForFunction(() => document.querySelector('.portfolio-project-prev').disabled);
    await drag(cards.first());
    await page.waitForFunction(() => !document.querySelector('.portfolio-project-prev').disabled);
    assert.equal(await dialog.isVisible(), false);
    await page.locator('.portfolio-project-prev').click();
    await page.waitForFunction(() => document.querySelector('.portfolio-project-prev').disabled);
    for (let i = 0; i < titles.length; i++) {
      assert.equal(await cards.nth(i).locator('[data-project-title]').textContent(), titles[i]);
      if (i === 2) assert.equal(videos.length, 0);
      await cards.nth(i).click();
      assert.equal(await dialog.evaluate((el) => el.open), true);
      assert.equal(await page.locator('#portfolio-title').textContent(), titles[i]);
      await ready();
      assert.equal(await stage.getAttribute('aria-busy'), 'false');
      assert.equal(await image.isVisible(), i !== 2);
      assert.equal(await page.locator('.portfolio-next').isVisible(), i !== 2);
      assert.equal(await page.locator('.portfolio-thumbnails').isVisible(), i !== 2);
      assert(await cards.nth(i).locator('img').evaluate(el => el.naturalWidth === 800));
      if (i === 2) {
        await page.waitForFunction(() => document.querySelector('.portfolio-image-stage video').currentTime > 0);
      } else {
        const count = [4, 5, 1, 3, 5][i];
        assert.equal(await page.locator('.portfolio-thumbnail').count(), count);
        for (let j = 1; j < count; j++) {
          await page.locator('.portfolio-next').click();
          await ready();
          assert.equal(await selected(), j);
          if (i === 3 && j === 2) assert.match(await image.getAttribute('src'), /woodresidence-qr\.webp$/);
        }
        await page.locator('.portfolio-next').click();
        await ready();
      }
      assert.equal(await page.locator('.portfolio-site-link').getAttribute('href'), sites[i]);
      assert.equal(await page.locator('.portfolio-site-link').getAttribute('target'), '_blank');
      assert.equal(await page.locator('.portfolio-site-domain').textContent(), new URL(sites[i]).hostname);
      assert(await page.locator('.portfolio-features li').count() >= 6);
      assert.equal(await page.locator('.portfolio-example-note').isVisible(), false);
      if (!i) await page.screenshot({ path: path.join(output, 'real-portfolio-modal-desktop.png') });
      await page.locator('.portfolio-close').focus();
      await page.keyboard.press('Shift+Tab');
      assert.equal(await page.locator(sites[i] ? '.portfolio-site-link' : '.portfolio-thumbnail:last-child').evaluate((el) => el === document.activeElement), true);
      await page.keyboard.press('Tab');
      assert.equal(await page.locator('.portfolio-close').evaluate((el) => el === document.activeElement), true);
      await page.keyboard.press('Escape'); await closed();
      await page.waitForFunction(() => document.querySelector('.portfolio-image-stage video').hidden);
      assert.equal(await cards.nth(i).evaluate((el) => el === document.activeElement), true);
    }
    await page.evaluate(() => {
      document.activeElement?.blur();
      window.scrollTo({ top: document.querySelector('#karya').offsetTop - 110, behavior: 'instant' });
    });
    await page.screenshot({ path: path.join(output, 'real-portfolio-desktop.png') });
    console.log('PASS: real project galleries, autoplay on open, links and focus');
    await page.locator('[data-language="en"]').first().click();
    await page.waitForFunction(() => document.querySelector('[data-project-category]').textContent.includes('Logistics'));
    await cards.nth(1).click();
    assert((await page.locator('.portfolio-summary').textContent()).includes('web photobooth'));
    assert.equal(await page.locator('[data-portfolio-copy="visitWebsite"]').textContent(), 'Visit website');
    await page.evaluate(() => { document.documentElement.lang = 'id'; });
    await page.waitForFunction(() => document.querySelector('[data-portfolio-copy="visitWebsite"]').textContent === 'Kunjungi website');
    assert((await page.locator('.portfolio-summary').textContent()).includes('photobooth berbasis web'));
    await page.locator('.portfolio-close').click(); await closed();
    for (const width of [320, 390, 768]) {
      await page.setViewportSize({ width, height: 844 });
      await cards.last().scrollIntoViewIfNeeded();
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      await cards.last().click();
      await ready();
      await dialog.evaluate(el => Promise.all(el.getAnimations().map(a => a.finished)));
      assert(await dialog.evaluate((el) => el.scrollWidth <= el.clientWidth));
      if (width === 390) await page.screenshot({ path: path.join(output, 'real-portfolio-modal-mobile.png') });
      await page.locator('.portfolio-site-link').scrollIntoViewIfNeeded();
      assert(await page.locator('.portfolio-site-link').evaluate(el => el.scrollWidth <= el.clientWidth));
      if (width === 320) await page.screenshot({ path: path.join(output, 'portfolio-link-mobile.png') });
      await dialog.evaluate((el) => { el.scrollTop = el.scrollHeight; });
      await page.locator('.portfolio-close').click(); await closed();
      if (width === 390) {
        await cards.nth(2).click();
        const video = stage.locator('video');
        await page.waitForFunction(() => document.querySelector('.portfolio-image-stage video').currentTime > 0);
        assert(await video.evaluate(el => el.currentSrc.endsWith('.webm') && el.videoWidth === 960));
        await page.screenshot({ path: path.join(output, 'real-portfolio-video-mobile.png') });
        await page.locator('.portfolio-close').click(); await closed();
        await page.waitForFunction(() => document.querySelector('.portfolio-image-stage video').paused);
      }
    }
    console.log('PASS: ID/EN, open-dialog localization, 320/390/768px layouts and closing after scrolling');

    // Test-only gallery pictures keep sample screenshots out of the public project entries.
    const fixtures = ['overview', 'records', 'report'].map((name) => ({ src: `assets/img/portfolio/${name}.svg`, id: `Gambar uji ${name}`, en: `Test image ${name}` }));
    async function useImages(images) {
      await page.unroute('**/assets/js/portfolio-data.js');
      await page.route('**/assets/js/portfolio-data.js', (route) => route.fulfill({ contentType: 'application/javascript', body: fs.readFileSync(path.join(root, 'assets/js/portfolio-data.js'), 'utf8') + `\nwindow.arsaPortfolioProjects[0].images=${JSON.stringify(images)};` }));
      await page.goto(url);
      await cards.first().click();
      await ready();
      console.log(`Gallery fixture ready: ${images.length} images`);
    }
    await page.setViewportSize({ width: 1440, height: 1000 });
    await useImages(fixtures);
    await page.waitForFunction(() => document.querySelector('.portfolio-cover-placeholder').hidden && document.querySelector('.portfolio-cover img').naturalWidth > 0);
    await dialog.evaluate(el => Promise.all(el.getAnimations().map(a => a.finished)));
    const slow = '**/assets/img/portfolio/records.svg?slow';
    let release;
    const gate = new Promise(resolve => { release = resolve; });
    await page.route(slow, async route => { await gate; await route.continue(); });
    await page.evaluate(() => { window.arsaPortfolioProjects[0].images[1].src += '?slow'; });
    const pending = page.waitForRequest(slow);
    await page.locator('.portfolio-next').click();
    await pending;
    assert.equal(await stage.getAttribute('data-state'), 'switching');
    assert(await image.isVisible());
    assert.equal(await image.getAttribute('src'), fixtures[0].src);
    const loaded = page.waitForResponse(slow);
    await page.locator('.portfolio-next').click(); await ready();
    release();
    await loaded;
    await page.locator('.portfolio-image-stage .leaving').waitFor({ state: 'detached' });
    assert.equal(await image.getAttribute('src'), fixtures[2].src);
    await page.unroute(slow);
    await page.evaluate(() => { window.arsaPortfolioProjects[0].images[1].src = 'assets/img/portfolio/records.svg'; });
    await page.locator('.portfolio-next').click(); await ready();
    await page.locator('.portfolio-image-stage .leaving').waitFor({ state: 'detached' });
    console.log('PASS: delayed image keeps the previous frame and rapid navigation honors the last click');
    await drag(stage); await ready();
    assert.equal(await selected(), 1);
    await page.locator('.portfolio-prev').click(); await ready();
    assert.equal(await selected(), 0);
    await page.keyboard.press('ArrowLeft'); await ready();
    assert.equal(await selected(), 2);
    await page.locator('.portfolio-thumbnail').nth(1).click(); await ready();
    assert.equal(await page.locator('.portfolio-thumbnail').nth(1).getAttribute('aria-pressed'), 'true');
    await page.evaluate(() => { document.documentElement.lang = 'en'; });
    await page.waitForFunction(() => document.querySelector('#portfolio-image').alt === 'Test image records');
    assert.equal(await selected(), 1);
    const galleryBounds = await stage.boundingBox();
    const descriptionBounds = await page.locator('.portfolio-description').boundingBox();
    assert(descriptionBounds.y > galleryBounds.y + galleryBounds.height);
    await page.keyboard.press('Escape'); await closed();
    await page.evaluate(() => { window.arsaPortfolioProjects[0].images[2].src += '?failure=1'; });
    await page.route('**/assets/img/portfolio/report.svg?failure=1', (route) => route.abort());
    await cards.first().click();
    await page.locator('.portfolio-thumbnail').nth(2).click();
    await page.waitForFunction(() => document.querySelector('.portfolio-image-stage').dataset.state === 'error', null, { timeout: 10000 }).catch(async (error) => {
      console.error(await image.evaluate((el) => ({ src: el.src, complete: el.complete, width: el.naturalWidth, state: el.parentElement.dataset.state })));
      throw error;
    });
    await page.locator('.portfolio-prev').click(); await ready();
    await page.keyboard.press('Escape'); await closed();
    await page.unroute('**/assets/img/portfolio/report.svg?failure=1');
    await page.evaluate(() => { window.arsaPortfolioProjects[0].images[2].src = 'assets/img/portfolio/report.svg'; });
    await page.setViewportSize({ width: 390, height: 844 });
    await cards.first().click(); await ready();
    const touch = (type, x, y) => stage.evaluate((el, point) => {
      const sample = new Touch({ identifier: 1, target: el, clientX: point.x, clientY: point.y });
      el.dispatchEvent(new TouchEvent(point.type, { touches: point.type === 'touchstart' ? [sample] : [], changedTouches: [sample], bubbles: true }));
    }, { type, x, y });
    await touch('touchstart', 240, 100); await touch('touchend', 100, 110); await ready();
    assert.equal(await selected(), 1);
    await touch('touchstart', 220, 100); await touch('touchend', 200, 230);
    assert.equal(await selected(), 1);
    await page.keyboard.press('Escape'); await closed();
    await useImages([fixtures[0]]);
    assert.equal(await page.locator('.portfolio-next').isVisible(), false);
    assert.equal(await page.locator('.portfolio-thumbnails').isVisible(), false);
    await page.keyboard.press('ArrowRight');
    assert.equal(await image.getAttribute('src'), fixtures[0].src);
    await page.keyboard.press('Escape'); await closed();
    assert.deepEqual(errors, []);
    console.log('PASS: gallery fixtures exercise navigation, thumbnails, wraparound, localization, failure/recovery, swipe, vertical layout and single-image controls; no JS errors');
  } finally { await browser.close(); }
})().then(() => server.close()).catch((error) => { console.error(error); server.close(); process.exitCode = 1; });
