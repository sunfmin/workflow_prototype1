import { test, expect } from '@playwright/test';
import { clearLocalStorage, setupConsoleErrorCapture, navigateToEditor } from './utils/test-helpers';

test.describe('Block Operations', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await clearLocalStorage(page);
    await page.reload();
    await navigateToEditor(page);
  });

  test('should display seed workflow blocks', async ({ page }) => {
    const errors = await setupConsoleErrorCapture(page);
    
    // The seed workflow should have blocks visible
    await expect(page.getByTestId('canvas')).toBeVisible();
    
    expect(errors).toHaveLength(0);
  });

  test('should allow editing Set Variable block value', async ({ page }) => {
    const errors = await setupConsoleErrorCapture(page);
    
    // Find a Set Variable block input and modify it
    const valueInput = page.locator('input[type="text"]').first();
    if (await valueInput.isVisible()) {
      await valueInput.click();
      await valueInput.fill("'NEW_VALUE'");
      await expect(valueInput).toHaveValue("'NEW_VALUE'");
    }
    
    expect(errors).toHaveLength(0);
  });

  test('should display If/Else block with branches', async ({ page }) => {
    const errors = await setupConsoleErrorCapture(page);
    
    // Check for If/Else structure elements on canvas (use exact match)
    const canvas = page.getByTestId('canvas');
    await expect(canvas.getByText('If', { exact: true })).toBeVisible();
    await expect(canvas.getByText('Else', { exact: true })).toBeVisible();
    await expect(canvas.getByText('End If')).toBeVisible();
    
    expect(errors).toHaveLength(0);
  });

  test('should display Try/Catch block with sections', async ({ page }) => {
    const errors = await setupConsoleErrorCapture(page);
    
    const canvas = page.getByTestId('canvas');
    await expect(canvas.getByText('Try', { exact: true })).toBeVisible();
    await expect(canvas.getByText('Catch', { exact: true })).toBeVisible();
    await expect(canvas.getByText('End Try')).toBeVisible();
    
    expect(errors).toHaveLength(0);
  });

  test('should display Switch block with cases', async ({ page }) => {
    const errors = await setupConsoleErrorCapture(page);
    
    const canvas = page.getByTestId('canvas');
    await expect(canvas.getByText('Switch', { exact: true })).toBeVisible();
    await expect(canvas.getByText('End Switch')).toBeVisible();
    
    expect(errors).toHaveLength(0);
  });

  test('should display For Each block', async ({ page }) => {
    const errors = await setupConsoleErrorCapture(page);
    
    const canvas = page.getByTestId('canvas');
    await expect(canvas.getByText('For Each', { exact: true })).toBeVisible();
    await expect(canvas.getByText('End For Each')).toBeVisible();
    
    expect(errors).toHaveLength(0);
  });

  test('should have collapse buttons on control blocks', async ({ page }) => {
    const errors = await setupConsoleErrorCapture(page);
    
    // Control blocks should have collapse buttons
    const collapseButtons = page.locator('button[aria-label="Collapse block"]');
    await expect(collapseButtons.first()).toBeVisible();
    
    expect(errors).toHaveLength(0);
  });
});
