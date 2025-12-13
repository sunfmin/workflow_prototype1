import { useState } from 'react';
import type { ForEachBlock as ForEachBlockType } from '../../types/workflow';
import { useWorkflow } from '../../context/WorkflowContext';
import { BlockRenderer } from './BlockRenderer';
import { DropZone } from './DropZone';

interface ForEachBlockProps {
  block: ForEachBlockType;
  onDropToZone?: (parentId: string) => void;
  isDragging?: boolean;
  onDragStart?: (blockId: string) => void;
  onDragEnd?: () => void;
}

export function ForEachBlock({ block, onDropToZone, isDragging, onDragStart, onDragEnd }: ForEachBlockProps) {
  const { updateBlock, toggleCollapse, deleteBlock, selectedBlockId, selectBlock } = useWorkflow();
  const [isHovered, setIsHovered] = useState(false);
  const isSelected = selectedBlockId === block.id;
  const showDropZones = isDragging || isHovered;

  const handleBlockClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    selectBlock(block.id);
  };

  const handleDragStart = (e: React.DragEvent) => {
    e.dataTransfer.setData('blockId', block.id);
    e.dataTransfer.effectAllowed = 'move';
    onDragStart?.(block.id);
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    deleteBlock(block.id);
  };

  if (block.collapsed) {
    return (
      <div className="flex flex-col w-full max-w-2xl relative z-10" data-block-id={block.id}>
        <div className="bg-white dark:bg-[#1e1e1e] border border-neutral-200 dark:border-neutral-700 rounded-lg shadow-sm p-3 flex items-center justify-between w-full hover:border-purple-400 dark:hover:border-purple-500 transition-colors cursor-pointer">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-purple-600 dark:text-purple-400 text-[20px]">repeat</span>
            <span className="font-bold text-purple-600 dark:text-purple-400">For Each</span>
            <span className="text-neutral-500">(collapsed)</span>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => toggleCollapse(block.id)} className="text-neutral-400 hover:text-purple-500">
              <span className="material-symbols-outlined text-[18px]">add</span>
            </button>
            <button onClick={handleDelete} data-testid="delete-block-button" className="text-neutral-400 hover:text-rose-600" title="Delete block">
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
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleBlockClick}
      className={`flex flex-col w-full cursor-grab active:cursor-grabbing ${isSelected ? 'ring-2 ring-primary/20' : ''}`}
      data-block-id={block.id}
    >
      <div className="bg-white dark:bg-[#1e1e1e] border border-neutral-200 dark:border-neutral-700 rounded-t-lg shadow-sm p-3 flex items-center justify-between hover:border-purple-400 transition-colors">
        <div className="flex items-center gap-3">
          <span className="material-symbols-outlined text-purple-600 dark:text-purple-400 text-[18px]">repeat</span>
          <div className="flex items-center gap-2 text-sm font-medium">
            <span className="text-purple-600 dark:text-purple-400 font-bold">For Each</span>
            <span className="bg-neutral-100 dark:bg-neutral-800 px-2 py-0.5 rounded text-xs font-mono border border-neutral-200 dark:border-neutral-700 text-purple-700 dark:text-purple-300">
              {block.itemVariable}
            </span>
            <span className="text-primary dark:text-white">in</span>
            <input
              type="text"
              value={block.listExpression}
              onChange={(e) => updateBlock(block.id, { listExpression: e.target.value })}
              onClick={(e) => e.stopPropagation()}
              className="w-24 bg-neutral-100 dark:bg-neutral-800 border-none rounded px-2 py-0.5 text-xs font-mono text-center focus:ring-1 focus:ring-purple-500"
            />
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={handleDelete} data-testid="delete-block-button" className="text-neutral-400 hover:text-rose-600" title="Delete block">
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        </div>
      </div>

      <div className="relative flex flex-col bg-white/50 dark:bg-neutral-800/30 border-x border-neutral-200 dark:border-neutral-700 pl-20 pr-4 py-5 gap-5">
        <div className="absolute left-8 top-0 bottom-0 indent-guide"></div>
        {block.blocks.map((childBlock) => (
          <div key={childBlock.id} className="relative group/nested-leaf">
            <div className="absolute -left-12 top-6 w-12 connector-solid"></div>
            <div className="absolute -left-12 top-6 w-3 h-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-neutral-400 dark:bg-neutral-600 ring-4 ring-white dark:ring-neutral-800 z-10"></div>
            <BlockRenderer block={childBlock} onDropToZone={onDropToZone} isDragging={isDragging} />
          </div>
        ))}
        {onDropToZone && showDropZones && (
          <DropZone parentId={block.id} onDrop={onDropToZone} label="Drop in Loop" />
        )}
      </div>

      <div className="bg-white dark:bg-[#1e1e1e] border border-neutral-200 dark:border-neutral-700 rounded-b-lg p-1.5 px-3 text-[10px] font-bold text-purple-400 uppercase tracking-wide">
        End For Each
      </div>
    </div>
  );
}
