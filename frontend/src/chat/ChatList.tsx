import ChatBubble from "./ChatBubble";
import type { Message } from "../types/message";

type Props = {
  messages: Message[];
};

export default function ChatList({ messages }: Props) {
    console.log(messages);
  return (
    <div className="flex-1 overflow-y-auto">
      <div className="max-w-4xl mx-auto p-6">
        {messages.map((message) => (
          <ChatBubble
            key={message.id}
            message={message}
          />
        ))}
      </div>
    </div>
  );
}