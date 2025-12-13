import type { ReactNode } from 'react';
import type { Block } from '../../types/workflow';
import { BLOCK_DEFINITIONS } from '../../lib/block-definitions';
import { useWorkflow } from '../../context/WorkflowContext';

interface BaseBlockProps {
  block: Block;
  children?: ReactNode;
  onClick?: () => void;
}

const colorClasses: Record<string, { border: string; hoverBorder: string; iconBg: string; iconText: string }> = {
  blue: {
    border: 'border-neutral-200 dark:border-neutral-700',
    hoverBorder: 'hover:border-blue-400 dark:hover:border-blue-500',
    iconBg: 'bg-blue-100 dark:bg-blue-900/30',
    iconText: 'text-blue-600 dark:text-blue-400',
  },
  amber: {
    border: 'border-neutral-200 dark:border-neutral-700',
    hoverBorder: 'hover:border-amber-400 dark:hover:border-amber-500',
    iconBg: 'bg-amber-100 dark:bg-amber-900/30',
    iconText: 'text-amber-600 dark:text-amber-400',
  },
  purple: {
    border: 'border-neutral-200 dark:border-neutral-700',
    hoverBorder: 'hover:border-purple-400 dark:hover:border-purple-500',
    iconBg: 'bg-purple-100 dark:bg-purple-900/30',
    iconText: 'text-purple-600 dark:text-purple-400',
  },
  rose: {
    border: 'border-neutral-200 dark:border-neutral-700',
    hoverBorder: 'hover:border-rose-400 dark:hover:border-rose-500',
    iconBg: 'bg-rose-100 dark:bg-rose-900/30',
    iconText: 'text-rose-600 dark:text-rose-400',
  },
  emerald: {
    border: 'border-neutral-200 dark:border-neutral-700',
    hoverBorder: 'hover:border-emerald-400 dark:hover:border-emerald-500',
    iconBg: 'bg-emerald-100 dark:bg-emerald-900/30',
    iconText: 'text-emerald-600 dark:text-emerald-400',
  },
  orange: {
    border: 'border-neutral-200 dark:border-neutral-700',
    hoverBorder: 'hover:border-orange-400 dark:hover:border-orange-500',
    iconBg: 'bg-orange-100 dark:bg-orange-900/30',
    iconText: 'text-orange-600 dark:text-orange-400',
  },
};

export function BaseBlock({ block, children, onClick }: BaseBlockProps) {
  const { deleteBlock, selectedBlockId, selectBlock, enterMoveMode, moveMode } = useWorkflow();
  const definition = BLOCK_DEFINITIONS[block.type];
  const colors = colorClasses[definition.color] || colorClasses.blue;
  const isSelected = selectedBlockId === block.id;
  const isBeingMoved = moveMode.active && moveMode.type === 'move' && moveMode.blockId === block.id;

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    selectBlock(block.id);
    onClick?.();
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    deleteBlock(block.id);
  };

  const handleMove = (e: React.MouseEvent) => {
    e.stopPropagation();
    enterMoveMode(block.id);
  };

  return (
    <div
      onClick={handleClick}
      data-testid={`block-${block.id}`}
      data-block-id={block.id}
      className={`group/base bg-white dark:bg-[#1e1e1e] border ${isSelected ? 'border-primary ring-2 ring-primary/20' : colors.border} rounded-lg shadow-sm hover:shadow-md p-3 flex items-center gap-3 w-fit ${colors.hoverBorder} transition-all cursor-pointer relative z-10 ${isBeingMoved ? 'opacity-50 ring-2 ring-blue-500' : ''}`}
    >
      <span className={`material-symbols-outlined ${colors.iconText} text-[20px]`}>
        {definition.icon}
      </span>
      {children}
      <div className="ml-2 flex items-center gap-1">
        <button
          onClick={handleMove}
          data-testid="move-block-button"
          className="opacity-0 group-hover/base:opacity-100 flex items-center justify-center w-6 h-6 rounded hover:bg-blue-100 dark:hover:bg-blue-900/30 text-neutral-400 hover:text-blue-600 transition-all"
          title="Move block"
        >
          <span className="material-symbols-outlined text-[16px]">open_with</span>
        </button>
        <button
          onClick={handleDelete}
          data-testid="delete-block-button"
          className="opacity-0 group-hover/base:opacity-100 flex items-center justify-center w-6 h-6 rounded hover:bg-rose-100 dark:hover:bg-rose-900/30 text-neutral-400 hover:text-rose-600 transition-all"
          title="Delete block"
        >
          <span className="material-symbols-outlined text-[16px]">delete</span>
        </button>
      </div>
    </div>
  );
}
