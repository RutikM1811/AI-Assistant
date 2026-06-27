import { FiChevronDown } from "react-icons/fi";

export default function Topbar() {
  return (
    <header className="h-16 border-b border-zinc-800 bg-[#212121] flex items-center justify-between px-6">
      <button className="flex items-center gap-2 rounded-lg px-3 py-2 hover:bg-zinc-800 transition">
        <span className="font-medium">Claude Sonnet 4.8</span>
        <FiChevronDown />
      </button>

      <div className="flex items-center gap-3">
        <button className="rounded-lg px-3 py-2 hover:bg-zinc-800 transition">
          Upgrade
        </button>
      </div>
    </header>
  );
}