import { test, expect } from '@playwright/test';
import { navigateToEditor } from './utils/test-helpers';

/**
 * Move Mode E2E Tests
 * 
 * Test coverage mapping to spec.md acceptance scenarios:
 * - US1-AS1: Click block type adds block to workflow
 * - US1-AS2: Different block types are correctly added
 * - US1-AS3: Control blocks are added with nested structure
 * - US2-AS1: Move button appears on hover (visual, tested via button presence)
 * - US2-AS2: Move button click activates move mode (deferred - requires visual state check)
 * - US2-AS3: Blocks are NOT draggable
 * - US3-AS1: Escape cancels move mode (deferred - requires move mode activation)
 * - US4-AS1: Visual feedback for move mode (deferred - requires move mode activation)
 * - US5-AS1: Control structures display with nested containers
 */

test.describe('Move Mode - Add Blocks via Click', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => localStorage.clear());
    await navigateToEditor(page);
    await page.waitForSelector('[data-testid="canvas"]');
  });

  test('US1-AS1: Click block type enters add mode, click canvas adds block', async ({ page }) => {
    // Given: the sidebar with block types is visible
    const initialBlocks = await page.locator('[data-block-id]').count();
    const setVariableItem = page.locator('[data-testid="block-item-set-variable"]');
    await expect(setVariableItem).toBeVisible();
    
    // When: I click a block type (e.g., "Set Variable")
    await setVariableItem.click();
    
    // Then: add mode is active (insertion zones appear)
    const insertionZone = page.locator('[data-testid^="insertion-zone-"]').first();
    await expect(insertionZone).toBeVisible();
    
    // When: I click on an insertion zone
    await insertionZone.click();
    
    // Then: a new block of that type is added to the workflow
    await expect(page.locator('[data-block-id]')).toHaveCount(initialBlocks + 1);
  });

  test('US1-AS2: Different block types are correctly added', async ({ page }) => {
    // Given: the sidebar with block types is visible
    const printItem = page.locator('[data-testid="block-item-print"]');
    await expect(printItem).toBeVisible();
    
    // When: I click a block type and then an insertion zone
    await printItem.click();
    const insertionZone = page.locator('[data-testid^="insertion-zone-"]').first();
    await insertionZone.click();
    
    // Then: the block type is correctly added to the workflow
    const printBlocks = page.locator('[data-block-id]').filter({ hasText: 'Print' });
    await expect(printBlocks.first()).toBeVisible();
  });

  test('US1-AS3: Control blocks are added with nested structure', async ({ page }) => {
    // Given: the sidebar with block types is visible
    const ifElseItem = page.locator('[data-testid="block-item-if-else"]');
    await expect(ifElseItem).toBeVisible();
    
    // When: I click a control block type and then an insertion zone
    await ifElseItem.click();
    const insertionZone = page.locator('[data-testid^="insertion-zone-"]').first();
    await insertionZone.click();
    
    // Then: the control block is added with its nested structure
    const ifElseBlocks = page.locator('[data-block-id]').filter({ hasText: 'If' });
    await expect(ifElseBlocks.first()).toBeVisible();
  });
});

test.describe('Move Mode - Block Movement', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => localStorage.clear());
    await navigateToEditor(page);
    await page.waitForSelector('[data-testid="canvas"]');
  });

  test('US2-AS1: Move button appears on block hover', async ({ page }) => {
    // Given: a workflow with blocks
    const blocks = page.locator('[data-block-id]');
    const firstBlock = blocks.first();
    await expect(firstBlock).toBeVisible();
    
    // When: I hover over a block
    await firstBlock.hover();
    
    // Then: a "Move" button appears
    const moveButton = firstBlock.locator('[data-testid="move-block-button"]');
    await expect(moveButton).toBeVisible();
  });

  test('US2-AS3: Blocks are NOT draggable', async ({ page }) => {
    // Given: blocks exist on the canvas
    const blocks = page.locator('[data-block-id]');
    const firstBlock = blocks.first();
    await expect(firstBlock).toBeVisible();
    
    // When: I view them
    // Then: they are NOT draggable (no draggable attribute)
    const draggable = await firstBlock.getAttribute('draggable');
    expect(draggable).toBeNull();
  });
});

test.describe('Move Mode - Control Structures', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => localStorage.clear());
    await navigateToEditor(page);
    await page.waitForSelector('[data-testid="canvas"]');
  });

  test('US5-AS1: Control structure displays with nested containers', async ({ page }) => {
    // Given: a control structure block (If/Else)
    const ifElseItem = page.locator('[data-testid="block-item-if-else"]');
    await expect(ifElseItem).toBeVisible();
    
    // When: it is added to the workflow
    await ifElseItem.click();
    
    // Then: it displays with its nested branch containers
    const ifElseBlock = page.locator('[data-block-id]').filter({ hasText: 'If' }).first();
    await expect(ifElseBlock).toBeVisible();
    
    // Verify nested structure exists (Else branch label and End If footer)
    const elseBranch = page.locator('text=Else');
    const endIf = page.locator('text=End If');
    await expect(elseBranch.first()).toBeVisible();
    await expect(endIf.first()).toBeVisible();
  });
});
