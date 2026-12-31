import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  // Tests exercise our static app, not ads or logged-in comment services.
  await page.route(/https?:\/\/(?!127\.0\.0\.1)/, route => route.abort());
});

for (const slug of [
  '2026-01-14-AI-Agent-Architecture-Reflection',
  '2026-02-17-AI-Harness-Governance',
  '2026-07-15-Agent-Self-Improvement-Local-Optimum',
  '2026-07-28-MCP-Python-SDK-v2-FastMCP-Migration',
]) {
  test(`numeric table of contents: ${slug}`, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(`/posts/${slug}`);
    const links = page.locator('a[href^="#"]').filter({ hasText: /^\d/ });
    expect(await links.count()).toBeGreaterThan(0);
    for (let i = 0; i < await links.count(); i++) {
      const link = links.nth(i);
      const hash = await link.getAttribute('href');
      await link.click();
      await expect.poll(() => page.evaluate(() => decodeURIComponent(location.hash))).toBe(hash);
      const top = await page.evaluate(id => document.getElementById(id!)?.getBoundingClientRect().top, hash!.slice(1));
      expect(top).toBeGreaterThanOrEqual(0);
      expect(top).toBeLessThan(900);
    }
    expect(errors).toEqual([]);
  });
}

test('search focuses, traps focus, closes with Escape and restores trigger', async ({ page }) => {
  await page.goto('/');
  const trigger = page.getByRole('button', { name: '검색 ⌘ K' });
  await trigger.click();
  const dialog = page.getByRole('dialog', { name: '글 검색' });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole('combobox')).toBeFocused();
  await page.keyboard.press('Shift+Tab');
  await page.keyboard.press('Tab');
  await expect(dialog.getByRole('combobox')).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
  await expect(trigger).toBeFocused();
  await page.keyboard.press('/');
  await expect(dialog.getByRole('combobox')).toBeFocused();
  await dialog.getByRole('combobox').fill('온톨로지');
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/posts\/2026-08-09-Agent-Ontology-Context$/);
  await expect(dialog).toHaveCount(0);
});

test('archive retains content without ads or search indexing', async ({ page }) => {
  const response = await page.goto('/posts/2019-12-22-MuZero');
  expect(response?.status()).toBe(200);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, follow');
  await expect(page.getByText('ARCHIVE NOTE', { exact: true })).toBeVisible();
  expect(await page.locator('.prose').innerText()).not.toBe('');
  await expect(page.locator('script[src*="adsbygoogle"]')).toHaveCount(0);
});

test('mobile navigation has named controls', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.getByRole('button', { name: '메뉴 열기' }).click();
  await expect(page.getByRole('button', { name: '메뉴 닫기' })).toHaveAttribute('aria-expanded', 'true');
  await page.getByRole('button', { name: '메뉴 닫기' }).click();
  await page.getByRole('button', { name: '글 검색' }).click();
  await expect(page.getByRole('dialog').getByRole('combobox')).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);
});

test('archived HTML images and source attribution survive rendering', async ({ page }) => {
  await page.goto('/posts/2022-10-04-Towards_Real-Time_Multi-Object_Tracking');
  for (const number of [3, 4, 5, 6, 7]) {
    const image = page.locator(`.prose img[src="/images/221004/221004_${number}.png"]`);
    await expect(image).toHaveCount(1);
    await expect.poll(() => image.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  }
  await page.goto('/posts/2025-12-10-Muon-Optimizer');
  await expect(page.locator('.prose div').filter({ hasText: /^\(이미지 출처:/ }).getByRole('link', { name: 'YouTube', exact: true })).toHaveCount(1);
  await expect(page.locator('.katex').first()).toBeVisible();
});

test('restored articles are discoverable without enabling ads', async ({ page }) => {
  for (const slug of ['2024-06-10-DSPy-Intro', '2025-05-28-Agentic-AI', '2025-10-13-ACE-Intro', '2025-12-27-Antigravity-Review']) {
    await page.goto('/posts');
    const link = page.locator(`main a[href="/posts/${slug}"]`);
    await expect(link).toHaveCount(1);
    await link.click();
    await expect(page).toHaveURL(new RegExp(`/posts/${slug}$`));
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index, follow');
    await expect(page.locator('article blockquote').first()).toBeVisible();
    await expect(page.locator('script[src*="adsbygoogle"]')).toHaveCount(0);
    await expect(page.getByText('ARCHIVE NOTE', { exact: true })).toHaveCount(0);
  }
});

test('legacy directory URLs serve a canonical redirect and fallback link', async ({ request }) => {
  for (const [from, to] of Object.entries({
    '/tech/gitlab_flow/': '/posts/2022-10-11-gitlab_flow',
    '/tech/GPU_setting/': '/posts/2023-03-30-GPU_setting',
  })) {
    const response = await request.get(from);
    expect(response.status()).toBe(200);
    const html = await response.text();
    expect(html).toContain(`content="0; url=https://junhyungkang.github.io${to}"`);
    expect(html).toContain(`href="https://junhyungkang.github.io${to}"`);
  }
});

test('portfolio links and reading layout fit narrow screens', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/');
  await page.getByRole('link', { name: 'FastMCP 호환성 검증' }).click();
  await expect(page.locator('#mcp')).toBeInViewport();
  await expect(page.locator('#mcp a[href*="/examples/mcp-v2-fastmcp-migration"]')).toHaveCount(1);
  await page.getByRole('link', { name: '마이그레이션 기록' }).click();
  await expect(page.locator('article .prose')).toBeVisible();
  for (const path of [null, '/', '/about', '/projects', '/topics', '/posts']) {
    if (path) await page.goto(path);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375);
    const sharedUrl = await page.locator('meta[property="og:url"]').getAttribute('content');
    expect(new URL(sharedUrl!).href).toBe(
      await page.locator('link[rel="canonical"]').evaluate((link: HTMLLinkElement) => link.href)
    );
  }
});

test('the two canopy layers move and respect reduced motion', async ({ page }) => {
  await page.goto('/');
  const layers = page.locator('[data-leaf-shade] canvas');
  await expect(layers).toHaveCount(2);
  await expect(layers.first()).toBeHidden();
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await expect(layers.first()).toBeVisible();
  for (const layer of await layers.all()) {
    const pixels = () => layer.evaluate((canvas: HTMLCanvasElement) => canvas.toDataURL());
    const first = await pixels();
    await expect.poll(async () => (await pixels()) !== first).toBe(true);
  }
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(layers.first()).toBeHidden();
});

test('home introduces the author and lists the newest article first without duplication', async ({ page }) => {
  await page.goto('/posts');
  const latest = await page.locator('main a[href^="/posts/"]').first().getAttribute('href');
  await page.goto('/');
  await expect(page.locator(`main a[href="${latest}"]`)).toHaveCount(1);
  await expect(page.locator('main h1')).toHaveText('Junhyung Kang');
  await expect(page.locator('main header')).toContainText('AI로 일하는 방식을 바꿉니다.');
  await expect(page.getByRole('link', { name: 'Junhyung Kang 홈' })).toHaveAttribute('href', '/');
  await expect(page.locator('main header a')).toHaveAttribute('href', '/about');
  const headline = page.locator('main a[href^="/posts/"]').first();
  await expect(headline).toHaveAttribute('href', latest!);
  await headline.click();
  await expect(page).toHaveURL(latest!);
});

test('public profile navigation and research work on mobile', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/about');
  const main = page.getByRole('main');
  const contents = main.getByRole('navigation', { name: '소개 목차' });
  for (const link of await contents.getByRole('link').all()) {
    const target = await link.getAttribute('href');
    await link.click();
    await expect(main.locator(target!)).toBeInViewport();
  }
  await expect(main.getByRole('heading', { name: '제1저자' })).toBeVisible();
  await expect(main.getByRole('heading', { name: '공동 저자' })).toBeVisible();
  await expect(main.getByRole('heading', { name: '학위 논문' })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375);
  await expect(main.locator('a[href^="tel:"], a[href$=".pdf"]')).toHaveCount(0);
  expect(await main.textContent()).not.toMatch(/010[- ]?\d{4}[- ]?\d{4}|\d+\s*(?:%|건|명|개 팀)/);
});
