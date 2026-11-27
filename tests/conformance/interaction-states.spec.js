import { expect, test } from '@playwright/test';

// Drive real input and media changes; a static computed style at one viewport
// cannot detect a reversed state precedence or a wrong breakpoint.


for (const engine of ['tailwind', 'senang']) {
  test(`${engine}: pointer, keyboard, disabled, dark and breakpoint transitions`, async ({ page }) => {
    await page.setViewportSize({ width: 767, height: 700 });
    await page.emulateMedia({ colorScheme: 'light' });
    await page.goto(`/tests/conformance/.generated/interactive.${engine}.html`);
    const button = page.locator('#state-probe');
    const screen = page.locator('#screen-probe');
    await expect(button).toHaveCSS('opacity', '1');
    await expect(screen).toHaveCSS('padding-top', '8px');
    await expect(screen).toHaveCSS('opacity', '1');
    await button.hover();
    await expect(button).toHaveCSS('opacity', '0.75');
    await page.keyboard.press('Tab');
    await expect(button).toBeFocused();
    await expect(button).toHaveCSS('opacity', '0.5');
    await button.evaluate(el => { el.disabled = true; });
    await expect(button).toHaveCSS('opacity', '0.25');
    await page.setViewportSize({ width: 768, height: 700 });
    await expect(screen).toHaveCSS('padding-top', '24px');
    await page.emulateMedia({ colorScheme: 'dark' });
    await expect(screen).toHaveCSS('opacity', '0.5');
  });
}
