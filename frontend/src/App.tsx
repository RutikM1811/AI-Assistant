import Sidebar from "./layout/Sidebar";
import Topbar from "./layout/Topbar";
import ChatList from "./chat/ChatList";
import ChatInput from "./chat/ChatInput";
import { useChat } from "./hooks/useChat";
import { sendMessage } from "./services/chatService";

export default function App() {
  const chat = useChat();

  async function handleSend(text: string) {
    // Show user message immediately
    chat.addUserMessage(text);

    try {
      // Call Spring Boot API
      const response = await sendMessage(text);

      // Show assistant reply
      chat.addAssistantMessage(response.reply);
    } catch (error) {
      console.error(error);

      chat.addAssistantMessage(
        "❌ Unable to connect to the backend."
      );
    }
  }

  return (
    <div className="flex h-screen bg-[#212121] text-white">
      <Sidebar />

      <div className="flex flex-1 flex-col">
        <Topbar />

        <ChatList messages={chat.messages} />

        <ChatInput onSend={handleSend} />
      </div>
    </div>
  );
}