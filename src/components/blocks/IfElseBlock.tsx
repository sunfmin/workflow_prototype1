import type { IfElseBlock as IfElseBlockType } from '../../types/workflow';
import { useWorkflow } from '../../context/WorkflowContext';
import { BlockRenderer } from './BlockRenderer';
import { NestedInsertionZone } from './NestedInsertionZone';

interface IfElseBlockProps {
  block: IfElseBlockType;
}

export function IfElseBlock({ block }: IfElseBlockProps) {
  const { updateBlock, toggleCollapse, deleteBlock, selectedBlockId, selectBlock, enterMoveMode, moveMode } = useWorkflow();
  const isSelected = selectedBlockId === block.id;
  const isBeingMoved = moveMode.active && moveMode.type === 'move' && moveMode.blockId === block.id;

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    selectBlock(block.id);
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    deleteBlock(block.id);
  };

  const handleMove = (e: React.MouseEvent) => {
    e.stopPropagation();
    enterMoveMode(block.id);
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
      className={`flex flex-col w-full max-w-2xl relative z-10 cursor-pointer group/ifelse ${isBeingMoved ? 'opacity-50 ring-2 ring-blue-500 rounded-lg' : ''}`}
      data-block-id={block.id}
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
            onClick={handleMove}
            data-testid="move-block-button"
            className="opacity-0 group-hover/ifelse:opacity-100 text-neutral-400 hover:text-blue-600 transition-opacity"
            title="Move block"
          >
            <span className="material-symbols-outlined text-[18px]">open_with</span>
          </button>
          <button
            onClick={handleDelete}
            data-testid="delete-block-button"
            className="opacity-0 group-hover/ifelse:opacity-100 text-neutral-400 hover:text-rose-600 transition-opacity"
            title="Delete block"
          >
            <span className="material-symbols-outlined text-[18px]">delete</span>
          </button>
        </div>
      </div>

      {/* Then branch */}
      <div className="relative flex flex-col bg-neutral-50/80 dark:bg-neutral-900/40 border-x border-neutral-200 dark:border-neutral-700 pl-8 pr-4 py-3 gap-3">
        <div className="absolute left-4 top-0 bottom-0 indent-guide"></div>
        <NestedInsertionZone parentId={block.id} section="then" position={0} />
        {block.thenBlocks.map((childBlock, index) => (
          <div key={childBlock.id} className="relative">
            <div className="absolute -left-4 top-4 w-4 connector-solid"></div>
            <div className="absolute -left-4 top-4 w-2.5 h-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-neutral-400 dark:bg-neutral-600 ring-4 ring-neutral-50 dark:ring-neutral-900 z-10"></div>
            <BlockRenderer block={childBlock} />
            <NestedInsertionZone parentId={block.id} section="then" position={index + 1} />
          </div>
        ))}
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
          <div className="relative flex flex-col bg-neutral-50/80 dark:bg-neutral-900/40 border-x border-neutral-200 dark:border-neutral-700 pl-8 pr-4 py-3 gap-3">
            <div className="absolute left-4 top-0 bottom-0 indent-guide"></div>
            <NestedInsertionZone parentId={block.id} section="else" position={0} />
            {block.elseBlocks.map((childBlock, index) => (
              <div key={childBlock.id} className="relative">
                <div className="absolute -left-4 top-4 w-4 connector-solid"></div>
                <div className="absolute -left-4 top-4 w-2.5 h-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-neutral-400 dark:bg-neutral-600 ring-4 ring-neutral-50 dark:ring-neutral-900 z-10"></div>
                <BlockRenderer block={childBlock} />
                <NestedInsertionZone parentId={block.id} section="else" position={index + 1} />
              </div>
            ))}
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
