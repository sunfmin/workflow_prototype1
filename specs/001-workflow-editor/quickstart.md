# Quickstart: Visual Workflow Editor

**Feature**: 001-workflow-editor  
**Date**: 2024-12-13

## Prerequisites

- Node.js 18+
- pnpm 8+

## Setup

```bash
# Create project
pnpm create vite@latest workflow-editor --template react-ts

# Navigate to project
cd workflow-editor

# Install dependencies
pnpm install

# Install UI dependencies
pnpm add tailwindcss postcss autoprefixer
pnpm add -D @types/node
pnpm dlx tailwindcss init -p

# Install shadcn/ui
pnpm dlx shadcn@latest init --defaults

# Install additional dependencies
pnpm add lucide-react uuid
pnpm add -D @types/uuid

# Install Playwright for E2E tests
pnpm add -D @playwright/test
pnpm dlx playwright install chromium
```

## Development

```bash
# Start dev server
pnpm dev

# Run E2E tests (in separate terminal, dev server must be running)
pnpm test:e2e
```

## Test Scenarios

### US1: Build a Workflow with Logic Blocks

1. Open the workflow editor
2. Verify sidebar displays block categories (Logic & Control, Math & Data, Actions)
3. Search for "if" in sidebar search
4. Drag "If/Else" block to canvas
5. Verify block appears with visual connectors

**Expected**: Block appears on canvas with tree line connection to Start block

### US2: Configure Block Parameters

1. Add a "Set Variable" block to canvas
2. Click on variable name field
3. Type "user_role"
4. Click on value field
5. Type "'ADMIN'"

**Expected**: Block displays updated variable name and value

### US3: Nest Blocks Within Control Structures

1. Add an "If/Else" block to canvas
2. Drag a "Print" block into the "If" section
3. Verify indent guide appears
4. Add another "Print" block to "Else" section

**Expected**: Both Print blocks appear indented within their respective sections

### US4: Execute and Monitor Workflow

1. Create workflow with Set Variable and Print blocks
2. Click "Run Workflow" button
3. Observe status indicator change to "Running"
4. Wait for execution to complete

**Expected**: Status shows "Ready", console output displays print messages

### US5: Manage Workflow State

1. Add a block to the canvas
2. Click Undo button
3. Verify block is removed
4. Click Redo button
5. Verify block reappears

**Expected**: Undo/Redo correctly restores previous states

### US6: Collapse and Expand Blocks

1. Add an "If/Else" block with nested content
2. Click collapse button on the block
3. Verify nested content is hidden
4. Click expand button

**Expected**: Nested content toggles visibility

## Seed Data

For testing, the app loads with a demo workflow matching the design.html:

```typescript
const seedWorkflow: Workflow = {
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
        { id: 'block-2a', type: 'print', message: 'Welcome back', collapsed: false }
      ],
      elseBlocks: [
        { id: 'block-2b', type: 'print', message: 'Please Login', collapsed: false }
      ],
      hasElse: true,
      collapsed: false,
    },
    // ... additional blocks matching design.html
  ],
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};
```

## File Structure After Setup

```
workflow-editor/
├── src/
│   ├── types/
│   │   ├── workflow.ts
│   │   └── execution.ts
│   ├── hooks/
│   │   ├── useLocalStorage.ts
│   │   ├── useWorkflow.ts
│   │   └── useExecution.ts
│   ├── components/
│   │   ├── ui/
│   │   ├── sidebar/
│   │   ├── canvas/
│   │   ├── blocks/
│   │   ├── header/
│   │   └── footer/
│   ├── pages/
│   │   └── WorkflowEditor.tsx
│   ├── lib/
│   │   ├── storage.ts
│   │   ├── block-definitions.ts
│   │   └── workflow-executor.ts
│   ├── context/
│   │   ├── WorkflowContext.tsx
│   │   └── ExecutionContext.tsx
│   └── data/
│       └── seed-workflow.ts
├── tests/
│   └── e2e/
│       ├── workflow-editor.spec.ts
│       ├── block-operations.spec.ts
│       ├── workflow-execution.spec.ts
│       └── utils/
│           └── test-helpers.ts
├── playwright.config.ts
├── tailwind.config.js
├── tsconfig.json
└── package.json
```
