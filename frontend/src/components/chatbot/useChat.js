import { useState } from "react";
import { sendChatMessage } from "./services/chatService";
import { generateId, formatTimestamp } from "./utils";

export default function useChat() {
  const [messages, setMessages] = useState([
    {
      id: "init",
      role: "assistant",
      content: "Hello! How can I help you today?",
      timestamp: formatTimestamp(),
    },
  ]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const sendMessage = async (text) => {
    if (!text.trim()) return;

    const userMsg = {
      id: generateId(),
      role: "user",
      content: text,
      timestamp: formatTimestamp(),
    };

    setMessages((p) => [...p, userMsg]);
    setLoading(true);
    setError(null);

    try {
      const res = await sendChatMessage(text);

      const botMsg = {
        id: generateId(),
        role: "assistant",
        content: res.answer,
        sources: res.sources || [],
        timestamp: formatTimestamp(),
      };

      setMessages((p) => [...p, botMsg]);
    } catch (e) {
      setError(e.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const retryLastMessage = () => {
    const lastUser = [...messages].reverse().find(m => m.role === "user");
    if (lastUser) sendMessage(lastUser.content);
  };

  const clearChat = () => {
    setMessages([
      {
        id: "init",
        role: "assistant",
        content: "Hello! How can I help you today?",
        timestamp: formatTimestamp(),
      },
    ]);
    setError(null);
  };

  return {
    messages,
    loading,
    error,
    sendMessage,
    retryLastMessage,
    clearChat,
  };
}