# Implementation Plan: Visual Workflow Editor

**Branch**: `001-workflow-editor` | **Date**: 2024-12-13 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/001-workflow-editor/spec.md`

## Summary

Build a visual workflow editor that allows users to create automated workflows by dragging and dropping logic blocks onto a canvas. The editor supports control flow blocks (If/Else, Switch, For Each, Try/Catch), data blocks (Set Variable), and action blocks (Print, Wait). Users can nest blocks within control structures, configure parameters inline, and execute workflows with real-time status feedback. All workflow data persists to localStorage.

## Technical Context

<!--
  ACTION REQUIRED: Replace the content in this section with the technical details
  for the project. The structure here is presented in advisory capacity to guide
  the iteration process.
-->

**Language/Version**: TypeScript (strict mode)  
**Package Manager**: pnpm  
**Primary Dependencies**: React, Vite, React Router, shadcn/ui, Tailwind CSS, Lucide  
**Storage**: Browser localStorage (no backend API)  
**Testing**: Playwright E2E tests only  
**Target Platform**: Web browser (clickable prototype)  
**Project Type**: Single frontend application  
**Constraints**: Prototype only - localStorage for all data persistence

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Status | Notes |
|-----------|--------|-------|
| E2E Testing Discipline | ✅ PASS | Will use Playwright E2E tests only |
| Local Storage Data Layer | ✅ PASS | All workflow data stored in localStorage |
| Component-Driven UI | ✅ PASS | Using shadcn/ui + Tailwind CSS |
| State Management | ✅ PASS | React Context + localStorage persistence |
| Simplicity | ✅ PASS | Single frontend app, no backend |
| Command Execution | ✅ PASS | All CLI commands will use auto-accept flags |

## Project Structure

### Documentation (this feature)

```text
specs/[###-feature]/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (/speckit.plan command)
├── data-model.md        # Phase 1 output (/speckit.plan command)
├── quickstart.md        # Phase 1 output (/speckit.plan command)
├── contracts/           # Phase 1 output (/speckit.plan command)
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (repository root)

```text
src/
├── types/
│   ├── workflow.ts        # Workflow, Block, BlockType interfaces
│   └── execution.ts       # ExecutionContext, ExecutionResult interfaces
├── hooks/
│   ├── useLocalStorage.ts # Generic localStorage hook
│   ├── useWorkflow.ts     # Workflow CRUD operations
│   └── useExecution.ts    # Workflow execution state
├── components/
│   ├── ui/                # shadcn/ui components
│   ├── sidebar/
│   │   ├── Sidebar.tsx           # Main sidebar container
│   │   ├── BlockCategory.tsx     # Category grouping
│   │   ├── BlockItem.tsx         # Draggable block item
│   │   └── SearchInput.tsx       # Block search filter
│   ├── canvas/
│   │   ├── Canvas.tsx            # Main workflow canvas
│   │   ├── StartBlock.tsx        # Workflow entry point
│   │   ├── AddBlockPlaceholder.tsx # Drop zone for new blocks
│   │   └── TreeConnector.tsx     # Visual connection lines
│   ├── blocks/
│   │   ├── BaseBlock.tsx         # Common block wrapper
│   │   ├── IfElseBlock.tsx       # Conditional block
│   │   ├── SwitchBlock.tsx       # Multi-case switch
│   │   ├── ForEachBlock.tsx      # Loop block
│   │   ├── TryCatchBlock.tsx     # Error handling block
│   │   ├── SetVariableBlock.tsx  # Variable assignment
│   │   ├── PrintBlock.tsx        # Console output
│   │   └── WaitBlock.tsx         # Delay block
│   ├── header/
│   │   ├── Header.tsx            # Top toolbar
│   │   ├── WorkflowTitle.tsx     # Editable title
│   │   └── ActionButtons.tsx     # Undo/Redo/Run
│   └── footer/
│       ├── Footer.tsx            # Status bar
│       ├── StatusIndicator.tsx   # Ready/Running/Error
│       └── PanelTabs.tsx         # Console/Variables/Problems
├── pages/
│   └── WorkflowEditor.tsx        # Main editor page
├── lib/
│   ├── storage.ts                # localStorage wrapper with logging
│   ├── block-definitions.ts      # Block type configurations
│   └── workflow-executor.ts      # Workflow runtime engine
├── context/
│   ├── WorkflowContext.tsx       # Workflow state provider
│   └── ExecutionContext.tsx      # Execution state provider
└── data/
    └── seed-workflow.ts          # Demo workflow for testing

tests/
└── e2e/
    ├── workflow-editor.spec.ts   # Main editor tests
    ├── block-operations.spec.ts  # Block CRUD tests
    ├── workflow-execution.spec.ts # Execution tests
    └── utils/
        └── test-helpers.ts       # Test utilities
```

**Structure Decision**: Single-page application with component-driven architecture. Blocks are separate components for maintainability. Context providers manage workflow and execution state with localStorage persistence.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| [e.g., 4th project] | [current need] | [why 3 projects insufficient] |
| [e.g., Repository pattern] | [specific problem] | [why direct DB access insufficient] |
