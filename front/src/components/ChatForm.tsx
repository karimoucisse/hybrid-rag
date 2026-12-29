import { useState } from "react";
import { SendHorizontal, Square } from "lucide-react";
import { useChatStore } from "../store/useChatStore";
const MAX_LENGTH = 1000;

const ChatForm = ({ submit }: { submit: (query: string) => void }) => {
  const [question, setQuestion] = useState("");
  const { isLoading } = useChatStore()
  const onKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (
      event.key === "Enter" &&
      !event.shiftKey &&
      !event.nativeEvent.isComposing
    ) {
      event.preventDefault();
      submit(question);
      setQuestion("");
    }
  };

  return (
    <form
      className="mx-auto w-full bottom-15 max-w-2xl px-3 pb-3 sm:pb-5 absolute lg:bottom-0 left-0 right-0"
      onSubmit={(e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        submit(question);
        setQuestion("");
      }}
    >
      <div className="flex items-end gap-2 rounded-box border border-base-300 bg-base-200/60 p-2 transition-colors focus-within:border-primary">
        <textarea
          aria-label="Votre question"
          placeholder="Votre question"
          rows={1}
          maxLength={MAX_LENGTH}
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
          onKeyDown={onKeyDown}
          className="field-sizing-content max-h-40 min-h-10 flex-1 resize-none bg-transparent px-2 py-2 outline-none placeholder:text-base-content/65"
        />
        {isLoading ? (
          <button
            className="btn btn-square btn-primary"
            aria-label="Arrêter la réponse"
            type="button"
            onClick={() => useChatStore.getState().setStopGeneration(true)}
          >
            <Square size={16} fill="currentColor" aria-hidden />
          </button>
        ) : (
          <button
            className="btn btn-square btn-primary"
            aria-label="Envoyer la question"
            type="submit"
            disabled={!question.trim()}
          >
            <SendHorizontal size={16} fill="currentColor" aria-hidden />
          </button>
        )}
      </div>
    </form>
  );
};

export default ChatForm;
