import { motion } from "framer-motion";
import { FaRobot, FaBolt, FaCode, FaCloud } from "react-icons/fa";
import SuggestedQuestions from "./SuggestedQuestions";

import { BOT, SUGGESTED_QUESTIONS } from "./constants";

const FEATURES = [
  {
    icon: FaCode,
    title: "Software Development",
  },
  {
    icon: FaCloud,
    title: "Cloud Solutions",
  },
  {
    icon: FaBolt,
    title: "AI Integration",
  },
  {
    icon: FaRobot,
    title: "Automation Tools",
  },
];

export default function EmptyState({ onSelect }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex h-full flex-col items-center justify-center px-6 text-center"
    >
      {/* Logo */}
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-lg">
        <FaRobot size={32} />
      </div>

      {/* Title */}
      <h2 className="mt-4 text-2xl font-bold text-gray-900 dark:text-white">
        {BOT.name}
      </h2>

      <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
        {BOT.subtitle}
      </p>

      {/* Features */}
      <div className="mt-6 grid w-full max-w-md grid-cols-2 gap-3">
        {FEATURES.map((f, i) => (
          <div
            key={i}
            className="rounded-xl border bg-white p-3 text-left shadow-sm dark:border-zinc-700 dark:bg-zinc-800"
          >
            <f.icon className="mb-2 text-blue-600" />
            <p className="text-sm font-medium">{f.title}</p>
          </div>
        ))}
      </div>

      {/* Suggestions */}
      <div className="mt-8 w-full max-w-xl">
        <SuggestedQuestions onSelect={onSelect} />
      </div>

      {/* Footer */}
      <p className="mt-6 text-xs text-gray-400">
        Powered by Ollama • RAG • FastAPI
      </p>
    </motion.div>
  );
}