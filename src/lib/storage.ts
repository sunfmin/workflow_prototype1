/**
 * localStorage wrapper with logging for test mode
 * Per constitution: LocalStorage Transparency (NON-NEGOTIABLE)
 */

const isTestMode = () => {
  return import.meta.env.MODE === 'test' || window.location.search.includes('test=true');
};

export const storage = {
  get<T>(key: string): T | null {
    try {
      const value = localStorage.getItem(key);
      if (isTestMode()) {
        console.log(`[storage] READ key="${key}" value=${value}`);
      }
      return value ? JSON.parse(value) : null;
    } catch (error) {
      console.error(`[storage] Error reading key="${key}":`, error);
      return null;
    }
  },

  set<T>(key: string, value: T): void {
    try {
      const serialized = JSON.stringify(value);
      if (isTestMode()) {
        console.log(`[storage] WRITE key="${key}" value=${serialized}`);
      }
      localStorage.setItem(key, serialized);
    } catch (error) {
      console.error(`[storage] Error writing key="${key}":`, error);
    }
  },

  remove(key: string): void {
    if (isTestMode()) {
      console.log(`[storage] DELETE key="${key}"`);
    }
    localStorage.removeItem(key);
  },

  clear(): void {
    if (isTestMode()) {
      console.log('[storage] CLEAR all');
    }
    localStorage.clear();
  },
};

export const STORAGE_KEYS = {
  WORKFLOWS: 'workflow_editor_workflows',
  WORKFLOW_LIST: 'workflow_editor_workflow_list',
  CURRENT_WORKFLOW_ID: 'workflow_editor_current_id',
  SETTINGS: 'workflow_editor_settings',
} as const;
