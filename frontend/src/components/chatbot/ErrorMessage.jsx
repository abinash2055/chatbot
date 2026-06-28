export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="text-red-600 text-sm p-2">
      ⚠ {message}
      {onRetry && (
        <button
          onClick={onRetry}
          className="ml-2 underline"
        >
          Retry
        </button>
      )}
    </div>
  );
}