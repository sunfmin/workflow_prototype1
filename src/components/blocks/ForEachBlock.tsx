import type { ForEachBlock as ForEachBlockType } from '../../types/workflow';
import { useWorkflow } from '../../context/WorkflowContext';
import { BlockRenderer } from './BlockRenderer';
import { NestedInsertionZone } from './NestedInsertionZone';

interface ForEachBlockProps {
  block: ForEachBlockType;
}

export function ForEachBlock({ block }: ForEachBlockProps) {
  const { updateBlock, toggleCollapse, deleteBlock, selectedBlockId, selectBlock, enterMoveMode, moveMode } = useWorkflow();
  const isSelected = selectedBlockId === block.id;
  const isBeingMoved = moveMode.active && moveMode.type === 'move' && moveMode.blockId === block.id;

  const handleBlockClick = (e: React.MouseEvent) => {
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
      onClick={handleBlockClick}
      className={`flex flex-col w-full cursor-pointer group/foreach ${isSelected ? 'ring-2 ring-primary/20' : ''} ${isBeingMoved ? 'opacity-50 ring-2 ring-blue-500 rounded-lg' : ''}`}
      data-block-id={block.id}
    >
      <div className="bg-white dark:bg-[#1e1e1e] border border-neutral-200 dark:border-neutral-700 rounded-t-lg shadow-sm px-3 py-[11px] flex items-center justify-between hover:border-purple-400 transition-colors">
        <div className="flex items-center gap-3">
          <span className="material-symbols-outlined text-purple-600 dark:text-purple-400 text-[20px]">repeat</span>
          <div className="flex items-center gap-2 text-sm font-medium">
            <span className="text-purple-600 dark:text-purple-400 font-bold">For Each</span>
            <span className="bg-neutral-100 dark:bg-neutral-800 px-2 py-0 h-5 flex items-center rounded text-xs font-mono border border-neutral-200 dark:border-neutral-700 text-purple-700 dark:text-purple-300">
              {block.itemVariable}
            </span>
            <span className="text-primary dark:text-white">in</span>
            <input
              type="text"
              value={block.listExpression}
              onChange={(e) => updateBlock(block.id, { listExpression: e.target.value })}
              onClick={(e) => e.stopPropagation()}
              className="w-24 bg-neutral-100 dark:bg-neutral-800 border-none rounded px-2 py-0 h-5 text-xs font-mono text-center focus:ring-1 focus:ring-purple-500"
            />
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={handleMove} data-testid="move-block-button" className="opacity-0 group-hover/foreach:opacity-100 text-neutral-400 hover:text-blue-600 transition-opacity" title="Move block">
            <span className="material-symbols-outlined text-[18px]">open_with</span>
          </button>
          <button onClick={handleDelete} data-testid="delete-block-button" className="opacity-0 group-hover/foreach:opacity-100 text-neutral-400 hover:text-rose-600 transition-opacity" title="Delete block">
            <span className="material-symbols-outlined text-[18px]">delete</span>
          </button>
        </div>
      </div>

      <div className="relative flex flex-col bg-white/50 dark:bg-neutral-800/30 border-x border-neutral-200 dark:border-neutral-700 pl-8 pr-4 py-3 gap-3">
        <div className="absolute left-4 top-0 bottom-0 indent-guide"></div>
        <NestedInsertionZone parentId={block.id} section="body" position={0} />
        {block.blocks.map((childBlock, index) => (
          <div key={childBlock.id} className="relative">
            <div className="absolute -left-4 top-4 w-4 connector-solid"></div>
            <div className="absolute -left-4 top-4 w-2.5 h-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-neutral-400 dark:bg-neutral-600 ring-4 ring-white dark:ring-neutral-800 z-10"></div>
            <BlockRenderer block={childBlock} />
            <NestedInsertionZone parentId={block.id} section="body" position={index + 1} />
          </div>
        ))}
      </div>

      <div className="bg-white dark:bg-[#1e1e1e] border border-neutral-200 dark:border-neutral-700 rounded-b-lg p-1.5 px-3 text-[10px] font-bold text-purple-400 uppercase tracking-wide">
        End For Each
      </div>
    </div>
  );
}
