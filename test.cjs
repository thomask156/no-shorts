const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const dir = require('node:path').resolve('NoShorts');
(async () => {
  const browser = await chromium.launchPersistentContext('', {
    channel: 'msedge', headless: true,
    args: ['--disable-extensions-except=' + dir, '--load-extension=' + dir]
  });
  try {
    const page = await browser.newPage();
    page.setDefaultTimeout(4000);
    await page.route('**/*', route => route.fulfill({contentType:'text/html', body:`
      <ytd-guide-entry-renderer id="nav"><a href="/shorts">Shorts</a></ytd-guide-entry-renderer>
      <ytd-rich-section-renderer id="shelf"><ytd-rich-shelf-renderer is-shorts>clips</ytd-rich-shelf-renderer></ytd-rich-section-renderer>
      <ytd-video-renderer id="video"><a href="/watch?v=test">Regular</a><yt-formatted-string><a href="/shorts/x">description</a></yt-formatted-string></ytd-video-renderer>
      <yt-tab-shape id="tab" aria-label="Shorts">Shorts</yt-tab-shape>
    `}));
    const home = 'https://www.youtube.com/';
    await page.goto(home);
    await page.evaluate(() => document.body.insertAdjacentHTML('beforeend',
      '<ytd-rich-item-renderer id="dynamic"><a href="/shorts/xyz">clip</a></ytd-rich-item-renderer>'));
    for (const id of ['nav','shelf','dynamic','tab','video']) {
      const display = await page.locator('#'+id).evaluate(el => getComputedStyle(el).display);
      assert.equal(display === 'none', id !== 'video', id);
    }
    await page.goto(home+'watch?v=test');
    await page.evaluate(() => history.pushState({}, '', '/shorts/xyz'));
    await page.waitForURL(home);
    for (const path of ['shorts/xyz?feature=share','@test/shorts','shorts']) {
      await page.goto(home+path,{waitUntil:'commit'});
      await page.waitForURL(home);
    }
    console.log('Edge tests passed');
  } finally { await browser.close(); }
})().catch(error => {console.error(error);process.exitCode=1});
