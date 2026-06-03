import React from 'react';
import { FiAlertCircle, FiChevronsUp, FiChevronUp, FiChevronDown } from 'react-icons/fi';

interface PriorityBadgeProps {
  priority: 'low' | 'medium' | 'high' | 'urgent';
}

export const PriorityBadge: React.FC<PriorityBadgeProps> = ({ priority }) => {
  const config = {
    low: {
      label: 'Low',
      className: 'badge-low',
      icon: <FiChevronDown className="priority-icon" />,
    },
    medium: {
      label: 'Medium',
      className: 'badge-medium',
      icon: <FiChevronUp className="priority-icon" />,
    },
    high: {
      label: 'High',
      className: 'badge-high',
      icon: <FiChevronsUp className="priority-icon" />,
    },
    urgent: {
      label: 'Urgent',
      className: 'badge-urgent',
      icon: <FiAlertCircle className="priority-icon urgent-glow" />,
    },
  };

  const current = config[priority] || config.low;

  return (
    <span className={`priority-badge ${current.className}`}>
      {current.icon}
      <span>{current.label}</span>
    </span>
  );
};
