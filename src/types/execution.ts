/**
 * Execution context and runtime types
 */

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

export interface ExecutionResult {
  success: boolean;
  error?: string;
  consoleOutput: ConsoleEntry[];
  variables: Record<string, unknown>;
}
