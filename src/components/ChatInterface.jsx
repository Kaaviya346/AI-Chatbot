import React, { useRef, useEffect, useState } from 'react';
import { Container, Alert, Button } from 'react-bootstrap';
import ChatMessage from './ChatMessage';
import ChatInput from './ChatInput';
import TypingIndicator from './TypingIndicator';
import { GoogleGenerativeAI } from '@google/generative-ai';

const ChatInterface = ({ chatId, messages, onUpdateMessages, onNewChat }) => {
  const messagesEndRef = useRef(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async (content) => {
    if (!content.trim() || !chatId) return;

    const newMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: content,
      timestamp: new Date().toISOString()
    };

    const updatedMessages = [...messages, newMessage];
    onUpdateMessages(updatedMessages);
    setIsLoading(true);
    setError(null);

    try {
      // Initialize with explicit API version
      const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);
      
      // Try different model variations
      let model;
      const modelAttempts = [
        { model: "gemini-2.5-flash", version: "v1beta" }
       
      ];

      for (const attempt of modelAttempts) {
        try {
          model = genAI.getGenerativeModel(
            { model: attempt.model },
            { apiVersion: attempt.version }
          );
          // Test the model with a simple prompt
          await model.generateContent("test");
          console.log(`Successfully connected using ${attempt.model} with ${attempt.version}`);
          break;
        } catch (e) {
          console.log(`Failed with ${attempt.model} (${attempt.version}):`, e.message);
          continue;
        }
      }

      if (!model) {
        throw new Error("Could not connect to any Gemini model. Please check your API key and model availability.");
      }

      const chat = model.startChat({
        history: messages.map(msg => ({
          role: msg.role === 'user' ? 'user' : 'model',
          parts: [{ text: msg.content }]
        })),
        generationConfig: {
          maxOutputTokens: 2048,
          temperature: 0.7,
        },
      });

      const result = await chat.sendMessage(content);
      const response = await result.response;
      const text = response.text();

      const assistantMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: text,
        timestamp: new Date().toISOString()
      };

      onUpdateMessages([...updatedMessages, assistantMessage]);
    } catch (err) {
      console.error('Error sending message:', err);
      
      if (err.message.includes('API key')) {
        setError('Invalid API key. Please check your Gemini API key in the .env file.');
      } else if (err.message.includes('404')) {
        setError('Model not found. Please ensure you have access to Gemini models and try again.');
      } else {
        setError(`Failed to get response: ${err.message}`);
      }
    } finally {
      setIsLoading(false);
    }
  };

  // Rest of your component remains the same...
  if (!chatId) {
    return (
      <Container className="h-100 d-flex align-items-center justify-content-center">
        <div className="welcome-screen">
          <h1>AI Chatbot</h1>
          <p>Start a conversation with Gemini AI</p>
          <Button variant="primary" onClick={onNewChat} size="lg">
            Start New Chat
          </Button>
          <div className="features mt-4">
            <div className="feature-item">
              <strong>✨ Available Models</strong>
              <br />
              <small>gemini-1.5-flash, gemini-1.5-pro, gemini-pro</small>
            </div>
          </div>
        </div>
      </Container>
    );
  }

  return (
    <div className="chat-interface">
      <div className="chat-header">
        <div className="d-flex align-items-center">
          <span className="model-badge">
            Using: Gemini 2.5 Flash
          </span>
        </div>
        <small className="text-muted">
          {messages.length} message{messages.length !== 1 ? 's' : ''}
        </small>
      </div>
      <div className="messages-container">
        {messages.map((message) => (
          <ChatMessage key={message.id} message={message} />
        ))}
        {isLoading && <TypingIndicator />}
        {error && (
          <Alert variant="danger" className="mx-3 mt-3" dismissible onClose={() => setError(null)}>
            <Alert.Heading>Error</Alert.Heading>
            <p>{error}</p>
          </Alert>
        )}
        <div ref={messagesEndRef} />
      </div>
      <ChatInput onSendMessage={sendMessage} isLoading={isLoading} />
    </div>
  );
};

export default ChatInterface;