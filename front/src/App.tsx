import { DocumentsPanel } from "./components/DocumentsPanel";
import { Files, MessageSquare, Quote } from "lucide-react";
import { useState } from "react";
import { SourcesPanel } from "./components/SourcesPanel";
import { ChatPanel } from "./components/ChatPanel";
import { useChatStore } from "./store/useChatStore";
import { MobileMenu } from "./components/MobileMenu";

const TABS = [
  { id: "documents", label: "Documents", icon: Files },
  { id: "chat", label: "Chat", icon: MessageSquare },
  { id: "sources", label: "Sources", icon: Quote },
] as const;

type Tab = (typeof TABS)[number]["id"];
function App() {
  const [tab, setTab] = useState<Tab>("chat");
  const sources = useChatStore((state) => state.sources || []);
  const isSources = sources && sources.length > 0;
  return (
    <>
      <div className="flex h-dvh flex-col bg-base-100">
        <header className="flex h-18 shrink-0 items-center justify-between bg-primary px-4">
          <span className="text-lg text-base-100 font-semibold">
            Hybrid RAG
          </span>
        </header>
        <main className={`grid min-h-0 flex-1 grid-cols-1 grid-rows-1 ${isSources ? "lg:grid-cols-[17rem_minmax(0,1fr)_21rem]" : "lg:grid-cols-[22rem_minmax(0,1fr)]"}  lg:pb-3 `}>
          <DocumentsPanel visible={tab === "documents"} />
          <ChatPanel visible={tab === "chat"} />
          {!isSources ? null : <SourcesPanel visible={tab === "sources"} sources={sources} />}
          <MobileMenu tab={tab} onTabChange={setTab} />
        </main>
      </div>
    </>
  );
}

export default App;
