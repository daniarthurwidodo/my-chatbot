import { useState, useEffect } from 'react';

export function useApiKey() {
  const [isApiKeyModalOpen, setIsApiKeyModalOpen] = useState(false);
  const [openRouterApiKey, setOpenRouterApiKey] = useState('');

  // Check for API key in localStorage on component mount
  useEffect(() => {
    const storedApiKey = localStorage.getItem('OPENROUTER_KEY');
    if (storedApiKey) {
      setOpenRouterApiKey(storedApiKey);
    } else {
      setIsApiKeyModalOpen(true);
    }
  }, []);

  const saveApiKey = (apiKey: string) => {
    localStorage.setItem('OPENROUTER_KEY', apiKey);
    setOpenRouterApiKey(apiKey);
    setIsApiKeyModalOpen(false);
  };

  return {
    isApiKeyModalOpen,
    setIsApiKeyModalOpen,
    openRouterApiKey,
    saveApiKey
  };
}