import { useEffect, useRef, useState } from "react";

export function useChat() {
  const [messages, setMessages] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [chatList, setChatList] = useState<{ user: string; message: string }[]>(
    [],
  );
  const [stop, setStop] = useState<boolean>(false);

  const handleSendMessage = async (query: string) => {
    try {
      setChatList((prev) => [...prev, { user: "me", message: query }]);
      const response = await fetch(`${import.meta.env.VITE_API_URL}/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ query }),
      });
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const reader = response.body?.getReader();
      const decoder = new TextDecoder("utf-8");
      while (true) {
        const { value, done } = await reader!.read();
        if (done || stop) break;
        const chunkValue = decoder.decode(value, { stream: true });
        setMessages((prev) => [...prev, chunkValue]);
        console.log(chunkValue);
      }
      setIsLoading(false);
      setStop(true);
      setChatList((prev) => [
        ...prev,
        { user: "assistant", message: messages.join("") },
      ]);
    } catch (error) {
      console.error("Error streaming response:", error);
    }
  };

  return { handleSendMessage, chatList, stop, isLoading, setStop };
}
