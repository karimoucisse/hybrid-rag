import { useChat } from "../hooks/useChat";
import { Panel } from "./Panel";

interface Props {
  visible: boolean;
}

export const SourcesPanel = ({ visible }: Props) => {
  const { sources } = useChat();

  // if (!sources || sources.length === 0) {
  //   return (
  //     <Panel title="Sources" visible={visible}>
  //       <p className="text-center text-base-content/70">
  //         Aucune source disponible
  //       </p>
  //     </Panel>
  //   );
  // }
  
  console.log("Sources: ", sources[0]);
  return (
    <Panel title="Sources" visible={visible}>
      {sources?.map((source) => (
        <div
          key={source.id}
          className="mb-2 rounded-box border border-base-300 bg-base-200/60 p-2"
        >
          <p className="text-sm text-base-content/80">{source.quote}</p>
          <p>Source: {source.page}</p>
          <p>Page: {source.page}</p>
        </div>
      ))}
    </Panel>
  );
};
