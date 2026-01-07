import { useEffect, useState } from "react";
import { useAppDispatch } from "../app/hooks";
import { createTask, fetchTasks } from "./taskSlice";
import "./Task.css";
import { logout } from "../auth/authSlice";

type TaskStatus = "Pending" | "Completed";
type TaskPriority = "Low" | "Medium" | "High" | "";
export const isTokenExpired=(token: string) =>{
  const payload = JSON.parse(atob(token.split(".")[1]));
  return payload.exp * 1000 < Date.now();
}
function TaskForm() {
  const dispatch = useAppDispatch();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<TaskPriority>("");
  const [status, setStatus] = useState<TaskStatus>("Pending");
  const [dueDate, setDueDate] = useState(new Date().toString());
  const [error, setError] = useState("");
 

 function validate(): boolean {
  if (!title.trim()) {
    setError("Title is required");
    return false;
  }
  

  if (!description.trim()) {
    setError("Description is required");
    return false;
  }

  if (!priority) {
    setError("Priority is required");
    return false;
  }

  if (!dueDate) {
    setError("Due date is required");
    return false;
  }

  const selectedDate = new Date(dueDate);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (selectedDate < today) {
    setError("Due date cannot be in the past");
    return false;
  }

  setError("");
  return true;
}


  function handleSubmit() {
    if (!validate()) return;

    dispatch(
      createTask({
        title,
        description,
        priority,
        status,
        dueDate,
      })
    ).then(() => dispatch(fetchTasks()));

    // Reset form
    setTitle("");
    setDescription("");
    setPriority("Low");
    setStatus("Pending");
    setDueDate(new Date().toDateString());
  }

  return (
    <div className="task-form">
       <div>{error && <p className="field-error">{error}</p>}</div>
 
      {/* Title */}
    
      <input  className={error && !title ? "invalid" : ""}
        type="text"
        placeholder="Task title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      
      <input
        type="description"
        placeholder="Task Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      {/* Priority */}
     <select
  value={priority}
  onChange={(e) => setPriority(e.target.value as TaskPriority)}
>
  <option value="" disabled>
    Select Priority
  </option>
  <option value="Low">Low</option>
  <option value="Medium">Medium</option>
  <option value="High">High</option>
</select>

      {/* Status Radio */}
      <div className="radio-group">
        <label>
          <input
            type="radio"
            name="status"
            value="Pending"
            checked={status === "Pending"}
            onChange={() => setStatus("Pending")}
          />
          Pending
        </label>

        <label>
          <input
            type="radio"
            name="status"
            value="Completed"
            checked={status === "Completed"}
            onChange={() => setStatus("Completed")}
          />
          Completed
        </label>
      </div>

      {/* Due Date */}
      <input
        type="date"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
      />

      {/* Error */}
     

      <button onClick={handleSubmit}>Add Task</button>
      
    </div>
    
  );
}

export default TaskForm;

