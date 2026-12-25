import { Panel } from "./Panel";

interface Props {
  visible: boolean;
}

export const SourcesPanel = ({ visible }: Props) => {
  return (
    <Panel title="Sources" visible={visible}>
      Sources Panel
    </Panel>
  );
};
