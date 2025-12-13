/**
 * Seed workflow data matching design.html
 */

import type { Workflow } from '../types/workflow';

export const createSeedWorkflow = (): Workflow => ({
  id: 'demo-workflow',
  name: 'Process Order Workflow',
  blocks: [
    {
      id: 'block-1',
      type: 'set-variable',
      variableName: 'user_role',
      value: "'ADMIN'",
      collapsed: false,
    },
    {
      id: 'block-2',
      type: 'if-else',
      condition: 'is_logged_in equals true',
      thenBlocks: [
        {
          id: 'block-2a',
          type: 'print',
          message: 'Welcome back',
          collapsed: false,
        },
      ],
      elseBlocks: [
        {
          id: 'block-2b',
          type: 'print',
          message: 'Please Login',
          collapsed: false,
        },
      ],
      hasElse: true,
      collapsed: false,
    },
    {
      id: 'block-3',
      type: 'try-catch',
      tryBlocks: [
        {
          id: 'block-3a',
          type: 'for-each',
          itemVariable: 'item',
          listExpression: 'items_list',
          blocks: [
            {
              id: 'block-3a1',
              type: 'print',
              message: 'Attempting...',
              collapsed: false,
            },
          ],
          collapsed: false,
        },
      ],
      catchBlocks: [
        {
          id: 'block-3b',
          type: 'print',
          message: 'Error.Message',
          collapsed: false,
        },
      ],
      collapsed: false,
    },
    {
      id: 'block-4',
      type: 'switch',
      variable: 'user_role',
      cases: [
        {
          id: 'case-1',
          value: 'ADMIN',
          blocks: [
            {
              id: 'block-4a',
              type: 'print',
              message: 'Full Access Granted',
              collapsed: false,
            },
          ],
        },
      ],
      defaultBlocks: [
        {
          id: 'block-4b',
          type: 'print',
          message: 'Access Denied',
          collapsed: false,
        },
      ],
      hasDefault: true,
      collapsed: false,
    },
    {
      id: 'block-5',
      type: 'wait',
      duration: 0.5,
      collapsed: false,
    },
  ],
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
});
