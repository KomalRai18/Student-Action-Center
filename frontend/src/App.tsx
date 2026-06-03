import { useState, useEffect, useCallback } from 'react';
import type { ActionCenterResponse, Task } from './types';
import { StudentSidebar } from './components/StudentSidebar';
import { StudentProfileSummary } from './components/StudentProfileSummary';
import { TaskList } from './components/TaskList';
import { MessageFeed } from './components/MessageFeed';
import { FiAlertOctagon, FiAlertCircle, FiCheckCircle, FiInbox, FiClock } from 'react-icons/fi';

const API_BASE_URL = 'http://localhost:3000';

function App() {
  const [selectedStudentId, setSelectedStudentId] = useState<string>('stu_001');
  const [data, setData] = useState<ActionCenterResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [updatingTaskId, setUpdatingTaskId] = useState<string | null>(null);

  // 1. Router Logic: Parse ID from URL Hash e.g. #/student/stu_001
  const parseHashRoute = useCallback(() => {
    const hash = window.location.hash;
    const match = hash.match(/#\/student\/(stu_\d+)/);
    if (match && match[1]) {
      setSelectedStudentId(match[1]);
    } else {
      // Default route
      window.location.hash = `#/student/${selectedStudentId}`;
    }
  }, [selectedStudentId]);

  useEffect(() => {
    parseHashRoute();
    window.addEventListener('hashchange', parseHashRoute);
    return () => window.removeEventListener('hashchange', parseHashRoute);
  }, [parseHashRoute]);

  // Sync state changes back to hash
  const handleSelectStudent = (id: string) => {
    window.location.hash = `#/student/${id}`;
  };

  // 2. API Fetching Logic
  const fetchStudentData = useCallback(async (studentId: string) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_BASE_URL}/students/${studentId}/action-center`);
      if (!res.ok) {
        if (res.status === 404) {
          throw new Error(`Student ${studentId} was not found.`);
        }
        throw new Error('An error occurred while retrieving data from the server.');
      }
      const json: ActionCenterResponse = await res.json();
      setData(json);
    } catch (err: any) {
      setError(err.message || 'Could not load counselor student action center.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStudentData(selectedStudentId);
  }, [selectedStudentId, fetchStudentData]);

  // 3. Update Task Status Handler
  const handleUpdateTaskStatus = async (taskId: string, newStatus: 'todo' | 'in_progress' | 'completed') => {
    setUpdatingTaskId(taskId);
    try {
      const res = await fetch(`${API_BASE_URL}/tasks/${taskId}/status`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status: newStatus }),
      });

      if (!res.ok) {
        const errorJson = await res.json();
        throw new Error(errorJson.error || 'Failed to update task status.');
      }

      const updatedTask: Task = await res.json();

      // Update local state statefully and smoothly
      if (data) {
        const updatedTasks = data.tasks.map((t) => (t.id === taskId ? updatedTask : t));
        setData({
          ...data,
          tasks: updatedTasks,
        });
      }
    } catch (err: any) {
      alert(err.message || 'Error occurred during task status update.');
    } finally {
      setUpdatingTaskId(null);
    }
  };

  // 4. Calculate Urgency Level Indicator
  const calculateUrgencyLevel = () => {
    if (!data || data.tasks.length === 0) return { label: 'STABLE', className: 'level-stable', desc: 'No pending tasks.', icon: <FiCheckCircle /> };

    const todayStr = '2026-06-03';
    const pendingTasks = data.tasks.filter((t) => t.status !== 'completed');

    if (pendingTasks.length === 0) {
      return { 
        label: 'STABLE', 
        className: 'level-stable', 
        desc: 'All tasks completed.', 
        icon: <FiCheckCircle className="urgency-level-icon" /> 
      };
    }

    const hasUrgentPending = pendingTasks.some((t) => t.priority === 'urgent');
    const hasOverduePending = pendingTasks.some((t) => t.dueDate < todayStr);
    const hasHighPending = pendingTasks.some((t) => t.priority === 'high');

    if (hasUrgentPending && hasOverduePending) {
      return { 
        label: 'CRITICAL', 
        className: 'level-critical', 
        desc: 'Urgent pending tasks are overdue! Immediate action required.', 
        icon: <FiAlertOctagon className="urgency-level-icon pulse-animation" /> 
      };
    }

    if (hasUrgentPending || (hasHighPending && hasOverduePending)) {
      return { 
        label: 'HIGH URGENCY', 
        className: 'level-high', 
        desc: 'Pending urgent tasks or overdue high-priority items require focus.', 
        icon: <FiAlertCircle className="urgency-level-icon pulse-animation" /> 
      };
    }

    if (hasHighPending) {
      return { 
        label: 'MEDIUM URGENCY', 
        className: 'level-medium', 
        desc: 'High priority tasks are pending.', 
        icon: <FiClock className="urgency-level-icon" /> 
      };
    }

    return { 
      label: 'STABLE / ATTENTION', 
      className: 'level-stable-attention', 
      desc: 'All pending items are normal/low priority.', 
      icon: <FiInbox className="urgency-level-icon" /> 
    };
  };

  const urgency = calculateUrgencyLevel();

  // Task Completion Details
  const completedTasksCount = data ? data.tasks.filter(t => t.status === 'completed').length : 0;
  const totalTasksCount = data ? data.tasks.length : 0;
  const completionPercentage = totalTasksCount > 0 ? Math.round((completedTasksCount / totalTasksCount) * 100) : 0;

  return (
    <div className="app-container">
      {/* Sidebar for Navigation */}
      <StudentSidebar 
        selectedId={selectedStudentId} 
        onSelectStudent={handleSelectStudent} 
      />

      {/* Main Workspace Dashboard */}
      <main className="main-content">
        <header className="main-header">
          <div className="header-titles">
            <span className="header-subtitle">Counselor Dashboard</span>
            <h2 className="header-title">Student Action Center</h2>
          </div>
          <div className="counselor-badge">
            <span className="dot dot-active"></span>
            <span>Online</span>
          </div>
        </header>

        {loading && (
          <div className="loading-state-container">
            <div className="spinner"></div>
            <p>Retrieving student action details...</p>
          </div>
        )}

        {error && (
          <div className="error-state-container">
            <FiAlertOctagon className="error-icon" />
            <h3>Failed to Fetch Action Center Data</h3>
            <p className="error-message">{error}</p>
            <button onClick={() => fetchStudentData(selectedStudentId)} className="retry-btn">
              Retry Connection
            </button>
          </div>
        )}

        {!loading && !error && data && (
          <div className="dashboard-content animate-fade-in">
            {/* Top Cards Row */}
            <div className="metrics-row">
              {/* Urgency Card */}
              <div className={`metric-card glassmorphism urgency-card ${urgency.className}`}>
                <div className="metric-header">
                  <span className="metric-label">Urgency Level</span>
                  {urgency.icon}
                </div>
                <div className="metric-value-title">{urgency.label}</div>
                <p className="metric-desc">{urgency.desc}</p>
              </div>

              {/* Unread Message Count Card */}
              <div className="metric-card glassmorphism unread-messages-metric-card">
                <div className="metric-header">
                  <span className="metric-label">Unread Letters</span>
                  <div className={`mail-glow-container ${data.unreadMessagesCount > 0 ? 'glowing' : ''}`}>
                    <FiInbox className="metric-icon" />
                  </div>
                </div>
                <div className="metric-value-title">{data.unreadMessagesCount} Messages</div>
                <p className="metric-desc">
                  {data.unreadMessagesCount > 0 
                    ? `Requires immediate response from Counselor.` 
                    : 'All messages read.'}
                </p>
              </div>

              {/* Progress Card */}
              <div className="metric-card glassmorphism tasks-progress-card">
                <div className="metric-header">
                  <span className="metric-label">Task Progress</span>
                  <span className="completion-percentage">{completionPercentage}%</span>
                </div>
                <div className="metric-value-title">
                  {completedTasksCount} / {totalTasksCount} Done
                </div>
                <div className="progress-bar-track">
                  <div 
                    className="progress-bar-fill" 
                    style={{ width: `${completionPercentage}%` }}
                  />
                </div>
                <p className="metric-desc">Overall checklist success rate.</p>
              </div>
            </div>

            {/* Dashboard Content Grid */}
            <div className="dashboard-grid">
              <div className="grid-left">
                {/* Profile Summary Card */}
                <StudentProfileSummary student={data.student} />
                
                {/* Task Checklist Manager */}
                <TaskList 
                  tasks={data.tasks} 
                  onUpdateStatus={handleUpdateTaskStatus}
                  updatingTaskId={updatingTaskId}
                />
              </div>

              <div className="grid-right">
                {/* Message Notifications Feed */}
                <MessageFeed 
                  messages={data.messages} 
                  unreadCount={data.unreadMessagesCount} 
                />
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;