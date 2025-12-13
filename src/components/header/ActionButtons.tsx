import { useWorkflow } from '../../context/WorkflowContext';

interface ActionButtonsProps {
  onRun: () => void;
  isRunning: boolean;
}

export function ActionButtons({ onRun, isRunning }: ActionButtonsProps) {
  const { canUndo, canRedo, undo, redo } = useWorkflow();

  return (
    <div className="flex gap-3">
      <button
        onClick={undo}
        disabled={!canUndo}
        className="flex items-center justify-center rounded-lg h-9 w-9 bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 text-primary dark:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        data-testid="undo-button"
      >
        <span className="material-symbols-outlined text-[20px]">undo</span>
      </button>
      <button
        onClick={redo}
        disabled={!canRedo}
        className="flex items-center justify-center rounded-lg h-9 w-9 bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 text-primary dark:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        data-testid="redo-button"
      >
        <span className="material-symbols-outlined text-[20px]">redo</span>
      </button>
      <div className="w-px h-6 bg-neutral-200 dark:bg-neutral-700 my-auto mx-1"></div>
      <button
        onClick={onRun}
        disabled={isRunning}
        className="flex items-center gap-2 h-9 px-4 bg-primary hover:bg-primary/90 text-white rounded-lg text-sm font-bold shadow-md shadow-primary/20 transition-all disabled:opacity-50"
        data-testid="run-button"
      >
        <span className="material-symbols-outlined text-[18px]">
          {isRunning ? 'hourglass_empty' : 'play_arrow'}
        </span>
        <span>{isRunning ? 'Running...' : 'Run Workflow'}</span>
      </button>
    </div>
  );
}
