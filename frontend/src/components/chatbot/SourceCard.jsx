import {
  FaFileCode,
  FaFolderOpen,
  FaExternalLinkAlt,
  FaHashtag,
} from "react-icons/fa";

export default function SourceCard({ source }) {
  if (!source) return null;

  const {
    source: fileName,
    category,
    route,
    chunk,
  } = source;

  return (
    <div className="group rounded-xl border border-gray-200 bg-white p-4 transition-all duration-200 hover:border-blue-400 hover:shadow-md dark:border-zinc-700 dark:bg-zinc-800 dark:hover:border-blue-500">
      {/* File Name */}
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400">
          <FaFileCode />
        </div>

        <div className="min-w-0 flex-1">
          <h4 className="truncate font-medium text-gray-900 dark:text-white">
            {fileName}
          </h4>

          <p className="text-xs text-gray-500 dark:text-gray-400">
            AI Reference
          </p>
        </div>
      </div>

      {/* Details */}
      <div className="mt-4 flex flex-wrap gap-2">
        {category && (
          <span className="inline-flex items-center gap-1 rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700 dark:bg-blue-900/30 dark:text-blue-300">
            <FaFolderOpen size={10} />
            {category}
          </span>
        )}

        {route && (
          <span className="inline-flex items-center gap-1 rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700 dark:bg-green-900/30 dark:text-green-300">
            <FaExternalLinkAlt size={10} />
            {route}
          </span>
        )}

        {chunk !== undefined && (
          <span className="inline-flex items-center gap-1 rounded-full bg-purple-100 px-3 py-1 text-xs font-medium text-purple-700 dark:bg-purple-900/30 dark:text-purple-300">
            <FaHashtag size={10} />
            Chunk {chunk}
          </span>
        )}
      </div>
    </div>
  );
}