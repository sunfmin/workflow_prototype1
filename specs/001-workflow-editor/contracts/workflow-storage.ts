/**
 * Workflow Storage Contracts
 * 
 * This file defines the TypeScript interfaces for localStorage operations.
 * Since this is a prototype with no backend API, these contracts define
 * the data structures stored in and retrieved from localStorage.
 */

// ============================================================================
// Block Types
// ============================================================================

export type BlockType = 
  | 'set-variable'
  | 'if-else'
  | 'switch'
  | 'for-each'
  | 'try-catch'
  | 'print'
  | 'wait';

export interface BaseBlock {
  id: string;
  type: BlockType;
  collapsed: boolean;
}

export interface SetVariableBlock extends BaseBlock {
  type: 'set-variable';
  variableName: string;
  value: string;
}

export interface IfElseBlock extends BaseBlock {
  type: 'if-else';
  condition: string;
  thenBlocks: Block[];
  elseBlocks: Block[];
  hasElse: boolean;
}

export interface SwitchCase {
  id: string;
  value: string;
  blocks: Block[];
}

export interface SwitchBlock extends BaseBlock {
  type: 'switch';
  variable: string;
  cases: SwitchCase[];
  defaultBlocks: Block[];
  hasDefault: boolean;
}

export interface ForEachBlock extends BaseBlock {
  type: 'for-each';
  itemVariable: string;
  listExpression: string;
  blocks: Block[];
}

export interface TryCatchBlock extends BaseBlock {
  type: 'try-catch';
  tryBlocks: Block[];
  catchBlocks: Block[];
}

export interface PrintBlock extends BaseBlock {
  type: 'print';
  message: string;
}

export interface WaitBlock extends BaseBlock {
  type: 'wait';
  duration: number;
}

export type Block = 
  | SetVariableBlock
  | IfElseBlock
  | SwitchBlock
  | ForEachBlock
  | TryCatchBlock
  | PrintBlock
  | WaitBlock;

// ============================================================================
// Workflow
// ============================================================================

export interface Workflow {
  id: string;
  name: string;
  blocks: Block[];
  createdAt: string;
  updatedAt: string;
}

// ============================================================================
// Execution
// ============================================================================

export type ExecutionStatus = 'idle' | 'running' | 'error' | 'complete';

export interface ConsoleEntry {
  id: string;
  timestamp: string;
  message: string;
  type: 'log' | 'error';
}

export interface ExecutionContext {
  status: ExecutionStatus;
  variables: Record<string, unknown>;
  consoleOutput: ConsoleEntry[];
  currentBlockId: string | null;
  error: string | null;
}

// ============================================================================
// Action History (Undo/Redo)
// ============================================================================

export interface WorkflowState {
  workflow: Workflow;
  timestamp: string;
}

export interface ActionHistory {
  past: WorkflowState[];
  present: WorkflowState;
  future: WorkflowState[];
}

// ============================================================================
// localStorage Schemas
// ============================================================================

export interface WorkflowsStorage {
  workflows: Workflow[];
}

export interface CurrentWorkflowStorage {
  workflowId: string | null;
}

export interface SettingsStorage {
  theme: 'light' | 'dark';
}

// ============================================================================
// Storage Keys
// ============================================================================

export const STORAGE_KEYS = {
  WORKFLOWS: 'workflow_editor_workflows',
  CURRENT: 'workflow_editor_current',
  SETTINGS: 'workflow_editor_settings',
} as const;

// ============================================================================
// Storage Operations Interface
// ============================================================================

export interface WorkflowStorageOperations {
  // Workflow CRUD
  getWorkflows(): Workflow[];
  getWorkflow(id: string): Workflow | null;
  saveWorkflow(workflow: Workflow): void;
  deleteWorkflow(id: string): void;
  
  // Current workflow
  getCurrentWorkflowId(): string | null;
  setCurrentWorkflowId(id: string | null): void;
  
  // Settings
  getSettings(): SettingsStorage;
  saveSettings(settings: SettingsStorage): void;
}
