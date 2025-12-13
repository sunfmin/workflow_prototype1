/**
 * Workflow state management context
 */

import { createContext, useContext, useReducer, useCallback, useEffect, type ReactNode } from 'react';
import { v4 as uuidv4 } from 'uuid';
import type { Workflow, Block, BlockType, ActionHistory } from '../types/workflow';
import { storage, STORAGE_KEYS } from '../lib/storage';
import { createSeedWorkflow } from '../data/seed-workflow';

const MAX_HISTORY = 50;

type WorkflowAction =
  | { type: 'SET_WORKFLOW'; payload: Workflow }
  | { type: 'ADD_BLOCK'; payload: { block: Block; parentId?: string; position?: number } }
  | { type: 'UPDATE_BLOCK'; payload: { id: string; updates: Partial<Block> } }
  | { type: 'DELETE_BLOCK'; payload: { id: string } }
  | { type: 'MOVE_BLOCK'; payload: { id: string; targetParentId?: string; position: number } }
  | { type: 'TOGGLE_COLLAPSE'; payload: { id: string } }
  | { type: 'UPDATE_NAME'; payload: string }
  | { type: 'UNDO' }
  | { type: 'REDO' };

interface WorkflowContextValue {
  workflow: Workflow;
  canUndo: boolean;
  canRedo: boolean;
  addBlock: (type: BlockType, parentId?: string, position?: number) => void;
  updateBlock: (id: string, updates: Partial<Block>) => void;
  deleteBlock: (id: string) => void;
  moveBlock: (id: string, targetParentId: string | undefined, position: number) => void;
  toggleCollapse: (id: string) => void;
  updateName: (name: string) => void;
  undo: () => void;
  redo: () => void;
}

const WorkflowContext = createContext<WorkflowContextValue | null>(null);

function createDefaultBlock(type: BlockType): Block {
  const base = { id: uuidv4(), collapsed: false };
  
  switch (type) {
    case 'set-variable':
      return { ...base, type, variableName: 'variable', value: "'value'" };
    case 'if-else':
      return { ...base, type, condition: 'condition equals true', thenBlocks: [], elseBlocks: [], hasElse: true };
    case 'switch':
      return { ...base, type, variable: 'variable', cases: [], defaultBlocks: [], hasDefault: true };
    case 'for-each':
      return { ...base, type, itemVariable: 'item', listExpression: 'items', blocks: [] };
    case 'try-catch':
      return { ...base, type, tryBlocks: [], catchBlocks: [] };
    case 'print':
      return { ...base, type, message: 'Hello World' };
    case 'wait':
      return { ...base, type, duration: 1 };
  }
}

function updateBlockInList(blocks: Block[], id: string, updates: Partial<Block>): Block[] {
  return blocks.map((block) => {
    if (block.id === id) {
      return { ...block, ...updates } as Block;
    }
    
    if ('thenBlocks' in block) {
      return {
        ...block,
        thenBlocks: updateBlockInList(block.thenBlocks, id, updates),
        elseBlocks: updateBlockInList(block.elseBlocks, id, updates),
      };
    }
    if ('blocks' in block) {
      return { ...block, blocks: updateBlockInList(block.blocks, id, updates) };
    }
    if ('tryBlocks' in block) {
      return {
        ...block,
        tryBlocks: updateBlockInList(block.tryBlocks, id, updates),
        catchBlocks: updateBlockInList(block.catchBlocks, id, updates),
      };
    }
    if ('cases' in block) {
      return {
        ...block,
        cases: block.cases.map((c) => ({ ...c, blocks: updateBlockInList(c.blocks, id, updates) })),
        defaultBlocks: updateBlockInList(block.defaultBlocks, id, updates),
      };
    }
    
    return block;
  });
}

function deleteBlockFromList(blocks: Block[], id: string): Block[] {
  return blocks
    .filter((block) => block.id !== id)
    .map((block) => {
      if ('thenBlocks' in block) {
        return {
          ...block,
          thenBlocks: deleteBlockFromList(block.thenBlocks, id),
          elseBlocks: deleteBlockFromList(block.elseBlocks, id),
        };
      }
      if ('blocks' in block) {
        return { ...block, blocks: deleteBlockFromList(block.blocks, id) };
      }
      if ('tryBlocks' in block) {
        return {
          ...block,
          tryBlocks: deleteBlockFromList(block.tryBlocks, id),
          catchBlocks: deleteBlockFromList(block.catchBlocks, id),
        };
      }
      if ('cases' in block) {
        return {
          ...block,
          cases: block.cases.map((c) => ({ ...c, blocks: deleteBlockFromList(c.blocks, id) })),
          defaultBlocks: deleteBlockFromList(block.defaultBlocks, id),
        };
      }
      return block;
    });
}

function historyReducer(state: ActionHistory, action: WorkflowAction): ActionHistory {
  const now = new Date().toISOString();
  
  switch (action.type) {
    case 'SET_WORKFLOW': {
      return {
        past: [],
        present: { workflow: action.payload, timestamp: now },
        future: [],
      };
    }
    
    case 'ADD_BLOCK': {
      const { block, position } = action.payload;
      const newBlocks = [...state.present.workflow.blocks];
      const insertPosition = position ?? newBlocks.length;
      newBlocks.splice(insertPosition, 0, block);
      
      const newWorkflow = {
        ...state.present.workflow,
        blocks: newBlocks,
        updatedAt: now,
      };
      
      return {
        past: [...state.past.slice(-MAX_HISTORY + 1), state.present],
        present: { workflow: newWorkflow, timestamp: now },
        future: [],
      };
    }
    
    case 'UPDATE_BLOCK': {
      const { id, updates } = action.payload;
      const newWorkflow = {
        ...state.present.workflow,
        blocks: updateBlockInList(state.present.workflow.blocks, id, updates),
        updatedAt: now,
      };
      
      return {
        past: [...state.past.slice(-MAX_HISTORY + 1), state.present],
        present: { workflow: newWorkflow, timestamp: now },
        future: [],
      };
    }
    
    case 'DELETE_BLOCK': {
      const newWorkflow = {
        ...state.present.workflow,
        blocks: deleteBlockFromList(state.present.workflow.blocks, action.payload.id),
        updatedAt: now,
      };
      
      return {
        past: [...state.past.slice(-MAX_HISTORY + 1), state.present],
        present: { workflow: newWorkflow, timestamp: now },
        future: [],
      };
    }
    
    case 'TOGGLE_COLLAPSE': {
      const newWorkflow = {
        ...state.present.workflow,
        blocks: updateBlockInList(state.present.workflow.blocks, action.payload.id, {
          collapsed: !findBlock(state.present.workflow.blocks, action.payload.id)?.collapsed,
        }),
        updatedAt: now,
      };
      
      return {
        ...state,
        present: { workflow: newWorkflow, timestamp: now },
      };
    }
    
    case 'UPDATE_NAME': {
      const newWorkflow = {
        ...state.present.workflow,
        name: action.payload,
        updatedAt: now,
      };
      
      return {
        past: [...state.past.slice(-MAX_HISTORY + 1), state.present],
        present: { workflow: newWorkflow, timestamp: now },
        future: [],
      };
    }
    
    case 'UNDO': {
      if (state.past.length === 0) return state;
      const previous = state.past[state.past.length - 1];
      return {
        past: state.past.slice(0, -1),
        present: previous,
        future: [state.present, ...state.future],
      };
    }
    
    case 'REDO': {
      if (state.future.length === 0) return state;
      const next = state.future[0];
      return {
        past: [...state.past, state.present],
        present: next,
        future: state.future.slice(1),
      };
    }
    
    default:
      return state;
  }
}

function findBlock(blocks: Block[], id: string): Block | undefined {
  for (const block of blocks) {
    if (block.id === id) return block;
    if ('thenBlocks' in block) {
      const found = findBlock(block.thenBlocks, id) || findBlock(block.elseBlocks, id);
      if (found) return found;
    }
    if ('blocks' in block) {
      const found = findBlock(block.blocks, id);
      if (found) return found;
    }
    if ('tryBlocks' in block) {
      const found = findBlock(block.tryBlocks, id) || findBlock(block.catchBlocks, id);
      if (found) return found;
    }
    if ('cases' in block) {
      for (const c of block.cases) {
        const found = findBlock(c.blocks, id);
        if (found) return found;
      }
      const found = findBlock(block.defaultBlocks, id);
      if (found) return found;
    }
  }
  return undefined;
}

export function WorkflowProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(historyReducer, null, () => {
    const saved = storage.get<Workflow>(STORAGE_KEYS.WORKFLOWS);
    const workflow = saved || createSeedWorkflow();
    return {
      past: [],
      present: { workflow, timestamp: new Date().toISOString() },
      future: [],
    };
  });

  useEffect(() => {
    storage.set(STORAGE_KEYS.WORKFLOWS, state.present.workflow);
  }, [state.present.workflow]);

  const addBlock = useCallback((type: BlockType, parentId?: string, position?: number) => {
    const block = createDefaultBlock(type);
    dispatch({ type: 'ADD_BLOCK', payload: { block, parentId, position } });
  }, []);

  const updateBlock = useCallback((id: string, updates: Partial<Block>) => {
    dispatch({ type: 'UPDATE_BLOCK', payload: { id, updates } });
  }, []);

  const deleteBlock = useCallback((id: string) => {
    dispatch({ type: 'DELETE_BLOCK', payload: { id } });
  }, []);

  const moveBlock = useCallback((id: string, targetParentId: string | undefined, position: number) => {
    dispatch({ type: 'MOVE_BLOCK', payload: { id, targetParentId, position } });
  }, []);

  const toggleCollapse = useCallback((id: string) => {
    dispatch({ type: 'TOGGLE_COLLAPSE', payload: { id } });
  }, []);

  const updateName = useCallback((name: string) => {
    dispatch({ type: 'UPDATE_NAME', payload: name });
  }, []);

  const undo = useCallback(() => dispatch({ type: 'UNDO' }), []);
  const redo = useCallback(() => dispatch({ type: 'REDO' }), []);

  return (
    <WorkflowContext.Provider
      value={{
        workflow: state.present.workflow,
        canUndo: state.past.length > 0,
        canRedo: state.future.length > 0,
        addBlock,
        updateBlock,
        deleteBlock,
        moveBlock,
        toggleCollapse,
        updateName,
        undo,
        redo,
      }}
    >
      {children}
    </WorkflowContext.Provider>
  );
}

export function useWorkflow() {
  const context = useContext(WorkflowContext);
  if (!context) {
    throw new Error('useWorkflow must be used within a WorkflowProvider');
  }
  return context;
}
