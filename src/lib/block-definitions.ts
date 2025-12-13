/**
 * Block type definitions and configurations
 */

import type { BlockType } from '../types/workflow';

export interface BlockDefinition {
  type: BlockType;
  name: string;
  icon: string;
  color: string;
  category: 'logic' | 'data' | 'actions';
  hasChildren: boolean;
}

export const BLOCK_DEFINITIONS: Record<BlockType, BlockDefinition> = {
  'if-else': {
    type: 'if-else',
    name: 'If / Else',
    icon: 'alt_route',
    color: 'blue',
    category: 'logic',
    hasChildren: true,
  },
  'switch': {
    type: 'switch',
    name: 'Switch',
    icon: 'hub',
    color: 'amber',
    category: 'logic',
    hasChildren: true,
  },
  'for-each': {
    type: 'for-each',
    name: 'For Each',
    icon: 'repeat',
    color: 'purple',
    category: 'logic',
    hasChildren: true,
  },
  'try-catch': {
    type: 'try-catch',
    name: 'Try Catch',
    icon: 'bug_report',
    color: 'rose',
    category: 'logic',
    hasChildren: true,
  },
  'set-variable': {
    type: 'set-variable',
    name: 'Set Variable',
    icon: 'data_object',
    color: 'emerald',
    category: 'data',
    hasChildren: false,
  },
  'print': {
    type: 'print',
    name: 'Print to Console',
    icon: 'terminal',
    color: 'orange',
    category: 'actions',
    hasChildren: false,
  },
  'wait': {
    type: 'wait',
    name: 'Wait',
    icon: 'timelapse',
    color: 'blue',
    category: 'actions',
    hasChildren: false,
  },
};

export const BLOCK_CATEGORIES = [
  {
    id: 'logic',
    name: 'Logic & Control',
    color: 'blue',
    blocks: ['if-else', 'switch', 'for-each', 'try-catch'] as BlockType[],
  },
  {
    id: 'data',
    name: 'Math & Data',
    color: 'emerald',
    blocks: ['set-variable'] as BlockType[],
  },
  {
    id: 'actions',
    name: 'Actions',
    color: 'orange',
    blocks: ['print', 'wait'] as BlockType[],
  },
];
