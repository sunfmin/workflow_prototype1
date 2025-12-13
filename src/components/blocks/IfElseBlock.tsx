import { useState } from 'react';
import type { IfElseBlock as IfElseBlockType } from '../../types/workflow';
import { useWorkflow } from '../../context/WorkflowContext';
import { BlockRenderer } from './BlockRenderer';
import { DropZone } from './DropZone';

interface IfElseBlockProps {
  block: IfElseBlockType;
  onDropToZone?: (parentId: string) => void;
  isDragging?: boolean;
  onDragStart?: (blockId: string) => void;
  onDragEnd?: () => void;
}

export function IfElseBlock({ block, onDropToZone, isDragging, onDragStart, onDragEnd }: IfElseBlockProps) {
  const { updateBlock, toggleCollapse, deleteBlock, selectedBlockId, selectBlock } = useWorkflow();
  const [isHovered, setIsHovered] = useState(false);
  const isSelected = selectedBlockId === block.id;
  const showDropZones = isDragging || isHovered;

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    selectBlock(block.id);
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    deleteBlock(block.id);
  };

  const handleDragStart = (e: React.DragEvent) => {
    e.dataTransfer.setData('blockId', block.id);
    e.dataTransfer.effectAllowed = 'move';
    onDragStart?.(block.id);
  };

  if (block.collapsed) {
    return (
      <div className="flex flex-col w-full max-w-2xl relative z-10">
        <div className="bg-white dark:bg-[#1e1e1e] border border-neutral-200 dark:border-neutral-700 rounded-lg shadow-sm p-3 flex items-center justify-between w-full hover:border-blue-400 dark:hover:border-blue-500 transition-colors cursor-pointer">
          <div className="flex items-center gap-3">
            <div className="p-1 rounded bg-blue-100 dark:bg-blue-900/30">
              <span className="material-symbols-outlined text-blue-600 dark:text-blue-400 text-[20px]">alt_route</span>
            </div>
            <div className="flex items-center gap-2 text-sm font-medium text-primary dark:text-white">
              <span className="font-bold text-blue-600 dark:text-blue-400">If</span>
              <span className="text-neutral-500">(collapsed)</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => toggleCollapse(block.id)}
              className="text-neutral-400 hover:text-blue-500"
            >
              <span className="material-symbols-outlined text-[18px]">add</span>
            </button>
            <button
              onClick={handleDelete}
              data-testid="delete-block-button"
              className="text-neutral-400 hover:text-rose-600"
              title="Delete block"
            >
              <span className="material-symbols-outlined text-[18px]">close</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div 
      draggable
      onDragStart={handleDragStart}
      onDragEnd={onDragEnd}
      className="flex flex-col w-full max-w-2xl relative z-10 cursor-grab active:cursor-grabbing" 
      data-block-id={block.id}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleClick}
    >
      <div className={`bg-white dark:bg-[#1e1e1e] border ${isSelected ? 'border-primary ring-2 ring-primary/20' : 'border-neutral-200 dark:border-neutral-700'} rounded-t-lg shadow-sm p-3 flex items-center justify-between w-full hover:border-blue-400 dark:hover:border-blue-500 transition-colors cursor-pointer z-10`}>
        <div className="flex items-center gap-3">
          <div className="p-1 rounded bg-blue-100 dark:bg-blue-900/30">
            <span className="material-symbols-outlined text-blue-600 dark:text-blue-400 text-[20px]">alt_route</span>
          </div>
          <div className="flex items-center gap-2 text-sm font-medium text-primary dark:text-white">
            <span className="font-bold text-blue-600 dark:text-blue-400">If</span>
            <input
              type="text"
              value={block.condition}
              onChange={(e) => updateBlock(block.id, { condition: e.target.value })}
              onClick={(e) => e.stopPropagation()}
              className="bg-neutral-100 dark:bg-neutral-800 px-2 py-0.5 rounded text-xs font-mono border border-neutral-200 dark:border-neutral-700"
              data-testid={`block-${block.id}-condition`}
            />
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleDelete}
            data-testid="delete-block-button"
            className="text-neutral-400 hover:text-rose-600"
            title="Delete block"
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        </div>
      </div>

      {/* Then branch */}
      <div className="relative flex flex-col bg-neutral-50/80 dark:bg-neutral-900/40 border-x border-neutral-200 dark:border-neutral-700 pl-20 pr-4 py-5 gap-5">
        <div className="absolute left-8 top-0 bottom-0 indent-guide"></div>
        {block.thenBlocks.map((childBlock) => (
          <div key={childBlock.id} className="relative group/nested">
            <div className="absolute -left-12 top-6 w-12 connector-solid"></div>
            <div className="absolute -left-12 top-6 w-3 h-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-neutral-400 dark:bg-neutral-600 ring-4 ring-neutral-50 dark:ring-neutral-900 z-10"></div>
            <BlockRenderer block={childBlock} onDropToZone={onDropToZone} isDragging={isDragging} />
          </div>
        ))}
        {onDropToZone && showDropZones && (
          <DropZone parentId={`${block.id}:then`} onDrop={onDropToZone} label="Drop in Then" />
        )}
      </div>

      {/* Else separator */}
      {block.hasElse && (
        <>
          <div className="bg-neutral-100 dark:bg-neutral-800 border-x border-t border-neutral-200 dark:border-neutral-700 p-2 flex items-center justify-between px-4 relative">
            <div className="flex items-center gap-2 text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wide">
              <span className="material-symbols-outlined text-[16px]">subdirectory_arrow_right</span>
              <span>Else</span>
            </div>
            <div className="flex-1 h-px bg-neutral-200 dark:bg-neutral-700 mx-3"></div>
            <button
              onClick={() => updateBlock(block.id, { hasElse: false, elseBlocks: [] })}
              className="flex items-center justify-center w-6 h-6 rounded hover:bg-rose-100 dark:hover:bg-rose-900/30 text-neutral-400 hover:text-rose-600 transition-colors"
              title="Remove Else Block"
            >
              <span className="material-symbols-outlined text-[16px]">delete</span>
            </button>
          </div>

          {/* Else branch */}
          <div className="relative flex flex-col bg-neutral-50/80 dark:bg-neutral-900/40 border-x border-neutral-200 dark:border-neutral-700 pl-20 pr-4 py-5 gap-4">
            <div className="absolute left-8 top-0 bottom-0 indent-guide"></div>
            {block.elseBlocks.map((childBlock) => (
              <div key={childBlock.id} className="relative group/nested">
                <div className="absolute -left-12 top-5 w-12 connector-solid"></div>
                <div className="absolute -left-12 top-5 w-3 h-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-neutral-400 dark:bg-neutral-600 ring-4 ring-neutral-50 dark:ring-neutral-900 z-10"></div>
                <BlockRenderer block={childBlock} onDropToZone={onDropToZone} isDragging={isDragging} />
              </div>
            ))}
            {onDropToZone && showDropZones && (
              <DropZone parentId={`${block.id}:else`} onDrop={onDropToZone} label="Drop in Else" />
            )}
          </div>
        </>
      )}

      {/* End If */}
      <div className="bg-white dark:bg-[#1e1e1e] border border-neutral-200 dark:border-neutral-700 rounded-b-lg p-2 px-3 text-xs font-bold text-neutral-400 flex items-center justify-between">
        <span>End If</span>
        {!block.hasElse && (
          <button
            onClick={() => updateBlock(block.id, { hasElse: true })}
            className="text-blue-500 hover:text-blue-600 text-xs"
          >
            + Add Else
          </button>
        )}
      </div>
    </div>
  );
}
