# Research: Visual Workflow Editor

**Feature**: 001-workflow-editor  
**Date**: 2024-12-13

## Drag and Drop Implementation

**Decision**: Use HTML5 Drag and Drop API with React state management

**Rationale**:
- Native browser support, no additional dependencies
- Works well with React's declarative model
- Sufficient for prototype requirements
- Can be enhanced with libraries like dnd-kit later if needed

**Alternatives Considered**:
- react-dnd: More complex setup, overkill for prototype
- dnd-kit: Good option but adds dependency
- Custom mouse events: More control but more code

## Block Data Structure

**Decision**: Tree structure with parent-child relationships for nested blocks

**Rationale**:
- Natural fit for control flow blocks (If/Else, For Each, etc.)
- Easy to traverse for execution
- Supports arbitrary nesting depth
- Simple to serialize to JSON for localStorage

**Alternatives Considered**:
- Flat array with references: Harder to manage nesting
- Graph structure: Overkill for linear workflow execution

## Workflow Execution Engine

**Decision**: Recursive tree traversal with async/await for Wait blocks

**Rationale**:
- Simple implementation matches tree data structure
- Async support allows for Wait blocks without blocking UI
- Easy to add console output and variable tracking
- Can be paused/stopped by checking execution state

**Alternatives Considered**:
- Generator functions: More complex, not needed for prototype
- Web Workers: Overkill, adds complexity
- Step-by-step execution: Good for debugging but not MVP

## State Management

**Decision**: React Context with useReducer for workflow state, localStorage sync

**Rationale**:
- Constitution requires React Context for shared state
- useReducer provides predictable state updates for undo/redo
- Immediate localStorage persistence per constitution
- No external state management library needed

**Alternatives Considered**:
- Zustand: Simpler API but adds dependency
- Redux: Too heavy for prototype
- useState only: Harder to implement undo/redo

## Undo/Redo Implementation

**Decision**: Command pattern with action history stack

**Rationale**:
- Each action (add block, delete block, update params) stored in history
- Undo pops from history, redo pushes back
- Works naturally with useReducer dispatch pattern
- Limited to 50 actions to prevent memory issues

**Alternatives Considered**:
- Full state snapshots: Memory intensive
- Immer patches: Adds dependency
- No undo/redo: Poor UX

## Visual Connectors (Tree Lines)

**Decision**: CSS-based connectors using absolute positioning and borders

**Rationale**:
- Design HTML already uses this approach (tree-line, connector-h classes)
- No canvas/SVG complexity
- Easy to style for light/dark themes
- Performant for prototype scale

**Alternatives Considered**:
- SVG paths: More flexible but complex
- Canvas drawing: Overkill for static lines
- CSS Grid lines: Less control over positioning

## Block Type Configuration

**Decision**: Centralized block definitions object with type, icon, color, parameters

**Rationale**:
- Single source of truth for all block types
- Easy to add new block types
- Supports sidebar rendering and canvas rendering
- Type-safe with TypeScript discriminated unions

## Theme Support

**Decision**: Tailwind CSS dark mode with class strategy

**Rationale**:
- Design HTML already uses `dark:` variants
- Constitution specifies Tailwind CSS
- Simple toggle between light/dark class on root element
- No runtime CSS-in-JS needed
