/**
 * Workflow state management context
 */

import { createContext, useContext, useReducer, useCallback, useEffect, useState, type ReactNode } from 'react';
import { v4 as uuidv4 } from 'uuid';
import type { Workflow, Block, BlockType, ActionHistory, MoveMode, InsertionPoint } from '../types/workflow';
import { storage, STORAGE_KEYS } from '../lib/storage';
import { createSeedWorkflow } from '../data/seed-workflow';

const initialMoveMode: MoveMode = {
  active: false,
  type: 'add',
  blockType: undefined,
  blockId: undefined,
  hoveredPoint: null,
};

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

interface WorkflowListItem {
  id: string;
  name: string;
  updatedAt: string;
}

interface WorkflowContextValue {
  workflow: Workflow;
  workflowList: WorkflowListItem[];
  selectedBlockId: string | null;
  canUndo: boolean;
  canRedo: boolean;
  addBlock: (type: BlockType, parentId?: string, position?: number) => void;
  updateBlock: (id: string, updates: Partial<Block>) => void;
  deleteBlock: (id: string) => void;
  moveBlock: (id: string, targetParentId: string | undefined, position: number) => void;
  toggleCollapse: (id: string) => void;
  updateName: (name: string) => void;
  selectBlock: (id: string | null) => void;
  undo: () => void;
  redo: () => void;
  createWorkflow: (name?: string) => string;
  switchWorkflow: (id: string) => void;
  deleteWorkflow: (id: string) => void;
  // Move mode
  moveMode: MoveMode;
  enterAddMode: (blockType: BlockType) => void;
  enterMoveMode: (blockId: string) => void;
  exitMoveMode: () => void;
  setHoveredPoint: (point: InsertionPoint | null) => void;
  confirmPlacement: (point?: InsertionPoint) => void;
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

// Add block to a specific parent container
// parentId format: "blockId" for simple containers, "blockId:then", "blockId:else", "blockId:try", "blockId:catch", "blockId:case:caseId", "blockId:default"
function addBlockToParent(blocks: Block[], newBlock: Block, parentId: string, position?: number): Block[] {
  const [blockId, section, caseId] = parentId.split(':');
  
  return blocks.map((block) => {
    if (block.id === blockId) {
      if ('thenBlocks' in block && (section === 'then' || section === 'else')) {
        if (section === 'then') {
          const newThenBlocks = [...block.thenBlocks];
          newThenBlocks.splice(position ?? newThenBlocks.length, 0, newBlock);
          return { ...block, thenBlocks: newThenBlocks };
        } else {
          const newElseBlocks = [...block.elseBlocks];
          newElseBlocks.splice(position ?? newElseBlocks.length, 0, newBlock);
          return { ...block, elseBlocks: newElseBlocks };
        }
      }
      if ('tryBlocks' in block && (section === 'try' || section === 'catch')) {
        if (section === 'try') {
          const newTryBlocks = [...block.tryBlocks];
          newTryBlocks.splice(position ?? newTryBlocks.length, 0, newBlock);
          return { ...block, tryBlocks: newTryBlocks };
        } else {
          const newCatchBlocks = [...block.catchBlocks];
          newCatchBlocks.splice(position ?? newCatchBlocks.length, 0, newBlock);
          return { ...block, catchBlocks: newCatchBlocks };
        }
      }
      if ('blocks' in block && (!section || section === 'body')) {
        const newBlocks = [...block.blocks];
        newBlocks.splice(position ?? newBlocks.length, 0, newBlock);
        return { ...block, blocks: newBlocks };
      }
      if ('cases' in block) {
        if (section === 'case' && caseId) {
          return {
            ...block,
            cases: block.cases.map((c) => {
              if (c.id === caseId) {
                const newCaseBlocks = [...c.blocks];
                newCaseBlocks.splice(position ?? newCaseBlocks.length, 0, newBlock);
                return { ...c, blocks: newCaseBlocks };
              }
              return c;
            }),
          };
        }
        if (section === 'default') {
          const newDefaultBlocks = [...block.defaultBlocks];
          newDefaultBlocks.splice(position ?? newDefaultBlocks.length, 0, newBlock);
          return { ...block, defaultBlocks: newDefaultBlocks };
        }
      }
    }
    
    // Recursively search in nested blocks
    if ('thenBlocks' in block) {
      return {
        ...block,
        thenBlocks: addBlockToParent(block.thenBlocks, newBlock, parentId, position),
        elseBlocks: addBlockToParent(block.elseBlocks, newBlock, parentId, position),
      };
    }
    if ('blocks' in block) {
      return { ...block, blocks: addBlockToParent(block.blocks, newBlock, parentId, position) };
    }
    if ('tryBlocks' in block) {
      return {
        ...block,
        tryBlocks: addBlockToParent(block.tryBlocks, newBlock, parentId, position),
        catchBlocks: addBlockToParent(block.catchBlocks, newBlock, parentId, position),
      };
    }
    if ('cases' in block) {
      return {
        ...block,
        cases: block.cases.map((c) => ({ ...c, blocks: addBlockToParent(c.blocks, newBlock, parentId, position) })),
        defaultBlocks: addBlockToParent(block.defaultBlocks, newBlock, parentId, position),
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
      const { block, parentId, position } = action.payload;
      let newBlocks: Block[];
      
      if (parentId) {
        // Add to a specific parent container
        newBlocks = addBlockToParent(state.present.workflow.blocks, block, parentId, position);
      } else {
        // Add to top-level blocks
        newBlocks = [...state.present.workflow.blocks];
        const insertPosition = position ?? newBlocks.length;
        newBlocks.splice(insertPosition, 0, block);
      }
      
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
    
    case 'MOVE_BLOCK': {
      const { id, targetParentId, position } = action.payload;
      const blockToMove = findBlock(state.present.workflow.blocks, id);
      if (!blockToMove) return state;
      
      // Remove block from current position
      let newBlocks = deleteBlockFromList(state.present.workflow.blocks, id);
      
      // Add block to new position
      if (targetParentId) {
        newBlocks = addBlockToParent(newBlocks, blockToMove, targetParentId, position);
      } else {
        // Add to top level at position
        newBlocks = [...newBlocks.slice(0, position), blockToMove, ...newBlocks.slice(position)];
      }
      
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

function createEmptyWorkflow(name: string): Workflow {
  return {
    id: uuidv4(),
    name,
    blocks: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
}

function loadWorkflowList(): WorkflowListItem[] {
  return storage.get<WorkflowListItem[]>(STORAGE_KEYS.WORKFLOW_LIST) || [];
}

function saveWorkflowList(list: WorkflowListItem[]): void {
  storage.set(STORAGE_KEYS.WORKFLOW_LIST, list);
}

function loadWorkflow(id: string): Workflow | null {
  return storage.get<Workflow>(`workflow_${id}`);
}

function saveWorkflow(workflow: Workflow): void {
  storage.set(`workflow_${workflow.id}`, workflow);
}

function removeWorkflowFromStorage(id: string): void {
  storage.remove(`workflow_${id}`);
}

export function WorkflowProvider({ children }: { children: ReactNode }) {
  const [workflowList, setWorkflowList] = useState<WorkflowListItem[]>(() => {
    const list = loadWorkflowList();
    if (list.length === 0) {
      // Initialize with seed workflow
      const seed = createSeedWorkflow();
      const item: WorkflowListItem = { id: seed.id, name: seed.name, updatedAt: seed.updatedAt };
      saveWorkflow(seed);
      saveWorkflowList([item]);
      storage.set(STORAGE_KEYS.CURRENT_WORKFLOW_ID, seed.id);
      return [item];
    }
    return list;
  });

  const [state, dispatch] = useReducer(historyReducer, null, () => {
    const currentId = storage.get<string>(STORAGE_KEYS.CURRENT_WORKFLOW_ID);
    let workflow: Workflow | null = null;
    
    if (currentId) {
      workflow = loadWorkflow(currentId);
    }
    
    if (!workflow) {
      // Load first workflow or create seed
      const list = loadWorkflowList();
      if (list.length > 0) {
        workflow = loadWorkflow(list[0].id);
      }
      if (!workflow) {
        workflow = createSeedWorkflow();
        saveWorkflow(workflow);
      }
      storage.set(STORAGE_KEYS.CURRENT_WORKFLOW_ID, workflow.id);
    }
    
    return {
      past: [],
      present: { workflow, timestamp: new Date().toISOString() },
      future: [],
    };
  });

  useEffect(() => {
    const workflow = state.present.workflow;
    saveWorkflow(workflow);
    
    // Update workflow list item
    setWorkflowList((prev) => {
      const updated = prev.map((item) =>
        item.id === workflow.id ? { ...item, name: workflow.name, updatedAt: workflow.updatedAt } : item
      );
      saveWorkflowList(updated);
      return updated;
    });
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

  const [selectedBlockId, setSelectedBlockId] = useState<string | null>(null);
  const selectBlock = useCallback((id: string | null) => {
    setSelectedBlockId(id);
  }, []);

  const createWorkflow = useCallback((name?: string): string => {
    const newWorkflow = createEmptyWorkflow(name || 'New Workflow');
    saveWorkflow(newWorkflow);
    
    const newItem: WorkflowListItem = {
      id: newWorkflow.id,
      name: newWorkflow.name,
      updatedAt: newWorkflow.updatedAt,
    };
    
    setWorkflowList((prev) => {
      const updated = [...prev, newItem];
      saveWorkflowList(updated);
      return updated;
    });
    
    storage.set(STORAGE_KEYS.CURRENT_WORKFLOW_ID, newWorkflow.id);
    dispatch({ type: 'SET_WORKFLOW', payload: newWorkflow });
    return newWorkflow.id;
  }, []);

  const switchWorkflow = useCallback((id: string) => {
    const workflow = loadWorkflow(id);
    if (workflow) {
      storage.set(STORAGE_KEYS.CURRENT_WORKFLOW_ID, id);
      dispatch({ type: 'SET_WORKFLOW', payload: workflow });
    }
  }, []);

  const deleteWorkflow = useCallback((id: string) => {
    if (workflowList.length <= 1) {
      return; // Don't delete the last workflow
    }
    
    removeWorkflowFromStorage(id);
    
    setWorkflowList((prev) => {
      const updated = prev.filter((item) => item.id !== id);
      saveWorkflowList(updated);
      
      // If deleting current workflow, switch to another
      if (state.present.workflow.id === id && updated.length > 0) {
        const nextWorkflow = loadWorkflow(updated[0].id);
        if (nextWorkflow) {
          storage.set(STORAGE_KEYS.CURRENT_WORKFLOW_ID, nextWorkflow.id);
          dispatch({ type: 'SET_WORKFLOW', payload: nextWorkflow });
        }
      }
      
      return updated;
    });
  }, [workflowList.length, state.present.workflow.id]);

  // Move mode state and actions
  const [moveMode, setMoveMode] = useState<MoveMode>(initialMoveMode);

  const enterAddMode = useCallback((blockType: BlockType) => {
    setMoveMode({
      active: true,
      type: 'add',
      blockType,
      blockId: undefined,
      hoveredPoint: null,
    });
  }, []);

  const enterMoveMode = useCallback((blockId: string) => {
    setMoveMode({
      active: true,
      type: 'move',
      blockType: undefined,
      blockId,
      hoveredPoint: null,
    });
  }, []);

  const exitMoveMode = useCallback(() => {
    setMoveMode(initialMoveMode);
  }, []);

  const setHoveredPoint = useCallback((point: InsertionPoint | null) => {
    setMoveMode((prev) => ({ ...prev, hoveredPoint: point }));
  }, []);

  const confirmPlacement = useCallback((point?: InsertionPoint) => {
    const targetPoint = point || moveMode.hoveredPoint;
    if (!moveMode.active || !targetPoint) return;

    const { parentId, section, position } = targetPoint;
    const targetParentId = parentId ? (section ? `${parentId}:${section}` : parentId) : undefined;

    if (moveMode.type === 'add' && moveMode.blockType) {
      addBlock(moveMode.blockType, targetParentId, position);
    } else if (moveMode.type === 'move' && moveMode.blockId) {
      moveBlock(moveMode.blockId, targetParentId, position);
    }

    setMoveMode(initialMoveMode);
  }, [moveMode, addBlock, moveBlock]);

  return (
    <WorkflowContext.Provider
      value={{
        workflow: state.present.workflow,
        workflowList,
        selectedBlockId,
        canUndo: state.past.length > 0,
        canRedo: state.future.length > 0,
        addBlock,
        updateBlock,
        deleteBlock,
        moveBlock,
        toggleCollapse,
        updateName,
        selectBlock,
        undo,
        redo,
        createWorkflow,
        switchWorkflow,
        deleteWorkflow,
        // Move mode
        moveMode,
        enterAddMode,
        enterMoveMode,
        exitMoveMode,
        setHoveredPoint,
        confirmPlacement,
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
