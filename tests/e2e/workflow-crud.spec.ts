import { test, expect } from '@playwright/test';
import { clearLocalStorage, setupConsoleErrorCapture } from './utils/test-helpers';

test.describe('Workflow CRUD', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await clearLocalStorage(page);
    await page.reload();
  });

  test('should display workflow list toggle button', async ({ page }) => {
    const errors = await setupConsoleErrorCapture(page);
    
    const toggleButton = page.getByTestId('workflow-list-toggle');
    await expect(toggleButton).toBeVisible();
    
    expect(errors).toHaveLength(0);
  });

  test('should open workflow list dropdown', async ({ page }) => {
    const errors = await setupConsoleErrorCapture(page);
    
    const toggleButton = page.getByTestId('workflow-list-toggle');
    await toggleButton.click();
    
    // Should show create button
    const createButton = page.getByTestId('create-workflow-button');
    await expect(createButton).toBeVisible();
    
    expect(errors).toHaveLength(0);
  });

  test('should create a new workflow', async ({ page }) => {
    const errors = await setupConsoleErrorCapture(page);
    
    // Open workflow list
    const toggleButton = page.getByTestId('workflow-list-toggle');
    await toggleButton.click();
    
    // Click create
    const createButton = page.getByTestId('create-workflow-button');
    await createButton.click();
    
    // Workflow title should change to "New Workflow"
    await expect(page.getByTestId('workflow-title')).toHaveText('New Workflow');
    
    // Canvas should be empty (no blocks except Start)
    const blocks = await page.locator('[data-block-id]').count();
    expect(blocks).toBe(0);
    
    expect(errors).toHaveLength(0);
  });

  test('should switch between workflows', async ({ page }) => {
    const errors = await setupConsoleErrorCapture(page);
    
    // Create a new workflow first
    const toggleButton = page.getByTestId('workflow-list-toggle');
    await toggleButton.click();
    
    const createButton = page.getByTestId('create-workflow-button');
    await createButton.click();
    
    // Now we should have 2 workflows
    await toggleButton.click();
    
    // Should see both workflows in the list
    const workflowItems = page.locator('[data-testid^="workflow-item-"]');
    await expect(workflowItems).toHaveCount(2);
    
    // Click on the first workflow (seed workflow)
    await workflowItems.first().click();
    
    // Should have blocks again
    await page.waitForTimeout(500);
    const blocks = await page.locator('[data-block-id]').count();
    expect(blocks).toBeGreaterThan(0);
    
    expect(errors).toHaveLength(0);
  });
});
