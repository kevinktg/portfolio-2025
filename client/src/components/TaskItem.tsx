import React, { useState } from 'react';
import { Task } from '../types';
import { Edit3, Trash2, CheckCircle, Circle, Flag, Tag, Calendar } from 'lucide-react';
import clsx from 'clsx';
import './TaskItem.css';

interface TaskItemProps {
  task: Task;
  onUpdate: (id: number, updates: Partial<Task>) => void;
  onDelete: (id: number) => void;
  onToggleComplete: (id: number, completed: boolean) => void;
}

const TaskItem: React.FC<TaskItemProps> = ({
  task,
  onUpdate,
  onDelete,
  onToggleComplete,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const [editDescription, setEditDescription] = useState(task.description || '');

  const handleSave = () => {
    if (editTitle.trim()) {
      onUpdate(task.id, {
        title: editTitle.trim(),
        description: editDescription.trim() || undefined,
      });
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setEditTitle(task.title);
    setEditDescription(task.description || '');
    setIsEditing(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSave();
    } else if (e.key === 'Escape') {
      handleCancel();
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return '#ef4444';
      case 'medium': return '#f59e0b';
      case 'low': return '#10b981';
      default: return '#6b7280';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className={clsx('task-item', { completed: task.completed })}>
      <div className="task-header">
        <div className="task-checkbox">
          <button
            className="checkbox-btn"
            onClick={() => onToggleComplete(task.id, !task.completed)}
            aria-label={task.completed ? 'Mark as incomplete' : 'Mark as complete'}
          >
            {task.completed ? (
              <CheckCircle size={20} className="check-icon" />
            ) : (
              <Circle size={20} className="circle-icon" />
            )}
          </button>
        </div>

        <div className="task-content">
          {isEditing ? (
            <div className="edit-form">
              <input
                type="text"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                onKeyDown={handleKeyPress}
                className="edit-title"
                placeholder="Task title"
                autoFocus
              />
              <textarea
                value={editDescription}
                onChange={(e) => setEditDescription(e.target.value)}
                onKeyDown={handleKeyPress}
                className="edit-description"
                placeholder="Task description (optional)"
                rows={2}
              />
              <div className="edit-actions">
                <button onClick={handleSave} className="save-btn">
                  Save
                </button>
                <button onClick={handleCancel} className="cancel-btn">
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <>
              <h3 className="task-title">{task.title}</h3>
              {task.description && (
                <p className="task-description">{task.description}</p>
              )}
            </>
          )}
        </div>

        <div className="task-actions">
          <button
            onClick={() => setIsEditing(true)}
            className="action-btn edit-btn"
            aria-label="Edit task"
          >
            <Edit3 size={16} />
          </button>
          <button
            onClick={() => onDelete(task.id)}
            className="action-btn delete-btn"
            aria-label="Delete task"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      <div className="task-meta">
        <div className="meta-item">
          <Flag size={14} style={{ color: getPriorityColor(task.priority) }} />
          <span className="priority-text">{task.priority}</span>
        </div>
        
        {task.category && (
          <div className="meta-item">
            <Tag size={14} />
            <span className="category-text">{task.category}</span>
          </div>
        )}
        
        <div className="meta-item">
          <Calendar size={14} />
          <span className="date-text">{formatDate(task.created_at)}</span>
        </div>
      </div>
    </div>
  );
};

export default TaskItem;
