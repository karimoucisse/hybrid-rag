import { create } from "zustand";

interface ChatState {
  chatList: {
    user: "me" | "assistant";
    message: string;
    sources?: { id: number; quote: string; page: number }[];
  }[];
  isLoading: boolean;
  sources: { id: number; quote: string; page: number }[];
  stopGeneration: boolean;
  setChatList: (
    chatList: {
      user: "me" | "assistant";
      message: string;
      sources?: { id: number; quote: string; page: number }[];
    }[],
  ) => void;
  setIsLoading: (isLoading: boolean) => void;
  setSources: (sources: { id: number; quote: string; page: number }[]) => void;
  setStopGeneration: (stopGeneration: boolean) => void;
}

const initialState = {
  chatList: [],
  isLoading: false,
  sources: [],
  stopGeneration: false,
}

export const useChatStore = create((set) => ({
  ...initialState,
  setChatList: (chatList) => set({ chatList }),
  setIsLoading: (isLoading) => set({ isLoading }),
  setSources: (sources) => set({ sources }),
  setStopGeneration: (stopGeneration) => set({ stopGeneration }),
}));
