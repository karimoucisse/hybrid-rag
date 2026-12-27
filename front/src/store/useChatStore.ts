import { create } from "zustand";

type Source = { id: number; quote: string; page: number, source?: string };
interface ChatState {
  chatList: {
    user: "me" | "assistant";
    message: string;
    sources?: Source[];
  }[];
  isLoading: boolean;
  sources: Source[];
  stopGeneration: boolean;
  setChatList: (
    chatList: {
      user: "me" | "assistant";
      message: string;
      sources?: Source[];
    }[],
  ) => void;
  setSources: (sources: Source[]) => void;
  setIsLoading: (isLoading: boolean) => void;
  setStopGeneration: (stopGeneration: boolean) => void;

  addMessage: (
    user: "me" | "assistant",
    message: string,
    sources?: Source[],
  ) => void;
  addMessageSources: (sources: Source[]) => void;
  modifyLastMessage: (message: string) => void;
  removeLastMessage: () => void;
}

const initialState = {
  chatList: [],
  sources: [],
  isLoading: false,
  stopGeneration: false,
};

export const useChatStore = create<ChatState>((set) => ({
  ...initialState,
  setSources: (sources) =>
    set(() => {
      return {
        sources: sources,
      };
    }),
  setChatList: (chatList) => set({ chatList }),
  setIsLoading: (isLoading) => set({ isLoading }),
  setStopGeneration: (stopGeneration) =>
    set(() => ({
      stopGeneration: stopGeneration,
      // isLoading: stopGeneration ? false : state.isLoading,
    })),

  addMessage: (user, message, sources) =>
    set((state) => ({
      chatList: [...state.chatList, { user, message, sources }],
    })),
  addMessageSources: (sources) =>
    set((state) => {
      const newChatList = [...state.chatList];
      if (newChatList.length > 0) {
        newChatList[newChatList.length - 1] = {
          ...newChatList[newChatList.length - 1],
          sources: sources,
        };
      }
      return { chatList: newChatList };
    }),

  modifyLastMessage: (message) =>
    set((state) => {
      const newChatList = [...state.chatList];
      if (newChatList.length > 0) {
        newChatList[newChatList.length - 1] = {
          ...newChatList[newChatList.length - 1],
          message: newChatList[newChatList.length - 1].message + message,
        };
      }
      return { chatList: newChatList };
    }),
  removeLastMessage: () =>
    set((state) => {
      const newChatList = [...state.chatList];
      if (newChatList.length > 0) {
        newChatList.pop();
      }
      state.isLoading = false;
      state.stopGeneration = false;
      return { chatList: newChatList };
    }),
}));
