import { test, expect } from '@playwright/test';
import { clearLocalStorage, setupConsoleErrorCapture } from './utils/test-helpers';

test.describe('Workflow List Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await clearLocalStorage(page);
    await page.reload();
  });

  test('should display workflow list page with workflows', async ({ page }) => {
    const errors = await setupConsoleErrorCapture(page);
    
    // Should show workflow grid
    const workflowGrid = page.getByTestId('workflow-grid');
    await expect(workflowGrid).toBeVisible();
    
    // Should have at least one workflow card (seed workflow)
    const workflowCards = page.locator('[data-testid^="workflow-card-"]');
    await expect(workflowCards.first()).toBeVisible();
    
    expect(errors).toHaveLength(0);
  });

  test('should display create workflow button', async ({ page }) => {
    const errors = await setupConsoleErrorCapture(page);
    
    const createButton = page.getByTestId('create-workflow-button');
    await expect(createButton).toBeVisible();
    
    expect(errors).toHaveLength(0);
  });

  test('should create a new workflow and navigate to editor', async ({ page }) => {
    const errors = await setupConsoleErrorCapture(page);
    
    // Click create
    const createButton = page.getByTestId('create-workflow-button');
    await createButton.click();
    
    // Should navigate to editor
    await page.waitForURL(/\/workflow\//);
    
    // Workflow title should be "New Workflow"
    await expect(page.getByTestId('workflow-title')).toHaveText('New Workflow');
    
    expect(errors).toHaveLength(0);
  });

  test('should navigate to editor when clicking workflow card', async ({ page }) => {
    const errors = await setupConsoleErrorCapture(page);
    
    // Click on first workflow card
    const firstCard = page.locator('[data-testid^="workflow-card-"]').first();
    await firstCard.click();
    
    // Should navigate to editor
    await page.waitForURL(/\/workflow\//);
    
    // Should see canvas
    await expect(page.getByTestId('canvas')).toBeVisible();
    
    expect(errors).toHaveLength(0);
  });

  test('should navigate back to list from editor', async ({ page }) => {
    const errors = await setupConsoleErrorCapture(page);
    
    // Go to editor first
    const firstCard = page.locator('[data-testid^="workflow-card-"]').first();
    await firstCard.click();
    await page.waitForURL(/\/workflow\//);
    
    // Click back button
    const backButton = page.getByTestId('back-to-list-button');
    await backButton.click();
    
    // Should be back on list page
    await page.waitForURL('/');
    await expect(page.getByTestId('workflow-grid')).toBeVisible();
    
    expect(errors).toHaveLength(0);
  });
});
