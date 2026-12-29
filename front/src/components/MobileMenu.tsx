import { Bot, FileText, Text } from "lucide-react";
import { useChatStore } from "../store/useChatStore";

export const MobileMenu = ({
  tab,
  onTabChange,
}: {
  tab: Tab;
  onTabChange: (tab: Tab) => void;
}) => {
  const sources = useChatStore((state) => state.sources || []);
  const isSources = sources && sources.length > 0;
  return (
    <div className="dock lg:hidden">
      <button
        onClick={() => onTabChange("documents")}
        className={tab === "documents" ? "dock-active" : ""}
      >
        <FileText />
        <span className="dock-label">Documents</span>
      </button>

      <button
        onClick={() => onTabChange("chat")}
        className={tab === "chat" ? "dock-active" : ""}
      >
        <Bot />
        <span className="dock-label">Chat</span>
      </button>

      {!isSources ? null : (
        <button
          onClick={() => onTabChange("sources")}
          className={tab === "sources" ? "dock-active" : ""}
        >
          <Text />
          <span className="dock-label">Sources</span>
        </button>
      )}
    </div>
  );
};
