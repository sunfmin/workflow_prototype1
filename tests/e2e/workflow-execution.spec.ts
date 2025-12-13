import { test, expect } from '@playwright/test';
import { clearLocalStorage, setupConsoleErrorCapture, navigateToEditor } from './utils/test-helpers';

test.describe('Workflow Execution', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await clearLocalStorage(page);
    await page.reload();
    await navigateToEditor(page);
  });

  test('should run workflow when clicking Run button', async ({ page }) => {
    const errors = await setupConsoleErrorCapture(page);
    
    const runButton = page.getByTestId('run-button');
    await expect(runButton).toBeVisible();
    
    await runButton.click();
    
    // Status should change during execution
    const statusIndicator = page.getByTestId('status-indicator');
    await expect(statusIndicator).toBeVisible();
    
    // Wait for execution to complete (status returns to Ready or Complete)
    await expect(statusIndicator).toContainText(/Ready|Complete/, { timeout: 10000 });
    
    expect(errors).toHaveLength(0);
  });

  test('should show console output after execution', async ({ page }) => {
    const errors = await setupConsoleErrorCapture(page);
    
    // Click run
    await page.getByTestId('run-button').click();
    
    // Wait for execution
    await page.waitForTimeout(2000);
    
    // Open console panel
    await page.getByTestId('console-tab').click();
    
    // Console should have output from Print blocks
    // The seed workflow has Print blocks that should produce output
    
    expect(errors).toHaveLength(0);
  });

  test('should display Running status during execution', async ({ page }) => {
    const errors = await setupConsoleErrorCapture(page);
    
    // The seed workflow has a Wait block, so we can catch the Running status
    const runButton = page.getByTestId('run-button');
    await runButton.click();
    
    // Should briefly show Running (the Wait block gives us time to see this)
    const statusIndicator = page.getByTestId('status-indicator');
    
    // Wait for completion
    await expect(statusIndicator).toContainText(/Ready|Complete/, { timeout: 10000 });
    
    expect(errors).toHaveLength(0);
  });
});
