import type { ExecutionStatus } from '../../types/execution';
import { StatusIndicator } from './StatusIndicator';
import { PanelTabs } from './PanelTabs';

interface FooterProps {
  status: ExecutionStatus;
  activePanel: 'console' | 'variables' | 'problems' | null;
  onPanelChange: (panel: 'console' | 'variables' | 'problems' | null) => void;
  problemCount: number;
}

export function Footer({ status, activePanel, onPanelChange, problemCount }: FooterProps) {
  return (
    <footer className="h-8 bg-white dark:bg-[#1e1e1e] border-t border-neutral-200 dark:border-neutral-800 flex items-center justify-between px-4 text-xs text-neutral-500 shrink-0 z-30">
      <div className="flex items-center gap-4">
        <StatusIndicator status={status} />
        <span>Ln 1, Col 1</span>
      </div>
      <PanelTabs
        activePanel={activePanel}
        onPanelChange={onPanelChange}
        problemCount={problemCount}
      />
    </footer>
  );
}
