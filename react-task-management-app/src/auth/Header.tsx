import { useAppDispatch, useAppSelector } from "../app/hooks";
import { logout } from "../auth/authSlice";
import "./Header.css";

function Header() {
  const dispatch = useAppDispatch();
  const userName = useAppSelector((s) => s.auth?.userName);

  function handleLogout() {
    dispatch(logout());
  }

  return (
    <header className="app-header">
      <h2>Task Management</h2>

      <div className="header-right">
        <span>Welcome, {userName}</span>
        <button onClick={handleLogout}>Logout</button>
      </div>
    </header>
  );
}

export default Header;
