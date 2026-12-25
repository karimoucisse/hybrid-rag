import { DocumentsPanel } from "./components/DocumentsPanel";
import { Files, MessageSquare, Moon, Quote, Sun} from 'lucide-react'
import {useState} from "react";
import { SourcesPanel } from "./components/SourcesPanel";

const TABS = [
  { id: 'documents', label: 'Documents', icon: Files },
  { id: 'chat', label: 'Chat', icon: MessageSquare },
  { id: 'sources', label: 'Sources', icon: Quote },
] as const

type Tab = (typeof TABS)[number]['id']

function App() {
  const [tab, setTab] = useState<Tab>('chat')
  return (
    <>
      <div className="flex h-dvh flex-col bg-base-100">
        <header className="flex h-18 shrink-0 items-center justify-between bg-primary px-4">
          <span className="text-lg text-base-100 font-semibold">Hybrid RAG</span>
        </header>
        <main className="grid min-h-0 flex-1 grid-cols-1 grid-rows-1 lg:grid-cols-[17rem_minmax(0,1fr)_21rem] lg:pb-3">
          <DocumentsPanel visible={tab === 'documents'} />
          <div>hello</div>
          <SourcesPanel
            visible={tab === 'sources'}
            // exchange={shown}
            // activeSource={activeSource}
            // onSelect={(sourceId) => shown && selectSource(shown.id, sourceId)}
          />
        </main>
      </div>
    </>
  );
}

export default App;
