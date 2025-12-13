import { useNavigate } from 'react-router-dom';
import { useWorkflow } from '../context/WorkflowContext';
import { WorkflowCard } from '../components/workflow/WorkflowCard';

export default function WorkflowListPage() {
  const navigate = useNavigate();
  const { workflowList, createWorkflow, deleteWorkflow, switchWorkflow } = useWorkflow();

  const handleOpen = (id: string) => {
    switchWorkflow(id);
    navigate(`/workflow/${id}`);
  };

  const handleCreate = () => {
    const newId = createWorkflow();
    navigate(`/workflow/${newId}`);
  };

  const handleDelete = (id: string) => {
    deleteWorkflow(id);
  };

  return (
    <div className="min-h-screen bg-[#f7f7f7] dark:bg-[#141414] font-display text-primary dark:text-white">
      <header className="bg-white dark:bg-[#1e1e1e] border-b border-neutral-200 dark:border-neutral-800 px-8 py-6">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="size-10 bg-primary text-white rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
              <span className="material-symbols-outlined text-[24px]">extension</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight">Workflow Editor</h1>
          </div>
          <button
            onClick={handleCreate}
            data-testid="create-workflow-button"
            className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors font-medium shadow-lg shadow-primary/20"
          >
            <span className="material-symbols-outlined text-[20px]">add</span>
            New Workflow
          </button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-8 py-8">
        <h2 className="text-lg font-semibold mb-6 text-neutral-600 dark:text-neutral-400">
          Your Workflows ({workflowList.length})
        </h2>
        
        {workflowList.length === 0 ? (
          <div className="text-center py-16">
            <span className="material-symbols-outlined text-[64px] text-neutral-300 dark:text-neutral-600 mb-4">folder_open</span>
            <p className="text-neutral-500 dark:text-neutral-400 mb-4">No workflows yet</p>
            <button
              onClick={handleCreate}
              className="text-primary hover:underline font-medium"
            >
              Create your first workflow
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" data-testid="workflow-grid">
            {workflowList.map((item) => (
              <WorkflowCard
                key={item.id}
                id={item.id}
                name={item.name}
                updatedAt={item.updatedAt}
                onOpen={handleOpen}
                onDelete={handleDelete}
                isLast={workflowList.length === 1}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
