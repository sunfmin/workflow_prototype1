interface InsertionIndicatorProps {
  visible: boolean;
}

export function InsertionIndicator({ visible }: InsertionIndicatorProps) {
  if (!visible) return null;

  return (
    <div 
      className="flex items-center gap-2 w-full"
      data-testid="insertion-indicator"
    >
      <div className="w-3 h-3 rounded-full bg-blue-500 border-2 border-white dark:border-neutral-900 shadow-lg flex-shrink-0" />
      <div className="flex-1 h-0.5 bg-gradient-to-r from-blue-500 to-blue-300 rounded-full shadow-[0_0_6px_rgba(59,130,246,0.6)]" />
      <span className="text-[10px] font-medium text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 px-1.5 py-0.5 rounded flex-shrink-0">
        Drop here
      </span>
    </div>
  );
}
