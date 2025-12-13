interface PanelTabsProps {
  activePanel: 'console' | 'variables' | 'problems' | null;
  onPanelChange: (panel: 'console' | 'variables' | 'problems' | null) => void;
  problemCount: number;
}

export function PanelTabs({ activePanel, onPanelChange, problemCount }: PanelTabsProps) {
  const togglePanel = (panel: 'console' | 'variables' | 'problems') => {
    onPanelChange(activePanel === panel ? null : panel);
  };

  return (
    <div className="flex items-center gap-4">
      <span
        onClick={() => togglePanel('console')}
        className={`hover:text-primary cursor-pointer transition-colors ${activePanel === 'console' ? 'text-primary font-medium' : ''}`}
        data-testid="console-tab"
      >
        Console
      </span>
      <span
        onClick={() => togglePanel('variables')}
        className={`hover:text-primary cursor-pointer transition-colors ${activePanel === 'variables' ? 'text-primary font-medium' : ''}`}
        data-testid="variables-tab"
      >
        Variables
      </span>
      <span
        onClick={() => togglePanel('problems')}
        className={`hover:text-primary cursor-pointer transition-colors ${activePanel === 'problems' ? 'text-primary font-medium' : ''}`}
        data-testid="problems-tab"
      >
        Problems ({problemCount})
      </span>
    </div>
  );
}
