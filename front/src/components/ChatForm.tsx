import { useState } from "react";
import { ArrowUp, Eraser, SendHorizontal, Square } from "lucide-react";
const MAX_LENGTH = 1000;

const ChatForm = (submit: () => void) => {
  const [question, setQuestion] = useState("");

  const onKeyDown = (event: KeyboardEvent) => {
    if (
      event.key === "Enter" &&
      !event.shiftKey &&
      !event.nativeEvent.isComposing
    ) {
      event.preventDefault();
      submit();
    }
  };
  
  return (
    <form
      className="mx-auto w-full max-w-2xl px-3 pb-3 sm:pb-5 absolute bottom-0 left-0 right-0"
      onSubmit={(event) => {
        event.preventDefault();
        submit();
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
        <button
          className="btn btn-square btn-primary"
          aria-label="Envoyer la question"
          disabled={!question.trim()}
        >
          <SendHorizontal size={16} fill="currentColor" aria-hidden />
        </button>
        {/* {streaming ? (
              <button
                type="button"
                className="btn btn-square btn-primary"
                aria-label="Arrêter la réponse"
                onClick={onStop}
              >
                <Square size={16} fill="currentColor" aria-hidden />
              </button>
            ) : (
              <button
                className="btn btn-square btn-primary"
                aria-label="Envoyer la question"
                disabled={!question.trim()}
              >
                <ArrowUp size={20} aria-hidden />
              </button>
            )} */}
      </div>
    </form>
  );
};

export default ChatForm;
