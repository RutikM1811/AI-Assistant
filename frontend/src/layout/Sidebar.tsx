import {
  FiMessageSquare,
  FiPlus,
  FiSearch,
  FiSettings,
} from "react-icons/fi";

const chats = [
  "React Project",
  "Node API",
  "Trading Assistant",
  "Portfolio Website",
];

export default function Sidebar() {
  return (
    <aside className="w-64 bg-[#171717] border-r border-zinc-800 flex flex-col">

      <div className="p-4">
        <button className="w-full flex items-center gap-3 rounded-xl bg-zinc-800 hover:bg-zinc-700 transition p-3">
          <FiPlus />
          <span>New Chat</span>
        </button>
      </div>

      <div className="px-4">
        <button className="w-full flex items-center gap-3 rounded-xl hover:bg-zinc-800 transition p-3">
          <FiSearch />
          Search
        </button>
      </div>

      <div className="flex-1 overflow-y-auto mt-6 px-3">
        <p className="text-xs text-zinc-500 uppercase px-2 mb-2">
          Today
        </p>

        {chats.map((chat) => (
          <button
            key={chat}
            className="w-full flex items-center gap-3 rounded-lg hover:bg-zinc-800 transition p-3 mb-1 text-left"
          >
            <FiMessageSquare />
            <span className="truncate">{chat}</span>
          </button>
        ))}
      </div>

      <div className="border-t border-zinc-800 p-4">
        <button className="w-full flex items-center gap-3 rounded-lg hover:bg-zinc-800 transition p-3">
          <FiSettings />
          Settings
        </button>
      </div>
    </aside>
  );
}