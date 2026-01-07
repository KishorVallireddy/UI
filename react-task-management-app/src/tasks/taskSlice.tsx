import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import httpClient from "../api/httpClient";
import { toast } from "react-toastify";
 export interface Task {
  taskId: number;
  title: string;
  description?: string;
  priority: ""|"Low" | "Medium" | "High";
  status: "Pending" | "Completed";
  dueDate:string
}

interface TaskState {
  list: Task[];
  loading: boolean;
}

const initialState: TaskState = {
  list: [],
  loading: false,
};

export const fetchTasks = createAsyncThunk(
  "tasks/fetch",
  async (filters?: { status?: string; priority?: string }) => {
    const res = await httpClient.get("/tasks", { params: filters });
     console.log("API response:", res.data);
    return res.data;
  }
);

export const createTask = createAsyncThunk(
  "tasks/create",
  async (task: Omit<Task, "taskId">) => {
    await httpClient.post("/tasks", task);
  }
);

export const updateTask = createAsyncThunk(
  "tasks/update",
  async (task: Task) => {
    await httpClient.put(`/tasks/${task.taskId}`, task);
  }
);

export const deleteTask = createAsyncThunk(
  "tasks/delete",
  async (taskId: number) => {
    await httpClient.delete(`/tasks/${taskId}`);
    return taskId;
  }
);

const taskSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTasks.pending, (s) => {
        s.loading = true;
      })
      .addCase(fetchTasks.fulfilled, (s, a) => {
        s.loading = false;
        s.list = a.payload;
      })
      .addCase(createTask.fulfilled, (s) => {
        s.loading = false;
          toast.error("Task Added Succesfully.");
                
      })
      .addCase(deleteTask.fulfilled, (s, a) => {
        s.list = s.list.filter(t => t.taskId !== a.payload);
      });
  },
});

export default taskSlice.reducer;

