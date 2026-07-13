import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot } from 'lucide-react';
import { useChat } from '@ai-sdk/react';
import styles from './FanView.module.css';
import { useStadiumStore } from '@/store/useStadiumStore';

import { DefaultChatTransport } from 'ai';

export default function FanView({ mode }: { mode: string }) {
  const [input, setInput] = useState('');
  const chatHistory = useStadiumStore((state) => state.chatHistory);
  const setChatHistory = useStadiumStore((state) => state.setChatHistory);
  const chatRef = useRef<HTMLDivElement>(null);

  const { messages, sendMessage, status, error } = useChat({
    transport: new DefaultChatTransport({
      api: '/api/chat',
      body: { mode },
    }),
    messages: chatHistory,
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || status === 'streaming' || status === 'submitted') return;
    sendMessage({ role: 'user', parts: [{ type: 'text', text: input }] });
    setInput('');
  };

  // Sync back to store
  useEffect(() => {
    setChatHistory(messages);
  }, [messages, setChatHistory]);

  // Auto-scroll
  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }
  }, [messages]);

  const isGenerating = status === 'streaming' || status === 'submitted';

  return (
    <div className={styles.container}>
      <div className={styles.chatBox} ref={chatRef}>
        {messages.map(msg => (
          <div key={msg.id} className={`${styles.message} ${msg.role === 'user' ? styles.userMessage : styles.aiMessage}`}>
            {msg.role !== 'user' && (
              <strong style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                <Bot size={16}/> AI Assistant
              </strong>
            )}
            <div>
              {msg.parts.map((part, index) => {
                if (part.type === 'text') {
                  return <p key={index}>{part.text}</p>;
                }
                return null;
              })}
            </div>
          </div>
        ))}
        {isGenerating && messages[messages.length - 1]?.role === 'user' && (
          <div className={`${styles.message} ${styles.aiMessage}`}>
            <strong style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}><Bot size={16}/> AI Assistant</strong>
            <p><span style={{ animation: 'blink 1s step-end infinite' }}>|</span></p>
          </div>
        )}
        {error && (
          <div className={`${styles.message} ${styles.aiMessage}`} style={{ borderColor: 'var(--color-danger)' }}>
            <strong style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: 'var(--color-danger)' }}>
              <Bot size={16}/> System Warning
            </strong>
            <p style={{ color: 'var(--color-danger)' }}>
              {error.message.includes('API key') || error.message.includes('API_KEY_INVALID')
                ? "Invalid or inactive Gemini API key. Please check your .env configuration."
                : `Error communicating with GenAI: ${error.message}`}
            </p>
          </div>
        )}
      </div>
      <div className={styles.inputArea}>
        <form onSubmit={handleSubmit} style={{ display: 'flex', width: '100%', gap: '0.5rem' }}>
          <input 
            type="text" 
            className={styles.input} 
            placeholder="Type your question here..." 
            value={input}
            onChange={handleInputChange}
            aria-label="Chat input"
            disabled={isGenerating}
            maxLength={2000}
          />
          <button type="submit" className={styles.sendButton} aria-label="Send message" disabled={isGenerating} style={{ opacity: isGenerating ? 0.5 : 1 }}>
            <Send size={18} /> Send
          </button>
        </form>
      </div>
    </div>
  );
}
