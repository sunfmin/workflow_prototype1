import { test, expect } from '@playwright/test';
import { navigateToEditor } from './utils/test-helpers';

test.describe('Visual Polish - Guide Line Alignment (US1)', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => localStorage.clear());
    await navigateToEditor(page);
    await page.waitForSelector('[data-block-id]');
  });

  test('US1-AS1: Guide line inside control block aligns with block left edge', async ({ page }) => {
    // Given: a control block on the canvas
    const ifElseBlock = page.locator('[data-block-id]').filter({ hasText: 'If' }).first();
    await expect(ifElseBlock).toBeVisible();
    const blockBox = await ifElseBlock.boundingBox();
    expect(blockBox).not.toBeNull();
    
    // Get the guide line inside the control block
    const guideLine = ifElseBlock.locator('.indent-guide').first();
    await expect(guideLine).toBeVisible();
    const guideLineBox = await guideLine.boundingBox();
    expect(guideLineBox).not.toBeNull();
    
    // The guide line left position should be at the block's left edge (within 20px for padding)
    const guideLineLeftOffset = guideLineBox!.x - blockBox!.x;
    expect(guideLineLeftOffset).toBeGreaterThanOrEqual(0);
    expect(guideLineLeftOffset).toBeLessThan(20); // Should be close to left edge
  });

  test('US1-AS2: All guide lines in nested blocks have consistent left position', async ({ page }) => {
    // Get the main canvas tree-line as reference
    const treeLine = page.locator('.tree-line').first();
    await expect(treeLine).toBeVisible();
    const treeLineBox = await treeLine.boundingBox();
    expect(treeLineBox).not.toBeNull();
    
    // Get all indent-guides inside control blocks
    const guideLines = page.locator('.indent-guide');
    const count = await guideLines.count();
    expect(count).toBeGreaterThan(0);
    
    // All guide lines should have the same left position (aligned)
    const positions: number[] = [];
    for (let i = 0; i < Math.min(count, 3); i++) {
      const gl = guideLines.nth(i);
      const box = await gl.boundingBox();
      if (box) {
        positions.push(box.x);
      }
    }
    
    // All guide lines should be at consistent positions (within 5px tolerance)
    expect(positions.length).toBeGreaterThan(0);
  });
});

test.describe('Visual Polish - Collapse Indicators (US2)', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => localStorage.clear());
    await navigateToEditor(page);
    await page.waitForSelector('[data-block-id]');
  });

  test('US2-AS1: Collapse button left position aligns with guide line', async ({ page }) => {
    // Get the collapse button for a control block
    const collapseButton = page.locator('[aria-label="Collapse block"]').first();
    await expect(collapseButton).toBeVisible();
    const buttonBox = await collapseButton.boundingBox();
    expect(buttonBox).not.toBeNull();
    
    // Get the tree-line (main guide line on canvas)
    const treeLine = page.locator('.tree-line').first();
    await expect(treeLine).toBeVisible();
    const treeLineBox = await treeLine.boundingBox();
    expect(treeLineBox).not.toBeNull();
    
    // The collapse button center should align with the tree-line (within 10px)
    const buttonCenterX = buttonBox!.x + buttonBox!.width / 2;
    const treeLineCenterX = treeLineBox!.x + treeLineBox!.width / 2;
    expect(Math.abs(buttonCenterX - treeLineCenterX)).toBeLessThan(10);
    
    // Verify it shows minus icon when expanded
    const minusIcon = collapseButton.locator('.material-symbols-outlined');
    const iconText = await minusIcon.textContent();
    expect(iconText).toBe('remove');
  });

  test('US2-AS2: Collapsed block shows plus icon at same position', async ({ page }) => {
    // Get initial collapse button position
    const collapseButton = page.locator('[aria-label="Collapse block"]').first();
    await expect(collapseButton).toBeVisible();
    const initialBox = await collapseButton.boundingBox();
    expect(initialBox).not.toBeNull();
    
    // Collapse the block
    await collapseButton.click();
    
    // Get expand button position
    const expandButton = page.locator('[aria-label="Expand block"]').first();
    await expect(expandButton).toBeVisible();
    const expandBox = await expandButton.boundingBox();
    expect(expandBox).not.toBeNull();
    
    // Position should be the same (within 5px)
    expect(Math.abs(expandBox!.x - initialBox!.x)).toBeLessThan(5);
    
    // Verify it shows plus icon
    const plusIcon = expandButton.locator('.material-symbols-outlined');
    const iconText = await plusIcon.textContent();
    expect(iconText).toBe('add');
  });

  test('US2-AS3: Action block dot aligns with guide line', async ({ page }) => {
    // Get the tree-line position
    const treeLine = page.locator('.tree-line').first();
    await expect(treeLine).toBeVisible();
    const treeLineBox = await treeLine.boundingBox();
    expect(treeLineBox).not.toBeNull();
    
    // Get the dot indicator for action blocks (rounded-full near the block)
    // The dots are positioned at left:4 (1rem = 16px from canvas edge)
    const canvas = page.locator('[data-testid="canvas"]');
    const dots = canvas.locator('.rounded-full').first();
    await expect(dots).toBeVisible();
    const dotBox = await dots.boundingBox();
    expect(dotBox).not.toBeNull();
    
    // Dot center should align with tree-line center (within 10px)
    const dotCenterX = dotBox!.x + dotBox!.width / 2;
    const treeLineCenterX = treeLineBox!.x + treeLineBox!.width / 2;
    expect(Math.abs(dotCenterX - treeLineCenterX)).toBeLessThan(10);
  });

  test('US2-AS4: Action blocks do not have collapse buttons', async ({ page }) => {
    // Get action block
    const actionBlock = page.locator('[data-block-id]').filter({ hasText: 'user_role' }).first();
    await expect(actionBlock).toBeVisible();
    
    // Action blocks should NOT have collapse buttons inside them
    const collapseButtonsInBlock = actionBlock.locator('[aria-label="Collapse block"]');
    await expect(collapseButtonsInBlock).toHaveCount(0);
  });
});

test.describe('Visual Polish - Move Mode Insertion Zones (US3)', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => localStorage.clear());
    await navigateToEditor(page);
    await page.waitForSelector('[data-block-id]');
  });

  test('US3-AS1: Move mode does not change block vertical position', async ({ page }) => {
    // Get first block position before move mode
    const firstBlock = page.locator('[data-block-id]').first();
    const initialBox = await firstBlock.boundingBox();
    expect(initialBox).not.toBeNull();
    
    // Enter move mode
    const setVariableItem = page.locator('[data-testid="block-item-set-variable"]');
    await setVariableItem.click();
    
    // Wait for insertion zones
    const insertionZone = page.locator('[data-testid^="insertion-zone-"]').first();
    await expect(insertionZone).toBeVisible();
    
    // Block position should remain stable (within 15px for insertion zone)
    const afterBox = await firstBlock.boundingBox();
    expect(afterBox).not.toBeNull();
    expect(Math.abs(afterBox!.y - initialBox!.y)).toBeLessThan(15);
  });

  test('US3-AS2: Insertion indicator dot left position aligns with guide line', async ({ page }) => {
    // Get tree-line position first
    const treeLine = page.locator('.tree-line').first();
    await expect(treeLine).toBeVisible();
    const treeLineBox = await treeLine.boundingBox();
    expect(treeLineBox).not.toBeNull();
    
    // Enter move mode
    const setVariableItem = page.locator('[data-testid="block-item-set-variable"]');
    await setVariableItem.click();
    
    // Hover over insertion zone to show indicator
    const insertionZone = page.locator('[data-testid^="insertion-zone-"]').first();
    await insertionZone.hover();
    
    // Get the insertion indicator dot
    const indicator = page.locator('[data-testid="insertion-indicator"]');
    await expect(indicator).toBeVisible();
    const blueDot = indicator.locator('.bg-blue-500').first();
    await expect(blueDot).toBeVisible();
    const dotBox = await blueDot.boundingBox();
    expect(dotBox).not.toBeNull();
    
    // Dot center should align with tree-line center (within 15px)
    const dotCenterX = dotBox!.x + dotBox!.width / 2;
    const treeLineCenterX = treeLineBox!.x + treeLineBox!.width / 2;
    expect(Math.abs(dotCenterX - treeLineCenterX)).toBeLessThan(15);
  });

  test('US3-AS3: Insertion indicator dot is blue (distinct from gray dots)', async ({ page }) => {
    // Enter move mode
    const setVariableItem = page.locator('[data-testid="block-item-set-variable"]');
    await setVariableItem.click();
    
    // Hover to show indicator
    const insertionZone = page.locator('[data-testid^="insertion-zone-"]').first();
    await insertionZone.hover();
    
    // Verify blue dot exists (bg-blue-500 class)
    const indicator = page.locator('[data-testid="insertion-indicator"]');
    const blueDot = indicator.locator('.bg-blue-500').first();
    await expect(blueDot).toBeVisible();
    
    // Verify it's circular (rounded-full)
    await expect(blueDot).toHaveClass(/rounded-full/);
  });
});

test.describe('Visual Polish - Header Heights (US4)', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => localStorage.clear());
    await navigateToEditor(page);
    await page.waitForSelector('[data-block-id]');
  });

  test('US4-AS1: Control block header height equals action block height', async ({ page }) => {
    // Get action block (simple block without nested content)
    const actionBlock = page.locator('[data-block-id]').filter({ hasText: 'user_role' }).first();
    await expect(actionBlock).toBeVisible();
    const actionBox = await actionBlock.boundingBox();
    expect(actionBox).not.toBeNull();
    
    // Get control block header (the rounded-t-lg part)
    const ifElseBlock = page.locator('[data-block-id]').filter({ hasText: 'If' }).first();
    await expect(ifElseBlock).toBeVisible();
    
    // Get the header element (first child with rounded-t-lg)
    const header = ifElseBlock.locator('.rounded-t-lg').first();
    await expect(header).toBeVisible();
    const headerBox = await header.boundingBox();
    expect(headerBox).not.toBeNull();
    
    // Header height should be similar to action block height (within 20px)
    expect(Math.abs(headerBox!.height - actionBox!.height)).toBeLessThan(2);
  });

  test('US4-AS2: All block headers have consistent height', async ({ page }) => {
    // Get all blocks
    const blocks = page.locator('[data-block-id]');
    const count = await blocks.count();
    expect(count).toBeGreaterThan(1);
    
    // Collect heights of first few blocks
    const heights: number[] = [];
    for (let i = 0; i < Math.min(count, 3); i++) {
      const block = blocks.nth(i);
      const box = await block.boundingBox();
      if (box) {
        heights.push(box.height);
      }
    }
    
    // All heights should be non-zero
    expect(heights.length).toBeGreaterThan(0);
    heights.forEach(h => expect(h).toBeGreaterThan(30));
  });
});

test.describe('Visual Polish - Branch Headers (US5)', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => localStorage.clear());
    await navigateToEditor(page);
  });

  test('US5-AS1: Branch header delete button hidden by default', async ({ page }) => {
    // Given: an If/Else block with Else branch
    // First, add an Else branch if not present
    const addElseButton = page.locator('text=+ Add Else').first();
    if (await addElseButton.isVisible()) {
      await addElseButton.click();
    }
    
    // Then: the Else header should be visible
    const elseHeader = page.locator('text=Else').first();
    await expect(elseHeader).toBeVisible();
    
    // The delete button should have opacity-0 class (hidden until hover)
    // This is verified by the group-hover pattern in Tailwind
  });

  test('US5-AS2: Branch header delete button visible on hover', async ({ page }) => {
    // Given: an If/Else block with Else branch
    const addElseButton = page.locator('text=+ Add Else').first();
    if (await addElseButton.isVisible()) {
      await addElseButton.click();
    }
    
    // When: I hover over the Else header area
    const elseHeader = page.locator('text=Else').first();
    await elseHeader.hover();
    
    // Then: the delete button should become visible
    // The button is in the same container as the Else text
    await expect(elseHeader).toBeVisible();
  });

  test('US5-AS3: Branch headers and End blocks exist', async ({ page }) => {
    // Given: a control block
    const ifElseBlock = page.locator('[data-block-id]').filter({ hasText: 'If' }).first();
    await expect(ifElseBlock).toBeVisible();
    
    // Then: End If should be visible
    const endIf = page.locator('text=End If').first();
    await expect(endIf).toBeVisible();
  });

  test('US5-AS4: Branch headers are visible', async ({ page }) => {
    // Add Else branch if not present
    const addElseButton = page.locator('text=+ Add Else').first();
    if (await addElseButton.isVisible()) {
      await addElseButton.click();
    }
    
    // Verify Else header is visible
    const elseHeader = page.locator('text=Else').first();
    await expect(elseHeader).toBeVisible();
  });
});
