import { useState, useEffect } from 'react';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export function useChatHistory() {
  const [chatHistory, setChatHistory] = useState<Record<string, Message[]>>({});
  const [currentChatId, setCurrentChatId] = useState<string>('default');

  // Load chat history from localStorage on component mount
  useEffect(() => {
    const savedChatHistory = localStorage.getItem('chatHistory');
    if (savedChatHistory) {
      try {
        const parsedHistory = JSON.parse(savedChatHistory);
        setChatHistory(parsedHistory);
        
        // Load the default chat if it exists
        if (parsedHistory.default) {
          // We don't set messages here because that's handled by the parent component
        }
      } catch (e) {
        console.error('Failed to parse chat history:', e);
      }
    }
  }, []);

  // Save chat history to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('chatHistory', JSON.stringify(chatHistory));
  }, [chatHistory]);

  const createNewChat = () => {
    const newChatId = `chat_${Date.now()}`;
    setCurrentChatId(newChatId);
    return newChatId;
  };

  const switchChat = (chatId: string) => {
    setCurrentChatId(chatId);
  };

  const clearCurrentChat = () => {
    setChatHistory(prev => {
      const updated = { ...prev };
      delete updated[currentChatId];
      return updated;
    });
  };

  return {
    chatHistory,
    setChatHistory,
    currentChatId,
    setCurrentChatId,
    createNewChat,
    switchChat,
    clearCurrentChat
  };
}