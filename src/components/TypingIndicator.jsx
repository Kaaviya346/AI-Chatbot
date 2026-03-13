import React from 'react';
import { Card } from 'react-bootstrap';

const TypingIndicator = () => {
  return (
    <div className="message-wrapper assistant">
      <Card className="message-card assistant-message typing-indicator">
        <Card.Body>
          <div className="typing-dots">
            <span></span>
            <span></span>
            <span></span>
          </div>
        </Card.Body>
      </Card>
    </div>
  );
};

export default TypingIndicator;