import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import { deleteTask, fetchTasks, updateTask } from "./taskSlice";
import "./Task.css";
import { logout } from "../auth/authSlice";
import { isTokenExpired } from "./TaskForm";

export default function TaskList() {
  const dispatch = useAppDispatch();
  const { list: tasks, loading } = useAppSelector((s) => s.tasks);
const role = useAppSelector((s) => s.auth?.role);
const isAdmin = role === "Admin";
  const [editId, setEditId] = useState<number | null>(null);
  const [editTask, setEditTask] = useState<any>(null);
  const [submitted, setSubmitted] = useState(false);
 
  
  
  if (loading)
    return (
      <div className="task-list-center">
        <p>Loading tasks...</p>
      </div>
      
    );

  if (!tasks.length)
    return (
      <div className="list-empty">
        <p>No tasks found</p>
      </div>
    );

  function startEdit(task: any) {
    setEditId(task.taskId);
    setEditTask({ ...task });
    setSubmitted(false);
  }

  function cancelEdit() {
    setEditId(null);
    setEditTask(null);
    setSubmitted(false);
  }

  function isValid() {
    return (
      editTask &&
      editTask.title?.trim() !== "" &&
      editTask.priority &&
      editTask.status &&
      editTask.dueDate
    );
  }

  function saveEdit() {
    setSubmitted(true);
    if (!isValid()) return;

    dispatch(updateTask(editTask)).then(() => {
      dispatch(fetchTasks());
      setEditId(null);
      setEditTask(null);
      setSubmitted(false);
    });
  }

  return (
    <div className="task-form" style={{ maxWidth: "900px"}}>
      <div className="table-wrapper">
        <table className="task-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Description</th>
              <th>Priority</th>
              <th>Status</th>
              <th>Due Date</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {tasks.map((task) =>
              editId === task.taskId ? (
                <tr key={task.taskId} className="edit-row">
                  {/* TITLE */}
                  <td>
                    <input
                      value={editTask.title}
                      onChange={(e) =>
                        setEditTask({ ...editTask, title: e.target.value })
                      }
                    />
                    {submitted && !editTask.title && (
                      <span className="error">Title is required</span>
                    )}
                  </td>

                      {/* Description */}
                  <td>
                    <input
                      value={editTask.description}
                      onChange={(e) =>
                        setEditTask({ ...editTask, description: e.target.value })
                      }
                    />
                    {submitted && !editTask.description && (
                      <span className="error">description is required</span>
                    )}
                  </td>

                  {/* PRIORITY */}
                  <td>
                    <select
                      value={editTask.priority}
                      onChange={(e) =>
                        setEditTask({
                          ...editTask,
                          priority: e.target.value,
                        })
                      }
                    >
                      <option value="">Select</option>
                      <option value="Low">Low</option>
                      <option value="Medium">Medium</option>
                      <option value="High">High</option>
                    </select>
                    {submitted && !editTask.priority && (
                      <span className="error">Priority required</span>
                    )}
                  </td>

                  {/* STATUS */}
                  <td>
                    <select
                      value={editTask.status}
                      onChange={(e) =>
                        setEditTask({
                          ...editTask,
                          status: e.target.value,
                        })
                      }
                    >
                      <option value="">Select</option>
                      <option value="Pending">Pending</option>
                      <option value="Completed">Completed</option>
                    </select>
                    {submitted && !editTask.status && (
                      <span className="error">Status required</span>
                    )}
                  </td>

                  {/* DUE DATE */}
                  <td>
                    <input
                      type="date"
                      value={editTask.dueDate?.slice(0, 10)}
                      onChange={(e) =>
                        setEditTask({
                          ...editTask,
                          dueDate: e.target.value,
                        })
                      }
                    />
                    {submitted && !editTask.dueDate && (
                      <span className="error">Due date required</span>
                    )}
                  </td>

                  {/* ACTIONS */}
                  <td className="action-buttons">
                    <button
                      className="save-btn"
                      onClick={saveEdit}
                      disabled={!isValid()}
                    >
                      Save
                    </button>
                    <button className="cancel-btn" onClick={cancelEdit}>
                      Cancel
                    </button>
                  </td>
                </tr>
              ) : (
                <tr key={task.taskId}>
                  <td>{task.title}</td>
                  <td>{task.description}</td>
                  <td>
                    <span
                      className={`badge priority ${task.priority.toLowerCase()}`}
                    >
                      {task.priority}
                    </span>
                  </td>
                  <td>
                    <span
                      className={`badge status ${task.status.toLowerCase()}`}
                    >
                      {task.status}
                    </span>
                  </td>
                  <td>
                    {task.dueDate
                      ? new Date(task.dueDate).toLocaleDateString()
                      : "-"}
                  </td>
                  <td className="action-buttons">
                    <button
                      className="edit-btn"
                      onClick={() => startEdit(task)}
                    >
                      Edit
                    </button>
                    
                   <button
  className="delete-btn"
  disabled={!isAdmin}
  title={!isAdmin ? "Only Admin can delete" : ""}
  onClick={() => isAdmin && dispatch(deleteTask(task.taskId))}
>
  Delete
</button>
                  </td>
                </tr>
              )
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

 

