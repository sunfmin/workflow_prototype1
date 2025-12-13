import { Page } from '@playwright/test';

export async function clearLocalStorage(page: Page) {
  await page.evaluate(() => localStorage.clear());
}

export async function seedWorkflow(page: Page, workflow: unknown) {
  await page.evaluate((wf) => {
    localStorage.setItem('workflow_editor_workflows', JSON.stringify(wf));
  }, workflow);
}

export async function getWorkflowFromStorage(page: Page) {
  return page.evaluate(() => {
    const data = localStorage.getItem('workflow_editor_workflows');
    return data ? JSON.parse(data) : null;
  });
}

export async function setupConsoleErrorCapture(page: Page) {
  const errors: string[] = [];
  
  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      errors.push(msg.text());
      console.log(`[Browser Error]: ${msg.text()}`);
    }
  });
  
  page.on('pageerror', (error) => {
    errors.push(error.message);
    console.log(`[Page Error]: ${error.message}`);
  });
  
  return errors;
}

export async function dragBlockToCanvas(page: Page, blockType: string) {
  const blockItem = page.locator(`[data-block-type="${blockType}"]`);
  const canvas = page.locator('[data-testid="canvas"]');
  
  await blockItem.dragTo(canvas);
}

export async function waitForWorkflowSave(page: Page) {
  await page.waitForFunction(() => {
    const data = localStorage.getItem('workflow_editor_workflows');
    return data !== null;
  });
}

export async function navigateToEditor(page: Page) {
  // From the workflow list page, click on the first workflow to open the editor
  await page.goto('/');
  const firstWorkflowCard = page.locator('[data-testid^="workflow-card-"]').first();
  await firstWorkflowCard.click();
  // Wait for navigation to editor
  await page.waitForURL(/\/workflow\//);
}
