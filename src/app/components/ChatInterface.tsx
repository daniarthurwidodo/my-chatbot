"use client";

import { useChat } from "@/app/hooks/useChat";
import { useChatHistory } from "@/app/hooks/useChatHistory";
import { useApiKey } from "@/app/hooks/useApiKey";
import { useSidebar } from "@/app/hooks/useSidebar";
import { useModelSelection } from "@/app/hooks/useModelSelection";
import ApiKeyModal from "./ApiKeyModal";
import { ChatModel, MODEL_DISPLAY_NAMES } from "@/app/lib/models";

export default function ChatInterface() {
  const {
    chatHistory,
    setChatHistory,
    currentChatId,
    // setCurrentChatId, // Not used directly
    createNewChat: createNewChatHook,
    switchChat: switchChatHook,
    clearCurrentChat,
  } = useChatHistory();

  const {
    messages,
    setMessages,
    input,
    setInput,
    isLoading,
    setIsLoading,
    messagesEndRef,
    renderMarkdown,
  } = useChat(chatHistory, setChatHistory, currentChatId);

  const {
    isApiKeyModalOpen,
    // setIsApiKeyModalOpen, // Not used directly
    openRouterApiKey,
    saveApiKey,
  } = useApiKey();

  const { isSidebarOpen, setIsSidebarOpen, toggleSidebar } = useSidebar();

  const { selectedModel, setSelectedModel } = useModelSelection();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    try {
      const userMessage = {
        id: Date.now().toString(),
        role: "user" as const,
        content: input,
        timestamp: new Date(),
      };

      const newMessages = [...messages, userMessage];
      setMessages(newMessages);
      setInput("");
      setIsLoading(true);

      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: newMessages.map((msg) => {
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
            const { id, timestamp, ...rest } = msg;
            return rest;
          }),
          model: selectedModel,
          apiKey: openRouterApiKey,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const reader = response.body?.getReader();
      if (!reader) throw new Error("No response body");

      const decoder = new TextDecoder();
      let assistantMessageContent = "";
      const assistantMessageId = (Date.now() + 1).toString();
      const assistantMessageTimestamp = new Date();

      const initialAssistantMessage = {
        id: assistantMessageId,
        role: "assistant" as const,
        content: assistantMessageContent,
        timestamp: assistantMessageTimestamp,
      };
      setMessages([...newMessages, initialAssistantMessage]);

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value);
        assistantMessageContent += chunk;

        const updatedAssistantMessage = {
          id: assistantMessageId,
          role: "assistant" as const,
          content: assistantMessageContent,
          timestamp: assistantMessageTimestamp,
        };

        setMessages((prev) => {
          const updated = [...prev];
          updated[updated.length - 1] = updatedAssistantMessage;
          return updated;
        });
      }
    } catch (error) {
      console.error("Error:", error);
      const errorMessage = {
        id: Date.now().toString(),
        role: "assistant" as const,
        content: "Sorry, I encountered an error. Please try again.",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  // Function to create a new chat
  const createNewChat = () => {
    createNewChatHook();
    setMessages([]);
    setIsSidebarOpen(false); // Close sidebar on mobile after creating new chat
  };

  // Function to switch between chats
  const switchChat = (chatId: string) => {
    switchChatHook(chatId);
    setMessages(chatHistory[chatId] || []);
    setIsSidebarOpen(false); // Close sidebar on mobile after switching chats
  };

  // Function to clear current chat
  const clearChat = () => {
    setMessages([]);
    clearCurrentChat();
  };

  return (
    <>
      <ApiKeyModal isOpen={isApiKeyModalOpen} onSubmit={saveApiKey} />

      <div className="flex h-screen max-w-6xl mx-auto">
        {/* Burger menu icon for mobile */}
        <div className="md:hidden absolute top-4 left-4 z-20">
          <button
            onClick={toggleSidebar}
            className="text-[--text-primary] bg-[--bg-secondary] p-2 rounded-lg border border-[--border-primary]"
            aria-label="Toggle chat history"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>

        {/* Sidebar for chat history - hidden on mobile by default */}
        <div
          className={`absolute md:relative z-10 md:z-0 md:translate-x-0 transition-transform duration-300 ease-in-out md:w-64 w-64 h-full
          ${
            isSidebarOpen
              ? "translate-x-0 bg-[--bg-secondary]"
              : "-translate-x-full"
          } 
          border-r border-[--border-primary] p-4 flex flex-col md:flex`}
        >
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-[--text-primary] text-lg font-semibold">
              Chat History
            </h2>
          </div>

          {/* Model selection dropdown */}
          <div className="mb-4">
            <div className="flex justify-between items-center mb-1">
              <label
                htmlFor="model-select"
                className="block text-sm font-medium text-[--text-primary]"
              >
                Model
              </label>
            </div>
            <div className="flex justify-between items-center mb-1 gap-1">
              <select
                id="model-select"
                value={selectedModel}
                onChange={(e) => setSelectedModel(e.target.value as ChatModel)}
                className="w-full bg-[--bg-secondary] border border-[--border-primary] text-[--text-primary] rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-[--interactive]"
              >
                {Object.values(ChatModel).map((model) => (
                  <option key={model} value={model}>
                    {MODEL_DISPLAY_NAMES[model]}
                  </option>
                ))}
              </select>
              <button
                onClick={createNewChat}
                className="bg-[--interactive] text-[--text-primary] rounded-full w-6 h-6 flex items-center justify-center hover:bg-[--interactive-hover] text-xs"
                title="New Chat"
              >
                +
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto">
            {Object.keys(chatHistory).map((chatId) => (
              <div
                key={chatId}
                className={`p-2 mb-2 rounded cursor-pointer ${
                  chatId === currentChatId
                    ? "bg-[--bg-tertiary]"
                    : "hover:bg-[--bg-tertiary]"
                }`}
                onClick={() => switchChat(chatId)}
              >
                <div className="text-[--text-primary] font-medium truncate">
                  {chatId === "default"
                    ? "Default Chat"
                    : `Chat ${chatId.substring(5)}`}
                </div>
                {chatHistory[chatId].length > 0 && (
                  <div className="text-xs text-[--text-secondary] truncate">
                    {chatHistory[chatId][0].content.substring(0, 30)}...
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-4">
            <button
              onClick={clearChat}
              className="w-full py-2 px-4 bg-[--color-light] text-[--text-primary] rounded hover:bg-[--color-lighter]"
            >
              Clear Current Chat
            </button>
          </div>
        </div>

        {/* Overlay for mobile when sidebar is open */}
        {isSidebarOpen && (
          <div
            className="md:hidden fixed inset-0 bg-black bg-opacity-50 z-0"
            onClick={() => setIsSidebarOpen(false)}
          ></div>
        )}

        {/* Main chat area */}
        <div className="flex-1 flex flex-col">
          <div className="flex-1 overflow-y-auto p-4 bg-[--bg-primary] pt-16 md:pt-4">
            <h1 id="chat-model-conversation" className="text-[--text-primary] text-lg font-semibold mb-4">
              {MODEL_DISPLAY_NAMES[selectedModel]}
            </h1>
            {messages.length === 0 ? (
              <div className="flex items-center justify-center h-full">
                <p className="text-[--text-secondary]">
                  Start a conversation by typing a message below
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`p-4 rounded-lg ${
                      msg.role === "user"
                        ? "bg-[--bg-tertiary] ml-10"
                        : "bg-[--bg-secondary] mr-10"
                    }`}
                  >
                    <div className="text-[--text-primary] font-semibold mb-1">
                      {msg.role === "user" ? "You" : "Assistant"}
                    </div>
                    <div
                      className="prose max-w-none text-[--text-primary]"
                      dangerouslySetInnerHTML={{
                        __html: renderMarkdown(msg.content),
                      }}
                    />
                  </div>
                ))}
                {isLoading && (
                  <div className="p-4 rounded-lg bg-[--bg-secondary] mr-10">
                    <div className="text-[--text-primary] font-semibold mb-1">
                      Assistant
                    </div>
                    <div className="flex space-x-2">
                      <div className="w-2 h-2 bg-[--color-lighter] rounded-full animate-bounce"></div>
                      <div
                        className="w-2 h-2 bg-[--color-lighter] rounded-full animate-bounce"
                        style={{ animationDelay: "0.2s" }}
                      ></div>
                      <div
                        className="w-2 h-2 bg-[--color-lighter] rounded-full animate-bounce"
                        style={{ animationDelay: "0.4s" }}
                      ></div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>
            )}
          </div>

          <form
            onSubmit={handleSubmit}
            className="border-t border-[--border-primary] p-4 bg-[--bg-primary]"
          >
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your message..."
                className="flex-1 border border-[--border-primary] bg-[--bg-secondary] text-[--text-primary] rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[--interactive]"
                disabled={isLoading}
              />
              <button
                type="submit"
                className="bg-[--interactive] text-[--text-primary] rounded-lg px-4 py-2 hover:bg-[--interactive-hover] disabled:opacity-50"
                disabled={isLoading || !input.trim()}
              >
                Send
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
