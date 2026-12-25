import ChatForm from "./ChatForm";
import { Panel } from "./Panel";



export const ChatPanel = ({ visible }: { visible: boolean }) => {
  const submit = () => {
    // TODO: Implement the submit function
  };

  return (
    <Panel title="Chat" visible={visible}>
      <div className="flex min-h-0 flex-1 flex-col rounded-t-box bg-base-100 lg:rounded-box">
        <ChatForm submit={submit} />
      </div>
    </Panel>
  );
};
