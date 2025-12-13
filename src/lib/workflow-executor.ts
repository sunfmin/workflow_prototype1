/**
 * Workflow execution engine
 */

import type { Block, Workflow } from '../types/workflow';
import type { ExecutionContext, ConsoleEntry, ExecutionResult } from '../types/execution';
import { v4 as uuidv4 } from 'uuid';

export async function executeWorkflow(
  workflow: Workflow,
  onUpdate: (context: Partial<ExecutionContext>) => void
): Promise<ExecutionResult> {
  const variables: Record<string, unknown> = {};
  const consoleOutput: ConsoleEntry[] = [];

  const log = (message: string, type: 'log' | 'error' = 'log') => {
    const entry: ConsoleEntry = {
      id: uuidv4(),
      timestamp: new Date().toISOString(),
      message,
      type,
    };
    consoleOutput.push(entry);
    onUpdate({ consoleOutput: [...consoleOutput] });
  };

  const executeBlock = async (block: Block): Promise<void> => {
    onUpdate({ currentBlockId: block.id });

    switch (block.type) {
      case 'set-variable': {
        let value: unknown = block.value;
        if (block.value.startsWith("'") && block.value.endsWith("'")) {
          value = block.value.slice(1, -1);
        } else if (!isNaN(Number(block.value))) {
          value = Number(block.value);
        } else if (block.value === 'true') {
          value = true;
        } else if (block.value === 'false') {
          value = false;
        }
        variables[block.variableName] = value;
        onUpdate({ variables: { ...variables } });
        break;
      }

      case 'print': {
        let message = block.message;
        Object.entries(variables).forEach(([key, val]) => {
          message = message.replace(new RegExp(`\\b${key}\\b`, 'g'), String(val));
        });
        log(message);
        break;
      }

      case 'wait': {
        await new Promise((resolve) => setTimeout(resolve, block.duration * 1000));
        break;
      }

      case 'if-else': {
        const conditionResult = evaluateCondition(block.condition, variables);
        if (conditionResult) {
          for (const childBlock of block.thenBlocks) {
            await executeBlock(childBlock);
          }
        } else if (block.hasElse) {
          for (const childBlock of block.elseBlocks) {
            await executeBlock(childBlock);
          }
        }
        break;
      }

      case 'switch': {
        const switchValue = variables[block.variable];
        let matched = false;
        for (const switchCase of block.cases) {
          if (String(switchValue) === switchCase.value) {
            matched = true;
            for (const childBlock of switchCase.blocks) {
              await executeBlock(childBlock);
            }
            break;
          }
        }
        if (!matched && block.hasDefault) {
          for (const childBlock of block.defaultBlocks) {
            await executeBlock(childBlock);
          }
        }
        break;
      }

      case 'for-each': {
        const list = variables[block.listExpression];
        if (Array.isArray(list)) {
          for (const item of list) {
            variables[block.itemVariable] = item;
            onUpdate({ variables: { ...variables } });
            for (const childBlock of block.blocks) {
              await executeBlock(childBlock);
            }
          }
        }
        break;
      }

      case 'try-catch': {
        try {
          for (const childBlock of block.tryBlocks) {
            await executeBlock(childBlock);
          }
        } catch (error) {
          variables['Error'] = { Message: error instanceof Error ? error.message : String(error) };
          onUpdate({ variables: { ...variables } });
          for (const childBlock of block.catchBlocks) {
            await executeBlock(childBlock);
          }
        }
        break;
      }
    }
  };

  try {
    onUpdate({ status: 'running', variables: {}, consoleOutput: [] });

    for (const block of workflow.blocks) {
      await executeBlock(block);
    }

    onUpdate({ status: 'complete', currentBlockId: null });
    return { success: true, consoleOutput, variables };
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    log(errorMessage, 'error');
    onUpdate({ status: 'error', error: errorMessage, currentBlockId: null });
    return { success: false, error: errorMessage, consoleOutput, variables };
  }
}

function evaluateCondition(condition: string, variables: Record<string, unknown>): boolean {
  const parts = condition.split(' ');
  if (parts.length >= 3) {
    const varName = parts[0];
    const operator = parts[1];
    const value = parts.slice(2).join(' ');

    const varValue = variables[varName];

    switch (operator) {
      case 'equals':
        return String(varValue) === value || varValue === (value === 'true' ? true : value === 'false' ? false : value);
      case 'not':
        return String(varValue) !== parts[2];
      case '>':
        return Number(varValue) > Number(value);
      case '<':
        return Number(varValue) < Number(value);
      case '>=':
        return Number(varValue) >= Number(value);
      case '<=':
        return Number(varValue) <= Number(value);
    }
  }
  return false;
}
