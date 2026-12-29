import ChatForm from "./ChatForm";
import { Panel } from "./Panel";
import { useChat } from "../hooks/useChat";
import { useChatStore } from "../store/useChatStore";

export const ChatPanel = ({ visible }: { visible: boolean }) => {
  const { handleSendMessage } = useChat();
  const chatList = useChatStore((state) => state.chatList);
  const isSources = (chat: {
    message: string;
    sources?: { id: number; quote: string; page: number }[];
  }) =>
    chat.message &&
    chat.message.length > 0 &&
    chat.sources &&
    chat.sources.length > 0;
  return (
    <Panel title="Chat" visible={visible}>
      <div className="flex min-h-0 flex-1 flex-col rounded-t-box bg-base-100 lg:rounded-box relative">
        <div className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto p-4">
          {chatList.length === 0 && (
            <div className="text-center text-base-content/65">
              <p className="text-sm">Aucun message</p>
            </div>
          )}
          {chatList.map((msg, i) => (
            <div
              className={`chat ${msg.user === "me" ? "chat-start" : "chat-end"}`}
              key={i}
            >
              <div
                className={`chat-bubble ${msg.user === "me" ? "chat-bubble-primary" : "chat-bubble-secondary"}`}
              >
                {msg.message.length > 0 ? (
                  msg.message
                ) : (
                  <span className="loading loading-dots"></span>
                )}
              </div>
              {isSources(msg) && (
                <div className="chat-footer mt-1">
                  <p
                    className="text-xs text-base-content/65 underline cursor-pointer"
                    onClick={() =>
                      msg.sources &&
                      useChatStore.getState().setSources(msg.sources)
                    }
                  >
                    Voir les sources
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
        <ChatForm submit={handleSendMessage} />
      </div>
    </Panel>
  );
};
