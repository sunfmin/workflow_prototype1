import type { SwitchBlock as SwitchBlockType } from '../../types/workflow';
import { useWorkflow } from '../../context/WorkflowContext';
import { BlockRenderer } from './BlockRenderer';
import { NestedInsertionZone } from './NestedInsertionZone';
import { v4 as uuidv4 } from 'uuid';

interface SwitchBlockProps {
  block: SwitchBlockType;
}

export function SwitchBlock({ block }: SwitchBlockProps) {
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

  const addCase = () => {
    const newCase = { id: uuidv4(), value: 'value', blocks: [] };
    updateBlock(block.id, { cases: [...block.cases, newCase] });
  };

  const removeCase = (caseId: string) => {
    updateBlock(block.id, { cases: block.cases.filter((c) => c.id !== caseId) });
  };

  if (block.collapsed) {
    return (
      <div className="flex flex-col w-full max-w-2xl relative z-10" data-block-id={block.id}>
        <div className="bg-white dark:bg-[#1e1e1e] border border-neutral-200 dark:border-neutral-700 rounded-lg shadow-sm p-3 flex items-center justify-between w-full hover:border-amber-400 dark:hover:border-amber-500 transition-colors cursor-pointer">
          <div className="flex items-center gap-3">
            <div className="p-1 rounded bg-amber-100 dark:bg-amber-900/30">
              <span className="material-symbols-outlined text-amber-600 dark:text-amber-400 text-[20px]">hub</span>
            </div>
            <span className="font-bold text-amber-600 dark:text-amber-400">Switch</span>
            <span className="text-neutral-500">(collapsed)</span>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => toggleCollapse(block.id)} className="text-neutral-400 hover:text-amber-500">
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
      className={`flex flex-col w-full max-w-2xl relative z-10 cursor-pointer group/switch ${isSelected ? 'ring-2 ring-primary/20' : ''} ${isBeingMoved ? 'opacity-50 ring-2 ring-blue-500 rounded-lg' : ''}`}
      data-block-id={block.id}
    >
      <div className="bg-white dark:bg-[#1e1e1e] border border-neutral-200 dark:border-neutral-700 rounded-t-lg shadow-sm p-3 flex items-center justify-between w-full hover:border-amber-400 dark:hover:border-amber-500 transition-colors cursor-pointer z-20">
        <div className="flex items-center gap-3">
          <div className="p-1 rounded bg-amber-100 dark:bg-amber-900/30">
            <span className="material-symbols-outlined text-amber-600 dark:text-amber-400 text-[20px]">hub</span>
          </div>
          <div className="flex items-center gap-2 text-sm font-medium text-primary dark:text-white">
            <span className="font-bold text-amber-600 dark:text-amber-400">Switch</span>
            <span>on variable</span>
            <input
              type="text"
              value={block.variable}
              onChange={(e) => updateBlock(block.id, { variable: e.target.value })}
              onClick={(e) => e.stopPropagation()}
              className="bg-neutral-100 dark:bg-neutral-800 px-2 py-0.5 rounded text-xs font-mono border border-neutral-200 dark:border-neutral-700"
            />
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={addCase} className="flex items-center gap-1.5 text-xs font-semibold text-amber-600 hover:bg-amber-50 dark:hover:bg-amber-900/20 px-2 py-1 rounded transition-colors">
            <span className="material-symbols-outlined text-[16px]">add</span>
            <span>Case</span>
          </button>
          <button onClick={handleMove} data-testid="move-block-button" className="opacity-0 group-hover/switch:opacity-100 text-neutral-400 hover:text-blue-600 transition-opacity" title="Move block">
            <span className="material-symbols-outlined text-[18px]">open_with</span>
          </button>
          <button onClick={handleDelete} data-testid="delete-block-button" className="opacity-0 group-hover/switch:opacity-100 text-neutral-400 hover:text-rose-600 transition-opacity" title="Delete block">
            <span className="material-symbols-outlined text-[18px]">delete</span>
          </button>
        </div>
      </div>

      {/* Cases */}
      {block.cases.map((switchCase) => (
        <div key={switchCase.id}>
          <div className="bg-neutral-100 dark:bg-neutral-800 border-x border-t-0 border-b border-neutral-200 dark:border-neutral-700 p-2 flex items-center justify-between px-4 relative">
            <div className="flex items-center gap-2 text-xs font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wide">
              <span className="material-symbols-outlined text-[16px]">subdirectory_arrow_right</span>
              <span>Case "{switchCase.value}"</span>
            </div>
            <div className="flex-1 h-px bg-neutral-200 dark:bg-neutral-700 mx-3"></div>
            <button
              onClick={() => removeCase(switchCase.id)}
              className="flex items-center justify-center w-6 h-6 rounded hover:bg-rose-100 dark:hover:bg-rose-900/30 text-neutral-400 hover:text-rose-600 transition-colors"
            >
              <span className="material-symbols-outlined text-[16px]">delete</span>
            </button>
          </div>
          <div className="relative flex flex-col bg-neutral-50/80 dark:bg-neutral-900/40 border-x border-neutral-200 dark:border-neutral-700 pl-8 pr-4 py-3 gap-3">
            <div className="absolute left-4 top-0 bottom-0 indent-guide"></div>
            <NestedInsertionZone parentId={block.id} section={`case:${switchCase.id}`} position={0} />
            {switchCase.blocks.map((childBlock, index) => (
              <div key={childBlock.id} className="relative">
                <div className="absolute -left-4 top-4 w-4 connector-solid"></div>
                <div className="absolute -left-4 top-4 w-2.5 h-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-neutral-400 dark:bg-neutral-600 ring-4 ring-neutral-50 dark:ring-neutral-900 z-10"></div>
                <BlockRenderer block={childBlock} />
                <NestedInsertionZone parentId={block.id} section={`case:${switchCase.id}`} position={index + 1} />
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* Default case */}
      {block.hasDefault && (
        <>
          <div className="bg-neutral-100 dark:bg-neutral-800 border-x border-t border-b border-neutral-200 dark:border-neutral-700 p-2 flex items-center justify-between px-4 relative">
            <div className="flex items-center gap-2 text-xs font-bold text-neutral-500 dark:text-neutral-400 uppercase tracking-wide">
              <span className="material-symbols-outlined text-[16px]">subdirectory_arrow_right</span>
              <span>Default</span>
            </div>
            <div className="flex-1 h-px bg-neutral-200 dark:bg-neutral-700 mx-3"></div>
            <button
              onClick={() => updateBlock(block.id, { hasDefault: false, defaultBlocks: [] })}
              className="flex items-center justify-center w-6 h-6 rounded hover:bg-rose-100 dark:hover:bg-rose-900/30 text-neutral-400 hover:text-rose-600 transition-colors"
            >
              <span className="material-symbols-outlined text-[16px]">delete</span>
            </button>
          </div>
          <div className="relative flex flex-col bg-neutral-50/80 dark:bg-neutral-900/40 border-x border-neutral-200 dark:border-neutral-700 pl-8 pr-4 py-3 gap-3">
            <div className="absolute left-4 top-0 bottom-0 indent-guide"></div>
            <NestedInsertionZone parentId={block.id} section="default" position={0} />
            {block.defaultBlocks.map((childBlock, index) => (
              <div key={childBlock.id} className="relative">
                <div className="absolute -left-4 top-4 w-4 connector-solid"></div>
                <div className="absolute -left-4 top-4 w-2.5 h-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-neutral-400 dark:bg-neutral-600 ring-4 ring-neutral-50 dark:ring-neutral-900 z-10"></div>
                <BlockRenderer block={childBlock} />
                <NestedInsertionZone parentId={block.id} section="default" position={index + 1} />
              </div>
            ))}
          </div>
        </>
      )}

      <div className="bg-white dark:bg-[#1e1e1e] border border-neutral-200 dark:border-neutral-700 rounded-b-lg p-2 px-3 text-xs font-bold text-neutral-400 flex items-center justify-between">
        <span>End Switch</span>
        {!block.hasDefault && (
          <button onClick={() => updateBlock(block.id, { hasDefault: true })} className="text-amber-500 hover:text-amber-600 text-xs">
            + Add Default
          </button>
        )}
      </div>
    </div>
  );
}
