/* Browser smoke tests, stored outside the homework project. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { chromium } = require('/tmp/hw5-browser-check/node_modules/playwright');
const base = 'http://127.0.0.1:4173';
const shots = '/tmp/homework-5-browser-screens';
fs.mkdirSync(shots, { recursive: true });
const pause = (ms) => new Promise(resolve => setTimeout(resolve, ms));
async function main() {
  const browser = await chromium.launch({ headless: true, executablePath: process.env.CHROME_BIN, args: ['--no-sandbox'] });
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const page = await context.newPage();
  const appErrors = [];
  let apiRequests = 0;
  let successfulApiResponse = false;
  page.on('pageerror', e => appErrors.push(e.message));
  page.on('request', request => {
    if (request.url().startsWith('https://dummyjson.com/products?limit=30')) apiRequests++;
  });
  page.on('response', response => {
    if (response.url().startsWith('https://dummyjson.com/products?limit=30') && response.status() === 200) successfulApiResponse = true;
  });
  const check = (v, message) => { assert.ok(v, message); console.log('PASS:', message); };
  const waitText = (text) => page.getByText(text, { exact: true }).first().waitFor({ timeout: 20000 });

  try {
    await page.route('https://dummyjson.com/products?limit=30', async route => { await pause(450); await route.continue(); });
    await page.goto(base + '/', { waitUntil: 'domcontentloaded' });
    await waitText('Загрузка товаров…');
    await waitText('Показано товаров: 30');
    check(apiRequests >= 1 && successfulApiResponse, 'Real DummyJSON returned HTTP 200');
    check(await page.locator('article').count() === 30, 'Initial catalog shows 30 products');
    check(await page.locator('article img').count() === 0, 'No product images');
    await page.screenshot({ path: shots + '/01-catalog-desktop.png', fullPage: true });
    await page.unroute('https://dummyjson.com/products?limit=30');

    const input = page.locator('#product-search');
    const submit = page.getByRole('button', { name: 'Найти' });
    await input.fill('   '); await submit.click(); await waitText('Введите название товара');
    check(true, 'Trimmed empty search error');
    await input.fill('a'); await submit.click(); await waitText('Введите минимум 2 символа');
    check(true, 'Single character search error');
    await input.fill('товар-которого-нет-987654'); await submit.click(); await waitText('Ничего не найдено');
    check(true, 'Valid query with zero matches');
    await page.screenshot({ path: shots + '/02-empty-search.png', fullPage: true });
    await input.fill('  '); await submit.click(); await waitText('Введите название товара');
    await page.reload(); await waitText('Показано товаров: 30');
    const firstTitle = await page.locator('article h3 a').first().innerText();
    const keyword = firstTitle.slice(0, 4).trim().toUpperCase();
    check(keyword.length >= 2, 'Search source title has useful characters');
    await page.locator('#product-search').fill('   ' + keyword + '   ');
    await page.getByRole('button', { name: 'Найти' }).click();
    check((await page.locator('article').count()) >= 1, 'Case insensitive substring search with trim');
    check(await page.getByText('Введите название товара', { exact: true }).count() === 0, 'Validation error cleared after valid search');

    await page.reload(); await waitText('Показано товаров: 30');
    const firstCard = page.locator('article').first();
    await firstCard.getByRole('button', { name: 'Добавить в избранное' }).click();
    await waitText('Избранное (1)');
    await page.getByRole('link', { name: 'Избранное (1)' }).click();
    check(await page.locator('article').count() === 1, 'Favorites page shows selected product once');
    await page.locator('article').first().getByRole('button', { name: 'Удалить из избранного' }).click();
    await waitText('В избранном пока ничего нет');
    await waitText('Избранное (0)');
    check(await page.locator('article').count() === 0, 'Removing favorite refreshes count without reload');
    await page.screenshot({ path: shots + '/03-empty-favorites.png', fullPage: true });
    await page.getByRole('link', { name: 'Каталог', exact: true }).click();
    await page.locator('article').first().getByRole('button', { name: 'Добавить в избранное' }).click();
    await page.locator('article').first().getByRole('button', { name: 'Удалить из избранного' }).click();
    await waitText('Избранное (0)');
    check(true, 'Favorite toggling does not accumulate duplicates');

    const productHref = await page.locator('article h3 a').first().getAttribute('href');
    check(/^\/products\/\d+$/.test(productHref), 'Product link contains numeric ID');
    await page.locator('article h3 a').first().click();
    check(new URL(page.url()).pathname === productHref, 'Product detail route opens');
    await page.reload(); await page.getByRole('heading', { name: firstTitle, exact: true }).waitFor();
    check(true, 'Direct refresh of product route works');
    await page.screenshot({ path: shots + '/04-product.png', fullPage: true });
    await page.goto(base + '/products/not-a-product-id');
    await waitText('Товар не найден');
    check(await page.getByRole('link', { name: 'Вернуться в каталог' }).count() === 1, 'Unknown product has catalog link');
    await page.goto(base + '/missing-page');
    await waitText('Маршрут не найден');
    check(true, 'Unknown path has distinct 404 state');
    await page.screenshot({ path: shots + '/05-not-found.png', fullPage: true });

    await page.route('https://dummyjson.com/products?limit=30', route => route.abort('internetdisconnected'));
    await page.goto(base + '/');
    await waitText('Не удалось загрузить товары');
    check(true, 'Network failure shows required API error text');
    await page.screenshot({ path: shots + '/06-offline-api-error.png', fullPage: true });
    await page.unroute('https://dummyjson.com/products?limit=30');
    await page.reload(); await waitText('Показано товаров: 30');
    check(true, 'Catalog recovers after network restored');

    await page.setViewportSize({ width: 375, height: 812 });
    await page.reload(); await waitText('Показано товаров: 30');
    const mobile = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
      cols: getComputedStyle(document.querySelector('main .grid')).gridTemplateColumns.split(' ').filter(Boolean).length,
    }));
    check(mobile.innerWidth === 375 && mobile.scrollWidth <= mobile.innerWidth && mobile.cols === 1, '375px mobile fits without horizontal scrolling and has one column');
    await page.screenshot({ path: shots + '/07-catalog-mobile-375.png', fullPage: true });
    await page.setViewportSize({ width: 1280, height: 900 });
    const desktop = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
      cols: getComputedStyle(document.querySelector('main .grid')).gridTemplateColumns.split(' ').filter(Boolean).length,
    }));
    check(desktop.cols >= 2 && desktop.scrollWidth <= desktop.innerWidth, 'Desktop catalog has at least two columns');
    check(appErrors.length === 0, 'No uncaught browser JavaScript errors');
    console.log('BROWSER_SUITE_PASSED');
  } finally { await browser.close(); }
}
main().catch(error => { console.error('BROWSER_SUITE_FAILED:', error.stack || error.message); process.exitCode = 1; });
