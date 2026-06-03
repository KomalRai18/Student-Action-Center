import React from 'react';
import type { Student } from '../types';
import { FiMail, FiBookOpen, FiAward, FiUser, FiActivity } from 'react-icons/fi';

interface StudentProfileSummaryProps {
  student: Student;
}

export const StudentProfileSummary: React.FC<StudentProfileSummaryProps> = ({ student }) => {
  const gpaPercentage = Math.min(100, Math.max(0, (student.gpa / 4.0) * 100));

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <span className="status-badge status-active">Active</span>;
      case 'at_risk':
        return <span className="status-badge status-risk status-pulse">At Risk</span>;
      case 'inactive':
        return <span className="status-badge status-inactive">Inactive</span>;
      default:
        return <span className="status-badge">{status}</span>;
    }
  };

  return (
    <div className="profile-card glassmorphism">
      <div className="profile-header">
        <div className="avatar-circle">
          <FiUser className="avatar-icon" />
        </div>
        <div className="profile-name-section">
          <h2>{student.name}</h2>
          <div className="profile-badges">
            {getStatusBadge(student.enrollmentStatus)}
            <span className="grade-badge">Grade {student.grade}</span>
          </div>
        </div>
      </div>

      <hr className="divider" />

      <div className="profile-info-grid">
        <div className="info-item">
          <FiMail className="info-icon" />
          <div className="info-details">
            <span className="info-label">Email Address</span>
            <a href={`mailto:${student.email}`} className="info-value email-link">{student.email}</a>
          </div>
        </div>

        <div className="info-item">
          <FiBookOpen className="info-icon" />
          <div className="info-details">
            <span className="info-label">Academic Status</span>
            <span className="info-value">Grade {student.grade} student</span>
          </div>
        </div>

        <div className="info-item">
          <FiActivity className="info-icon" />
          <div className="info-details">
            <span className="info-label">Counselor Reference</span>
            <span className="info-value text-mono">{student.counselorId}</span>
          </div>
        </div>
      </div>

      <div className="gpa-section">
        <div className="gpa-header">
          <div className="gpa-title-wrapper">
            <FiAward className="gpa-icon" />
            <span className="gpa-title">Current GPA</span>
          </div>
          <span className="gpa-score">{student.gpa.toFixed(2)} <span className="gpa-scale">/ 4.0</span></span>
        </div>
        <div className="gpa-progress-track">
          <div 
            className={`gpa-progress-bar ${student.gpa < 3.0 ? 'bar-warning' : 'bar-success'}`}
            style={{ width: `${gpaPercentage}%` }}
          />
        </div>
      </div>
    </div>
  );
};
