import { motion } from "framer-motion";
import Avatar from "./Avatar";

export default function ChatLoader() {
  return (
    <div className="flex items-start gap-2">
      <Avatar role="assistant" size="sm" />

      <div className="rounded-2xl bg-white border p-4 shadow dark:bg-zinc-800 dark:border-zinc-700 w-fit">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-sm font-medium">Thinking</span>

          <div className="flex gap-1">
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                animate={{ opacity: [0.2, 1, 0.2] }}
                transition={{
                  duration: 1,
                  repeat: Infinity,
                  delay: i * 0.2,
                }}
                className="text-blue-600"
              >
                •
              </motion.span>
            ))}
          </div>
        </div>

        <div className="space-y-2 w-48">
          <motion.div
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ repeat: Infinity, duration: 1.2 }}
            className="h-3 bg-gray-200 dark:bg-zinc-700 rounded"
          />

          <motion.div
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ repeat: Infinity, duration: 1.4 }}
            className="h-3 bg-gray-200 dark:bg-zinc-700 rounded w-5/6"
          />

          <motion.div
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ repeat: Infinity, duration: 1.6 }}
            className="h-3 bg-gray-200 dark:bg-zinc-700 rounded w-4/6"
          />
        </div>
      </div>
    </div>
  );
}