import { Panel } from "./Panel";
import { Trash } from "lucide-react";
import { list } from "../api/documents";
import { useEffect, useState } from "react";
export const DocumentsPanel = ({ visible }: { visible: boolean }) => {
  const [documents, setDocuments] = useState<string[]>([]);

  useEffect(() => {
    const getDocuments = async () => {
      const response = await list();
      const data = await response.json();
      console.log(data.documents);
      setDocuments(data.documents);
    };
    getDocuments();
  }, []);
  return (
    <Panel title="Documents" visible={visible}>
      <div className="mx-2 mb-2 flex min-h-0 flex-1 flex-col rounded-box border-2 border-dashed p-4 transition-colors gap-8">
        <button className="btn btn-primary w-full rounded-lg">
          Ajouter des documents
        </button>
        <div>
          <div className="flex items-center justify-between gap-2 rounded-lg border p-2">
            <p className="text-sm text-muted-foreground">data/wars.pdf</p>
            <Trash className="h-4 w-4 text-error cursor-pointer" />
          </div>
        </div>
      </div>
    </Panel>
  );
};
