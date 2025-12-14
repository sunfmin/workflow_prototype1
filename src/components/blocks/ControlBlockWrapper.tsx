import type { MouseEvent as ReactMouseEvent, ReactNode } from 'react';
import { useWorkflow } from '../../context/WorkflowContext';

interface ControlBlockWrapperProps {
  blockId: string;
  collapsed: boolean;
  hoverBorderClassName: string;
  headerZIndexClassName?: string;
  header: ReactNode;
  collapsedHeader?: ReactNode;
  headerActions?: ReactNode;
  children?: ReactNode;
}

export function ControlBlockWrapper({
  blockId,
  collapsed,
  hoverBorderClassName,
  headerZIndexClassName = 'z-10',
  header,
  collapsedHeader,
  headerActions,
  children,
}: ControlBlockWrapperProps) {
  const { selectBlock, selectedBlockId, moveMode, toggleCollapse, enterMoveMode, deleteBlock } = useWorkflow();

  const isSelected = selectedBlockId === blockId;
  const isBeingMoved = moveMode.active && moveMode.type === 'move' && moveMode.blockId === blockId;

  const handleSelect = (e: ReactMouseEvent) => {
    e.stopPropagation();
    selectBlock(blockId);
  };

  const handleToggleCollapse = (e: ReactMouseEvent) => {
    e.stopPropagation();
    toggleCollapse(blockId);
  };

  const handleMove = (e: ReactMouseEvent) => {
    e.stopPropagation();
    enterMoveMode(blockId);
  };

  const handleDelete = (e: ReactMouseEvent) => {
    e.stopPropagation();
    deleteBlock(blockId);
  };

  return (
    <div
      onClick={handleSelect}
      className={`flex flex-col w-full max-w-2xl relative z-10 cursor-pointer group ${isBeingMoved ? 'opacity-50 ring-2 ring-blue-500 rounded-lg' : ''}`}
      data-block-id={blockId}
    >
      {/* Left-side collapse/expand button */}
      <button
        onClick={handleToggleCollapse}
        aria-label={collapsed ? 'Expand block' : 'Collapse block'}
        className="absolute -left-4 top-6 w-5 h-5 -translate-x-1/2 -translate-y-1/2 rounded-md bg-white dark:bg-[#252525] border-2 border-neutral-300 dark:border-neutral-600 text-neutral-500 dark:text-neutral-400 flex items-center justify-center hover:border-blue-500 hover:text-blue-500 dark:hover:border-blue-400 dark:hover:text-blue-400 z-20 shadow-sm transition-all"
      >
        <span className="material-symbols-outlined text-[12px] font-bold">
          {collapsed ? 'add' : 'remove'}
        </span>
      </button>

      {/* Header */}
      <div
        className={`bg-white dark:bg-[#1e1e1e] border ${
          isSelected ? 'border-primary ring-2 ring-primary/20' : 'border-neutral-200 dark:border-neutral-700'
        } ${collapsed ? 'rounded-lg' : 'rounded-t-lg'} shadow-sm px-3 py-[11px] flex items-center justify-between w-full ${hoverBorderClassName} transition-colors cursor-pointer ${headerZIndexClassName}`}
      >
        <div className="flex items-center gap-3">{collapsed ? (collapsedHeader ?? header) : header}</div>
        <div className="flex items-center gap-2">
          {!collapsed && headerActions}
          <button
            onClick={handleMove}
            data-testid="move-block-button"
            className={`${collapsed ? '' : 'opacity-0 group-hover:opacity-100 transition-opacity'} text-neutral-400 hover:text-blue-600`}
            title="Move block"
          >
            <span className="material-symbols-outlined text-[18px]">open_with</span>
          </button>
          <button
            onClick={handleDelete}
            data-testid="delete-block-button"
            className={`${collapsed ? '' : 'opacity-0 group-hover:opacity-100 transition-opacity'} text-neutral-400 hover:text-rose-600`}
            title="Delete block"
          >
            <span className="material-symbols-outlined text-[18px]">delete</span>
          </button>
        </div>
      </div>

      {/* Body (only when expanded) */}
      {!collapsed && children}
    </div>
  );
}
