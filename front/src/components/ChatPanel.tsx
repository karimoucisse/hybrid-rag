import ChatForm from "./ChatForm";
import { Panel } from "./Panel";
import { useChat } from "../hooks/useChat";

export const ChatPanel = ({ visible }: { visible: boolean }) => {
  const { chatList, isLoading, handleSendMessage, setStopGeneration } = useChat();
  return (
    <Panel title="Chat" visible={visible}>
      <div className="flex min-h-0 flex-1 flex-col rounded-t-box bg-base-100 lg:rounded-box relative">
        <div className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto p-4">
          {chatList.map((msg, i) => (
            <div
              className={`chat ${msg.user === "me" ? "chat-start" : "chat-end"}`}
              key={i}
            >
              <div
                className={`chat-bubble ${msg.user === "me" ? "chat-bubble-primary" : "chat-bubble-secondary"}`}
              >
                {msg.message.length > 0 ? msg.message : <span className="loading loading-dots"></span>}
              </div>
            </div>
          ))}
        </div>
        <ChatForm
          submit={handleSendMessage}
          isLoading={isLoading}
          setStop={setStopGeneration}
        />
      </div>
    </Panel>
  );
};
