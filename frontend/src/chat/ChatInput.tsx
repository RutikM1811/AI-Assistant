import { useState } from "react";
import TextareaAutosize from "react-textarea-autosize";
import { FiPaperclip, FiSend } from "react-icons/fi";

type Props = {
  onSend: (message: string) => void;
};

export default function ChatInput({ onSend }: Props) {
  const [message, setMessage] = useState("");

  const send = () => {
    if (!message.trim()) return;

    onSend(message);

    setMessage("");
  };

  return (
    <div className="border-t border-zinc-800 p-5">

      <div className="max-w-4xl mx-auto flex items-end gap-3 rounded-3xl bg-zinc-800 p-3">

        <button className="p-2">
          <FiPaperclip />
        </button>

        <TextareaAutosize
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              send();
            }
          }}
          minRows={1}
          maxRows={8}
          className="flex-1 resize-none bg-transparent outline-none"
          placeholder="Message AI..."
        />

        <button
          onClick={send}
          className="rounded-full bg-white text-black p-3"
        >
          <FiSend />
        </button>

      </div>

    </div>
  );
}