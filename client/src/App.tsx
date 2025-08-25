import React, { useState, useEffect } from 'react';
import { Task, TaskFilters } from './types';
import { taskApi } from './services/api';
import TaskList from './components/TaskList';
import TaskForm from './components/TaskForm';
import TaskFilters from './components/TaskFilters';
import KnowledgeGraph from './components/KnowledgeGraph';
import AIPortfolio from './components/AIPortfolio';
import { Plus, Brain, CheckCircle, Clock, AlertCircle, Network, User } from 'lucide-react';
import './App.css';

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [filters, setFilters] = useState<TaskFilters>({});
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentView, setCurrentView] = useState<'tasks' | 'knowledge-graph' | 'portfolio'>('tasks');

  // Load tasks and categories on component mount
  useEffect(() => {
    loadData();
  }, [filters]);

  const loadData = async () => {
    try {
      setLoading(true);
      const [tasksData, categoriesData] = await Promise.all([
        taskApi.getTasks(filters),
        taskApi.getCategories()
      ]);
      setTasks(tasksData);
      setCategories(categoriesData);
      setError(null);
    } catch (err) {
      setError('Failed to load tasks. Please try again.');
      console.error('Error loading data:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTask = async (taskData: Omit<Task, 'id' | 'created_at' | 'updated_at'>) => {
    try {
      const newTask = await taskApi.createTask(taskData);
      setTasks(prev => [newTask, ...prev]);
      setShowForm(false);
    } catch (err) {
      setError('Failed to create task. Please try again.');
      console.error('Error creating task:', err);
    }
  };

  const handleUpdateTask = async (id: number, updates: Partial<Task>) => {
    try {
      const updatedTask = await taskApi.updateTask(id, updates);
      setTasks(prev => prev.map(task => task.id === id ? updatedTask : task));
    } catch (err) {
      setError('Failed to update task. Please try again.');
      console.error('Error updating task:', err);
    }
  };

  const handleDeleteTask = async (id: number) => {
    try {
      await taskApi.deleteTask(id);
      setTasks(prev => prev.filter(task => task.id !== id));
    } catch (err) {
      setError('Failed to delete task. Please try again.');
      console.error('Error deleting task:', err);
    }
  };

  const handleToggleComplete = (id: number, completed: boolean) => {
    handleUpdateTask(id, { completed });
  };

  const completedTasks = tasks.filter(task => task.completed);
  const pendingTasks = tasks.filter(task => !task.completed);

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <div className="logo">
            <Brain className="logo-icon" />
            <h1>TODO Memory Bank</h1>
          </div>
          <nav className="nav-tabs">
            <button 
              className={`nav-tab ${currentView === 'tasks' ? 'active' : ''}`}
              onClick={() => setCurrentView('tasks')}
            >
              <CheckCircle size={18} />
              Tasks
            </button>
            <button 
              className={`nav-tab ${currentView === 'knowledge-graph' ? 'active' : ''}`}
              onClick={() => setCurrentView('knowledge-graph')}
            >
              <Network size={18} />
              Knowledge Graph
            </button>
            <button 
              className={`nav-tab ${currentView === 'portfolio' ? 'active' : ''}`}
              onClick={() => setCurrentView('portfolio')}
            >
              <User size={18} />
              AI Portfolio
            </button>
          </nav>
          {currentView === 'tasks' && (
            <button 
              className="add-task-btn"
              onClick={() => setShowForm(true)}
            >
              <Plus size={20} />
              Add Task
            </button>
          )}
        </div>
      </header>

      <main className="app-main">
        <div className="container">
          {currentView === 'portfolio' ? (
            <AIPortfolio onBack={() => setCurrentView('tasks')} />
          ) : currentView === 'tasks' ? (
            <>
              <div className="stats-bar">
                <div className="stat">
                  <Clock className="stat-icon" />
                  <span>{pendingTasks.length} Pending</span>
                </div>
                <div className="stat">
                  <CheckCircle className="stat-icon" />
                  <span>{completedTasks.length} Completed</span>
                </div>
                <div className="stat">
                  <AlertCircle className="stat-icon" />
                  <span>{tasks.filter(t => t.priority === 'high').length} High Priority</span>
                </div>
              </div>

              <TaskFilters 
                filters={filters}
                categories={categories}
                onFiltersChange={setFilters}
              />

              {error && (
                <div className="error-message">
                  {error}
                  <button onClick={() => setError(null)}>×</button>
                </div>
              )}

              {loading ? (
                <div className="loading">Loading tasks...</div>
              ) : (
                <TaskList
                  tasks={tasks}
                  onUpdateTask={handleUpdateTask}
                  onDeleteTask={handleDeleteTask}
                  onToggleComplete={handleToggleComplete}
                />
              )}
            </>
          ) : (
            <KnowledgeGraph />
          )}
        </div>
      </main>

      {showForm && (
        <TaskForm
          onSubmit={handleCreateTask}
          onCancel={() => setShowForm(false)}
          categories={categories}
        />
      )}
    </div>
  );
}

export default App;
