import { useState } from "react";
import type { Message } from "../types/message";

export function useChat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: crypto.randomUUID(),
      role: "assistant",
      content: "👋 Hello! I'm your AI Assistant.",
    },
  ]);

  const addUserMessage = (content: string) => {
    const message: Message = {
      id: crypto.randomUUID(),
      role: "user",
      content,
    };

    setMessages((prev) => [...prev, message]);
  };

  const addAssistantMessage = (content: string) => {
    const message: Message = {
      id: crypto.randomUUID(),
      role: "assistant",
      content,
    };

    setMessages((prev) => [...prev, message]);
  };

  return {
    messages,
    addUserMessage,
    addAssistantMessage,
  };
}