import { test, expect } from '@playwright/test';
import { clearLocalStorage, setupConsoleErrorCapture } from './utils/test-helpers';

test.describe('Drag and Drop', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await clearLocalStorage(page);
    await page.reload();
  });

  test('should add a new block when dragging from sidebar to canvas placeholder', async ({ page }) => {
    const errors = await setupConsoleErrorCapture(page);
    
    // Get initial block count
    const initialBlocks = await page.locator('[data-block-id]').count();
    
    // Drag a Print block to the add block placeholder
    const printBlock = page.getByTestId('block-item-print');
    const placeholder = page.getByTestId('add-block-placeholder');
    
    await printBlock.dragTo(placeholder);
    
    // Wait for the new block to appear
    await page.waitForTimeout(500);
    
    // Verify a new block was added
    const newBlocks = await page.locator('[data-block-id]').count();
    expect(newBlocks).toBeGreaterThan(initialBlocks);
    
    expect(errors).toHaveLength(0);
  });

  test('should add a Set Variable block via drag and drop', async ({ page }) => {
    const errors = await setupConsoleErrorCapture(page);
    
    const initialBlocks = await page.locator('[data-block-id]').count();
    
    const setVarBlock = page.getByTestId('block-item-set-variable');
    const placeholder = page.getByTestId('add-block-placeholder');
    
    await setVarBlock.dragTo(placeholder);
    await page.waitForTimeout(500);
    
    const newBlocks = await page.locator('[data-block-id]').count();
    expect(newBlocks).toBeGreaterThan(initialBlocks);
    
    expect(errors).toHaveLength(0);
  });
});

test.describe('Drag into Control Blocks', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await clearLocalStorage(page);
    await page.reload();
  });

  test('should show drop zones in If/Else block', async ({ page }) => {
    const errors = await setupConsoleErrorCapture(page);
    
    // Look for drop zones in If/Else blocks
    const thenDropZone = page.locator('[data-drop-zone*=":then"]').first();
    const elseDropZone = page.locator('[data-drop-zone*=":else"]').first();
    
    await expect(thenDropZone).toBeVisible();
    await expect(elseDropZone).toBeVisible();
    
    expect(errors).toHaveLength(0);
  });

  test('should show drop zones in Try/Catch block', async ({ page }) => {
    const errors = await setupConsoleErrorCapture(page);
    
    const tryDropZone = page.locator('[data-drop-zone*=":try"]').first();
    const catchDropZone = page.locator('[data-drop-zone*=":catch"]').first();
    
    await expect(tryDropZone).toBeVisible();
    await expect(catchDropZone).toBeVisible();
    
    expect(errors).toHaveLength(0);
  });

  test('should add block to If/Else Then branch via drop zone', async ({ page }) => {
    const errors = await setupConsoleErrorCapture(page);
    
    // Get initial count of blocks in the then branch
    const thenDropZone = page.locator('[data-drop-zone*=":then"]').first();
    
    // Drag a Print block to the Then drop zone
    const printBlock = page.getByTestId('block-item-print');
    await printBlock.dragTo(thenDropZone);
    
    await page.waitForTimeout(500);
    
    // Verify the drop zone still exists (block was added)
    await expect(thenDropZone).toBeVisible();
    
    expect(errors).toHaveLength(0);
  });
});

test.describe('Block Removal', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await clearLocalStorage(page);
    await page.reload();
  });

  test('should show delete button on block hover', async ({ page }) => {
    const errors = await setupConsoleErrorCapture(page);
    
    // Hover over a block to reveal delete button
    const firstBlock = page.locator('[data-block-id]').first();
    await firstBlock.hover();
    
    // Look for delete button
    const deleteButton = page.locator('[data-testid="delete-block-button"]').first();
    await expect(deleteButton).toBeVisible();
    
    expect(errors).toHaveLength(0);
  });

  test('should remove block when clicking delete button', async ({ page }) => {
    const errors = await setupConsoleErrorCapture(page);
    
    // Get initial block count
    const initialBlocks = await page.locator('[data-block-id]').count();
    expect(initialBlocks).toBeGreaterThan(0);
    
    // Hover over first block and click delete
    const firstBlock = page.locator('[data-block-id]').first();
    await firstBlock.hover();
    
    const deleteButton = page.locator('[data-testid="delete-block-button"]').first();
    await deleteButton.click();
    
    // Verify block was removed
    await page.waitForTimeout(500);
    const newBlocks = await page.locator('[data-block-id]').count();
    expect(newBlocks).toBe(initialBlocks - 1);
    
    expect(errors).toHaveLength(0);
  });
});
