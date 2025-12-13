interface WorkflowCardProps {
  id: string;
  name: string;
  updatedAt: string;
  onOpen: (id: string) => void;
  onDelete: (id: string) => void;
  isLast: boolean;
}

export function WorkflowCard({ id, name, updatedAt, onOpen, onDelete, isLast }: WorkflowCardProps) {
  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!isLast && confirm(`Delete workflow "${name}"?`)) {
      onDelete(id);
    }
  };

  return (
    <div
      onClick={() => onOpen(id)}
      data-testid={`workflow-card-${id}`}
      className="group bg-white dark:bg-[#1e1e1e] border border-neutral-200 dark:border-neutral-700 rounded-xl p-5 cursor-pointer hover:border-primary dark:hover:border-primary hover:shadow-lg transition-all"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <span className="material-symbols-outlined text-primary text-[24px]">account_tree</span>
            <h3 className="text-lg font-semibold truncate">{name}</h3>
          </div>
          <p className="text-sm text-neutral-500 dark:text-neutral-400">
            Last modified: {formatDate(updatedAt)}
          </p>
        </div>
        <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          {!isLast && (
            <button
              onClick={handleDelete}
              data-testid={`delete-workflow-${id}`}
              className="p-2 rounded-lg hover:bg-rose-100 dark:hover:bg-rose-900/30 text-neutral-400 hover:text-rose-600 transition-colors"
              title="Delete workflow"
            >
              <span className="material-symbols-outlined text-[20px]">delete</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
