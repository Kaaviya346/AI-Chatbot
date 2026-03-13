import React, { useState } from 'react';
import { Form, Button, InputGroup } from 'react-bootstrap';
import { FiSend, FiRefreshCw } from 'react-icons/fi';

const ChatInput = ({ onSendMessage, isLoading }) => {
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (message.trim() && !isLoading) {
      onSendMessage(message);
      setMessage('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <div className="chat-input-container">
      <Form onSubmit={handleSubmit}>
        <InputGroup>
          <Form.Control
            as="textarea"
            rows={1}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyPress} // Changed from onKeyPress to onKeyDown
            placeholder="Type your message here..."
            disabled={isLoading}
            className="chat-input"
          />
          <Button 
            type="submit" 
            variant="primary" 
            disabled={isLoading || !message.trim()}
          >
            {isLoading ? <FiRefreshCw className="spin" /> : <FiSend />}
          </Button>
        </InputGroup>
      </Form>
    </div>
  );
};

export default ChatInput;