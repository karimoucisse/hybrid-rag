import { Panel } from "./Panel";

interface Props {
  visible: boolean;
  sources: {
    id: number;
    quote: string;
    source?: string;
    page: number;
  }[];
}

export const SourcesPanel = ({ visible, sources }: Props) => {
  return (
    <Panel title="Sources" visible={visible}>
      <div className="flex flex-col gap-2 overflow-y-auto p-4">
        {sources?.map((source) => (
          <div
            key={source.id}
            className="mb-2 rounded-box border border-base-300 bg-base-200/60 p-2"
          >
            <p className="text-sm text-base-content/80 mb-1">{source.quote}</p>
            <p className="text-xs text-base-content/60">
              Source: {source.source}
            </p>
            <p className="text-xs text-base-content/60">Page: {source.page}</p>
          </div>
        ))}
      </div>
    </Panel>
  );
};
