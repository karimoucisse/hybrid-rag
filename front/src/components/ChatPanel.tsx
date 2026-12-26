import ChatForm from "./ChatForm";
import { Panel } from "./Panel";
import { useChat } from "../hooks/useChat";

export const ChatPanel = ({ visible }: { visible: boolean }) => {
  const { handleSendMessage, chatList, stop, isLoading, setStop } = useChat();

  return (
    <Panel title="Chat" visible={visible}>
      <div className="flex min-h-0 flex-1 flex-col rounded-t-box bg-base-100 lg:rounded-box">
        <ChatForm
          submit={handleSendMessage}
          isLoading={isLoading}
          setStop={setStop}
        />
      </div>
    </Panel>
  );
};
