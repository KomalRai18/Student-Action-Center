import React, { useState } from 'react';
import type { Task } from '../types';
import { PriorityBadge } from './PriorityBadge';
import { FiCalendar, FiCheckCircle, FiClock, FiAlertTriangle, FiList } from 'react-icons/fi';

interface TaskListProps {
  tasks: Task[];
  onUpdateStatus: (taskId: string, newStatus: 'todo' | 'in_progress' | 'completed') => Promise<void>;
  updatingTaskId: string | null;
}

export const TaskList: React.FC<TaskListProps> = ({ tasks, onUpdateStatus, updatingTaskId }) => {
  const [filter, setFilter] = useState<'all' | 'todo' | 'in_progress' | 'completed'>('all');

  const todayStr = '2026-06-03'; // current local time is June 3, 2026

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'all') return true;
    return task.status === filter;
  });

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <FiCheckCircle className="status-indicator icon-completed" />;
      case 'in_progress':
        return <FiClock className="status-indicator icon-progress" />;
      default:
        return <FiList className="status-indicator icon-todo" />;
    }
  };

  const formatDate = (dateStr: string) => {
    const options: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric', year: 'numeric' };
    return new Date(dateStr).toLocaleDateString('en-US', options);
  };

  const isOverdue = (task: Task) => {
    return task.status !== 'completed' && task.dueDate < todayStr;
  };

  return (
    <div className="tasks-container glassmorphism">
      <div className="tasks-header">
        <h3 className="section-title">Student Tasks</h3>
        <div className="filter-buttons">
          {(['all', 'todo', 'in_progress', 'completed'] as const).map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`filter-btn ${filter === status ? 'active' : ''}`}
            >
              {status.replace('_', ' ').toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {filteredTasks.length === 0 ? (
        <div className="empty-state">
          <p>No tasks found in this category.</p>
        </div>
      ) : (
        <div className="tasks-grid">
          {filteredTasks.map((task) => {
            const overdue = isOverdue(task);
            const isUpdating = updatingTaskId === task.id;

            return (
              <div 
                key={task.id} 
                className={`task-card ${overdue ? 'task-overdue' : ''} ${task.status === 'completed' ? 'task-completed' : ''} ${isUpdating ? 'task-updating-glow' : ''}`}
              >
                <div className="task-header-row">
                  <div className="task-title-group">
                    {getStatusIcon(task.status)}
                    <h4 className="task-title">{task.title}</h4>
                  </div>
                  <PriorityBadge priority={task.priority} />
                </div>

                <p className="task-desc">{task.description}</p>

                <div className="task-meta-row">
                  <div className={`due-date ${overdue ? 'text-danger overdue-alert' : ''}`}>
                    <FiCalendar className="meta-icon" />
                    <span>Due: {formatDate(task.dueDate)}</span>
                    {overdue && (
                      <span className="overdue-tag">
                        <FiAlertTriangle className="alert-mini-icon" /> Overdue
                      </span>
                    )}
                  </div>

                  <div className="status-selector-wrapper">
                    <span className="status-label">Status:</span>
                    <select
                      value={task.status}
                      disabled={isUpdating}
                      onChange={(e) => onUpdateStatus(task.id, e.target.value as any)}
                      className={`status-select select-${task.status}`}
                    >
                      <option value="todo">To Do</option>
                      <option value="in_progress">In Progress</option>
                      <option value="completed">Completed</option>
                    </select>
                  </div>
                </div>
                {isUpdating && <div className="card-loading-overlay">Updating...</div>}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
