import { API_URL } from "../config";
import { useChatStore } from "../store/useChatStore";

export function useChat() {
  const handleSendMessage = async (query: string) => {
    try {
      useChatStore.getState().setIsLoading(true);
      useChatStore.getState().addMessage("me", query);
      useChatStore.getState().addMessage("assistant", "");
      useChatStore.getState().setStopGeneration(false);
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
        // if (useChatStore.getState().stopGeneration)
        //   console.log("Generation stopped by user.");
        const { value, done } = await reader!.read();
        if (done || useChatStore.getState().stopGeneration) break;
        const chunkValue = decoder.decode(value, { stream: true });
        const data = JSON.parse(chunkValue.replace(/data: /g, ""));
        if (data.error) {
          useChatStore.getState().modifyLastMessage(data.error);
          break;
        }
        if (data.token) {
          useChatStore.getState().modifyLastMessage(data.token);
        }
        if (data.sources) {
          useChatStore.getState().addMessageSources(data.sources);
        }
      }
    } catch (error) {
      useChatStore.getState().setIsLoading(false);
      useChatStore.getState().setStopGeneration(false);
    } finally {
      useChatStore.getState().setIsLoading(false);
      useChatStore.getState().setStopGeneration(false);
    }
  };

  return { handleSendMessage };
}
