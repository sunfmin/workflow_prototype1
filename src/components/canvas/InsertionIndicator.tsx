interface InsertionIndicatorProps {
  visible: boolean;
}

export function InsertionIndicator({ visible }: InsertionIndicatorProps) {
  if (!visible) return null;

  return (
    <div 
      className="h-0.5 bg-blue-500 rounded-full my-1 animate-pulse shadow-[0_0_8px_rgba(59,130,246,0.5)]"
      data-testid="insertion-indicator"
    />
  );
}
