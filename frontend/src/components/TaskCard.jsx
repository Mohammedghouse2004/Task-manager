import React from "react";
import Progress from "./Progress";
import moment from "moment";
import AvatarGroup from "./AvatarGroup";
import { FaFileLines } from "react-icons/fa6";

const TaskCard = ({
  title,
  description,
  priority,
  status,
  progress, // (kept but not used now)
  createdAt,
  dueDate,
  assignedTo,
  attachmentCount,
  completedTodoCount, // (kept but not used now)
  todoChecklist = [],
  onClick,
}) => {
  // ✅ Calculate completed todos dynamically
  const completedCount =
    todoChecklist?.filter((item) => item.completed).length || 0;

  // ✅ Calculate progress dynamically
  const progressValue =
    todoChecklist?.length > 0
      ? (completedCount / todoChecklist.length) * 100
      : 0;

  const getStatusStyle = () => {
    switch (status) {
      case "Pending":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-400/30";
      case "In Progress":
        return "bg-blue-500/20 text-blue-400 border-blue-400/30";
      case "Completed":
        return "bg-green-500/20 text-green-400 border-green-400/30";
      default:
        return "bg-yellow-500/20 text-yellow-400 border-yellow-400/30";
    }
  };

  const getPriorityStyle = () => {
    switch (priority) {
      case "High":
        return "bg-red-500/20 text-red-400 border-red-400/30";
      case "Medium":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-400/30";
      case "Low":
        return "bg-green-500/20 text-green-400 border-green-400/30";
      default:
        return "bg-green-500/20 text-green-400 border-green-400/30";
    }
  };

  return (
    <div
      onClick={onClick}
      className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-5 shadow-xl hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 cursor-pointer"
    >
      {/* Status + Priority */}
      <div className="flex gap-2 mb-4">
        <span
          className={`text-xs px-3 py-1 rounded-full border ${getStatusStyle()}`}
        >
          {status}
        </span>

        <span
          className={`text-xs px-3 py-1 rounded-full border ${getPriorityStyle()}`}
        >
          {priority}
        </span>
      </div>

      {/* Title */}
      <h3 className="text-lg font-semibold text-white line-clamp-2">
        {title}
      </h3>

      {/* Description */}
      <p className="text-sm text-gray-400 mt-2 line-clamp-2">
        {description}
      </p>

      {/* ✅ Fixed Task Done */}
      <div className="mt-3 text-sm text-gray-300">
        Task Done:{" "}
        <span className="font-semibold text-white">
          {completedCount} / {todoChecklist.length || 0}
        </span>
      </div>

      {/* ✅ Fixed Progress */}
      <div className="mt-3">
        <Progress progress={progressValue} status={status} />
      </div>

      {/* Dates */}
      <div className="flex justify-between mt-4 text-xs text-gray-400">
        <div>
          <p>Start</p>
          <p className="text-white">
            {moment(createdAt).format("Do MMM YYYY")}
          </p>
        </div>

        <div>
          <p>Due</p>
          <p className="text-white">
            {moment(dueDate).format("Do MMM YYYY")}
          </p>
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between mt-5">
        <AvatarGroup avatars={assignedTo || []} />

        {attachmentCount > 0 && (
          <div className="flex items-center gap-2 bg-blue-500/20 px-3 py-1 rounded-lg border border-blue-400/30">
            <FaFileLines className="text-blue-400" />
            <span className="text-xs text-white">{attachmentCount}</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default TaskCard;