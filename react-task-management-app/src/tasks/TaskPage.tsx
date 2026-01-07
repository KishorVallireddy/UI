import { useState, useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import { fetchTasks } from "./taskSlice";
import TaskForm from "./TaskForm";
import TaskList from "./TaskList";
import "./Task.css";
import TaskFilter from "./TaskFilter";
import Header from "../auth/Header";
type TabType = "create" | "list";
function TaskPage() {
  const dispatch = useAppDispatch();
   const [activeTab, setActiveTab] = useState<"create" | "list">("create");
  const loading = useAppSelector(s => s.tasks.loading);

//   useEffect(() => {
//     console.log("Fetching tasks...");
//     dispatch(fetchTasks());
//   }, [dispatch]);

 return (
    <div className="task-page">

      {/* 🔒 FIXED TAB BAR */}
      <div className="tab-bar">
        <button
          className={activeTab === "create" ? "tab active" : "tab"}
          onClick={() => setActiveTab("create")}
        >
          Create Task
        </button>

        <button
          className={activeTab === "list" ? "tab active" : "tab"}
          onClick={() => {setActiveTab("list");
            dispatch(fetchTasks());
          }}
        >
          Task List
        </button>
      </div>

      {/* 🔒 FIXED CONTENT AREA */}
      <div className="tab-body">
        {activeTab === "create" && <TaskForm />}

        {activeTab === "list" && (
          <>
            <TaskFilter onApply={(f) => dispatch(fetchTasks(f))} />
            <TaskList />
          </>
        )}
      </div>
    </div>
  );
}

export default TaskPage;
