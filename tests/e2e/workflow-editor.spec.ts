import { test, expect } from '@playwright/test';
import { clearLocalStorage, setupConsoleErrorCapture, navigateToEditor } from './utils/test-helpers';

test.describe('Workflow Editor', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await clearLocalStorage(page);
    await page.reload();
    await navigateToEditor(page);
  });

  test('should display sidebar with block categories', async ({ page }) => {
    const errors = await setupConsoleErrorCapture(page);
    
    await expect(page.getByText('Logic & Control')).toBeVisible();
    await expect(page.getByText('Math & Data')).toBeVisible();
    await expect(page.getByText('Actions')).toBeVisible();
    
    await expect(page.getByTestId('block-item-if-else')).toBeVisible();
    await expect(page.getByTestId('block-item-switch')).toBeVisible();
    await expect(page.getByTestId('block-item-for-each')).toBeVisible();
    await expect(page.getByTestId('block-item-set-variable')).toBeVisible();
    await expect(page.getByTestId('block-item-print')).toBeVisible();
    await expect(page.getByTestId('block-item-wait')).toBeVisible();
    
    expect(errors).toHaveLength(0);
  });

  test('should filter blocks when searching', async ({ page }) => {
    const errors = await setupConsoleErrorCapture(page);
    
    const searchInput = page.getByTestId('block-search');
    await searchInput.fill('if');
    
    await expect(page.getByTestId('block-item-if-else')).toBeVisible();
    await expect(page.getByTestId('block-item-switch')).not.toBeVisible();
    await expect(page.getByTestId('block-item-print')).not.toBeVisible();
    
    expect(errors).toHaveLength(0);
  });

  test('should display Start block on canvas', async ({ page }) => {
    const errors = await setupConsoleErrorCapture(page);
    
    await expect(page.getByText('Start')).toBeVisible();
    
    expect(errors).toHaveLength(0);
  });

  test('should display workflow title', async ({ page }) => {
    const errors = await setupConsoleErrorCapture(page);
    
    await expect(page.getByTestId('workflow-title')).toBeVisible();
    
    expect(errors).toHaveLength(0);
  });

  test('should have undo/redo buttons', async ({ page }) => {
    const errors = await setupConsoleErrorCapture(page);
    
    await expect(page.getByTestId('undo-button')).toBeVisible();
    await expect(page.getByTestId('redo-button')).toBeVisible();
    
    expect(errors).toHaveLength(0);
  });

  test('should have run workflow button', async ({ page }) => {
    const errors = await setupConsoleErrorCapture(page);
    
    await expect(page.getByTestId('run-button')).toBeVisible();
    await expect(page.getByTestId('run-button')).toContainText('Run Workflow');
    
    expect(errors).toHaveLength(0);
  });

  test('should display status indicator', async ({ page }) => {
    const errors = await setupConsoleErrorCapture(page);
    
    await expect(page.getByTestId('status-indicator')).toBeVisible();
    await expect(page.getByTestId('status-indicator')).toContainText('Ready');
    
    expect(errors).toHaveLength(0);
  });

  test('should display footer panel tabs', async ({ page }) => {
    const errors = await setupConsoleErrorCapture(page);
    
    await expect(page.getByTestId('console-tab')).toBeVisible();
    await expect(page.getByTestId('variables-tab')).toBeVisible();
    await expect(page.getByTestId('problems-tab')).toBeVisible();
    
    expect(errors).toHaveLength(0);
  });
});
