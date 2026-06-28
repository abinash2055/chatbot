import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";
import { SUGGESTED_QUESTIONS } from "./constants";

export default function SuggestedQuestions({
  onSelect,
  questions = SUGGESTED_QUESTIONS,
  title = "Suggested Questions",
}) {
  if (!questions?.length) return null;

  return (
    <div className="w-full">
      {/* Title */}
      <h3 className="mb-3 text-sm font-semibold text-gray-600 dark:text-gray-300">
        {title}
      </h3>

      {/* Questions */}
      <div className="space-y-2">
        {questions.map((question, index) => (
          <motion.button
            key={index}
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onSelect(question)}
            className="
              group
              flex
              w-full
              items-center
              justify-between
              rounded-xl
              border
              border-gray-200
              bg-white
              px-4
              py-3
              text-left
              transition-all
              hover:border-blue-500
              hover:bg-blue-50
              dark:border-zinc-700
              dark:bg-zinc-800
              dark:hover:border-blue-500
              dark:hover:bg-zinc-700
            "
          >
            <span className="text-sm text-gray-700 dark:text-gray-200">
              {question}
            </span>

            <FaArrowRight
              className="
                text-blue-600
                transition-transform
                group-hover:translate-x-1
              "
            />
          </motion.button>
        ))}
      </div>
    </div>
  );
}