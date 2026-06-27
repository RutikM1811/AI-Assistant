import {
  FiCode,
  FiEdit,
  FiFileText,
  FiSearch,
} from "react-icons/fi";

const cards = [
  {
    title: "Create",
    desc: "Generate content",
    icon: <FiEdit size={22} />,
  },
  {
    title: "Code",
    desc: "Write code",
    icon: <FiCode size={22} />,
  },
  {
    title: "Analyze",
    desc: "Analyze documents",
    icon: <FiFileText size={22} />,
  },
  {
    title: "Search",
    desc: "Research anything",
    icon: <FiSearch size={22} />,
  },
];

export default function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center h-full px-6">

      <h1 className="text-5xl mb-4">
        ✨
      </h1>

      <h2 className="text-3xl font-bold mb-8">
        What can I help with today?
      </h2>

      <div className="grid md:grid-cols-2 gap-4 w-full max-w-3xl">

        {cards.map((card) => (
          <button
            key={card.title}
            className="
              rounded-2xl
              bg-zinc-900
              border
              border-zinc-800
              p-5
              text-left
              hover:bg-zinc-800
              transition
            "
          >
            <div className="mb-4">{card.icon}</div>

            <h3 className="font-semibold">
              {card.title}
            </h3>

            <p className="text-sm text-zinc-400">
              {card.desc}
            </p>
          </button>
        ))}

      </div>

    </div>
  );
}