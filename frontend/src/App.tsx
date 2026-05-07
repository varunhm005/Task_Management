import { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { SearchBar } from './components/SearchBar';
import { FilterBar } from './components/FilterBar';
import { TaskList } from './components/TaskList';
import { KanbanBoard } from './components/KanbanBoard';
import { TaskForm } from './components/TaskForm';
import { Modal } from './components/Modal';
import { TaskStats } from './components/TaskStats';
import { ViewToggle, ViewMode } from './components/ViewToggle';
import { useTaskContext } from './context/TaskContext';
import { Task, Status } from './types/task';
import { CreateTaskFormData } from './validators/taskValidator';

function App() {
  const { state, filteredTasks, createTask, updateTask, deleteTask, setSearch, setFilterStatus, setFilterPriority } = useTaskContext();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>('grid');

  const openCreate = useCallback(() => { setEditingTask(null); setModalOpen(true); }, []);
  const openEdit = useCallback((task: Task) => { setEditingTask(task); setModalOpen(true); }, []);
  const closeModal = useCallback(() => { setModalOpen(false); setEditingTask(null); }, []);

  const handleSubmit = useCallback(async (data: CreateTaskFormData) => {
    if (editingTask) {
      await updateTask(editingTask.id, data);
    } else {
      await createTask(data);
    }
  }, [editingTask, createTask, updateTask]);

  const handleStatusChange = useCallback(async (id: string, status: Status) => {
    await updateTask(id, { status });
  }, [updateTask]);

  return (
    <div className="app">
      <Header onNewTask={openCreate} taskCount={state.tasks.length} />

      <main className="main">
        <TaskStats tasks={state.tasks} />

        <div className="toolbar">
          <SearchBar onSearch={setSearch} />
          <FilterBar
            filterStatus={state.filterStatus}
            filterPriority={state.filterPriority}
            onStatusChange={setFilterStatus}
            onPriorityChange={setFilterPriority}
            resultCount={filteredTasks.length}
          />
          <ViewToggle viewMode={viewMode} onChange={setViewMode} />
        </div>

        {state.error && (
          <div className="alert alert--error">
            <strong>Error:</strong> {state.error}
          </div>
        )}

        {viewMode === 'grid' ? (
          <TaskList
            tasks={filteredTasks}
            loading={state.loading}
            onEdit={openEdit}
            onDelete={deleteTask}
            onStatusChange={handleStatusChange}
          />
        ) : (
          <KanbanBoard
            tasks={filteredTasks}
            loading={state.loading}
            onEdit={openEdit}
            onDelete={deleteTask}
            onStatusChange={handleStatusChange}
          />
        )}
      </main>

      <Modal isOpen={modalOpen} title={editingTask ? 'Edit Task' : 'New Task'} onClose={closeModal}>
        <TaskForm task={editingTask} onSubmit={handleSubmit} onClose={closeModal} />
      </Modal>
    </div>
  );
}

export default App;
