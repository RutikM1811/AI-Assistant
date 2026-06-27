import type { Message } from "../types/message";

type Props = {
  message: Message;
};

export default function ChatBubble({ message }: Props) {
  const isUser = message.role === "user";

  return (
    <div className={`flex mb-6 ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-3xl rounded-3xl px-5 py-4 ${
          isUser
            ? "bg-[#10A37F] text-white"
            : "bg-zinc-800 text-white"
        }`}
      >
        {message.content}
      </div>
    </div>
  );
}