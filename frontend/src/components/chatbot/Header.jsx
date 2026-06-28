import { FaRobot, FaTrash } from "react-icons/fa";
import { BOT } from "./constants";

export default function Header({ clearChat }) {
  return (
    <div className="flex items-center justify-between bg-blue-600 p-3 text-white">
      <div className="flex items-center gap-2">
        <FaRobot />
        <span>{BOT.name}</span>
      </div>

      <button onClick={clearChat}>
        <FaTrash />
      </button>
    </div>
  );
}