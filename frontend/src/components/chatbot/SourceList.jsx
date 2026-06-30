import {
  FaBookOpen,
  FaFileCode,
  FaFolder,
  FaRoute,
  FaHashtag,
} from "react-icons/fa";

export default function SourceList({ sources = [] }) {
  if (!sources.length) return null;

  return (
    <div className="mt-4 rounded-xl border border-blue-200 bg-blue-50 p-4 dark:border-zinc-700 dark:bg-zinc-900">
      {/* Header */}
      <div className="mb-3 flex items-center gap-2">
        <FaBookOpen className="text-blue-600" />

        <h3 className="font-semibold text-gray-800 dark:text-white">
          Sources
        </h3>

        <span className="rounded-full bg-blue-600 px-2 py-0.5 text-xs text-white">
          {sources.length}
        </span>
      </div>

{/* Sources */}
       <div className="space-y-3">
         {sources.map((source, index) => (
           <div
             key={`${source.source}-${index}`}
             className="rounded-lg border border-gray-200 bg-white p-3 shadow-sm transition hover:shadow-md dark:border-zinc-700 dark:bg-zinc-800"
           >
             {/* Content / Source */}
             <div className="flex items-center gap-2">
               <FaFileCode className="text-blue-600" />

               <span className="font-medium text-gray-800 dark:text-white break-all">
                 {source.content_preview || source.source || "Unknown File"}
               </span>
             </div>

             {/* Source file path (smaller) */}
             {source.content_preview && source.source && (
               <div className="mt-1 text-xs text-gray-500 dark:text-gray-400 truncate">
                 Source: {source.source}
               </div>
             )}

             {/* Metadata */}
             <div className="mt-3 flex flex-wrap gap-2 text-xs">
              {source.category && (
                <span className="inline-flex items-center gap-1 rounded-full bg-blue-100 px-2 py-1 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300">
                  <FaFolder size={10} />
                  {source.category}
                </span>
              )}

              {source.route && (
                <span className="inline-flex items-center gap-1 rounded-full bg-green-100 px-2 py-1 text-green-700 dark:bg-green-900/30 dark:text-green-300">
                  <FaRoute size={10} />
                  {source.route}
                </span>
              )}

              {source.chunk !== undefined && (
                <span className="inline-flex items-center gap-1 rounded-full bg-purple-100 px-2 py-1 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300">
                  <FaHashtag size={10} />
                  Chunk {source.chunk}
                </span>
              )}

              {source.score !== undefined && (
                <span className="rounded-full bg-gray-100 px-2 py-1 text-gray-700 dark:bg-zinc-700 dark:text-gray-200">
                  {(source.score * 100).toFixed(1)}%
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}