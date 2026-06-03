import React from 'react';
import { FiUsers, FiAward, FiAlertOctagon, FiCheckCircle } from 'react-icons/fi';

interface SidebarStudent {
  id: string;
  name: string;
  gpa: number;
  grade: number;
  status: 'active' | 'at_risk' | 'inactive';
}

interface StudentSidebarProps {
  selectedId: string;
  onSelectStudent: (id: string) => void;
}

export const StudentSidebar: React.FC<StudentSidebarProps> = ({ selectedId, onSelectStudent }) => {
  const studentsList: SidebarStudent[] = [
    {
      id: 'stu_001',
      name: 'Maya Patel',
      gpa: 3.2,
      grade: 11,
      status: 'at_risk',
    },
    {
      id: 'stu_002',
      name: 'Jordan Lee',
      gpa: 3.8,
      grade: 12,
      status: 'active',
    },
    {
      id: 'stu_003',
      name: 'Carlos Rivera',
      gpa: 2.4,
      grade: 10,
      status: 'at_risk',
    },
  ];

  return (
    <aside className="sidebar glassmorphism">
      <div className="sidebar-brand">
        <FiUsers className="brand-icon" />
        <h1 className="brand-title">Aegis Counsel</h1>
      </div>
      
      <div className="sidebar-section-title">Students Roster</div>

      <nav className="student-nav">
        {studentsList.map((student) => {
          const isSelected = student.id === selectedId;

          return (
            <button
              key={student.id}
              onClick={() => onSelectStudent(student.id)}
              className={`student-card-btn ${isSelected ? 'active-student' : ''}`}
            >
              <div className="student-btn-header">
                <span className="student-btn-name">{student.name}</span>
                {student.status === 'at_risk' ? (
                  <FiAlertOctagon className="status-indicator-icon text-danger" title="At Risk" />
                ) : (
                  <FiCheckCircle className="status-indicator-icon text-success" title="Active" />
                )}
              </div>

              <div className="student-btn-meta">
                <span className="student-btn-grade">Grade {student.grade}</span>
                <span className="student-btn-gpa">
                  <FiAward className="meta-icon-mini" /> {student.gpa.toFixed(1)} GPA
                </span>
              </div>
            </button>
          );
        })}
      </nav>

      <div className="sidebar-footer">
        <div className="counselor-profile">
          <div className="avatar-placeholder">CS</div>
          <div className="counselor-details">
            <span className="counselor-name">Counselor Mode</span>
            <span className="counselor-role">csl_001</span>
          </div>
        </div>
      </div>
    </aside>
  );
};
