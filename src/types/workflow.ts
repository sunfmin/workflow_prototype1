/**
 * Workflow and Block type definitions
 */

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

export interface Workflow {
  id: string;
  name: string;
  blocks: Block[];
  createdAt: string;
  updatedAt: string;
}

export interface WorkflowState {
  workflow: Workflow;
  timestamp: string;
}

export interface ActionHistory {
  past: WorkflowState[];
  present: WorkflowState;
  future: WorkflowState[];
}

// Move Mode Types
export type MoveModeType = 'add' | 'move';

export interface InsertionPoint {
  id: string;                    // Unique identifier for this insertion point
  parentId: string | undefined;  // undefined = top level, otherwise block ID
  section?: string;              // 'then' | 'else' | 'try' | 'catch' | 'case:caseId' | 'default'
  position: number;              // Index within parent container
}

export interface MoveMode {
  active: boolean;
  type: MoveModeType;
  blockType?: BlockType;         // For 'add' mode - which block type to add
  blockId?: string;              // For 'move' mode - which block is being moved
  hoveredPoint: InsertionPoint | null;  // Currently hovered insertion point
}
