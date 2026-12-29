import { Panel } from "./Panel";
import { Trash } from "lucide-react";
import { useDocuments } from "../hooks/useDocuments";

export const DocumentsPanel = ({ visible }: { visible: boolean }) => {
  const {
    documents,
    removeDocument,
    handleChange,
    fileInputRef,
    uploadLoading,
  } = useDocuments();

  return (
    <Panel title="Documents" visible={visible}>
      <div className="mx-2 mb-2 flex min-h-0 flex-1 flex-col lg:rounded-box lg:border-2 lg:border-dashed p-4 transition-colors gap-8">
        <button
          className="btn btn-primary w-full rounded-lg"
          onClick={() => fileInputRef.current?.click()}
        >
          {uploadLoading ? (
            <span className="loading loading-dots"></span>
          ) : (
            "Ajouter un document"
          )}
        </button>
        <input
          onChange={handleChange}
          multiple={false}
          ref={fileInputRef}
          type="file"
          hidden
        />

        {documents.length === 0 ? (
          <p className="text-muted-foreground text-sm text-center text-base-content/65">
            Aucun document n'a été ajouté.
          </p>
        ) : (
          <div className="flex flex-col gap-2">
            {documents?.map((doc, index) => (
              <div
                key={index}
                className="flex items-center justify-between gap-2 rounded-lg border p-2"
              >
                <p className="text-sm text-muted-foreground">{doc}</p>
                <button onClick={() => removeDocument(doc)}>
                  <Trash className="h-4 w-4 text-error cursor-pointer" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </Panel>
  );
};
