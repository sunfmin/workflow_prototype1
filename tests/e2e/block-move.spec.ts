import { test, expect } from '@playwright/test';
import { navigateToEditor } from './utils/test-helpers';

test.describe('Block Move', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => localStorage.clear());
    await navigateToEditor(page);
    // Wait for seeded workflow to load
    await page.waitForSelector('[data-block-id]');
  });

  test('should show insertion zones when dragging a block', async ({ page }) => {
    // Get any draggable block
    const draggableBlock = page.locator('[data-block-id][draggable="true"]').first();
    await expect(draggableBlock).toBeVisible();
    
    const box = await draggableBlock.boundingBox();
    if (!box) throw new Error('Block not found');
    
    // Start dragging the block
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    await page.mouse.down();
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2 + 150, { steps: 5 });
    
    // Check if insertion zones appear
    const insertionZone = page.locator('[data-testid^="insertion-zone-"]');
    await expect(insertionZone.first()).toBeVisible({ timeout: 3000 });
    
    await page.mouse.up();
  });

  test('should have draggable blocks', async ({ page }) => {
    // Verify blocks have draggable attribute
    const blocks = page.locator('[data-block-id][draggable="true"]');
    await expect(blocks.first()).toBeVisible();
    
    // Count draggable blocks
    const count = await blocks.count();
    expect(count).toBeGreaterThan(0);
  });
});
