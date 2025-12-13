interface InsertionIndicatorProps {
  visible: boolean;
}

export function InsertionIndicator({ visible }: InsertionIndicatorProps) {
  if (!visible) return null;

  return (
    <div 
      className="flex items-center w-full absolute left-0 right-0"
      data-testid="insertion-indicator"
    >
      {/* Position dot at -21px to align with tree-line at left-4 (16px) when zone is at ml-8 (32px) */}
      <div className="w-2.5 h-2.5 rounded-full bg-blue-500 border-2 border-white dark:border-neutral-900 shadow-md flex-shrink-0 -ml-[21px]" />
      <div className="flex-1 h-0.5 bg-blue-500 rounded-full ml-[5px]" />
    </div>
  );
}
