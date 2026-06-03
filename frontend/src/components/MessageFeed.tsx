import React from 'react';
import type { Message } from '../types';
import { FiMessageSquare, FiClock } from 'react-icons/fi';

interface MessageFeedProps {
  messages: Message[];
  unreadCount: number;
}

export const MessageFeed: React.FC<MessageFeedProps> = ({ messages, unreadCount }) => {
  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const options: Intl.DateTimeFormatOptions = { 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit', 
      minute: '2-digit' 
    };
    return date.toLocaleDateString('en-US', options);
  };

  return (
    <div className="messages-container glassmorphism">
      <div className="messages-header">
        <div className="title-group">
          <FiMessageSquare className="section-icon" />
          <h3 className="section-title">Messages</h3>
        </div>
        {unreadCount > 0 && (
          <span className="unread-badge-glow">
            {unreadCount} Unread
          </span>
        )}
      </div>

      {messages.length === 0 ? (
        <div className="empty-state">
          <p>No messages for this student.</p>
        </div>
      ) : (
        <div className="messages-list">
          {messages.map((msg) => (
            <div 
              key={msg.id} 
              className={`message-card ${!msg.read ? 'message-unread' : ''}`}
            >
              <div className="message-header-row">
                <div className="sender-info">
                  <div className="sender-avatar">
                    {msg.from.split(' ').map((n) => n[0]).join('').substring(0, 2).toUpperCase()}
                  </div>
                  <span className="sender-name">{msg.from}</span>
                </div>
                {!msg.read && <span className="new-tag">New</span>}
              </div>

              <div className="message-subject">{msg.subject}</div>
              <p className="message-preview">{msg.preview}</p>

              <div className="message-footer">
                <FiClock className="footer-icon" />
                <span>{formatDate(msg.receivedAt)}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
