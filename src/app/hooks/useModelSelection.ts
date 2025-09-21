import { useState } from 'react';
import { ChatModel, DEFAULT_MODEL } from '@/app/lib/models';

export function useModelSelection() {
  const [selectedModel, setSelectedModel] = useState<ChatModel>(DEFAULT_MODEL);

  return {
    selectedModel,
    setSelectedModel
  };
}