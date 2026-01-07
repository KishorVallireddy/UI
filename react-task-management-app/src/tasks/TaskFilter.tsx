import { useState } from "react";
import "./Task.css";

type StatusFilter = "All" | "Pending" | "Completed";
type PriorityFilter = "All" | "Low" | "Medium" | "High";

function TaskFilter({
  onApply,
  
}: {
  onApply: (filters: { status?: string; priority?: string }) => void;
}) {
  const [status, setStatus] = useState<StatusFilter>("All");
  const [priority, setPriority] = useState<PriorityFilter>("All");

  function onStatusChange(value: StatusFilter) {
    setStatus(value);
    onApply({
      status: value === "All" ? undefined : value,
      priority: priority === "All" ? undefined : priority,
    });
  }

  function onPriorityChange(value: PriorityFilter) {
    setPriority(value);
    onApply({
      status: status === "All" ? undefined : status,
      priority: value === "All" ? undefined : value,
    });
  }

  return (
    <div className="task-filter">
      <select
        value={status}
        onChange={(e) => onStatusChange(e.target.value as StatusFilter)}
      >
        <option value="All">All Status</option>
        <option value="Pending">Pending</option>
        <option value="Completed">Completed</option>
      </select>

      <select
        value={priority}
        onChange={(e) => onPriorityChange(e.target.value as PriorityFilter)}
      >
        <option value="All">All Priority</option>
        <option value="Low">Low</option>
        <option value="Medium">Medium</option>
        <option value="High">High</option>
      </select>
    </div>
  );
}

export default TaskFilter;
