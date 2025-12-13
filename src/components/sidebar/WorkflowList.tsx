import { useState } from 'react';
import { useWorkflow } from '../../context/WorkflowContext';

export function WorkflowList() {
  const { workflow, workflowList, createWorkflow, switchWorkflow, deleteWorkflow } = useWorkflow();
  const [isOpen, setIsOpen] = useState(false);

  const handleCreate = () => {
    createWorkflow();
    setIsOpen(false);
  };

  const handleSwitch = (id: string) => {
    if (id !== workflow.id) {
      switchWorkflow(id);
    }
    setIsOpen(false);
  };

  const handleDelete = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    if (workflowList.length > 1 && confirm('Delete this workflow?')) {
      deleteWorkflow(id);
    }
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        data-testid="workflow-list-toggle"
        className="flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors text-sm"
      >
        <span className="material-symbols-outlined text-[18px]">folder</span>
        <span className="font-medium truncate max-w-[120px]">{workflow.name}</span>
        <span className="material-symbols-outlined text-[16px] text-neutral-400">
          {isOpen ? 'expand_less' : 'expand_more'}
        </span>
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 mt-1 w-64 bg-white dark:bg-[#252525] border border-neutral-200 dark:border-neutral-700 rounded-lg shadow-lg z-50 overflow-hidden">
          <div className="p-2 border-b border-neutral-200 dark:border-neutral-700">
            <button
              onClick={handleCreate}
              data-testid="create-workflow-button"
              className="w-full flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors text-sm font-medium text-primary"
            >
              <span className="material-symbols-outlined text-[18px]">add</span>
              New Workflow
            </button>
          </div>
          <div className="max-h-64 overflow-y-auto custom-scrollbar">
            {workflowList.map((item) => (
              <div
                key={item.id}
                onClick={() => handleSwitch(item.id)}
                data-testid={`workflow-item-${item.id}`}
                className={`flex items-center justify-between px-3 py-2 cursor-pointer hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors ${
                  item.id === workflow.id ? 'bg-neutral-100 dark:bg-neutral-800' : ''
                }`}
              >
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium truncate">{item.name}</div>
                  <div className="text-xs text-neutral-500">{formatDate(item.updatedAt)}</div>
                </div>
                {item.id === workflow.id && (
                  <span className="material-symbols-outlined text-[16px] text-primary mr-2">check</span>
                )}
                {workflowList.length > 1 && (
                  <button
                    onClick={(e) => handleDelete(e, item.id)}
                    data-testid={`delete-workflow-${item.id}`}
                    className="p-1 rounded hover:bg-rose-100 dark:hover:bg-rose-900/30 text-neutral-400 hover:text-rose-600 transition-colors"
                  >
                    <span className="material-symbols-outlined text-[16px]">delete</span>
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
