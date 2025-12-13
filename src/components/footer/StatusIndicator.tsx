import type { ExecutionStatus } from '../../types/execution';

interface StatusIndicatorProps {
  status: ExecutionStatus;
}

const statusConfig: Record<ExecutionStatus, { color: string; label: string }> = {
  idle: { color: 'bg-emerald-500', label: 'Ready' },
  running: { color: 'bg-amber-500', label: 'Running' },
  complete: { color: 'bg-emerald-500', label: 'Complete' },
  error: { color: 'bg-rose-500', label: 'Error' },
};

export function StatusIndicator({ status }: StatusIndicatorProps) {
  const config = statusConfig[status];

  return (
    <span className="flex items-center gap-1" data-testid="status-indicator">
      <span className={`w-2 h-2 rounded-full ${config.color}`}></span>
      {config.label}
    </span>
  );
}
