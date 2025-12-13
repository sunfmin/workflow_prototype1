import { useWorkflow } from '../../context/WorkflowContext';
import { StartBlock } from './StartBlock';
import { BlockRenderer } from '../blocks/BlockRenderer';

export function Canvas() {
  const { workflow, selectBlock, toggleCollapse } = useWorkflow();

  const handleCanvasClick = (e: React.MouseEvent) => {
    // Only deselect if clicking directly on canvas, not on a block
    if (e.target === e.currentTarget || (e.target as HTMLElement).closest('[data-block-id]') === null) {
      selectBlock(null);
    }
  };

  return (
    <main onClick={handleCanvasClick} className="flex-1 overflow-auto relative p-10 custom-scrollbar z-10" data-testid="canvas">
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03] dark:opacity-[0.05]"
        style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '24px 24px' }}
      ></div>
      <div className="relative max-w-4xl mx-auto flex flex-col gap-0 pb-20 pt-4">
        <StartBlock />
        <div className="absolute left-4 top-10 bottom-0 tree-line z-0"></div>

        {workflow.blocks.map((block) => (
          <div key={block.id} className="relative pl-8 mb-2 group/block">
            <div className="absolute left-4 top-4 w-4 connector-h z-0"></div>
            {block.type === 'set-variable' || block.type === 'print' || block.type === 'wait' ? (
              <div className="absolute left-4 top-4 w-2.5 h-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-neutral-400 dark:bg-neutral-600 ring-4 ring-[#f7f7f7] dark:ring-[#141414] z-10"></div>
            ) : (
              <button
                onClick={() => toggleCollapse(block.id)}
                aria-label={block.collapsed ? 'Expand block' : 'Collapse block'}
                className="absolute left-4 top-4 w-5 h-5 -translate-x-1/2 -translate-y-1/2 rounded-md bg-white dark:bg-[#252525] border-2 border-neutral-300 dark:border-neutral-600 text-neutral-500 dark:text-neutral-400 flex items-center justify-center hover:border-blue-500 hover:text-blue-500 dark:hover:border-blue-400 dark:hover:text-blue-400 z-20 shadow-sm transition-all"
              >
                <span className="material-symbols-outlined text-[12px] font-bold">
                  {block.collapsed ? 'add' : 'remove'}
                </span>
              </button>
            )}
            <BlockRenderer block={block} />
          </div>
        ))}

        {workflow.blocks.length === 0 && (
          <div className="ml-8 p-8 border-2 border-dashed border-neutral-300 dark:border-neutral-700 rounded-lg text-center text-neutral-500">
            <p className="text-sm">Click a block in the sidebar to add it here</p>
          </div>
        )}
      </div>
    </main>
  );
}
