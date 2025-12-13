import { test, expect } from '@playwright/test';
import { clearLocalStorage, setupConsoleErrorCapture, navigateToEditor } from './utils/test-helpers';

test.describe('Drag and Drop', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await clearLocalStorage(page);
    await page.reload();
    await navigateToEditor(page);
  });

  test('should have draggable blocks in sidebar', async ({ page }) => {
    const errors = await setupConsoleErrorCapture(page);
    
    const printBlock = page.getByTestId('block-item-print');
    await expect(printBlock).toBeVisible();
    await expect(printBlock).toHaveAttribute('draggable', 'true');
    
    const setVarBlock = page.getByTestId('block-item-set-variable');
    await expect(setVarBlock).toBeVisible();
    await expect(setVarBlock).toHaveAttribute('draggable', 'true');
    
    expect(errors).toHaveLength(0);
  });

  test('should have add block placeholder on canvas', async ({ page }) => {
    const errors = await setupConsoleErrorCapture(page);
    
    const placeholder = page.getByTestId('add-block-placeholder');
    await expect(placeholder).toBeVisible();
    
    expect(errors).toHaveLength(0);
  });
});

test.describe('Drop Zones Visibility', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await clearLocalStorage(page);
    await page.reload();
    await navigateToEditor(page);
  });

  test('should hide drop zones when not dragging (reduces visual noise)', async ({ page }) => {
    const errors = await setupConsoleErrorCapture(page);
    
    // Drop zones should NOT be visible initially
    const thenDropZone = page.locator('[data-drop-zone*=":then"]').first();
    const elseDropZone = page.locator('[data-drop-zone*=":else"]').first();
    const tryDropZone = page.locator('[data-drop-zone*=":try"]').first();
    const catchDropZone = page.locator('[data-drop-zone*=":catch"]').first();
    
    await expect(thenDropZone).not.toBeVisible();
    await expect(elseDropZone).not.toBeVisible();
    await expect(tryDropZone).not.toBeVisible();
    await expect(catchDropZone).not.toBeVisible();
    
    expect(errors).toHaveLength(0);
  });
});

test.describe('Block Removal', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await clearLocalStorage(page);
    await page.reload();
    await navigateToEditor(page);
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
    
    // Wait for blocks to load
    await page.waitForSelector('[data-block-id]', { timeout: 5000 });
    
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
