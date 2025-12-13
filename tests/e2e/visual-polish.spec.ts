import { test, expect } from '@playwright/test';
import { navigateToEditor } from './utils/test-helpers';

test.describe('Visual Polish', () => {
  test('canvas visual appearance', async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => localStorage.clear());
    await navigateToEditor(page);
    
    // Wait for blocks to render
    await page.waitForSelector('[data-block-id]');
    
    // Take screenshot of the canvas area
    const canvas = page.locator('[data-testid="canvas"]');
    await expect(canvas).toHaveScreenshot('canvas-visual-polish.png');
  });
});
