import { test, expect } from '@playwright/test';
import { navigateToEditor } from './utils/test-helpers';

test.describe('Block Add via Click', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => localStorage.clear());
    await navigateToEditor(page);
    // Wait for canvas to load
    await page.waitForSelector('[data-testid="canvas"]');
  });

  test('should add a block when clicking sidebar item', async ({ page }) => {
    // Get initial block count
    const initialBlocks = await page.locator('[data-block-id]').count();
    
    // Click on Set Variable block in sidebar
    const setVariableItem = page.locator('[data-testid="block-item-set-variable"]');
    await expect(setVariableItem).toBeVisible();
    await setVariableItem.click();
    
    // Verify a new block was added
    await expect(page.locator('[data-block-id]')).toHaveCount(initialBlocks + 1);
  });

  test('should add different block types', async ({ page }) => {
    // Add a Print block
    const printItem = page.locator('[data-testid="block-item-print"]');
    await expect(printItem).toBeVisible();
    await printItem.click();
    
    // Verify Print block was added
    const printBlocks = page.locator('[data-block-id]').filter({ hasText: 'Print' });
    await expect(printBlocks.first()).toBeVisible();
  });

  test('should add control blocks', async ({ page }) => {
    // Add an If/Else block
    const ifElseItem = page.locator('[data-testid="block-item-if-else"]');
    await expect(ifElseItem).toBeVisible();
    await ifElseItem.click();
    
    // Verify If/Else block was added
    const ifElseBlocks = page.locator('[data-block-id]').filter({ hasText: 'If' });
    await expect(ifElseBlocks.first()).toBeVisible();
  });

  test('blocks should be clickable (not draggable)', async ({ page }) => {
    // Verify blocks don't have draggable attribute
    const blocks = page.locator('[data-block-id]');
    const firstBlock = blocks.first();
    await expect(firstBlock).toBeVisible();
    
    // Check that draggable attribute is not present
    const draggable = await firstBlock.getAttribute('draggable');
    expect(draggable).toBeNull();
  });
});
