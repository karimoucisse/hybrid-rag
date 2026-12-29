import { list, remove, upload } from "../api/documents";
import { useEffect, useState, useRef } from "react";

export const useDocuments = () => {
  const [documents, setDocuments] = useState<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadLoading, setUploadLoading] = useState(false);

  const refreshDocuments = async () => {
    const response = await list();
    const data = await response.json();
    setDocuments(data.documents);
  };

  const removeDocument = async (name: string) => {
    try {
      await remove(name);
      await refreshDocuments();
    } catch (error) {
      console.error("Error removing file:", error);
    }
  };

  const handleChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const input = event.target;
    const file = input.files?.[0];
    if (!file) return;

    try {
      if (file.type !== "application/pdf" && file.type !== "text/plain") {
        console.log("Only PDF and txt files are allowed.");
        return;
      }
      setUploadLoading(true);
      await upload(file);
      await refreshDocuments();
    } catch (error) {
      console.error("Error uploading file:", error);
    } finally {
      setUploadLoading(false);
      input.value = "";
    }
  };

  useEffect(() => {
    refreshDocuments().catch(console.error);
  }, []);

  return {
    documents,
    removeDocument,
    handleChange,
    fileInputRef,
    uploadLoading,
  };
};
