import { useState } from "react";
import { API_URL } from "../config";

export function useChat() {
  const [isLoading, setIsLoading] = useState(false);
  const [chatList, setChatList] = useState<{ user: "me" | "assistant"; message: string; sources?: { id: number; quote: string, page: number }[] }[]>(
    [],
  );
  const [sources, setSources] = useState<{ id: number; quote: string, page: number }[]>([]);
  const [stopGeneration, setStopGeneration] = useState<boolean>(false);

  const updateToken = (token: string) => {
    setChatList((prev) => {
      return prev.map((msg, i) => {
        if (i === prev.length - 1) {
          return { ...msg, message: msg.message + token };
        }
        return msg;
      });
    });
  };

  const handleSendMessage = async (query: string) => {
    try {
      setIsLoading(true);
      setChatList((prev) => [
        ...prev,
        { user: "me", message: query},
        { user: "assistant", message: ""},
      ]);
      const response = await fetch(`${API_URL}/chat/stream`, {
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
        if (done || stopGeneration) break;
        const chunkValue = decoder.decode(value, { stream: true });
        const data = JSON.parse(chunkValue.replace(/data: /g, ""));
        if (data.token) {
          updateToken(data.token);
        }
        if (data.sources) {
          console.log("Sources: ", data.sources);
          setSources({...data.sources});
        }
      }
    } catch (error) {
      setIsLoading(false);
      setStopGeneration(false);
    } finally {
      setIsLoading(false);
      setStopGeneration(false);
    }
  };

  return { handleSendMessage, chatList, setStopGeneration, isLoading, sources };
}
