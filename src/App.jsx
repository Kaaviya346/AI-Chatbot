import React, { useState, useEffect } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import ChatInterface from './components/ChatInterface';
import Sidebar from './components/Sidebar';
import { ThemeProvider } from './contexts/ThemeContext';
import './styles/custom.css';

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [chats, setChats] = useState([]);
  const [currentChatId, setCurrentChatId] = useState(null);

  // Load chats from localStorage on initial render
  useEffect(() => {
    const savedChats = localStorage.getItem('chatHistory');
    if (savedChats) {
      setChats(JSON.parse(savedChats));
    }
  }, []);

  // Save chats to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('chatHistory', JSON.stringify(chats));
  }, [chats]);

  const createNewChat = () => {
    const newChat = {
      id: Date.now().toString(),
      title: 'New Chat',
      messages: [],
      createdAt: new Date().toISOString()
    };
    setChats([newChat, ...chats]);
    setCurrentChatId(newChat.id);
  };

  const deleteChat = (chatId) => {
    setChats(chats.filter(chat => chat.id !== chatId));
    if (currentChatId === chatId) {
      setCurrentChatId(null);
    }
  };

  const updateChatMessages = (chatId, messages) => {
    setChats(chats.map(chat => 
      chat.id === chatId 
        ? { ...chat, messages, title: messages[0]?.content?.substring(0, 30) || 'New Chat' }
        : chat
    ));
  };

  return (
    <ThemeProvider>
      <Container fluid className="app-container p-0">
        <Row className="g-0 h-100">
          <Col xs="auto" className="sidebar-wrapper">
            <Sidebar
              chats={chats}
              currentChatId={currentChatId}
              onNewChat={createNewChat}
              onSelectChat={setCurrentChatId}
              onDeleteChat={deleteChat}
              isOpen={sidebarOpen}
              onToggle={() => setSidebarOpen(!sidebarOpen)}
            />
          </Col>
          <Col className="main-content-wrapper">
            <ChatInterface
              chatId={currentChatId}
              messages={chats.find(c => c.id === currentChatId)?.messages || []}
              onUpdateMessages={(messages) => updateChatMessages(currentChatId, messages)}
              onNewChat={createNewChat}
            />
          </Col>
        </Row>
      </Container>
    </ThemeProvider>
  );
}

export default App;