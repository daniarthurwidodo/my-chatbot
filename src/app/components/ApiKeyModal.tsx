"use client";

import { useState } from 'react';

interface ApiKeyModalProps {
  isOpen: boolean;
  onSubmit: (apiKey: string) => void;
}

export default function ApiKeyModal({ isOpen, onSubmit }: ApiKeyModalProps) {
  const [apiKey, setApiKey] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (apiKey.trim()) {
      onSubmit(apiKey);
      setApiKey('');
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-[--bg-secondary] rounded-lg shadow-xl w-full max-w-md border border-[--border-primary]">
        <div className="p-6">
          <h2 className="text-2xl font-bold text-[--text-primary] mb-4">OpenRouter Key</h2>
          <p className="text-[--text-secondary] mb-6">
            Please enter your OpenRouter API key to use the chat functionality. 
            You can get one for free at{' '}
            <a 
              href="https://openrouter.ai/keys" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-[--interactive] hover:text-[--interactive-hover] underline"
            >
              openrouter.ai
            </a>.
          </p>
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label htmlFor="api-key" className="block text-sm font-medium text-[--text-primary] mb-1">
                API Key
              </label>
              <input
                type="password"
                id="api-key"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                className="w-full bg-[--bg-tertiary] border border-[--border-primary] text-[--text-primary] rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[--interactive]"
                placeholder="Enter your OpenRouter API key"
                required
              />
            </div>
            <div className="flex justify-end">
              <button
                type="submit"
                className="bg-[--interactive] text-[--text-primary] rounded px-4 py-2 hover:bg-[--interactive-hover]"
              >
                Save Key
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}