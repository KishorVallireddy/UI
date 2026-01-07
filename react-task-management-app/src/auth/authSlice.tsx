import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import httpClient from "../api/httpClient";
import { toast } from "react-toastify";



export const login = createAsyncThunk(
  "auth/login",
  async (data: { Username: string; password: string }) => {
    const res = await httpClient.post("/auth/login", data);
    console.log(res.data);
    
    return res.data; // { token, userName }
  }
);
 
export const authSlice = createSlice({
  name: "auth",
  initialState: {
    
    token: localStorage.getItem("token") as string | null,
    userName: localStorage.getItem("userName") as string | null,
    role: localStorage.getItem("role") as "Admin" | "User" | null
  },
  reducers: {
    
    logout(state) {
      state.token = null;
      state.userName = null;
      state.role = null;
      localStorage.removeItem("token");
      localStorage.removeItem("userName");
      localStorage.removeItem("role");
    },
  },
 
  extraReducers: (builder) => {
    
    builder.addCase(login.fulfilled, (state, action) => {
       console.log("AUTH SLICE LOADEDee");
      state.token = action.payload.token;
      console.log(action.payload.token);
      state.userName = action.payload.userName;
      state.role = action.payload.role;
      localStorage.setItem("token", action.payload.token);
      localStorage.setItem("userName", action.payload.userName);
      localStorage.setItem("role", action.payload.role);
    });
    builder.addCase(login.rejected, (state, action) => {
        
  console.error("LOGIN FAILED:", action.error);
    console.error("LOGIN FAILED:", state);
  toast.warning("Invalid credentials, or your session has expired. Please log in again.");
 
});
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
