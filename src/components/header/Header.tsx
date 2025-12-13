import { useNavigate } from 'react-router-dom';
import { WorkflowTitle } from './WorkflowTitle';
import { ActionButtons } from './ActionButtons';

interface HeaderProps {
  onRun: () => void;
  isRunning: boolean;
}

export function Header({ onRun, isRunning }: HeaderProps) {
  const navigate = useNavigate();

  return (
    <header className="h-16 bg-white dark:bg-[#1e1e1e] border-b border-neutral-200 dark:border-neutral-800 flex items-center justify-between px-6 shrink-0 z-20 shadow-sm">
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate('/')}
          data-testid="back-to-list-button"
          className="flex items-center justify-center w-8 h-8 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-500 hover:text-primary transition-colors"
          title="Back to workflows"
        >
          <span className="material-symbols-outlined text-[20px]">arrow_back</span>
        </button>
        <WorkflowTitle />
      </div>
      <ActionButtons onRun={onRun} isRunning={isRunning} />
    </header>
  );
}
