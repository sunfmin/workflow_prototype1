import { useState } from 'react';
import { useWorkflow } from '../../context/WorkflowContext';

export function WorkflowTitle() {
  const { workflow, updateName } = useWorkflow();
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(workflow.name);

  const handleSubmit = () => {
    updateName(editValue);
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSubmit();
    } else if (e.key === 'Escape') {
      setEditValue(workflow.name);
      setIsEditing(false);
    }
  };

  const timeSince = () => {
    const diff = Date.now() - new Date(workflow.updatedAt).getTime();
    if (diff < 60000) return 'just now';
    if (diff < 3600000) return `${Math.floor(diff / 60000)} min ago`;
    return `${Math.floor(diff / 3600000)} hours ago`;
  };

  return (
    <div className="flex flex-col">
      <div className="flex items-center gap-2 group cursor-pointer" onClick={() => setIsEditing(true)}>
        {isEditing ? (
          <input
            type="text"
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            onBlur={handleSubmit}
            onKeyDown={handleKeyDown}
            autoFocus
            className="text-primary dark:text-white text-base font-bold leading-tight bg-transparent border-b border-primary focus:outline-none"
            data-testid="workflow-title-input"
          />
        ) : (
          <>
            <h2 className="text-primary dark:text-white text-base font-bold leading-tight" data-testid="workflow-title">
              {workflow.name}
            </h2>
            <span className="material-symbols-outlined text-neutral-400 text-[16px] group-hover:text-primary dark:group-hover:text-white transition-colors">
              edit
            </span>
          </>
        )}
      </div>
      <span className="text-xs text-neutral-500 font-medium" data-testid="last-saved">
        Last saved {timeSince()}
      </span>
    </div>
  );
}
