import { FaRobot, FaUser } from "react-icons/fa";

export default function Avatar({ role }) {
  return (
    <div className="h-8 w-8 flex items-center justify-center rounded-full bg-gray-200">
      {role === "user" ? <FaUser /> : <FaRobot />}
    </div>
  );
}