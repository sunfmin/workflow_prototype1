import { WorkflowTitle } from './WorkflowTitle';
import { ActionButtons } from './ActionButtons';

interface HeaderProps {
  onRun: () => void;
  isRunning: boolean;
}

export function Header({ onRun, isRunning }: HeaderProps) {
  return (
    <header className="h-16 bg-white dark:bg-[#1e1e1e] border-b border-neutral-200 dark:border-neutral-800 flex items-center justify-between px-6 shrink-0 z-20 shadow-sm">
      <div className="flex items-center gap-4">
        <WorkflowTitle />
      </div>
      <ActionButtons onRun={onRun} isRunning={isRunning} />
    </header>
  );
}
