import { useState, useEffect, useRef } from 'react';
import { marked } from 'marked';
import hljs from 'highlight.js';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export function useChat(
  chatHistory: Record<string, Message[]>,
  setChatHistory: React.Dispatch<React.SetStateAction<Record<string, Message[]>>>,
  currentChatId: string
) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<null | HTMLDivElement>(null);

  // Configure marked with highlight.js
  useEffect(() => {
    // Create a custom renderer for code blocks with syntax highlighting
    const renderer = new marked.Renderer();
    renderer.code = function({ text, lang }) {
      const validLanguage = hljs.getLanguage(lang || '') ? lang : 'plaintext';
      const highlighted = hljs.highlight(text, { language: validLanguage || 'plaintext' }).value;
      return `<pre><code class="hljs language-${validLanguage}">${highlighted}</code></pre>`;
    };
    
    marked.setOptions({ renderer });
  }, []);

  // Save current chat whenever messages change
  useEffect(() => {
    setChatHistory(prev => ({
      ...prev,
      [currentChatId]: messages
    }));
  }, [messages, currentChatId, setChatHistory]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const renderMarkdown = (content: string) => {
    return marked(content);
  };

  return {
    messages,
    setMessages,
    input,
    setInput,
    isLoading,
    setIsLoading,
    messagesEndRef,
    renderMarkdown
  };
}