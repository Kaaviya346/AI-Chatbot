import React from 'react';
import { Button, ListGroup } from 'react-bootstrap';
import { FiPlus, FiMenu, FiMessageSquare, FiTrash2 } from 'react-icons/fi';
import { useTheme } from '../contexts/ThemeContext';

const Sidebar = ({ chats, currentChatId, onNewChat, onSelectChat, onDeleteChat, isOpen, onToggle }) => {
  const { isDarkMode, toggleTheme } = useTheme();

  const handleDeleteClick = (e, chatId) => {
    e.stopPropagation();
    onDeleteChat(chatId);
  };

  return (
    <div className={`sidebar ${isOpen ? 'open' : 'closed'} ${isDarkMode ? 'dark' : 'light'}`}>
      <div className="sidebar-header">
        <Button variant="link" onClick={onToggle} className="menu-btn">
          <FiMenu />
        </Button>
        <Button variant="primary" onClick={onNewChat} className="new-chat-btn" size="sm">
          <FiPlus /> {isOpen && 'New Chat'}
        </Button>
      </div>
      
      {isOpen && (
        <>
          <ListGroup variant="flush" className="chats-list">
            {chats.map(chat => (
              <ListGroup.Item
                key={chat.id}
                action
                active={chat.id === currentChatId}
                onClick={() => onSelectChat(chat.id)}
                className="chat-item d-flex align-items-center justify-content-between"
              >
                <div className="d-flex align-items-center">
                  <FiMessageSquare className="me-2" />
                  <span className="chat-title">{chat.title}</span>
                </div>
                {/* Replace Button with a div that looks like a button but doesn't cause nesting issues */}
                <div
                  role="button"
                  tabIndex={0}
                  className="delete-chat-icon"
                  onClick={(e) => handleDeleteClick(e, chat.id)}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      handleDeleteClick(e, chat.id);
                    }
                  }}
                  aria-label="Delete chat"
                >
                  <FiTrash2 />
                </div>
              </ListGroup.Item>
            ))}
          </ListGroup>
          
          <div className="sidebar-footer">
            <Button variant="outline-secondary" onClick={toggleTheme} size="sm">
              {isDarkMode ? '☀️ Light' : '🌙 Dark'}
            </Button>
          </div>
        </>
      )}
    </div>
  );
};

export default Sidebar;