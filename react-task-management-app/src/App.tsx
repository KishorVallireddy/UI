import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useAppSelector } from "./app/hooks";
import Login from "./auth/Login";
import Register from "./auth/Register";
import TaskPage from "./tasks/TaskPage";
import Header from "./auth/Header";
import "./auth/Header.css"

function App() {
  const token = useAppSelector((s) => s.auth?.token);
 function isTokenExpired(token: string) {
  const payload = JSON.parse(atob(token.split(".")[1]));
  return payload.exp * 1000 < Date.now();
}
  return (
  <>
   {token && <Header />}
    <BrowserRouter>
      <Routes>
        {/* DEFAULT PAGE */}
        <Route path="/" element={token ? <TaskPage /> : <Login />} />

        <Route
          path="/login"
          element={token ? <Navigate to="/" /> : <Login />}
        />

        <Route
          path="/register"
          element={token ? <Navigate to="/" /> : <Register />}
        />

        <Route
          path="/tasks"
          element={token ? <TaskPage /> : <Navigate to="/login" />}
        />
      </Routes>
    </BrowserRouter>
    </>
  );
}

export default App;
